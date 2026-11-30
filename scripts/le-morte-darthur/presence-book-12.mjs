const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookTwelve = [
  {book:12,chapter:1,scenes:[
    scene('Launcelot’s wandering and hardship recalled','launcelot-two-year-wandering-summary',[
      ['launcelot','Wanders underfed and poorly clothed through the narrator’s two-year summary.','his shirt and his breeches'],
    ],'This recapitulates the missing interval rather than adding another two years mechanically. Subsequent Castle Blank durations require chronology review, not a forced exact calendar.'),
    scene('The pavilion and the weapons upon the tree','bliant-meadow-pavilion-weapons-tree',[
      ['launcelot','Finds a pavilion with white shield, two swords and two spears displayed nearby.','two swords'],
    ],'These are observed available weapons, not yet his possessions. The pavilion’s household is not introduced until someone emerges.'),
    scene('The sword taken and the shield struck','bliant-meadow-pavilion-weapons-tree',[
      ['launcelot','Takes one hanging sword and repeatedly strikes the shield.','took it in his hand'],
    ],'The racket is compared to ten knights fighting; no ten-man battle exists. This acquired sword is distinct from his untracked flight weapon.'),
    scene('The dwarf thrown down','bliant-meadow-pavilion-weapons-tree',[
      ['bliant-dwarf','Tries to recover the sword and is thrown dangerously.','would have had the sword'],
      ['launcelot','Throws him by the shoulders onto his neck.','almost broken his neck'],
    ],'The dwarf survives to arm Bliant and deliver a message. Near-breaking is not actual death or a certified broken neck.'),
    scene('The host offers rest and warm clothing','bliant-meadow-pavilion-entrance',[
      ['bliant','Comes out in a furred scarlet garment and gently urges sleep and clothing.','warm clothes'],
      ['launcelot','Threatens to kill anyone who approaches.','come not too nigh'],
    ],'Bliant is named later. His first approach is compassionate and unarmoured; the threat does not yet injure him.'),
    scene('The host arms himself to recover the sword','bliant-pavilion-arming',[
      ['bliant','Withdraws to arm for recovery of the sword by force.','take the sword'],
      ['bliant-dwarf','Arms his lord despite his earlier fall.','the dwarf armed him'],
    ],'The dwarf’s direct action confirms survival. Bliant’s new armour changes his appearance and triggers Launcelot’s attack.'),
    scene('The sword breaks and Bliant falls wounded','bliant-pavilion-helmet-blow',[
      ['launcelot','Strikes the helmet so forcefully the borrowed sword breaks in three.','sword brake in three'],
      ['bliant','Falls unconscious with bleeding from mouth, nose and ears.','as he had been dead'],
    ],'The apparent death is not actual; the next passage revives him. The taken sword is now broken, not a continuing intact weapon.'),
    scene('Launcelot seeks the warm bed and the lady leaves','bliant-pavilion-bed',[
      ['launcelot','Rushes into the warm bed.','rushed even into the warm bed'],
      ['bliant-lady','Takes her smock and flees the pavilion.','ran out of the pavilion'],
    ],'No sexual contact is narrated. Her departure and Launcelot’s sleeping refuge are distinct from the earlier deceptive Elaine encounters.'),
    scene('The lady’s cry wakes Bliant from his swoon','bliant-pavilion-wounded-lord',[
      ['bliant-lady','Finds her lord apparently dead and cries.','she cried and wept'],
      ['bliant','Wakes from the swoon and asks after the attacker.','awaked out of his swoon'],
    ],'Bliant is explicitly alive but weak. His lady’s frantic comparison does not diagnose her with Launcelot’s continuing condition.'),
    scene('The dwarf suspects Launcelot’s identity and urges mercy','bliant-pavilion-identity-suspicion',[
      ['bliant-dwarf','Urges compassion and suspects the stranger resembles Launcelot seen at Lonazep.','resembleth much unto Sir Launcelot'],
    ],'The dwarf’s identification is tentative. His Lonazep recollection places this wandering after that tournament in the source, despite earlier retrospective Galahad framing; preserve the chronology tension.'),
    scene('Bliant sends for Selivant and a horse litter','bliant-pavilion-selivant-message',[
      ['bliant','Promises no harm and sends the dwarf for his brother and a litter.','harm will I none do him'],
      ['bliant-dwarf','Is dispatched toward Castle Blank.','unto my brother Sir Selivant'],
    ],'Selivant is a requested absent helper, not yet onstage. Bliant’s compassion is not full confirmation of the stranger’s name.'),
  ]},
  {book:12,chapter:2,scenes:[
    scene('Selivant returns with six men and the horse litter','bliant-pavilion-sleeping-transfer',[
      ['bliant-dwarf','Returns with the requested party.','the dwarf rode fast'],
      ['selivant','Arrives with six men and a litter.','Sir Selivant with him'],
      ['launcelot','Is lifted with the entire feather bed while asleep.','feather bed with Sir Launcelot'],
    ],'The six helpers are unnamed but physically present. The intact bed supports him; this is care transport, not a corpse bier.'),
    scene('The sleeping Launcelot brought into care','castle-blank-launcelot-arrival',[
      ['launcelot','Sleeps until carried inside Castle Blank.','never awaked till'],
    ],'The transport party accompanies him. No drug is stated; do not reuse Brisen’s enchantment to explain this ordinary exhausted sleep.'),
    scene('Strength restored under restraint but his mind remains unwell','castle-blank-launcelot-restrained-care',[
      ['launcelot','Is bound, nourished and physically restored without regaining self-recognition.','nor to know himself'],
    ],'Physical condition and mental state explicitly diverge. The caregivers’ food is actual sustained support, but no named physician or miraculous cure is supplied.'),
    scene('Bliant rides out for adventure','castle-blank-bliant-adventure-departure',[
      ['launcelot','Remains cared for more than a year and a half.','more than a year and a half'],
      ['bliant','Arms and rides out seeking adventure.','to seek adventures'],
    ],'The long residence is source duration, not an extra interval to add blindly to the two-year framing. Bliant’s departure separates him from the patient.'),
    scene('Breuse and Bertelot attack Bliant','bliant-breuse-bertelot-forest-attack',[
      ['breuse-saunce-pite','Attacks simultaneously with his brother.','two ran both at once'],
      ['bertelot-breuse-brother','Is identified as Breuse’s brother and joins the two-on-one attack.','his brother, Sir Bertelot'],
      ['bliant','Receives two spear strikes and fights on with swords.','upon his body'],
    ],'Both attackers’ spears break. The prolonged battle is unequal but does not yet kill Bliant.'),
    scene('The pursuit reaches the castle','castle-blank-bliant-pursuit-window',[
      ['bliant','Flees home faint and wounded.','toward his castle'],
      ['launcelot','Sees the two pursuing knights from a window.','lay in a window'],
    ],'Breuse and Bertelot are physically striking the fleeing rider below. Window and approach route are distinct elevations, not shared floor coordinates.'),
    scene('Launcelot breaks his chains and injures his hands','castle-blank-chain-breaking',[
      ['launcelot','Breaks restraints out of concern for Bliant and badly hurts his hands.','hurt his hands sore'],
    ],'Mental illness persists despite protective loyalty and extraordinary strength. Broken restraints are not intact reusable custody after this event.'),
    scene('Bertelot pulled down and Breuse struck from his horse','castle-blank-rescue-postern',[
      ['launcelot','Exits a postern, pulls Bertelot down, seizes his sword and strikes Breuse from the saddle.','wrothe his sword out'],
      ['bertelot-breuse-brother','Loses his mount position and weapon to Launcelot.','with his bare hands'],
      ['breuse-saunce-pite','Falls over his horse’s croup under the head blow.','tumbled backward'],
    ],'The new seized sword is Bertelot’s, distinct from the earlier pavilion sword broken in three.'),
    scene('Bliant cuts off Bertelot’s hand','castle-blank-bertelot-hand-amputation',[
      ['bertelot-breuse-brother','Takes a spear to attack Launcelot.','would have run Sir Launcelot through'],
      ['bliant','Cuts off the attacking brother’s hand.','struck off the hand'],
    ],'The amputation is actual and persistent. No side or later restoration is stated; do not pick a left/right hand.'),
    scene('The two attackers escape','castle-blank-breuse-bertelot-flight',[
      ['breuse-saunce-pite','Regains a horse and flees with his brother.','gat their horses'],
      ['bertelot-breuse-brother','Escapes alive despite the missing hand.','fled away'],
    ],'Neither dies here. Do not erase Bertelot’s permanent injury because he can still ride away.'),
    scene('The brothers’ gratitude and the end of restraint','castle-blank-launcelot-restraint-ended',[
      ['selivant','Returns, gives thanks and tells Bliant not to bind the patient again.','Bind him no more'],
      ['bliant','Regrets the injuries caused by the restraints.','ever he bound him'],
      ['launcelot','Is kept unbound thereafter.','they bound him no more'],
    ],'Bliant and Selivant are brothers, distinct from the two escaped attackers. Care is improved; mental recovery is not asserted.'),
    scene('The further months at Castle Blank','castle-blank-further-half-year',[
      ['launcelot','Stays more than another half year.','an half year and more'],
    ],'This residence adds to the previously stated year and half, creating tension with the broad two-year wandering summary. Retain the source durations without fabricating precise birthdays or years.'),
    scene('The boar hunt and the tethered horse','castle-blank-boar-hunt-sighting',[
      ['launcelot','Sees a huge hunted boar and notices a hunter’s tied horse and leaned spear.','tied his horse to a tree'],
    ],'Hounds cannot pull down the boar and mounted/foot hunters follow. The narrator’s “on the morn” follows the compressed months; avoid treating every summary sentence as one continuous day.'),
  ]},
  {book:12,chapter:3,scenes:[
    scene('Launcelot takes the hunter’s horse and weapons','launcelot-hunter-mount-weapon-seizure',[
      ['launcelot','Takes the tied horse, leaned spear and saddle sword to follow the boar.','a sword tied to the saddle bow'],
    ],'These are a hunter’s possessions, not a confirmed return of any earlier personal sword. No permission or named owner is supplied.'),
    scene('The boar brought to bay near the hermitage','launcelot-boar-hermitage-tree',[
      ['launcelot','Pursues until the boar backs against a tree by a hermitage.','fast by an hermitage'],
    ],'The animal is physically present and at bay. No hermit has yet emerged into the fight.'),
    scene('The horse killed and Launcelot’s thigh wounded','launcelot-boar-horse-death-thigh-wound',[
      ['launcelot','Falls when the boar kills the horse and receives a deep thigh-to-hough wound.','up to the hough bone'],
    ],'The borrowed horse’s lungs and heart are torn out: death is explicit. The boar wounds the man before he can clear the fallen mount; no future reuse of that horse is possible.'),
    scene('The boar beheaded','launcelot-boar-killing',[
      ['launcelot','Rises and beheads the boar with the taken sword.','at one stroke'],
    ],'The boar is now dead and later transported as a carcass, not an active creature in the hermitage.'),
    scene('Launcelot rejects the hermit’s help','boar-hermitage-launcelot-threat',[
      ['boar-wound-hermit','Comes out, pities the wounded man and offers refuge.','would have had him home'],
      ['launcelot','Threatens the helper in pain and drives him away.','to have slain him'],
    ],'The threat does not kill the hermit. Pain and illness affect behavior without making the offered care an attack.'),
    scene('The sword thrown after the fleeing hermit','boar-hermitage-launcelot-sword-throw',[
      ['launcelot','Cannot pursue from bleeding, throws the sword and refuses renewed care.','threw his sword after him'],
      ['boar-wound-hermit','Returns safely and offers to heal him.','I shall heal you'],
    ],'The thrown sword’s retrieval is unreported. No strike or injury to the hermit is stated.'),
    scene('A knight asked to bring help','boar-hermitage-rescue-knight-appeal',[
      ['boar-wound-hermit','Finds a knight with many men and explains the danger.','a good knight with many men'],
    ],'The wounded Launcelot and dead boar are report subjects at another spot. The predicted death without care is not yet actual.'),
    scene('The wounded man and the boar brought to the hermitage','boar-hermitage-cart-rescue',[
      ['boar-wound-rescue-knight','Obtains a cart and transports the exhausted wounded man and carcass.','gat a cart'],
      ['launcelot','Is too weak to resist and is brought to the hermitage.','so feeble'],
    ],'Unnamed men assist. The boar is carried dead alongside him; a cart is distinct from Castle Blank’s earlier horse litter.'),
    scene('The wound heals but his strength declines','boar-hermitage-healing-undernourishment',[
      ['boar-wound-hermit','Heals the wound but cannot provide enough food.','healed him of his wound'],
      ['launcelot','Grows physically and mentally weaker from insufficient sustenance.','default of his sustenance'],
    ],'Local wound healing and overall decline coexist. Do not mark full health or lasting mental recovery from the healed thigh alone.'),
    scene('The return through the forest to Corbin','launcelot-hermitage-corbin-flight',[
      ['launcelot','Runs into the forest and reaches Corbin.','the city of Corbin'],
    ],'Elaine is reported residing there as Galahad’s mother. That location statement does not put her at every street assault before she appears.'),
    scene('The young townsmen attack Launcelot','corbin-launcelot-street-assault',[
      ['launcelot','Is pelted and beaten, breaks some attackers’ limbs in defense and flees to the castle.','brake the legs and the arms'],
    ],'The youth mob is a present hostile group; no deaths are specified. Avoid treating their cruelty as harmless play or assigning every injury to all members.'),
    scene('The knights intervene and provide shelter','corbin-launcelot-small-house-care',[
      ['launcelot','Is rescued by knights and squires and given clothing, straw and a small shelter with food and drink.','a little house'],
    ],'The rescuers infer former high status from appearance and wounds but do not identify his name. Food is often thrown to him rather than handed over; record the source’s limited care without inventing a full hospital treatment.'),
  ]},
  {book:12,chapter:4,scenes:[
    scene('Castor knighted at Candlemas','corbin-castor-candlemas-knighting',[
      ['castor-pelles-nephew','Asks for knighthood and receives it at Candlemas.','his name was Castor'],
      ['pelles','Knights his nephew.','the king made him knight'],
    ],'Candlemas provides a feast day without a year. The new knight is distinct from every earlier unnamed Corbin rescuer.'),
    scene('Launcelot given a scarlet robe','corbin-castor-launcelot-clothing-gift',[
      ['castor-pelles-nephew','Distributes gowns and gives the unknown patient a full scarlet outfit.','a robe of scarlet'],
      ['launcelot','Receives clothing that restores a knightly appearance.','arrayed like a knight'],
    ],'His change of dress is actual custody, not mental recovery. The household’s insulting label does not identify him by name.'),
    scene('Sleep beside the garden well','corbin-launcelot-garden-well-sleep',[
      ['launcelot','Withdraws to the garden well and sleeps.','laid him down by a well'],
    ],'The well is within Corbin’s garden, not automatically the wilderness well of earlier duels.'),
    scene('Elaine brought to the sleeping man','corbin-elaine-garden-well-discovery',[
      ['elaine-pelles-daughter','Walks with her maidens and asks silence on the discovery.','say no word'],
      ['elaine-recognition-garden-maiden','Sees the sleeper and shows him to Elaine.','one of Dame Elaine’s maidens'],
    ],'Launcelot is physically asleep nearby. The source’s repeated “brought Dame Elaine” wording has a tangled pronoun; retain the maiden’s discovery without inventing another Elaine.'),
    scene('Elaine recognizes Launcelot and weeps','corbin-elaine-garden-well-recognition',[
      ['elaine-pelles-daughter','Identifies the sleeper, collapses in grief, then rises saying she is ill.','knew him verily'],
    ],'Launcelot does not wake or identify her. Her statement of sickness is a response and cover for distress, not a newly specified medical diagnosis.'),
    scene('The private appeal to Pelles','corbin-elaine-pelles-private-recognition-report',[
      ['elaine-pelles-daughter','Privately tells Pelles Launcelot is sleeping in the garden and mentally disordered.','I found Sir Launcelot'],
      ['pelles','Initially doubts the identification, then takes charge.','let me deal'],
    ],'The report changes Pelles’s knowledge before he goes to look. The sleeping knight remains separately at the well.'),
    scene('The trusted company returns to the well','corbin-pelles-trusted-garden-party',[
      ['pelles','Brings four trusted people and Elaine to the sleeper.','a four persons'],
      ['elaine-pelles-daughter','Accompanies her father back.','Dame Elaine, his daughter'],
      ['brisen','Recognizes Launcelot on seeing him.','anon Dame Brisen knew him'],
    ],'The four are subsequently called four men; Brisen and Elaine are additional named women in the transfer. Final cast must preserve the collective count without assuming all four names are known.'),
    scene('Brisen casts the hour-long sleeping enchantment','corbin-brisen-safe-transfer-enchantment',[
      ['brisen','Warns against startling him and casts an hour-long sleep spell.','within the space of an hour'],
      ['launcelot','Remains asleep under the new enchantment.','she did'],
    ],'This particular spell facilitates safe transport for care, distinct from her earlier sexual deceptions. Do not erase either action through a single fixed benevolent/malicious status.'),
    scene('The way cleared for the transfer','corbin-pelles-cleared-tower-route',[
      ['pelles','Orders bystanders removed from the route.','all people should avoid'],
    ],'The clearance protects secrecy. Bystanders must not be carried into the Grail chamber after this explicit exclusion.'),
    scene('Launcelot carried to the Grail chamber','corbin-tower-grail-healing-chamber',[
      ['launcelot','Is carried by the four men and women into the tower beside the holy vessel.','laid by that holy vessel'],
    ],'The transfer is physically enacted while he sleeps. Four male carriers and the named ladies participate; no invented gate, floor number or compass route is supplied.'),
    scene('The Grail uncovered and Launcelot restored','corbin-tower-grail-healing-chamber',[
      ['corbin-grail-uncovering-holy-man','Uncovers the vessel.','an holy man'],
      ['launcelot','Is healed and restored by the Grail’s miracle.','healed and recovered'],
    ],'The holy man is unnamed and not automatically Pelles or the earlier harper. Mental recovery is explicit here, while residual soreness lasts afterward.'),
    scene('Launcelot wakes in pain','corbin-post-grail-healing-chamber',[
      ['launcelot','Wakes groaning and complains of great soreness.','passing sore'],
    ],'The miracle’s recovery does not mean instant freedom from every bodily symptom. His restored awareness drives the next chapter’s questions.'),
  ]},
  {book:12,chapter:5,scenes:[
    scene('Launcelot asks how he came to Corbin','corbin-restored-launcelot-pelles-elaine',[
      ['launcelot','Recognizes Pelles and Elaine, feels shame and asks how he arrived.','how I came here?'],
      ['pelles','Is directly seen at the bedside.','King Pelles and Elaine'],
      ['elaine-pelles-daughter','Is present for the awakening questions.','when Sir Launcelot saw'],
    ],'His knowledge of the wandering interval is incomplete. Recognition of familiar people does not supply a full recovered memory of every recent scene.'),
    scene('Elaine explains the recognition and cure','corbin-elaine-launcelot-recovery-account',[
      ['elaine-pelles-daughter','Explains the town care, maiden’s discovery, her recognition and the Grail cure.','by the virtue of it'],
    ],'Launcelot receives the history through her report. The account does not recreate every earlier wound or transport as current action.'),
    scene('The request to keep his condition secret','corbin-launcelot-elaine-secrecy-request',[
      ['launcelot','Asks who knows his condition and requests secrecy, believing himself banished from Logris.','keep it in counsel'],
      ['elaine-pelles-daughter','Says only Pelles, Brisen and herself know.','no more but my father'],
    ],'Her three-person claim concerns secure identity/condition knowledge despite carriers and many bystanders seeing the patient; preserve the tension without erasing them. His permanent exile is his belief after Guenever’s rebuke, not a new royal decree.'),
    scene('The fortnight of physical recovery','corbin-launcelot-soreness-fortnight',[
      ['launcelot','Remains too sore to move for more than a fortnight.','more than a fortnight'],
    ],'Continued physical convalescence follows restored mind. Do not label him fully fit for combat throughout this interval.'),
    scene('Launcelot recalls the deception and asks a place to live','corbin-launcelot-elaine-residence-request',[
      ['launcelot','Names the prior encounter as forced through deception and asks refuge away from Arthur’s court.','maugre mine head'],
      ['elaine-pelles-daughter','Confirms that encounter conceived Galahad.','That is truth'],
    ],'His remorse for threatening Elaine coexists with his explicit lack of consent to the earlier encounter. Neither cancels the other. The request for housing is not a marriage proposal.'),
    scene('Elaine pledges to seek her father’s help','corbin-elaine-launcelot-devotion-pledge',[
      ['elaine-pelles-daughter','Promises service and companionship and undertakes to ask Pelles.','I will go to my father'],
    ],'Her willingness to die is a pledge, not an actual self-harm event. Launcelot remains the listener, not an automatic reciprocal spouse.'),
    scene('Pelles grants the Castle of Bliant with a household','corbin-pelles-elaine-castle-grant',[
      ['elaine-pelles-daughter','Asks Pelles for a nearby residence for Launcelot.','desireth to be here by you'],
      ['pelles','Assigns Castle of Bliant with Elaine, twenty noble ladies and ten knights.','twenty of the fairest ladies'],
    ],'The assigned Castle of Bliant is not automatically Castle Blank, where Bliant cared for him. The names and settings differ and must be compared without an unsupported merge.'),
  ]},
  {book:12,chapter:6,scenes:[
    scene('Elaine reports the proposed household','corbin-elaine-launcelot-residence-news',[
      ['elaine-pelles-daughter','Returns and explains her father’s arrangement.','told him all'],
      ['launcelot','Receives the residence plan.','unto Sir Launcelot'],
    ],'The castle move remains future until the party travels. The reported household count is not proof every attendant already stands in this room.'),
    scene('The name Le Chevaler Mal Fet given to Castor','corbin-castor-launcelot-alias',[
      ['castor-pelles-nephew','Asks the recovered knight’s name.','what was his name'],
      ['launcelot','Calls himself Le Chevaler Mal Fet, the knight who has trespassed.','my name is Le Chevaler Mal Fet'],
    ],'This chosen alias conceals his identity from the broader household. It does not create a second person or erase his existing relationships.'),
    scene('Castor suspects the hidden identity','corbin-castor-launcelot-alias',[
      ['castor-pelles-nephew','Suspects Launcelot from prior sight.','for or now I have seen you'],
      ['launcelot','Rebukes the intrusion and threatens consequences if his name is exposed.','keep my counsel'],
    ],'Castor’s suspicion is not initially a public disclosure. The threat is conditional, not an actual attack on his recent benefactor.'),
    scene('Castor promises secrecy','corbin-castor-launcelot-secrecy-oath',[
      ['castor-pelles-nephew','Kneels, asks mercy and promises not to reveal him locally.','never utter what ye be'],
      ['launcelot','Pardons him.','pardoned him'],
    ],'The promise is bounded to his stay in these parts. No physical injury or permanent vassalage is specified.'),
    scene('The move to the island castle','pelles-elaine-bliant-island-transfer',[
      ['pelles','Travels with ten knights to the island residence.','King Pelles with ten knights'],
      ['elaine-pelles-daughter','Accompanies the move with twenty ladies.','twenty ladies'],
    ],'Launcelot’s arrival is confirmed by the next residence scene. The castle stands on an iron-enclosed island in broad deep water; no invented coordinates or relation to Castle Blank is warranted.'),
    scene('The new name and the sable-and-silver shield','joyous-isle-chevaler-mal-fet-residence',[
      ['launcelot','Renames the place Joyous Isle, uses only his alias and commissions a black shield with a silver crowned queen and kneeling knight.','a shield all of sable'],
    ],'Joyous Isle is explicitly the Castle of Bliant’s location, distinct from Joyous Gard. Painted figures are heraldic representations, not a present queen or kneeling visitor.'),
    scene('Launcelot’s daily grief towards Logris','joyous-isle-launcelot-daily-longing',[
      ['launcelot','Looks toward Logris and weeps daily despite the ladies’ entertainment.','once every day'],
    ],'Arthur and Guenever are absent objects of longing. The daily grief does not reverse his restored self-recognition or establish a new physical exile decree.'),
    scene('The dwarf sent to proclaim a challenge','joyous-isle-nearby-joust-challenge-dispatch',[
      ['launcelot','Sends a dwarf to a tournament within three leagues to proclaim his alias’s open challenge.','within three leagues'],
      ['joyous-isle-challenge-dwarf','Is commissioned to announce a maiden and gerfalcon as prize.','make there a cry'],
    ],'The dwarf is not automatically Bliant’s earlier messenger. The prizes are offered, not already transferred; the nearby tournament is separate from the island’s ensuing challenge ground.'),
  ]},
  {book:12,chapter:7,scenes:[
    scene('The three days of challenges and the feast','joyous-isle-five-hundred-challenges',[
      ['launcelot','Defeats five hundred challengers over three days and feasts them afterward.','not one slain'],
    ],'The narrator explicitly excludes deaths. This broad total is a summarized sequence, not license to invent five hundred named duels or a mass casualty event.'),
    scene('Percivale and Ector find no bridge to the island','joyous-isle-outer-water-bank',[
      ['percivale','Arrives with Ector and finds the broad water blocks entry.','bridge could they find none'],
      ['ector-de-maris','Inspects the island castle from the far bank.','Sir Percivale de Galis and Sir Ector'],
    ],'Water separates them from the castle. The absent bridge is a real access constraint; do not draw a pedestrian gateway across it.'),
    scene('The lady with the sparrowhawk describes Elaine and the hidden knight','joyous-isle-cross-water-lady-conversation',[
      ['joyous-isle-sparrowhawk-lady','Appears across the water with a hawk and names Elaine and the alias.','a sperhawk on her hand'],
      ['percivale','Calls across and asks who lives there.','who was in that castle'],
    ],'Ector remains on the bank with Percivale. The speaker is not automatically Elaine; she describes her as another resident.'),
    scene('The cure and the boat passage explained','joyous-isle-cross-water-lady-conversation',[
      ['joyous-isle-sparrowhawk-lady','Explains Corbin’s cure and directs the visitors to a boat for rider and horse.','bear you and your horse'],
    ],'Her account names dogs as well as boys in the earlier chase. Preserve the retelling without inventing an extra directly witnessed attack. The fighting time is specified as undorne or noon.'),
    scene('Percivale leaves Ector to wait on the near bank','joyous-isle-percivale-boat-embarkation',[
      ['percivale','Chooses to cross alone to avoid two challenging one.','Ye shall abide me here'],
      ['ector-de-maris','Promises to wait on the outer bank.','here I shall abide'],
    ],'The boat carries Percivale and his horse; Ector remains physically separated from the island duel and cannot silently witness it beside the combatants.'),
    scene('The challenge delivered at the castle gate','joyous-isle-percivale-castle-gate',[
      ['percivale','Crosses and asks the porter to summon the resident challenger.','passed Sir Percivale the water'],
      ['joyous-isle-joust-porter','Directs him to the public jousting place.','a common place for jousting'],
    ],'Lords and ladies can observe the designated field, but no full individual spectator roster is supplied.'),
    scene('The charge and fall of both horses','joyous-isle-percivale-launcelot-joust',[
      ['launcelot','Readies quickly and shares the heavy mutual fall.','Sir Launcelot had warning'],
      ['percivale','Falls with his horse and opponent.','both the horses and the knights'],
    ],'Neither recognizes the other at this stage. No horse death is stated.'),
    scene('The long battle on foot','joyous-isle-percivale-launcelot-foot-duel',[
      ['launcelot','Fights on foot, damages shields and is badly wounded.','either wounded other'],
      ['percivale','Shares the bloody sword-and-shield combat.','passing sore'],
    ],'The boars are figurative. These are new wounds after Percivale’s earlier Grail healing, not unhealed remnants of that encounter.'),
    scene('Percivale requests the hidden knight’s name','joyous-isle-percivale-launcelot-name-request',[
      ['percivale','Asks the opponent’s name after more than two hours.','more than two hours'],
      ['launcelot','Gives only the Mal Fet alias and asks his opponent’s name.','Le Chevaler Mal Fet'],
    ],'Launcelot’s personal identity remains unrevealed to Percivale. A pause for dialogue is not a concluded defeat.'),
    scene('Percivale names himself and Launcelot recognizes his fellow','joyous-isle-launcelot-percivale-recognition',[
      ['percivale','Names himself and his family.','my name is Sir Percivale'],
      ['launcelot','Recognizes a Round Table fellow and regrets the battle.','what have I done'],
    ],'Lamorak and Pellinore are dead family referents, Aglavale an absent living brother. Recognition is initially one-sided until Launcelot names himself next chapter.'),
  ]},
  {book:12,chapter:8,scenes:[
    scene('Launcelot yields his arms before Percivale','joyous-isle-launcelot-percivale-reconciliation',[
      ['launcelot','Kneels and throws away sword and shield.','threw away his shield and his sword'],
      ['percivale','Asks the kneeling knight’s real name.','thy true name'],
    ],'The weapons are laid aside, not destroyed or permanently given to Percivale. No executed surrender penalty is narrated.'),
    scene('Launcelot’s true name revealed','joyous-isle-launcelot-percivale-reconciliation',[
      ['launcelot','Identifies himself as Ban’s son of Benoy.','my name is Sir Launcelot du Lake'],
    ],'This explicit disclosure resolves the Mal Fet identity for Percivale. The alias can remain a historical name without a duplicate character.'),
    scene('Percivale explains the two-year search and Ector’s presence','joyous-isle-percivale-search-explanation',[
      ['percivale','Reports nearly two years seeking him and Ector waiting across the water.','nigh this two year'],
    ],'This is a reported duration beside Castle Blank’s longer care intervals; preserve source timing rather than forcing a single exact calendar. Ector is explicitly still off the island.'),
    scene('The forgiveness and the summons to Ector','joyous-isle-ector-summons',[
      ['percivale','Asks forgiveness and sends for Ector.','sent for Sir Ector'],
      ['launcelot','Forgives the unintended duel.','soon forgiven'],
    ],'The unnamed messenger and boat transfer are compressed; the next direct reunion confirms Ector reaches them.'),
    scene('The brothers’ reunion','joyous-isle-launcelot-ector-reunion',[
      ['launcelot','Sees Ector, runs to embrace him and weeps.','ran unto him'],
      ['ector-de-maris','Kneels and shares the emotional reunion.','either wept upon other'],
    ],'Percivale remains the intermediary nearby. The tears are joy and relief, not new physical wounds.'),
    scene('Elaine welcomes the knights and recounts the recovery','joyous-isle-elaine-searchers-welcome',[
      ['elaine-pelles-daughter','Welcomes both searchers and recounts Launcelot’s care and cure.','made them great cheer'],
      ['ector-de-maris','Hears the account alongside Percivale.','Sir Ector and Sir Percivale'],
      ['percivale','Learns the route through Bliant, Selivant, boar wound, hermit and Corbin.','how he was healed'],
    ],'Bliant, Selivant and the hermit are absent retrospective caregivers. The account is now known beyond the earlier secrecy circle; do not persist universal ignorance of his past condition.'),
  ]},
  {book:12,chapter:9,scenes:[
    scene('Bors and Lionel’s long search brings them to Brandegore','bors-lionel-brandegore-search-arrival',[
      ['bors-younger','Reaches Brandegore after nearly two years searching and is recognized as father of a fifteen-year-old child.','fifteen year tofore'],
      ['lionel','Travels beside Bors in the continuing search.','Sir Bors de Ganis and Sir Lionel'],
    ],'The child is now named Helin le Blank beside XI.4’s Elaine and King Brangoris wording. Preserve that naming/tradition tension for final identity reconciliation, not an invented second union.'),
    scene('Bors meets Helin le Blank','brandegore-bors-helin-meeting',[
      ['bors-younger','Sees the boy with approval and receives hospitality.','liked him passing well'],
      ['helin-le-blank','Is physically seen by his reported father.','that child'],
      ['brandegore','Hosts the visiting knights.','King Brandegore'],
    ],'Lionel remains Bors’s companion. Fifteen-year-old youth is not an already experienced adult warrior.'),
    scene('Bors asks to take his son to Arthur’s court','brandegore-helin-court-request',[
      ['bors-younger','Claims Helin as his reputed son and insists on taking him to Arthur.','as it is said he is my son'],
      ['brandegore','Permits departure but warns he is very young.','over tender of age'],
    ],'Bors’s qualified paternity phrasing remains in the source. Permission precedes actual travel; it is not an immediate Round Table admission.'),
    scene('The household’s sorrow at Helin’s departure','brandegore-helin-departure-mourning',[
      ['helin-le-blank','Leaves amid the household’s grief.','departing of Helin'],
    ],'The sorrow concerns separation, not the youth’s death. Bors and Lionel are the intended travelling guardians.'),
    scene('Helin made a knight of the Round Table','camelot-helin-round-table-admission',[
      ['bors-younger','Brings the youth to Camelot with Lionel.','Sir Bors and Sir Lionel departed'],
      ['lionel','Accompanies the return.','came to Camelot'],
      ['arthur','Has Helin made a Round Table knight.','let him make knight'],
      ['helin-le-blank','Is admitted and later proves adventurous.','knight of the Round Table'],
    ],'The passage calls him Brandegore’s nephew after daughter-born paternity implies grandson. Retain that kin-term discrepancy. Later prowess is summarized forward, not proof of deeds already performed at admission.'),
    scene('Ector and Percivale ask Launcelot to return','joyous-isle-return-to-court-request',[
      ['ector-de-maris','Asks Launcelot to return with them.','Sir Ector and Sir Percivale'],
      ['percivale','Joins the request.','whether he would go'],
      ['launcelot','Receives the question at Joyous Isle.','came to Sir Launcelot'],
    ],'The narrative cuts back from Camelot to the island. No unexplained travel by these three should be inferred from the preceding court scene.'),
    scene('Ector explains the court’s sorrow and the search','joyous-isle-ector-launcelot-return-argument',[
      ['launcelot','Refuses initially because of the court’s former treatment.','never to come there more'],
      ['ector-de-maris','Explains the grief and reports the queen spent twenty thousand pounds searching.','twenty thousand pound'],
    ],'The exact sum is Ector’s source claim, not a modern conversion to verified currency. The queen’s remorse and search are reported, not a present personal apology.'),
    scene('Launcelot agrees and takes leave','joyous-isle-launcelot-return-preparation',[
      ['launcelot','Accepts the advice and prepares to ride with the two searchers.','I will do after your counsel'],
      ['pelles','Is a direct farewell recipient.','King Pelles'],
      ['elaine-pelles-daughter','Receives the departing knight’s leave.','Dame Elaine'],
    ],'Pelles is now directly present for leave-taking, unlike some earlier reports. No permanent marriage or custody of the island is resolved in this sentence.'),
    scene('Elaine speaks of the fifteen-year-old Galahad’s coming knighthood','joyous-isle-galahad-fifteen-year-age-report',[
      ['elaine-pelles-daughter','Says Galahad is fifteen and will be knighted at this Pentecost.','fifteen winter old'],
      ['launcelot','Blesses the intended knighthood.','God give him grace'],
    ],'This explicit age conflicts with a naive continuous reading of the recent conception/birth and two-year search. Preserve the narrative’s chronology layers without inventing thirteen additional years. Galahad is discussed, not explicitly standing in the farewell scene.'),
  ]},
  {book:12,chapter:10,scenes:[
    scene('The five-day journey to Camelot','launcelot-percivale-ector-camelot-return',[
      ['launcelot','Returns with his two searchers within five days.','five days’ journey'],
    ],'Percivale and Ector continue from the farewell. The narrator identifies Camelot with Winchester here; preserve that source geography without claiming every Arthurian tradition uses the same location.'),
    scene('The court welcomes Launcelot','camelot-launcelot-return-welcome',[
      ['launcelot','Rejoins the court to collective joy.','come among them'],
      ['arthur','Welcomes him with the knights.','the king and all the knights'],
    ],'The long absence ends by direct presence. The welcome does not require every named Round Table knight to be present unless individually supported.'),
    scene('The adventures and the recovery reported','camelot-searchers-launcelot-adventures-report',[
      ['percivale','Explains the illness, alias and three-day tournament feat.','Sir Percivale de Galis'],
      ['ector-de-maris','Shares the whole account before the court.','Sir Ector de Maris'],
    ],'The report reveals the former secret widely. Five hundred overthrows remain the earlier nonfatal aggregate, not a new tournament or extra casualties.'),
    scene('Guenever’s tears and joy','camelot-guenever-launcelot-return-emotion',[
      ['guenever','Weeps during the story and then welcomes him joyfully.','made great cheer'],
    ],'The death comparison marks intensity of tears, not actual death. The two reporting knights and Launcelot remain in the court scene.'),
    scene('Arthur’s mistaken explanation for Launcelot’s distress','camelot-arthur-launcelot-cause-question',[
      ['arthur','Guesses Elaine’s love caused the crisis and cites news of Galahad.','I and many others deem'],
    ],'The king’s explanation is mistaken conjecture, not the narrator’s cause. Elaine and Galahad are absent referents; the infant story’s chronology is not recalculated here.'),
    scene('Launcelot’s guarded reply and his kinsmen’s knowledge','camelot-launcelot-guarded-cause-reply',[
      ['launcelot','Answers evasively rather than exposing Guenever.','I have that I sought'],
      ['arthur','Stops pressing the question.','spake no more'],
    ],'The kin group knows the true object of love; Arthur does not gain that knowledge from this guarded reply. Do not turn silence into a confession heard by the king.'),
    scene('The renewed feasting at court','camelot-launcelot-return-feasts',[],
      'The court and visiting great lords and ladies celebrate Launcelot’s return. This broad feast summary is not an exhaustive named attendance roster or a new dated military council.'),
  ]},
  {book:12,chapter:11,scenes:[
    scene('Tristram’s renown during Launcelot’s absence recalled','narrative-commentary',[],
      'Summarizes Tristram’s many successes during Launcelot’s more-than-two-year absence. Palomides remains unbaptized at this point; no new rite or individually invented adventure belongs to this retrospective transition.'),
    scene('Isoud tells of the feast and Launcelot’s recovery','joyous-gard-isoud-tristram-pentecost-news',[
      ['isoud-ireland','Informs Tristram of Pentecost and the Grail recovery.','holpen by the holy vessel'],
      ['tristram','Infers a quarrel with Guenever caused the crisis.','some debate'],
    ],'Launcelot is absent but now known recovered. Tristram’s inference is not a witnessed part in the prior bedchamber events.'),
    scene('The letter from Guenever recalled','joyous-gard-isoud-guenever-letter-report',[
      ['isoud-ireland','Explains Guenever wrote the full circumstances while asking Tristram to search.','sent me a letter'],
    ],'The earlier request is retrospective; do not fabricate a new current messenger arrival or say Isoud learned the cause only from Tristram’s inference.'),
    scene('Tristram proposes that they attend together','joyous-gard-tristram-isoud-feast-plan',[
      ['tristram','Expresses joy and proposes joint attendance.','both ye and I'],
    ],'This is a plan before Isoud’s refusal. It does not place her at the upcoming Grail Pentecost.'),
    scene('Isoud refuses to increase Tristram’s danger','joyous-gard-tristram-isoud-feast-plan',[
      ['isoud-ireland','Declines because her presence increases his danger and labour.','I will not be there'],
      ['tristram','Initially refuses to go without her.','but if ye be there'],
    ],'Both positions are spoken and subsequently negotiated. Neither has departed yet.'),
    scene('The argument for Tristram’s duty to attend','joyous-gard-isoud-duty-counsel',[
      ['isoud-ireland','Urges him to attend as a renowned Round Table knight rather than appear sheltered by her.','forsaketh your worship'],
    ],'Her imagined public criticism is hypothetical, not words actually spoken by a gathered court. It does not establish a universal prohibition on hunting or living with a lady.'),
    scene('Tristram resolves to ride alone on Tuesday with sword and spear','joyous-gard-tristram-tuesday-departure-plan',[
      ['tristram','Accepts part of the counsel but plans to ride alone Tuesday with only sword and spear.','Tuesday next coming'],
    ],'The chosen lack of armour is explicit despite his previous armed-hunting rule, which applied to another activity. It is a planned court journey, not an already completed arrival.'),
  ]},
  {book:12,chapter:12,scenes:[
    scene('Tristram sends the four escorts back','tristram-isoud-four-escort-farewell',[
      ['isoud-ireland','Sends four knights with the departing lover.','four knights'],
      ['tristram','Dismisses them within half a mile and continues alone.','sent them again'],
    ],'The escort is genuinely provided and then separated; do not carry four hidden helpers into the subsequent duel or describe him as always alone from the castle gate.'),
    scene('Palomides seen with a gravely wounded knight','tristram-palomides-unarmoured-road-meeting',[
      ['tristram','Within another mile sees Palomides’s victim and regrets lacking armour.','repented him'],
      ['palomides','Has just thrown and nearly killed an unnamed knight.','almost wounded him to the death'],
    ],'The fallen knight is alive but gravely wounded; the reason for that earlier clash is unspecified. The approaching Tristram did not witness every preceding blow.'),
    scene('The challenge and Tristram’s charge','tristram-palomides-unarmoured-road-joust',[
      ['palomides','Recognizes Tristram and calls to settle their old quarrel.','now be we met'],
      ['tristram','Answers defiantly and breaks his spear on Palomides.','an hundred pieces'],
    ],'His religious taunts are character speech. “Hundred pieces” describes the broken weapon, not new wounds or an actual flight by either knight.'),
    scene('The six blows and Palomides’ restraint','tristram-palomides-unarmoured-road-strokes',[
      ['tristram','Draws his sword and strikes six heavy helmet blows.','six great strokes'],
      ['palomides','Stands under the blows rather than shame himself by killing an unarmoured man.','I am ashamed'],
    ],'Palomides’s restraint is explicit despite the initial challenge. No retaliatory wound to Tristram is narrated here.'),
    scene('Tristram demands that Palomides fight','tristram-palomides-unarmoured-road-argument',[
      ['tristram','Calls him coward and demands reciprocal battle.','why wilt thou not'],
    ],'The insult misreads deliberate ethical restraint as cowardice; the next explanation corrects that interpretation.'),
    scene('Palomides explains the dishonour of striking an unarmed man','tristram-palomides-unarmoured-road-argument',[
      ['palomides','Refuses because the mismatch would dishonour him.','thou art here naked'],
      ['tristram','Acknowledges knowing Palomides’s prowess.','thy valiantness'],
    ],'Naked here means without armour, not literally without clothes or weapons: Tristram has just used spear and sword.'),
    scene('The question of reversed circumstances','tristram-palomides-unarmoured-road-argument',[
      ['palomides','Asks what Tristram would do if the armour situations were reversed.','what would you do'],
      ['tristram','Agrees to answer truthfully.','I shall answer you'],
    ],'The reversed case is hypothetical; no armour exchange occurs.'),
    scene('Tristram acknowledges that he would also forbear','tristram-palomides-unarmoured-road-argument',[
      ['tristram','Admits he too would let the unarmoured opponent depart.','I would not have ado'],
      ['palomides','Applies that same forbearance and tells him to ride on.','No more will I'],
    ],'The argument halts escalation without a completed duel or forced departure. Tristram still reserves the choice to stay.'),
    scene('The question of baptism','tristram-palomides-road-baptism-question',[
      ['tristram','Asks why Palomides remains unbaptized when Safere long ago converted.','thy brother, Sir Safere'],
    ],'This is an inquiry, not the baptism itself. Safere is an absent comparison; the next chapter explains the remaining vow.'),
  ]},
  {book:12,chapter:13,scenes:[
    scene('Palomides explains the one remaining battle in his vow','tristram-palomides-road-final-battle-vow',[
      ['palomides','States only one battle remains before his willing baptism.','but one battle to do'],
    ],'His present belief in Jesus and Mary is distinct from the unperformed rite. The earlier additional Questing Beast condition has no narrated completion here; do not fabricate a capture to reconcile the vows.'),
    scene('Tristram offers to fulfil the vow','tristram-palomides-road-final-battle-vow',[
      ['tristram','Offers the battle if provided the fallen knight’s armour.','help me that I were armed'],
      ['palomides','Agrees to the proposed arrangement.','so it shall be'],
    ],'The offer remains dependent on the wounded man’s consent. No immediate theft of armour or duel is performed.'),
    scene('Galleron of Galway named','galleron-wounded-road-bank',[
      ['tristram','Rides to the wounded man and asks his name.','your right name'],
      ['galleron-galway','Names himself a Round Table knight.','Sir Galleron of Galway'],
    ],'This identifies the earlier unnamed near-fatal victim as alive. Compare the spelling with earlier Galihodin/Galleron traditions only through actual evidence; do not merge by similarity.'),
    scene('Galleron asked to lend his armour','galleron-wounded-road-bank',[
      ['tristram','Asks to borrow the full armour for the impending battle.','lend me all your whole armour'],
      ['galleron-galway','Willingly agrees and warns of Palomides’s strength.','with a good will'],
    ],'The equipment transfer is a consensual loan, distinct from taking a dead knight’s gear or a permanent gift.'),
    scene('The two opponents identified to Galleron','galleron-tristram-palomides-name-exchange',[
      ['galleron-galway','Asks both identities and blesses the renowned Tristram.','your renown and worship'],
      ['tristram','Names himself and the unbaptized Palomides and vows to resolve the issue before parting.','Sir Tristram de Liones'],
    ],'Safere is an absent family identifier. Tristram’s lethal alternatives are declared determination, not actual deaths.'),
    scene('Galleron helps arm Tristram','galleron-tristram-armour-loan',[
      ['tristram','Removes Galleron’s armour to use it.','unarmed Galleron'],
      ['galleron-galway','Stands despite a spear-bruised back and helps arm his borrower.','bruised in the back'],
    ],'A specific back injury is now supplied, refining the earlier general wound report. His ability to help does not make him healed.'),
    scene('The charge with Galleron’s spear','tristram-palomides-final-mounted-charge',[
      ['tristram','Mounts his own horse and takes Galleron’s spear.','Sir Galleron’s spear'],
      ['palomides','Meets the charge prepared.','Sir Palomides was ready'],
    ],'Horse ownership remains Tristram’s; only armour and spear are borrowed. Both hit the shield centers.'),
    scene('Palomides unhorsed and the opponents prepare on foot','tristram-palomides-final-foot-fight-preparation',[
      ['palomides','Breaks his spear, clears the fallen horse and draws his sword.','avoided his horse'],
      ['tristram','Brings down the opposing horse, then dismounts and ties his own to a tree.','tied his horse till a tree'],
    ],'Palomides’s horse is down but not explicitly dead; later both mount. The preparation creates no automatic new horse ownership.'),
  ]},
  {book:12,chapter:14,scenes:[
    scene('The long battle on foot','tristram-palomides-final-foot-duel',[
      ['tristram','Fights over two hours, forces Palomides to kneel and is wounded.','more than two hours'],
      ['palomides','Allows breathing pauses, cuts Tristram’s borrowed shield and wounds him.','wounded Sir Tristram'],
    ],'Both remain able to fight. Damage is to Galleron’s loaned equipment; boars are a simile rather than present animals.'),
    scene('Palomides thrown down and wounded in the shoulder','tristram-palomides-final-foot-duel',[
      ['tristram','Rushes Palomides down and wounds him through the shoulder.','through the shoulder'],
      ['palomides','Rises and continues giving heavy strokes.','leapt up lightly'],
    ],'The shoulder wound is actual and new. No instant cure follows his quick recovery to standing.'),
    scene('Palomides’ sword struck from his hand','tristram-palomides-final-disarm',[
      ['tristram','Strikes the opponent’s sword away.','sword out of his hand'],
      ['palomides','Stands unable safely to retrieve it.','sorrowful heart'],
    ],'The statement that bending down would get him killed is counterfactual. He remains alive and weaponless.'),
    scene('Tristram refuses to kill the weaponless knight','tristram-palomides-final-disarm',[
      ['tristram','Refuses to kill a disarmed opponent and offers recovery of the weapon.','take thou thy sword'],
    ],'His mercy reciprocates Palomides’s earlier restraint toward an unarmoured man. The offered resumed duel is superseded by negotiation.'),
    scene('Palomides proposes friendship and acknowledges his offences','tristram-palomides-final-reconciliation',[
      ['palomides','Seeks peace, admits wrong toward Tristram and denies dishonouring Isoud herself.','we may be friends'],
    ],'This distinguishes his actions against the rival from his unrequited love. The statement does not retract the actual disguised betrayal narrated earlier.'),
    scene('The request for confession and baptism','tristram-palomides-final-reconciliation',[
      ['palomides','Asks forgiveness, confession and baptism that day, then joint Pentecost attendance.','truly baptised'],
    ],'A willing request is now explicit. It is not yet the ritual itself and no forced conversion by an unseen priest has already occurred.'),
    scene('The forgiveness and the journey to the suffragan','tristram-palomides-galleron-baptism-route',[
      ['tristram','Forgives and directs the party to Carlisle’s suffragan within a mile.','within this mile'],
      ['palomides','Mounts for the agreed religious visit.','they took their horses'],
      ['galleron-galway','Rides with both former opponents.','Sir Galleron rode with them'],
    ],'Both combatants’ horses remain available. The title suffragan of Carlisle does not prove the rite occurs in Carlisle city; only the nearby minister is specified.'),
    scene('Palomides baptized with Tristram and Galleron as godfathers','palomides-suffragan-confession-baptism',[
      ['tristram','States their request and serves as a godfather.','Sir Tristram told him their desire'],
      ['galleron-galway','Is the second godfather.','were his godfathers'],
      ['palomides','Confesses and receives baptism.','confessed clene Sir Palomides'],
      ['carlisle-suffragan','Fills and blesses the vessel and performs the rite.','hallowed it'],
    ],'Baptism is completed here, confirmed by the next scene. No prior self-described inward faith should be modeled as this same already performed sacrament.'),
    scene('The welcome at the Pentecost court','camelot-palomides-baptized-pentecost-arrival',[
      ['palomides','Travels to Camelot newly baptized.','Sir Palomides was christened'],
      ['tristram','Accompanies the return toward the high feast.','they departed'],
      ['galleron-galway','Continues with the party after the rite.','riding toward Camelot'],
      ['arthur','Welcomes the news with the court.','the king and all the court'],
      ['guenever','Is explicitly at the Pentecost court.','Queen Guenever was'],
    ],'The narrator says most, not necessarily every, Round Table knight attends. The precise return of Galleron’s loaned gear is not narrated and remains an open custody transition.'),
    scene('The narrator anticipates the Grail quest and the dispersal','narrative-commentary',[],
      'Summarizes Galahad’s coming to the Siege Perilous and the fellowship’s dispersal, with Tristram returning to Joyous Gard and Palomides following the beast. These are forward transitions developed in the next book, not a second independent Galahad arrival or fabricated completed beast capture.','prolepsis'),
    scene('The concluding Tristram notice and the transition to the Sangreal','narrative-commentary',[],
      'The source explicitly says this is the second Tristram book and does not rehearse the third. Preserve that editorial boundary without inventing missing narrative. The Grail introduction and prayer are retained commentary, not physical Joseph arriving in the current scene.'),
    scene('The Latin colophon','narrative-commentary',[],
      'Retained Latin closes XII and opens XIII. It is structural source text without a change to anyone’s world state.'),
  ]},
]
