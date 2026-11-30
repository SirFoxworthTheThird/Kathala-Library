const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookFour = [
  {book:4,chapter:1,scenes:[
    scene('Merlin and Nimue at court','arthur-court',[
      ['merlin','Persistently pursues Nimue and teaches her the magic she asks to learn.','Merlin would let her have no rest'],
      ['nimue','Learns from Merlin while enduring his constant attendance.','she had learned of him'],
    ],'This is the rescued Nimue, distinct from the beheaded first lake lady. Her arm’s later condition is unstated; do not invent a healing scene.'),
    scene('Merlin’s warning to Arthur','arthur-court',[
      ['merlin','Predicts his live burial and warns Arthur of the sword and scabbard’s theft.','put in the earth quick'],
      ['arthur','Urges Merlin to use his craft to avoid the foretold fate.','purvey for it'],
    ],'The trusted woman is not named in this warning. Merlin is alive and speaking; the loss of either item is not a completed handoff here.'),
    scene('Merlin takes leave','arthur-court-departure',[
      ['merlin','Departs from Arthur.','he departed from the king'],
    ],'A departure ends the audience; Merlin does not remain physically available at court afterward.'),
    scene('Nimue and Merlin depart','nimue-journey-route',[
      ['nimue','Leaves court and is followed by Merlin.','the damosel of the lake departed'],
      ['merlin','Accompanies Nimue wherever she goes.','Merlin went with her'],
    ],'The following journey is theirs, not Arthur’s. The destination is not yet reached.'),
    scene('Nimue requires an oath','nimue-journey-route',[
      ['nimue','Requires Merlin to swear not to enchant her.','she made him to swear'],
      ['merlin','Swears the demanded restriction.','so he sware'],
    ],'His repeated attempts to isolate her by magic are coercive pursuit, not proof she consents to sex.'),
    scene('The passage to Benwick','benwick-arrival',[
      ['nimue','Travels overseas with Merlin to Benwick.','she and Merlin went over the sea'],
      ['merlin','Reaches Ban’s land with Nimue.','unto the land of Benwick'],
    ],'Ban’s war with Claudas is background, not their direct attendance in this arrival scene.'),
    scene('Elaine and the child Launcelot','benwick-queen-elaine',[
      ['merlin','Meets Ban’s wife and sees the young Launcelot.','Merlin spake with King Ban’s wife'],
      ['elaine-ban-wife','Laments Claudas’s war on her husband and lands.','her name was Elaine'],
      ['launcelot','Is seen as Elaine’s young son.','he saw young Launcelot'],
    ],'Elaine is Ban’s wife, distinct from the later mother of Galahad and Elaine of Astolat. Ban and Claudas are absent subjects of the queen’s concern.'),
    scene('Merlin’s prediction for the child','benwick-queen-elaine',[
      ['merlin','Predicts the child’s revenge and future renown.','this same child within this twenty year'],
      ['elaine-ban-wife','Confirms her son’s earlier name Galahad and asks if she will see his fame.','his first name was Galahad'],
      ['launcelot','Remains the child whose future and earlier name are discussed.','this same child'],
    ],'Launcelot’s earlier personal name does not make him the future Grail knight Galahad. The prediction is not a current twenty-year jump or victory over Claudas.'),
    scene('The journey to Cornwall','cornwall-arrival',[
      ['nimue','Travels to Cornwall while trying to escape Merlin’s unwanted pursuit.','she was ever passing weary of him'],
      ['merlin','Shows wonders on the road and continues seeking Nimue’s virginity.','Merlin lay about the lady'],
    ],'Fear and unwanted pursuit belong to the source. The daughter-of-devil explanation is her stated fear, not a newly staged demon parent.'),
    scene('The wonder beneath the stone','cornwall-enchanted-rock',[
      ['merlin','Shows Nimue an enchanted wonder beneath a great stone.','Merlin showed to her in a rock'],
      ['nimue','Is shown the rock’s enchantment.','showed to her'],
    ],'The exact site is unknown; avoid turning a modern Merlin association into a source coordinate.'),
    scene('Merlin beneath the stone','cornwall-enchanted-rock',[
      ['nimue','Induces Merlin to go under the stone and traps him there by craft.','she made Merlin to go under that stone'],
      ['merlin','Goes beneath the stone and cannot escape.','he came never out'],
    ],'The heading says he died, but the current action is live imprisonment and IV.5 gives him speech. Preserve the heading without creating a premature dead state.'),
    scene('Nimue leaves the rock','cornwall-rock-departure',[
      ['nimue','Leaves Merlin imprisoned beneath the stone.','she departed and left Merlin'],
    ],'Merlin remains confined at the rock; Nimue’s departure is not his release or a journey by both.'),
  ]},
  {book:4,chapter:2,scenes:[
    scene('Arthur at Camelot','camelot-court',[
      ['arthur','Reaches Camelot and holds a joyful feast.','held there a great feast'],
    ],'The feast follows the Merlin episode in reading order without supplying a precise interval.'),
    scene('The five kings’ invasion reported','cardoile-court',[
      ['arthur','Returns to Cardoile, hears of the invasion and vows to resist.','he returned unto Cardoile'],
    ],'Denmark, Ireland, the Vale, Soleise and Longtains are reported invaders, not five attendees at court. Denmark and Ireland’s kings are brothers.'),
    scene('The summons to Pellinore','cardoile-court',[
      ['arthur','Sends a written summons asking Pellinore to raise troops and follow quickly.','let write unto King Pellinore'],
    ],'Pellinore is an absent recipient, not yet in Arthur’s army.'),
    scene('The hurried departure ordered','cardoile-court',[
      ['arthur','Insists on immediate departure and writes to absent supporters.','the king by no mean would abide'],
    ],'Present barons resent the haste; other barons are expressly absent. Do not assemble both groups physically because the order concerns them.'),
    scene('Arthur asks Guenever to come','cardoile-queen',[
      ['arthur','Asks Guenever to accompany his expedition.','the king came to Queen Guenever'],
      ['guenever','Agrees to be ready when Arthur is.','I am at your commandment'],
    ],'Agreement precedes the following morning’s departure.'),
    scene('The camp beside Humber','humber-forest-camp',[
      ['arthur','Travels north with the available fellowship and camps beside Humber.','came into the north'],
      ['guenever','Accompanies Arthur to the forest camp.','the king and the queen departed'],
    ],'The bank and exact forest are not specified. No bridge or precise camp coordinate is inferred.'),
    scene('The invaders’ council','five-kings-war-council',[
      ['five-kings-adviser','Urges a night attack before Arthur’s army grows.','brother unto one of the five kings'],
    ],'All five kings receive the counsel as an unnamed-by-person group. The adviser’s brother among them is unspecified. Arthur is absent, discussed from a report of his camp.'),
  ]},
  {book:4,chapter:3,scenes:[
    scene('The invaders come by night','humber-forest-camp-attack',[],
      'The five kings assent, march through North Wales and attack the camp at night. This reported route sits uneasily with a Humber setting; retain it without inventing a geographic repair.'),
    scene('The royal pavilion','humber-royal-pavilion',[
      ['arthur','Lies unarmed at rest in the royal pavilion.','King Arthur was unarmed'],
      ['guenever','Rests with Arthur in the pavilion.','his Queen Guenever'],
    ],'The attack begins outside while the royal couple are at rest; they are not already mounted combatants.'),
    scene('The little pavilion nearby','humber-small-pavilion',[
      ['kay','Warns that remaining unarmed is unwise.','said Sir Kay'],
      ['gawaine','Dismisses the need to arm.','Sir Gawaine and Sir Griflet'],
      ['griflet','Shares Gawaine’s dismissal in the small pavilion.','lay in a little pavilion'],
    ],'The three knights are in a smaller pavilion beside Arthur’s, not in the royal bedchamber.'),
    scene('The alarm and arming','humber-camp-alarm',[
      ['arthur','Hears cries of treason and orders the company to arm.','Unto arms, fellows'],
    ],'The men arm at once. Guenever is not thereby assigned battle armour; the three nearby knights continue the escape episode.'),
    scene('The wounded rider’s warning','humber-camp-alarm',[
      ['arthur','Receives a warning to save himself and the queen.','unto the king'],
      ['humber-wounded-messenger','Reports the host destroyed and many killed.','a wounded knight'],
    ],'This is a frightened report, not proof all Arthur’s troops are dead. IV.3 later finds most survivors in the forest.'),
    scene('The rough water of Humber','humber-rough-bank',[
      ['arthur','Reaches Humber with the party and asks whether to risk staying.','the king and the queen and the three knights'],
      ['guenever','Says she would rather drown than be captured and killed.','to die in the water'],
      ['kay','Rides to the rough water with the escape party.','the three knights took their horses'],
      ['gawaine','Reaches the bank with Arthur’s party.','rode toward Humber'],
      ['griflet','Stays with the party at the unsafe crossing.','afraid to pass over'],
    ],'No crossing has occurred. Guenever’s statement is a preference in danger, not her death.'),
    scene('The five kings approach','humber-rough-bank',[
      ['kay','Sees five kings alone and offers to fight two.','I will undertake for two of them'],
      ['gawaine','Objects that their numbers are too small.','we are but three'],
      ['griflet','Agrees with Gawaine’s objection.','said Sir Griflet'],
    ],'Arthur and Guenever remain at the bank; the subsequent four courses include Arthur. Preserve the dialogue’s counting rather than remove him to make it agree.'),
    scene('Kay’s first course','humber-kings-combat',[
      ['kay','Kills the first of the five kings with his spear.','the king fell to the earth stark dead'],
    ],'The source does not identify which kingdom belongs to each fallen king. Do not assign Denmark to the first merely from list order.'),
    scene('Gawaine’s course','humber-kings-combat',[
      ['gawaine','Runs a second king through the body.','smote him through the body'],
    ],'The combined account counts all five as dead, but this stroke does not name its victim’s kingdom.'),
    scene('Arthur’s course','humber-kings-combat',[
      ['arthur','Kills a third king with his spear.','he fell to the earth dead'],
    ],'Arthur fights as the fourth member of the party’s armed men; the earlier dialogue’s three must not exclude this explicit action.'),
    scene('Griflet’s course','humber-kings-combat',[
      ['griflet','Throws the fourth king and breaks his neck.','his neck brake'],
    ],'The fatal fall is distinct from Kay’s two kills.'),
    scene('Kay’s second encounter','humber-kings-combat',[
      ['kay','Kills the fifth king by cleaving helm and head.','clave the helm and the head'],
    ],'Kay fulfils his offer to take two. No sixth king is introduced.'),
    scene('The queen’s barge','humber-barge-bank',[
      ['arthur','Praises Kay and helps put Guenever in a barge.','they set the queen in a barge'],
      ['guenever','Praises Kay and promises to spread his fame among ladies.','Queen Guenever praised Sir Kay'],
      ['kay','Receives praise for fulfilling his promise in the fight.','hast thou holden thy promise'],
    ],'Gawaine and Griflet remain in the escort. The barge is new transport; it is not the enchanted ship of IV.6.'),
    scene('Guenever leaves by water','humber-barge-route',[
      ['guenever','Departs by barge from the combat bank.','the queen departed'],
    ],'The destination and boat crew are not named. Do not keep her physically in the following forest counterattack.'),
    scene('The surviving host found','humber-forest-survivors',[
      ['arthur','Finds most of his people and tells them the five kings are dead.','found the most part of his people'],
      ['kay','Rides into the forest with Arthur.','the king and the three knights'],
      ['gawaine','Rejoins the surviving host with Arthur’s party.','three knights rode into the forest'],
      ['griflet','Stays with the returning forest party.','rode into the forest'],
    ],'This corrects the wounded messenger’s impression of complete destruction. The queen is absent on the water.'),
    scene('The invaders find their rulers','humber-five-kings-bodies',[],
      'The invading host discovers all five kings dead and collapses in grief. Their discovery is distinct from Arthur’s briefing in the forest.'),
    scene('The counterattack','humber-battlefield',[
      ['arthur','Attacks the demoralized invaders with a small force.','came King Arthur but with a few people'],
    ],'The narrator gives thirty thousand slain and near-total destruction. Retain the source’s claim without treating it as independently verified historical demography.'),
    scene('Arthur gives thanks','humber-battlefield',[
      ['arthur','Kneels and thanks God after the battle.','the king kneeled down'],
    ],'The fight is over; prayer does not create a new physical divine participant.'),
    scene('Guenever returns','humber-victorious-camp',[
      ['arthur','Sends for Guenever after victory.','he sent for the queen'],
      ['guenever','Returns and rejoices at the victory.','soon she was come'],
    ],'This return ends her absence from the battlefield party. The barge’s exact return course is not described.'),
  ]},
  {book:4,chapter:4,scenes:[
    scene('News of Pellinore’s approach','humber-victorious-camp',[
      ['arthur','Hears that Pellinore is three miles away and sends news of victory.','Go unto him'],
      ['pellinore-approach-messenger','Reports Pellinore’s approaching army.','came one to King Arthur'],
    ],'Pellinore has not arrived and did not fight the completed battle.'),
    scene('Pellinore arrives after the battle','humber-victorious-camp',[
      ['pellinore','Arrives with his host and greets Arthur and his people.','King Pellinore came with a great host'],
      ['arthur','Receives Pellinore after victory.','saluted the people and the king'],
    ],'The welcome occurs after the five kings’ deaths, not as a late reinforcement during combat.'),
    scene('The losses counted','humber-victorious-camp',[
      ['arthur','Orders a count of his dead.','the king let search'],
    ],'A little over two hundred men and eight Round Table knights died in their pavilions. They remain unnamed; do not kill familiar named knights to fill the number.'),
    scene('The abbey of La Beale Adventure','humber-battlefield-abbey',[
      ['arthur','Orders and endows an abbey at the battle site.','let it call the Abbey of La Beale Adventure'],
    ],'Foundation is summarized; construction is not instantaneous proof of a finished interior available in the camp scene.'),
    scene('News carried to the five kingdoms','narrative-commentary',[],
      'Returning survivors carry news of the kings’ deaths. The king of North Wales and northern kings hear it elsewhere; they do not attend Arthur’s camp.'),
    scene('Arthur returns to Camelot','camelot-arrival',[
      ['arthur','Returns quickly to Camelot.','the king returned unto Camelot'],
    ],'Other people’s movements are not individually narrated in this sentence.'),
    scene('The eight empty places','camelot-council',[
      ['arthur','Consults Pellinore about replacing the eight dead knights.','he called King Pellinore unto him'],
      ['pellinore','Recommends four older and four younger knights.','half of the old and half of the young'],
    ],'Pellinore is now at Camelot. The unnamed dead are not confused with the incoming nominees.'),
    scene('The four older nominees','camelot-council',[
      ['arthur','Accepts Pellinore’s proposed older nominees.','This is well devised'],
      ['pellinore','Names Uriens, the King of the Lake, Hervise and Galagars.','Sir, said King Pellinore'],
    ],'The nominees are spoken of, not yet individually seated or proved in this private council. Morgan is mentioned as Uriens’s wife, not present.'),
    scene('The younger nominees','camelot-council',[
      ['arthur','Praises Kay’s worth in response to the nomination.','By my head, said Arthur'],
      ['pellinore','Nominates Gawaine, Griflet and Kay before the final choice.','the first is Sir Gawaine'],
    ],'Pellinore’s description is a recommendation. Formal seating follows IV.5; do not advance admission from the name alone.'),
  ]},
  {book:4,chapter:5,scenes:[
    scene('The final two nominees','camelot-council',[
      ['pellinore','Offers Bagdemagus and Tor as alternatives for the final place.','Sir Bagdemagus, and Sir Tor'],
    ],'Arthur remains the addressee. Tor and Bagdemagus are nominees rather than automatically present in this council.'),
    scene('Arthur chooses Tor','camelot-council',[
      ['arthur','Chooses Tor now and defers Bagdemagus.','I will have him at this time'],
    ],'The selection is not the later Bagdemagus admission. Arthur’s class-based praise is retained as speech, not an editorial judgement of maternal worth.'),
    scene('The eight take their seats','round-table-hall',[
      ['uriens','Takes one of the eight new Round Table seats.','they set in their sieges'],
      ['king-of-lake','Is seated among the newly chosen eight.','every knights’ names'],
      ['hervise-de-revel','Receives his seat among the older nominees.','that here are rehearsed'],
      ['galagars','Joins the eight admitted knights.','so were they set'],
      ['gawaine','Is formally seated after his earlier knighthood.','so chosen'],
      ['griflet','Takes his chosen Round Table place.','by the assent of all the barons'],
      ['kay','Receives his seat after the Humber deeds.','found in their sieges'],
      ['tor','Is admitted to the Round Table after the earlier conditional promise.','set in their sieges'],
    ],'The eight are resolved from the preceding explicit nominations and Arthur’s final choice. Earlier anticipatory references to their fellowship do not change this narrated admission.'),
    scene('Bagdemagus departs with his squire','camelot-departure',[
      ['bagdemagus','Angrily leaves court after Tor is advanced before him.','Sir Bagdemagus was wonderly wroth'],
      ['bagdemagus-squire','Leaves court with Bagdemagus.','took his squire with him'],
    ],'The squire is unnamed and distinct from Tor’s dwarf.'),
    scene('The cross in the forest','bagdemagus-forest-cross',[
      ['bagdemagus','Rides to a cross, dismounts and prays.','there alit and said his prayers'],
      ['bagdemagus-squire','Travels with his master to the cross.','till they came to a cross'],
    ],'The forest cross has no precise source coordinates.'),
    scene('The squire reads the inscription','bagdemagus-forest-cross',[
      ['bagdemagus-squire','Reads the inscription and advises a return to court.','his squire found written upon the cross'],
      ['bagdemagus','Refuses to return before earning honour.','till men speak of me great worship'],
    ],'The inscription concerns overcoming a Round Table knight; do not translate body-for-body wording into a completed killing.'),
    scene('The holy herb beside the way','bagdemagus-forest-road',[
      ['bagdemagus','Finds an herb branch described as a Grail token.','a branch of an holy herb'],
    ],'The narrator’s interpretation of a good life is commentary, not a new visible Grail appearance or proof he is already a member.'),
    scene('The voice beneath the stone','cornwall-enchanted-rock',[
      ['bagdemagus','Hears Merlin lament and tries to move the enclosing stone.','heard him make great dole'],
      ['merlin','Laments from beneath the stone where Nimue confined him.','Lady of the Lake had put Merlin under the stone'],
    ],'Merlin is alive and confined, despite the IV.1 heading’s death wording. Nimue is absent; the hundred men are a weight comparison, not a rescue party.'),
    scene('Merlin answers Bagdemagus','cornwall-enchanted-rock',[
      ['merlin','Says only the woman who confined him can help him.','he bad leave his labour'],
      ['bagdemagus','Receives Merlin’s instruction to stop the futile effort.','Merlin wist he was there'],
    ],'No release occurs. The squire is not individually mentioned at the rock, so his final attendance requires review of the travelling continuity.'),
    scene('Bagdemagus’s later return summarized','narrative-commentary',[],
      'The narrator compresses later adventures and eventual Round Table admission, then returns to new adventures on the morrow. Do not make the entire future career occur in one night.','prolepsis'),
  ]},
  {book:4,chapter:6,scenes:[
    scene('The three hunters draw ahead','enchanted-ship-hunt-forest',[
      ['arthur','Follows a hart ten miles beyond the hunting fellowship.','King Arthur, King Uriens, and Sir Accolon'],
      ['uriens','Rides ahead with Arthur and Accolon.','they three were well horsed'],
      ['accolon','Joins the fast pursuit away from the other hunters.','ten mile from their fellowship'],
    ],'The three separate from the larger hunting group; do not put the entire court on the ship.'),
    scene('The horses exhausted','enchanted-ship-hunt-forest',[
      ['arthur','Loses his exhausted horse and asks what they should do.','they slew their horses underneath them'],
      ['uriens','Loses his mount and suggests walking to find lodging.','Let us go on foot'],
      ['accolon','Is left on foot with both kings.','all three on foot'],
    ],'All three horses die from the chase. Later mounts require new supply rather than automatic restoration.'),
    scene('The hart by the water bank','enchanted-ship-water-bank',[],
      'The three hunters find the weary hart with a brachet biting its throat and other hounds arriving. This is another hunt, not the dead white hart of Gawaine’s quest.'),
    scene('Arthur dresses the hart','enchanted-ship-water-bank',[
      ['arthur','Blows the hunting call and dresses the hart.','blew the prise and dight the hart'],
    ],'Uriens and Accolon remain on foot at the same bank; the hunting knife or exact blade is not named.'),
    scene('The silk-hung ship','enchanted-ship-water-bank',[
      ['arthur','Sees a silk-hung ship approach and land on the sand.','the ship came right unto them'],
    ],'The vessel arrives before any visible crew. It is not Guenever’s Humber barge.'),
    scene('The empty ship examined','enchanted-ship-bank',[
      ['arthur','Looks into the apparently empty ship and invites his companions aboard.','saw none earthly creature therein'],
    ],'Uriens and Accolon are the addressed companions. Their boarding follows rather than precedes the invitation.'),
    scene('The three aboard','enchanted-ship',[
      ['arthur','Boards with his two companions.','they went in all three'],
      ['uriens','Enters the richly hung vessel.','all three'],
      ['accolon','Boards the ship with both kings.','found it richly behanged'],
    ],'All three are aboard; their dead mounts have not entered with them.'),
    scene('The torches and twelve maidens','enchanted-ship',[
      ['arthur','Is greeted by name by twelve kneeling maidens and thanks them.','The king thanked them fair'],
    ],'Twelve unnamed maidens appear amid a hundred torches. Their knowledge of Arthur’s name is explicit, but no individual identities are supplied.'),
    scene('The supper chamber','enchanted-ship-supper-chamber',[
      ['arthur','Is led to a chamber and served an extraordinary supper.','the king and his two fellows'],
      ['uriens','Shares the shipboard supper.','there were they served'],
      ['accolon','Eats with the two kings.','all wines and meats'],
    ],'The maidens lead the party inside. The meal does not cure or replace their exhausted horses.'),
    scene('The three sleeping chambers','enchanted-ship-separate-bedrooms',[
      ['arthur','Is led to a richly appointed chamber and falls into unusually deep sleep.','King Arthur was led into a chamber'],
      ['uriens','Sleeps in a different chamber.','led into such another chamber'],
      ['accolon','Is taken to a third chamber and sleeps.','led into the third chamber'],
    ],'The endpoint key denotes separate rooms, not a shared bedroom. No ordinary overnight route explains their following separated awakenings.'),
    scene('Uriens wakes at Camelot','camelot-uriens-bedchamber',[
      ['uriens','Wakes in Morgan’s arms at Camelot and wonders how he arrived.','King Uriens was in Camelot abed'],
      ['morgan','Has Uriens in her arms when he wakes.','his wife’s arms, Morgan le Fay'],
    ],'The source gives two days’ distance the evening before; keep the magical displacement instead of inventing an overnight horse ride.'),
    scene('Arthur wakes in prison','damas-dark-prison',[
      ['arthur','Wakes in darkness amid the complaints of imprisoned knights.','found himself in a dark prison'],
    ],'Uriens, Morgan and Accolon are elsewhere. Arthur’s prison is not another room in the ship.'),
  ]},
  {book:4,chapter:7,scenes:[
    scene('The prisoners’ account','damas-dark-prison',[
      ['arthur','Questions twenty starving prisoners and hears of Damas’s coercion.','What are ye that so complain?'],
    ],'Twenty current prisoners report eighteen earlier starvation deaths. Damas and Ontzlake are absent subjects of their account; do not make either an inmate.'),
    scene('The visitor to the prison','damas-dark-prison',[
      ['morgan-damas-agent','Offers Arthur release if he fights for her lord.','there came a damosel unto Arthur'],
      ['arthur','Hears the visitor’s condition and threat.','I cannot say'],
    ],'She is still an unidentified visitor to Arthur and the reader until the later narrator disclosure.'),
    scene('Arthur’s condition for fighting','damas-dark-prison',[
      ['arthur','Agrees to fight only if all the prisoners are freed and equipment supplied.','I may be delivered and all these prisoners'],
      ['morgan-damas-agent','Assents to the condition and promises horse and armour.','Ye shall lack none'],
    ],'A promise of equipment is not yet its physical delivery. The twenty prisoners remain present.'),
    scene('The maiden’s false identity','damas-dark-prison',[
      ['arthur','Thinks he has seen the maiden at Arthur’s court.','I should have seen you'],
      ['morgan-damas-agent','Denies visiting court and falsely claims to be the castle lord’s daughter.','I am the lord’s daughter'],
    ],'Do not encode her claimed daughterhood as a true kin relation or give Arthur certainty of her real allegiance.'),
    scene('The narrator identifies the agent','narrative-commentary',[],
      'The narrator reveals that the visitor serves Morgan. This gives reader knowledge without Morgan’s physical entrance or an in-scene confession to Arthur.'),
    scene('The message to Damas','damas-castle-lord',[
      ['morgan-damas-agent','Reports Arthur’s agreement to Damas.','she went unto Sir Damas'],
      ['damas','Receives the report and sends for Arthur.','he sent for Arthur'],
    ],'Arthur remains an absent summoned prisoner until he is brought in the next scene.'),
    scene('Arthur before Damas','damas-castle-audience',[
      ['arthur','Is brought before Damas and admired by the knights who see him.','when he came he was well coloured'],
    ],'The admiring knights are an unspecified group, not proof all twenty prisoners have already been released.'),
    scene('The covenant sworn','damas-castle-audience',[
      ['arthur','Agrees to fight for Damas under the release covenant.','Sir Damas and he were agreed'],
      ['damas','Swears that all the other knights will be delivered.','Sir Damas sworn unto Arthur'],
    ],'Damas is now physically party to the agreement. The promise is followed by the actual release.'),
    scene('The prisoners brought into the hall','damas-castle-hall',[],
      'All twenty prisoners leave the dark prison, are released into the hall and stay to watch the forthcoming battle. Release is current; the fight itself has not begun.'),
  ]},
  {book:4,chapter:8,scenes:[
    scene('Accolon wakes beside the fountain','accolon-fountain',[
      ['accolon','Wakes dangerously close to a deep well and blames the ship’s maidens.','within half a foot'],
    ],'His claim that the women were devils is his inference. Arthur and Uriens are absent subjects of his prayer.'),
    scene('The dwarf from Morgan','accolon-fountain',[
      ['accolon','Receives Morgan’s message about the next morning’s battle.','saluted Sir Accolon'],
      ['morgan-accolon-dwarf','Brings the genuine Excalibur and scabbard with Morgan’s charge to show no mercy.','sent you here Excalibur Arthur’s sword'],
    ],'This messenger differs from Tor’s companion. Morgan is absent; her reward for the opponent’s head is a promise, not an actual coronation.'),
    scene('Accolon accepts Morgan’s charge','accolon-fountain',[
      ['accolon','Accepts the weapons and renews his promise to Morgan through her messenger.','now I have the sword'],
      ['morgan-accolon-dwarf','Confirms seeing Morgan recently and agrees about the enchantments.','Right late, said the dwarf'],
    ],'The genuine sword and protective scabbard are now with Accolon. His knowledge of a murder plan does not yet mean he recognizes Arthur as his actual opponent.'),
    scene('The invitation to the manor','accolon-fountain',[
      ['accolon','Is invited to rest at a nearby manor.','saluted Accolon'],
      ['ontzlake-host-knight','Arrives with a lady and six squires and offers hospitality.','a knight and a lady with six squires'],
    ],'The arrival knight is not explicitly named in this sentence. The later lodging is Ontzlake’s, but final identity review must not manufacture certainty from a generic host.'),
    scene('The manor by the priory','ontzlake-manor',[
      ['accolon','Mounts an available horse and goes to the manor by a priory.','mounted upon a void horse'],
      ['ontzlake-host-knight','Accompanies Accolon to the manor.','went with the knight'],
    ],'This new mount replaces his horse killed in the hunt. The manor’s priory differs from Tor’s unnamed priory unless the source later links them.'),
    scene('The challenge sent to Ontzlake','damas-castle',[
      ['damas','Sends Ontzlake a challenge for prime the next morning.','Sir Damas sent unto his brother'],
    ],'Ontzlake is an absent recipient. Damas’s unnamed champion is Arthur; the message does not tell Ontzlake that identity.'),
    scene('Ontzlake’s wounds','ontzlake-manor',[
      ['ontzlake','Receives the challenge while recently wounded through both thighs.','he was wounded a little to-fore'],
    ],'The earlier spear attack is reported, not occurring now. Ontzlake initially intends to fight despite the wounds.'),
    scene('Accolon undertakes the cause','ontzlake-manor',[
      ['accolon','Offers to fight for the wounded Ontzlake with Morgan’s supplied weapons.','he said that he would fight for him'],
      ['ontzlake','Has Accolon lodged with him through Morgan’s arrangements.','Accolon was with Sir Ontzlake lodged'],
    ],'The source now explicitly locates Accolon with Ontzlake. The staged legal quarrel and Morgan’s separate murder design overlap without requiring Damas to know Arthur’s identity.'),
    scene('Ontzlake sends his answer','ontzlake-manor',[
      ['ontzlake','Thanks Accolon and sends Damas word that his champion will be ready.','Sir Ontzlake sent word'],
      ['accolon','Receives Ontzlake’s thanks for taking the battle.','thanked Sir Accolon'],
    ],'The answer travels to Damas; the sender does not physically move to his brother’s castle in this sentence.'),
    scene('Arthur prepares in the morning','damas-castle',[
      ['arthur','Is armed and supplied with a horse before asking to go to the field.','Sir Arthur was armed and well horsed'],
      ['damas','Directs Arthur to hear mass first.','ye shall hear mass'],
    ],'The promised equipment is now supplied. This horse differs from Arthur’s dead hunting mount.'),
    scene('The mass and the messenger','damas-castle-chapel',[
      ['arthur','Hears mass before the battle.','Arthur heard a mass'],
      ['ontzlake-battle-squire','Arrives after mass to ask whether Damas’s champion is ready.','there came a squire on a great horse'],
      ['damas','Receives the squire’s inquiry.','asked Sir Damas'],
    ],'The squire’s report places Accolon ready elsewhere in the field. It does not bring him into the chapel.'),
    scene('The twelve appointed keepers','damas-battle-field',[
      ['arthur','Mounts before the assembled country people and appointed field keepers.','Sir Arthur mounted upon horseback'],
    ],'Twelve local men are appointed to supervise the two champions. They differ from the twenty released prisoners.'),
    scene('The sword offered as Morgan’s gift','damas-battle-field',[
      ['arthur','Is offered a sword and scabbard presented as his own.','brought unto Sir Arthur a sword'],
      ['morgan-counterfeit-agent','Delivers counterfeit weapons while claiming Morgan’s affection.','Morgan le Fay sendeth here your sword'],
    ],'This unnamed maiden is not automatically the prison visitor; final identity mapping must preserve that uncertainty. The sword resembles Excalibur but is a separate object.'),
    scene('Arthur accepts the returned weapons','damas-battle-field',[
      ['arthur','Thanks the messenger and believes he has received his genuine weapons.','he thanked her, and weened it had been so'],
    ],'Arthur’s belief differs from the reader’s imminent disclosure. Both counterfeit sword and counterfeit scabbard enter his custody.'),
    scene('The counterfeits disclosed to the reader','narrative-commentary',[],
      'The narrator identifies both supplied items as brittle counterfeits. Arthur has not learned that fact through this disclosure; the real pair remains with Accolon.'),
  ]},
  {book:4,chapter:9,scenes:[
    scene('The mounted encounter in the field','damas-battle-field',[
      ['arthur','Collides with the opposing champion and falls with his horse.','both horse and man went to the earth'],
      ['accolon','Jousts with Arthur and is brought down in the collision.','either smote other'],
    ],'Neither recognizes the other yet. Neither mount is explicitly killed by this fall.'),
    scene('The swords drawn','damas-battle-field',[
      ['arthur','Rises and draws the counterfeit sword.','they started up both'],
      ['accolon','Rises and draws genuine Excalibur.','pulled out their swords'],
    ],'Keep the two objects separate despite matching appearances.'),
    scene('Nimue comes to the field','damas-battle-field',[
      ['nimue','Arrives knowing Morgan’s plan and intending to save Arthur.','she came to save his life'],
    ],'The narrator identifies her by Merlin’s imprisonment. Merlin and Morgan do not physically accompany her.'),
    scene('The unequal blades','damas-battle-field',[
      ['arthur','Bleeds heavily while the false sword fails to cut effectively.','Arthur’s sword bit not like Accolon’s sword'],
      ['accolon','Wounds Arthur repeatedly with Excalibur.','every stroke that Accolon gave'],
    ],'Nimue watches the ongoing duel. Arthur has not yet recovered his blade or the protective scabbard.'),
    scene('Arthur suspects the substitution','damas-battle-field',[
      ['arthur','Suspects his sword has been replaced and recognizes Excalibur’s action against him.','he deemed treason that his sword was changed'],
      ['accolon','Continues drawing Arthur’s blood with the genuine sword.','he drew blood on Arthur'],
    ],'Arthur’s suspicion develops here; it must not be inserted into his earlier trusting acceptance.'),
    scene('Arthur’s stroke on the helm','damas-battle-field',[
      ['accolon','Warns Arthur to defend himself.','keep thee well from me'],
      ['arthur','Answers with a helm blow that nearly fells Accolon.','made him to stoop'],
    ],'The blow is forceful but does not yet produce the later bleeding head injury.'),
    scene('Accolon returns with Excalibur','damas-battle-field',[
      ['accolon','Withdraws then strikes Arthur nearly to the ground.','came on with Excalibur on high'],
      ['arthur','Nearly falls under the genuine sword’s blow.','he fell nigh to the earth'],
    ],'Near falling is not a completed collapse or death.'),
    scene('Arthur’s failing strength','damas-battle-field',[
      ['arthur','Grows feeble from blood loss but maintains his defence.','Sir Arthur was passing feeble'],
      ['accolon','Remains unbled and confident in Excalibur.','lost not a dele of blood'],
    ],'The protective scabbard explains unequal bleeding. The source later reports Accolon dying of blood loss after the scabbard is removed and his head is struck.'),
    scene('The onlookers and the brothers','damas-battle-field',[
      ['damas','Refuses reconciliation with his brother while the duel continues.','the two brethren would not accord'],
      ['ontzlake','Maintains the quarrel despite the spectators’ pity for Arthur.','two brethren'],
    ],'Both brothers are now explicitly among the onlookers. They are not the duellists; Arthur and Accolon continue fighting.'),
    scene('The refused rest','damas-battle-field',[
      ['arthur','Tries to rest, then strikes Accolon’s helm when pressed.','withdrew him a little for to rest'],
      ['accolon','Refuses Arthur time to recover and renews his attack.','It is no time'],
    ],'No interval of healing occurs; Arthur remains weakened by the same continuous blood loss.'),
    scene('The counterfeit blade breaks','damas-battle-field',[
      ['arthur','Has the false blade break at the cross and retains only the hilt.','Arthur’s sword brast at the cross'],
    ],'The broken object is the counterfeit, not genuine Excalibur. The blade falls in bloody grass; no invisible repair occurs.'),
    scene('Arthur holds his shield and hilt','damas-battle-field',[
      ['arthur','Keeps his shield up and holds his ground despite fear.','held up his shield and lost no ground'],
    ],'Accolon remains his armed opponent and Nimue remains watching; Arthur’s hilt is still available for the following pommel blow.'),
  ]},
  {book:4,chapter:10,scenes:[
    scene('Accolon calls for surrender','damas-battle-field',[
      ['accolon','Demands that the wounded, weaponless Arthur yield as defeated.','yield thee to me as recreant'],
      ['arthur','Refuses surrender because of his sworn commitment.','I had lever to die with honour'],
    ],'Accolon still does not recognize Arthur. The hundred possible deaths are rhetorical, not repeated actual deaths.'),
    scene('Arthur answers with shield and pommel','damas-battle-field',[
      ['accolon','Strikes Arthur nearly down again.','gave him such a stroke'],
      ['arthur','Presses in with his shield and strikes Accolon with the retained pommel.','pommel in his hand'],
    ],'The hilt survives the false blade’s break. No new complete sword has appeared in Arthur’s hand yet.'),
    scene('Nimue takes pity','damas-battle-field',[
      ['nimue','Pities Arthur and resolves to prevent the treacherous destruction.','she had great pity'],
    ],'This is the spectator’s response during the same duel; Merlin remains confined elsewhere.'),
    scene('Excalibur falls from Accolon’s hand','damas-battle-field',[
      ['nimue','Enchants the next exchange so Excalibur falls.','by the damosel’s enchantment'],
      ['accolon','Loses his grasp of Excalibur at his next stroke.','fell out of Accolon’s hand'],
    ],'The sword lies on the ground briefly; it does not pass directly to Nimue’s inventory.'),
    scene('Arthur regains Excalibur','damas-battle-field',[
      ['arthur','Seizes and positively recognizes his genuine sword.','gat it in his hand'],
    ],'This is the recovered blade. Arthur’s certainty now supersedes his earlier suspicion, while the scabbard is still on Accolon.'),
    scene('The scabbard pulled away and thrown','damas-battle-field',[
      ['arthur','Pulls the true scabbard from Accolon and throws it away.','pulled the scabbard from him'],
      ['accolon','Loses the protective scabbard from his side.','hanging by his side'],
    ],'The scabbard leaves Accolon and lands somewhere in the field. Arthur later reports having it, but the intervening pickup is not narrated; preserve that gap.'),
    scene('Arthur confronts Accolon with Excalibur','damas-battle-field',[
      ['arthur','Threatens retaliation with the recovered sword.','with this sword'],
    ],'Accolon is the addressed opponent; a threat is not a completed killing.'),
    scene('Accolon brought to the ground','damas-battle-field',[
      ['arthur','Pulls Accolon down, removes his helm and strikes his head.','rushed off his helm'],
      ['accolon','Bleeds from ears, nose and mouth after the head blow.','blood came out at his ears'],
    ],'The scabbard’s removal precedes this bleeding. Accolon remains alive for the confession.'),
    scene('Accolon’s answer on the ground','damas-battle-field',[
      ['arthur','Threatens to kill the fallen opponent.','Now will I slay thee'],
      ['accolon','Accepts possible death but refuses to speak a surrender.','never yield me with my mouth'],
    ],'His response is not yet the later plea to his recognized lord. Do not end his life at the threat.'),
    scene('Arthur asks his opponent’s identity','damas-battle-field',[
      ['arthur','Thinks he recognizes the opponent and demands his identity.','thought he should have seen this knight'],
      ['accolon','Names himself as Accolon of Gaul of Arthur’s court.','my name is Accolon of Gaul'],
    ],'Arthur learns or confirms the identity now; Accolon has not yet learned his opponent is Arthur.'),
    scene('Arthur asks about the sword','damas-battle-field',[
      ['arthur','Recalls Morgan and the enchanted ship and asks who supplied the sword.','who gave you this sword'],
    ],'Morgan’s role is becoming Arthur’s suspicion and recollection. She is not physically present for the questioning.'),
  ]},
  {book:4,chapter:11,scenes:[
    scene('Accolon’s account of the sword','damas-battle-field',[
      ['accolon','Says Morgan sent the sword yesterday to enable Arthur’s murder.','sent it me yesterday by a dwarf'],
      ['arthur','Hears the confession while still concealing his name.','It may well be, said the king'],
    ],'Accolon also says it was in his keeping most of a twelvemonth. Preserve that statement alongside yesterday’s delivery rather than fabricate a custody route.'),
    scene('Morgan’s purpose confessed','damas-battle-field',[
      ['accolon','Confesses the lovers’ design to kill Arthur and Uriens and rule together.','she would slay her husband King Uriens'],
    ],'Morgan and Uriens are absent subjects. The plan is not a successful regicide, and Accolon’s certainty of dying is not his death yet.'),
    scene('Arthur answers the confession','damas-battle-field',[
      ['arthur','Rebukes Accolon for the proposed destruction of his lord.','great damage to have destroyed your lord'],
      ['accolon','Confirms the truth and asks his opponent’s identity.','tell me of whence ye are'],
    ],'Recognition is still asymmetric until Arthur’s answer.'),
    scene('Arthur identifies himself','damas-battle-field',[
      ['arthur','Reveals himself to Accolon as King Arthur.','I am King Arthur'],
    ],'Accolon learns the opponent’s true identity at this precise disclosure.'),
    scene('Accolon asks his lord’s mercy','damas-battle-field',[
      ['accolon','Begs Arthur’s mercy and says he did not recognize him.','have mercy on me, for I knew not you'],
    ],'This plea follows recognition and differs from his earlier refusal to yield.'),
    scene('Arthur grants mercy','damas-battle-field',[
      ['arthur','Grants mercy while calling Accolon a traitor and blaming Morgan’s craft.','mercy shalt thou have'],
    ],'Mercy is not healing. Arthur’s vow of revenge remains future intention; Morgan is absent.'),
    scene('The keepers called forward','damas-battle-field',[
      ['arthur','Calls the field keepers and explains the unrecognized combat.','called the keepers of the field'],
    ],'The appointed keepers approach; they are not newly generated knights. Arthur says mutual recognition would have prevented the fight.'),
    scene('The royal identity proclaimed','damas-battle-field',[
      ['accolon','Publicly identifies the wounded victor as their liege Arthur.','it is himself King Arthur'],
    ],'The gathered people learn the identity now. Public revelation follows the private exchange rather than preceding it.'),
  ]},
  {book:4,chapter:12,scenes:[
    scene('The people ask Arthur’s mercy','damas-battle-field',[
      ['arthur','Grants mercy to the kneeling people and comments on the misadventure.','Mercy shall ye have'],
    ],'The community’s kneeling response does not include absent Morgan or Uriens.'),
    scene('The brothers’ settlement','damas-battle-field',[
      ['arthur','Awards Ontzlake the manor held of Damas for an annual palfrey.','give unto your brother all the whole manor'],
      ['damas','Receives Arthur’s judgement against his conduct and land claim.','As to thee, Sir Damas'],
      ['ontzlake','Is named beneficiary of the manor settlement.','Sir Ontzlake hold the manor'],
    ],'This is a legal settlement, not Damas’s death or an immediate yearly horse delivery.'),
    scene('The prisoners’ restitution ordered','damas-battle-field',[
      ['arthur','Orders Damas to cease imprisoning errants and restore the twenty men’s harness.','restore these twenty knights'],
      ['damas','Is threatened with death for future breaches of the order.','upon pain of death'],
    ],'Restitution is ordered, not individually witnessed. The twenty men were already released into the hall in IV.7.'),
    scene('Arthur’s charge to Ontzlake','damas-battle-field',[
      ['arthur','Invites Ontzlake to court and promises advancement for worthy deeds.','ye come unto me and my court'],
      ['ontzlake','Receives a future summons and offer of service.','as to you'],
    ],'The promise does not immediately seat Ontzlake at the Round Table.'),
    scene('Ontzlake explains his wounds','damas-battle-field',[
      ['ontzlake','Accepts service and explains the recent thigh wounds that prevented his duel.','through both my thighs'],
      ['arthur','Explains that his own stolen sword caused his present injuries.','mine own sword'],
    ],'The older spear wound is a report, not a new attack. Neither man is fully healed by this conversation.'),
    scene('The abbey proposed for rest','damas-battle-field',[
      ['arthur','Asks the distance to Camelot and seeks a place to recover.','how far am I from Camelot?'],
      ['ontzlake','Suggests a nuns’ abbey three miles away.','a rich abbey'],
    ],'Camelot is two days away. The nearby abbey of Arthur’s elders differs from his newly founded Humber abbey.'),
    scene('The ride to the nuns’ abbey','nuns-abbey-route',[
      ['arthur','Leaves on horseback for rest at the abbey.','mounted upon horseback'],
      ['accolon','Accompanies Arthur while still badly wounded.','Sir Accolon with him'],
    ],'Ontzlake is not explicitly in this travelling pair. The horses are the newer supplied mounts, not their dead hunt horses.'),
    scene('The leeches examine both knights','arthur-recovery-nuns-abbey',[
      ['arthur','Has leeches examine both wounded men at the abbey.','search his wounds and Accolon’s both'],
      ['accolon','Is examined by the summoned healers.','Accolon’s both'],
    ],'The leeches are unnamed medical attendants. Examination is not proof that both recover.'),
    scene('Accolon’s death at the abbey','arthur-recovery-nuns-abbey',[
      ['accolon','Dies within four days from blood loss.','Sir Accolon died within four days'],
      ['arthur','Is well recovered during the abbey stay.','King Arthur was well recovered'],
    ],'Accolon’s death is now explicit, after mercy and treatment; it is not a battle execution.'),
    scene('The horse-bier entrusted to six knights','arthur-recovery-nuns-abbey',[
      ['arthur','Orders six knights to carry Accolon’s body to Morgan with a message.','with six knights unto Camelot'],
      ['accolon','His dead body is placed on a horse-bier for transport.','send him on an horse-bier'],
    ],'Arthur says he has sword and scabbard; the scabbard’s pickup after its battlefield throw was not narrated. Do not invent a named retriever.'),
    scene('The escort leaves for Camelot','accolon-funeral-route',[
      ['accolon','His corpse is taken toward Camelot by the six-knight escort.','they departed with the body'],
    ],'Arthur remains at the abbey. The corpse’s arrival and Morgan’s learning of it occur later.'),
  ]},
  {book:4,chapter:13,scenes:[
    scene('Morgan’s mistaken belief','morgan-camelot',[
      ['morgan','Believes Arthur has died while his duel and recovery unfold elsewhere.','had weened King Arthur had been dead'],
    ],'This returns to a concurrent action. Her belief is false; do not set Arthur dead or turn his recovery into resurrection.'),
    scene('Uriens asleep','camelot-uriens-bedchamber',[
      ['morgan','Finds Uriens asleep and sees an opportunity.','she espied King Uriens'],
      ['uriens','Sleeps unaware of the planned attack.','lay in his bed sleeping'],
    ],'This is the living husband she plans to kill, not a corpse or a willing conspirator.'),
    scene('Morgan orders the sword fetched','camelot-uriens-bedchamber',[
      ['morgan','Orders a confidante to fetch Uriens’s sword for his murder.','fetch me my lord’s sword'],
      ['morgan-uriens-maiden','Warns Morgan she cannot escape if she kills her husband.','O madam, said the damosel'],
    ],'The requested weapon is Uriens’s sword, separate from both Excaliburs and both scabbards. Uriens remains asleep.'),
    scene('The maiden wakes Uwaine','camelot-uwaine-bedchamber',[
      ['morgan-uriens-maiden','Wakes Uwaine and warns him of his mother’s plan.','awaked him'],
      ['uwaine-morgan-son','Rises to intervene and tells the maiden to continue her errand.','let me deal'],
    ],'This is Morgan and Uriens’s son, distinct from Uwaine les Avoutres. He was asleep in another chamber, not secretly assisting the murder.'),
    scene('Uriens’s sword delivered to Morgan','camelot-uriens-bedchamber',[
      ['morgan-uriens-maiden','Brings the sword with trembling hands.','brought Morgan the sword'],
      ['morgan','Draws the sword and goes to the sleeping man’s bedside.','pulled it out'],
      ['uriens','Lies vulnerable while Morgan chooses where to strike.','the bed’s side'],
    ],'The weapon is delivered and drawn, but no wound is inflicted.'),
    scene('Uwaine catches his mother’s hand','camelot-uriens-bedchamber',[
      ['morgan','Raises the sword but is stopped before striking.','she lifted up the sword'],
      ['uwaine-morgan-son','Seizes Morgan’s hand and condemns the attempt.','caught her by the hand'],
    ],'Uriens survives unstruck. Uwaine’s references to devilhood are angry speech, not a new literal transformation or proof of Merlin’s parentage.'),
    scene('Morgan asks Uwaine for secrecy','camelot-uriens-bedchamber',[
      ['morgan','Begs forgiveness and asks her son to conceal the attempt.','discover me not'],
    ],'Uwaine is the addressee; her claim of temptation belongs to her plea. Do not tell Uriens or Arthur that the attempt has been confessed to them.'),
    scene('Uwaine’s condition','camelot-uriens-bedchamber',[
      ['uwaine-morgan-son','Forgives Morgan on condition that she never attempts such deeds again.','On this covenant'],
      ['morgan','Gives the required assurance.','I make you assurance'],
    ],'The promise does not guarantee future conduct. The source does not state that Uriens wakes or learns what happened.'),
  ]},
  {book:4,chapter:14,scenes:[
    scene('Tidings of Accolon at Camelot','camelot-morgan',[
      ['morgan','Learns Accolon is dead and conceals her grief while fearing Arthur’s return.','outward she kept her countenance'],
    ],'Accolon’s body is reported at the church, not in Morgan’s chamber. Arthur is alive at the abbey and has recovered his sword.'),
    scene('Morgan asks leave to travel','camelot-queen',[
      ['morgan','Asks leave to travel and refuses to wait for Arthur.','asked her leave to ride'],
      ['guenever','Suggests waiting, then permits Morgan to depart.','ye may depart when ye will'],
    ],'Guenever grants travel, not endorsement of the hidden theft or knowledge of Morgan’s murder attempt.'),
    scene('The ride to the abbey','morgan-abbey-route',[
      ['morgan','Leaves before dawn and rides through the day and much of the night.','rode all that day'],
    ],'Keep the travel duration without forcing a precise modern route.'),
    scene('Morgan asks after Arthur','arthur-recovery-nuns-abbey',[
      ['morgan','Reaches the abbey next noon and asks where Arthur is.','on the morn by noon'],
    ],'Attendants report Arthur asleep after three nights of little rest. Arthur is not awake to receive her.'),
    scene('The order not to wake Arthur','arthur-recovery-nuns-abbey',[
      ['morgan','Forbids the attendants to wake Arthur and plans to steal Excalibur.','none of you awake him'],
    ],'An intended sword theft is not a completed custody change.'),
    scene('Arthur asleep with Excalibur','arthur-abbey-bedchamber',[
      ['morgan','Finds Arthur holding the bare sword and fears waking him.','she might not come by the sword'],
      ['arthur','Sleeps with Excalibur drawn in his right hand.','Excalibur in his right hand naked'],
    ],'Morgan cannot take the sword. The scabbard remains separately accessible.'),
    scene('The scabbard carried away','morgan-abbey-departure',[
      ['morgan','Steals the genuine scabbard and rides away.','she took the scabbard'],
    ],'Only the true scabbard leaves Arthur. Excalibur remains in his hand; do not mark both objects stolen.'),
    scene('Arthur hears who visited','arthur-abbey-bedchamber',[
      ['arthur','Wakes, misses the scabbard and learns Morgan took it beneath her mantle.','When the king awoke'],
    ],'The attendants explain their obedience to Morgan. Their report is not Morgan still standing in the bedroom.'),
    scene('The pursuit prepared','arthur-recovery-nuns-abbey',[
      ['arthur','Orders the best available horse and summons Ontzlake to ride armed with him.','bid Sir Ontzlake arm him'],
    ],'Ontzlake is summoned, not yet present merely from this command. Both men receive fresh pursuit mounts.'),
    scene('The cowherd at the cross','morgan-pursuit-cross',[
      ['arthur','Rides with Ontzlake and asks after a passing lady.','the king and Ontzlake were well armed'],
      ['ontzlake','Joins the mounted pursuit and inquiry.','rode after this lady'],
      ['morgan-pursuit-cowherd','Reports a lady with forty horses heading into the forest.','a lady riding with a forty horses'],
    ],'This unnamed cowherd is not Tor’s father Aries. Forty horses does not establish forty individually named knights or their exact number of riders.'),
    scene('Morgan sighted in the forest','morgan-pursuit-forest',[
      ['arthur','Spots Morgan and quickens the chase.','Arthur had a sight of Morgan le Fay'],
      ['morgan','Is seen riding ahead of Arthur.','Morgan le Fay'],
    ],'Ontzlake continues the two-man pursuit. Visual contact is not a physical capture or conversation.'),
    scene('The chase toward the plain','morgan-pursuit-plain',[
      ['morgan','Sees Arthur following and rides faster out to a plain.','she rode a greater pace'],
    ],'Her accompanying party moves with her; the pursuers remain behind.'),
    scene('The lake beside the plain','morgan-scabbard-lake',[
      ['morgan','Turns toward a lake and declares Arthur shall not recover the scabbard.','my brother shall not have this scabbard'],
    ],'This lake is not identified as the first Lady of the Lake’s water or any modern named lake.'),
    scene('The scabbard sinks','morgan-scabbard-lake',[
      ['morgan','Has the scabbard thrown into deep water where it sinks.','it sank'],
    ],'The true scabbard is lost underwater. The text’s causative wording does not identify a particular thrower; do not assign a named subordinate.'),
    scene('The valley of stones','morgan-stone-valley',[
      ['morgan','Rides into a valley filled with great stones.','rode into a valley'],
    ],'The scabbard stays in the lake; it does not travel into the valley with her.'),
    scene('The party’s stone forms','morgan-stone-valley',[
      ['morgan','Enchants herself and her mounted party into stone forms as the chase closes.','by enchantment unto a great marble stone'],
    ],'This is a reversible magical disguise, not their actual death. Preserve the text’s singular and collective phrasing without inventing an architectural layout.'),
    scene('Arthur sees the stone figures','morgan-stone-valley',[
      ['arthur','Recognizes the stone likenesses and mistakes the event for divine vengeance.','vengeance of God'],
      ['ontzlake','Reaches the figures with Arthur.','Sir Arthur and Sir Ontzlake'],
    ],'Morgan is physically concealed in stone form with her party. Arthur’s interpretation is mistaken and does not make her permanently petrified.'),
    scene('The fruitless search and return','arthur-recovery-nuns-abbey',[
      ['arthur','Fails to find the scabbard and returns to the abbey.','he returned to the abbey'],
    ],'Ontzlake’s continued return needs final travel review; no scabbard recovery occurs.'),
    scene('Morgan restores the party’s forms','morgan-stone-valley',[
      ['morgan','Restores herself and her followers after Arthur leaves.','turned all into the likeliness'],
    ],'Her party can depart again. Arthur is absent and does not witness the reversal.'),
  ]},
  {book:4,chapter:15,scenes:[
    scene('The companions discuss Arthur’s passing','morgan-stone-valley',[
      ['morgan','Asks her knights whether they saw Arthur.','Saw ye Arthur, my brother?'],
    ],'The knights answer about the earlier encounter. Arthur is gone; their inability to move belonged to the enchantment.'),
    scene('The bound knight on the horse','manassen-fountain-approach',[
      ['morgan','Meets a knight taking a bound and blindfolded captive to drown him.','What will ye do with that knight?'],
      ['manassen-captor','Leads the captive and announces an intended drowning.','I will drown him'],
      ['manassen','Is carried bound hand and foot and blindfolded.','bound hand and foot, blindfold'],
    ],'The captive is still unnamed. Intended drowning is not his death.'),
    scene('The captor’s accusation','manassen-fountain-approach',[
      ['manassen-captor','Accuses the captive of being with his wife and threatens her death too.','I found him with my wife'],
      ['morgan','Calls the proposed killing a pity.','That were pity'],
    ],'The wife is an absent subject and her alleged infidelity remains disputed; neither her presence nor death is shown.'),
    scene('The captive denies the charge','manassen-fountain-approach',[
      ['morgan','Asks the captive whether the accusation is true.','is it truth'],
      ['manassen','Denies the captor’s claim.','he saith not right on me'],
    ],'The source preserves accusation and denial without independently resolving them.'),
    scene('Manassen names himself','manassen-fountain-approach',[
      ['manassen','Names himself as Arthur’s knight and Accolon’s cousin.','my name is Manassen'],
      ['morgan','Promises release for Accolon’s sake and reversal of the captivity.','for the love of him ye shall be delivered'],
    ],'His identity and kinship are disclosed now. Morgan’s motive is love of Accolon, not reconciliation with Arthur.'),
    scene('The bindings exchanged','manassen-fountain-approach',[
      ['manassen','Is freed from his bindings.','Manassen was loosed'],
      ['manassen-captor','Is bound in the former captive’s place.','the other knight bound'],
    ],'The reversal is completed, but neither man has yet drowned.'),
    scene('The harness and horse taken','manassen-fountain-approach',[
      ['manassen','Takes the other knight’s armour and mounts with him captive before him.','armed himself in his harness'],
      ['manassen-captor','Loses his armour and is carried captive on the horse.','the knight afore him'],
    ],'This is a concrete armour and mount transfer, not a new suit generated for Manassen.'),
    scene('The captor drowned','manassen-fountain',[
      ['manassen','Throws the captive into the fountain and drowns him.','threw him into the fountain'],
      ['manassen-captor','Is drowned by the man he had intended to kill.','drowned him'],
    ],'The violent reprisal is explicit. The earlier wife is not shown sharing the threatened fate.'),
    scene('Morgan’s message entrusted','morgan-manassen-meeting',[
      ['manassen','Returns to Morgan and asks for a message to Arthur.','rode unto Morgan again'],
      ['morgan','Sends Arthur an explanation and a threat of further magic.','Tell him that I rescued thee'],
    ],'Arthur is the absent addressee; he does not hear the message until Manassen reaches court.'),
    scene('Morgan in Gore','gore-morgan-fortifications',[
      ['morgan','Goes to Gore, is received richly and strengthens her towns and castles.','departed into the country of Gore'],
    ],'The fortified places are unnamed. Her expressed fear of Arthur accompanies the earlier boast rather than being silently removed.'),
    scene('Arthur returns to Camelot','camelot-court',[
      ['arthur','Returns from the abbey and recounts his adventures.','he rode unto Camelot'],
      ['guenever','Welcomes Arthur home with the barons.','found his queen'],
    ],'The court’s wish to burn Morgan is hostile speech, not a performed execution; she remains elsewhere in Gore.'),
    scene('Manassen’s report to Arthur','camelot-court',[
      ['manassen','Arrives and recounts his adventure.','came Manassen to court'],
      ['arthur','Responds with renewed intention to avenge himself on Morgan.','I shall so be avenged'],
    ],'The report carries Morgan’s message; it does not bring her physically back to Camelot.'),
    scene('The jewel-set mantle offered','camelot-court',[
      ['morgan-mantle-agent','Brings Morgan’s rich mantle and an offer to make amends.','a damosel from Morgan'],
      ['arthur','Receives the offered gift and message.','to the king'],
    ],'This courier is not automatically either earlier maiden. The mantle is a new object, not the mantle used to conceal the scabbard.'),
    scene('Arthur considers the gift','camelot-court',[
      ['arthur','Admires the mantle but says little.','it pleased him much'],
    ],'He has not put it on. His reaction does not establish awareness of its enchantment.'),
  ]},
  {book:4,chapter:16,scenes:[
    scene('Nimue’s private warning','camelot-private-counsel',[
      ['nimue','Privately warns Arthur to make the bringer try the mantle first.','put not on you this mantle'],
      ['arthur','Agrees to follow Nimue’s counsel.','it shall be done as ye counsel me'],
    ],'The first lake lady remains dead; this saving intervention belongs to Nimue. The messenger does not necessarily hear the private warning.'),
    scene('Arthur orders the mantle tried','camelot-court',[
      ['arthur','Orders Morgan’s messenger to wear the mantle before anyone else.','I will see it upon you'],
      ['morgan-mantle-agent','Objects that a king’s garment does not suit her.','It will not beseem me'],
    ],'The order is enforced despite refusal; the source does not disclose whether she knew the garment’s danger.'),
    scene('The mantle’s fatal effect','camelot-court',[
      ['arthur','Has the mantle put on the messenger.','the king made it to be put upon her'],
      ['morgan-mantle-agent','Dies and burns to coals when dressed in the mantle.','fell down dead'],
    ],'The courier is actually killed. Do not sanitize this as a harmless test, or show Arthur himself wearing it.'),
    scene('Arthur addresses Uriens','camelot-court',[
      ['arthur','Accuses Morgan’s household but excuses Uriens on Accolon’s testimony.','I hold you excused'],
      ['uriens','Hears Arthur’s suspicion and exemption.','said unto King Uriens'],
    ],'Arthur does not know from this exchange that Uwaine saved Uriens. Accolon’s testimony is recalled, not a living reappearance.'),
    scene('The suspicion of Uwaine','camelot-court',[
      ['arthur','Orders Uriens to expel Uwaine because he suspects complicity.','put him out of my court'],
    ],'The suspicion is false in light of the reader’s earlier knowledge; do not mark Uwaine a proven conspirator.'),
    scene('Uwaine expelled from court','camelot-uwaine-expulsion',[
      ['uwaine-morgan-son','Is discharged from Arthur’s court.','Sir Uwaine was discharged'],
    ],'The expulsion is now effected. It does not remove his blood relationship or prove guilt.'),
    scene('Gawaine chooses to accompany Uwaine','camelot-departure',[
      ['gawaine','Prepares to leave in solidarity with his cousin.','Whoso banisheth my cousin-germain'],
    ],'Gawaine chooses departure rather than receiving a separate explicit sentence of banishment.'),
    scene('The two cousins at the abbey','cousins-monks-abbey',[
      ['gawaine','Leaves with Uwaine and lodges at an abbey of monks.','they two departed'],
      ['uwaine-morgan-son','Shares the journey and abbey lodging with Gawaine.','there were well lodged'],
    ],'This monastery differs from Arthur’s nuns’ recovery abbey and the Humber foundation.'),
    scene('The court hears of Gawaine’s departure','camelot-court',[
      ['arthur','Learns Gawaine has left amid the court’s sorrow.','when the king wist'],
      ['gaheris','Laments the loss of two knights for the love of one.','Now, said Gaheris'],
    ],'The two travellers are absent subjects of news. Gaheris stays at court in this response.'),
    scene('The morning ride from the abbey','cousins-forest-road',[
      ['gawaine','Hears mass then rides into a forest.','they heard their masses'],
      ['uwaine-morgan-son','Continues with Gawaine after the abbey night.','they rode forth'],
    ],'The return from court news resumes the travellers’ following morning; it is not Arthur’s departure.'),
    scene('The turret and the white shield','marhaus-turret-tree',[
      ['gawaine','Sees twelve women defiling a white shield near two armed knights.','Sir Gawaine ware in a valley'],
    ],'Uwaine continues beside him. The twelve women differ from the ship’s twelve maidens; shared number is not identity evidence.'),
  ]},
  {book:4,chapter:17,scenes:[
    scene('The shield’s defacement questioned','marhaus-turret-tree',[
      ['gawaine','Questions the women and challenges their account of the shield’s owner.','I shall say you, said Sir Gawaine'],
      ['uwaine-morgan-son','Greets the women and asks about the defacement with Gawaine.','Sir Gawaine and Sir Uwaine went'],
    ],'The twelve women allege hatred of all women; that is their claim, not an established universal trait of the absent owner.'),
    scene('The owner named as Marhaus','marhaus-turret-tree',[
      ['gawaine','Asks the owner’s name and refuses to watch further defacement.','I will abide no longer'],
      ['uwaine-morgan-son','Recognizes the name and recalls Marhaus’s prowess at an earlier joust.','I know him well'],
    ],'Marhaus is named as the king of Ireland’s son but has not arrived yet. The previous joust is a recollection.'),
    scene('The cousins stand apart','marhaus-turret-outskirts',[
      ['gawaine','Withdraws a short distance with Uwaine.','departed a little from them'],
      ['uwaine-morgan-son','Stands apart with Gawaine.','Sir Uwaine and Gawaine departed'],
    ],'The cousins remain observers near the turret rather than leave the episode.'),
    scene('Marhaus approaches','marhaus-turret-approach',[
      ['marhaus','Rides toward the turret on a great horse.','Sir Marhaus came riding'],
    ],'The cousins see him approach. The dirty white shield still hangs on the tree.'),
    scene('The women retreat to the turret','marhaus-turret',[],
      'All twelve women flee into the turret, some falling on the way. They are not reported dead or transformed.'),
    scene('The first tower knight','marhaus-turret-combat',[
      ['marhaus','Kills the first challenger in a mounted encounter.','Marhaus smote him so hard'],
      ['marhaus-first-tower-knight','Breaks his spear then dies with a broken neck; his horse’s back also breaks.','brake his neck and the horse’s back'],
    ],'The first knight and mount are distinct from the second pair. Gawaine and Uwaine witness from nearby.'),
    scene('The second tower knight','marhaus-turret-combat',[
      ['marhaus','Overthrows the second tower knight fatally.','soon smitten down'],
      ['marhaus-second-tower-knight','Falls dead with his horse.','horse and man, stark dead'],
    ],'Both tower challengers are now dead; neither is one of the cousins.'),
  ]},
  {book:4,chapter:18,scenes:[
    scene('The white shield taken from the tree','marhaus-turret-tree',[
      ['marhaus','Takes the defiled white shield for its giver’s sake and hangs his other shield in its place.','hang mine where thou wast'],
    ],'Two shields are involved in the exchange. The unnamed giving lady is absent; the white shield is not discarded.'),
    scene('Marhaus offers an encounter','marhaus-turret-outskirts',[
      ['marhaus','Asks the cousins’ purpose and offers an encounter before taking his range.','fetch his range'],
      ['gawaine','Says they seek adventures from Arthur’s court.','They answered him'],
      ['uwaine-morgan-son','Shares the answer about their journey.','they came from King Arthur’s court'],
    ],'Marhaus moves to prepare a joust, not to depart permanently.'),
    scene('The cousins consider the challenge','marhaus-turret-outskirts',[
      ['uwaine-morgan-son','Warns against the match but volunteers to try first.','I will assay him afore you'],
      ['gawaine','Insists they should test the challenger.','it were shame to us'],
    ],'Their private choice is made before either falls; Uwaine calls himself weaker, not unknighted.'),
    scene('Uwaine’s course','marhaus-turret-combat',[
      ['uwaine-morgan-son','Breaks his spear, is thrown down and suffers a left-side wound.','hurt Sir Uwaine on the left side'],
      ['marhaus','Unhorses Uwaine and his mount.','horse and man he bare to the earth'],
    ],'The fall does not explicitly kill the horse. Uwaine remains alive to recover with the party.'),
    scene('Gawaine’s course','marhaus-turret-combat',[
      ['gawaine','Breaks his spear and falls with his horse.','Sir Gawaine and his horse rushed down'],
      ['marhaus','Unhorses Gawaine with an unbroken spear.','Sir Marhaus’s spear held'],
    ],'Gawaine’s horse is not explicitly killed; subsequent riding does not require inventing a replacement.'),
    scene('Gawaine challenges on foot','marhaus-turret-combat',[
      ['gawaine','Rises, draws and demands an equal fight on foot.','alight on foot'],
      ['marhaus','Acknowledges the courtesy of equal footing.','ye teach me courtesy'],
    ],'The threatened horse killing is not carried out.'),
    scene('Marhaus dismounts at the tree','marhaus-turret-combat',[
      ['marhaus','Leaves spear and horse at a tree and begins sword combat.','tied his horse to a tree'],
      ['gawaine','Fights on foot until both men are wounded.','wounded either other'],
    ],'The tied horse remains available after reconciliation. Uwaine stays wounded nearby.'),
    scene('Gawaine’s morning strength','marhaus-turret-combat',[
      ['gawaine','Gains threefold strength between nine and noon.','thrice his might was increased'],
      ['marhaus','Notices the increasing strength during the bloody duel.','had great wonder'],
    ],'This is the source’s supernatural daily strength pattern, not a permanent power increase.'),
    scene('The strength ebbs toward evensong','marhaus-turret-combat',[
      ['gawaine','Grows very faint after noon toward evensong.','strength feebled'],
      ['marhaus','Gains the advantage as Gawaine weakens.','bigger and bigger'],
    ],'The duel continues through the day. Gawaine’s decline is not a new death or a second person replacing him.'),
    scene('Marhaus offers peace','marhaus-turret-combat',[
      ['marhaus','Offers peace because their quarrel is slight and Gawaine is exhausted.','our quarrels are not great'],
      ['gawaine','Welcomes the proposed end to combat.','ye say the word'],
    ],'Neither yields as a prisoner or is killed.'),
    scene('The knights’ reconciliation','marhaus-turret-combat',[
      ['marhaus','Unhelms, embraces the reconciliation and offers lodging.','lodge with him that night'],
      ['gawaine','Swears brotherly love with his former opponent.','love other as brethren'],
    ],'The kiss and oath establish friendship; they do not erase the wounds awaiting treatment.'),
    scene('The ride to Marhaus’s house','marhaus-priory-road',[
      ['gawaine','Asks about the claim that Marhaus hates women.','I have marvel'],
      ['marhaus','Rejects the general accusation and explains his quarrel with the turret women.','they name me wrongfully'],
    ],'His claim that some women enchant knights is his explanation. Do not apply it as a proven trait of every woman or automatically merge the turret group with ship attendants.'),
    scene('The narrator’s comparison','narrative-commentary',[],
      'A comparative list names six knights who bettered Gawaine. They are absent examples, not arrivals or a tournament at this point.'),
    scene('The little priory','marhaus-priory',[
      ['marhaus','Receives his companions at his priory dwelling and is treated.','all three hurt'],
      ['gawaine','Is unarmed and has his injuries examined.','looked to their hurts'],
      ['uwaine-morgan-son','Receives lodging and care with the other two.','all three good lodging'],
    ],'Unnamed women attend the wounded men. The threefold statement confirms Uwaine’s continued travel after his fall.'),
    scene('The week of recovery','marhaus-priory',[
      ['marhaus','Rests with the party for a week before departure.','sojourned there a se’nnight'],
      ['gawaine','Is eased of his wounds during the week.','well eased of their wounds'],
      ['uwaine-morgan-son','Recovers enough to continue the journey.','at the last departed'],
    ],'The source says eased, not a named surgical procedure or precise permanent disability.'),
    scene('Seven days through the forest','arroy-approach-road',[
      ['marhaus','Offers to guide the cousins through the forest.','I will bring you through the forest'],
      ['gawaine','Travels seven days with the guide.','rode day by day'],
      ['uwaine-morgan-son','Continues with the travelling trio.','a seven days'],
    ],'The week of travel follows the week of recovery; do not collapse the two intervals.'),
    scene('The forest of Arroy','arroy-forest',[
      ['marhaus','Names the country of adventures as the party reaches Arroy.','said Sir Marhaus'],
    ],'The cousins continue the journey. The boast about every knight finding adventures is speech, not a scene-by-scene universal rule.'),
    scene('The three guides at the fountain','arroy-fountain',[
      ['marhaus','Reaches the fountain and greets the three guides with his companions.','either saluted other'],
      ['gawaine','Arrives at the fountain with the others.','then they rode to them'],
      ['uwaine-morgan-son','Joins the meeting in the stony valley.','they rode'],
      ['arroy-elder-guide','Sits at the fountain aged sixty or more with a gold garland and white hair.','three score winter of age or more'],
      ['arroy-middle-guide','Is the thirty-year-old guide wearing a gold circlet.','thirty winter of age'],
      ['arroy-young-guide','Is the fifteen-year-old guide wearing a flower garland.','fifteen year of age'],
    ],'Three guides are distinct by the source’s descriptions. None is given a personal name.'),
    scene('The guides’ proposal','arroy-fountain',[
      ['marhaus','Accepts the guides’ proposal for separate adventures and an anniversary meeting.','This is well said'],
    ],'All six remain in the conversation. The guides offer three roads and a meeting a year hence; neither selection nor departure has happened yet.'),
  ]},
  {book:4,chapter:19,scenes:[
    scene('The guides chosen','arroy-fountain',[
      ['uwaine-morgan-son','Chooses the eldest guide for her experience.','I will have the eldest damosel'],
      ['marhaus','Chooses the thirty-year-old guide.','thirty winter age'],
      ['gawaine','Accepts the youngest guide.','ye have left me the youngest'],
    ],'All three guides are present as the chosen companions; the choices do not establish romantic consent or sexual activity.'),
    scene('The three highways','arroy-three-ways',[],
      'Each guide leads her knight by the bridle to the three roads. All six make the conditional anniversary rendezvous oath; no one is guaranteed to survive by the promise.'),
    scene('The three parties separate','arroy-diverging-roads',[
      ['uwaine-morgan-son','Rides west with the eldest guide behind him.','way that lay west'],
      ['marhaus','Rides south with the middle guide behind him.','way that lay south'],
      ['gawaine','Rides north with the youngest guide behind him.','way that lay north'],
    ],'The three parties now have divergent endpoints. A single shared map marker would falsely keep them together.'),
    scene('Gawaine’s northern way','gawaine-first-manor',[
      ['gawaine','Reaches an older householder and asks about adventures.','Sir Gawaine asked the knight'],
      ['gawaine-first-old-host','Offers to show Gawaine an adventure the next morning.','said the old knight'],
    ],'The young guide accompanies Gawaine; this old host is not yet the later fighting host Carados.'),
    scene('The cross in the launde','pelleas-launde-cross',[
      ['gawaine','Rides out next morning with his host to a cross.','on the morn they rode'],
      ['gawaine-first-old-host','Shows Gawaine the forest clearing.','they found a cross'],
    ],'The guide remains in this party, as confirmed by her next-chapter intervention.'),
    scene('The sorrowful knight passes','pelleas-launde-cross',[
      ['pelleas','Passes in sorrow and exchanges greetings with Gawaine.','sorrow and shame cometh to me'],
      ['gawaine','Returns the sorrowful knight’s greeting.','said Sir Gawaine, gramercy'],
    ],'Pelleas remains unnamed at this initial sighting. His distress is not proof of physical injury or defeat.'),
  ]},
  {book:4,chapter:20,scenes:[
    scene('The ten knights across the launde','pelleas-launde',[
      ['pelleas','Moves to one side of the clearing facing ten waiting knights.','he passed unto the one side'],
      ['gawaine','Watches the ten prepare against the lone knight.','saw Sir Gawaine ten knights'],
    ],'The host and young guide remain at the cross; the ten form a separate hostile group.'),
    scene('The solitary knight’s encounters','pelleas-launde',[
      ['pelleas','Unhorses all ten with a single spear.','all he did with one spear'],
    ],'Unhorsing does not mean killing; the ten survive to bind him.'),
    scene('The willing captive','pelleas-launde',[
      ['pelleas','Allows himself to be pulled down, bound and carried under his horse.','suffered them to pull him down'],
      ['gawaine','Observes the deliberate lack of resistance.','he maketh no resistance'],
      ['gawaine-first-old-host','Confirms that the ten could not overpower him if he resisted.','said his host'],
    ],'The apparent capture is voluntary submission, not proof he has lost all fighting power.'),
    scene('The guide asks Gawaine to help','pelleas-launde-cross',[
      ['arroy-young-guide','Urges Gawaine to rescue the captive and questions his willingness.','ye have no lust to help him'],
      ['gawaine','Says the captive seems unwilling to accept help.','it seemeth he will have no help'],
    ],'Pelleas is being led away; the pair’s discussion does not free him.'),
    scene('The knight and dwarf','pelleas-launde',[
      ['lady-dispute-knight','Appears armed except for his head.','a knight on the other side'],
      ['lady-dispute-dwarf','Arrives mounted and asks after the expected lady.','Where is the lady'],
    ],'This dwarf is distinct from Tor’s guide and Morgan’s messenger. No names or previous allegiance are supplied.'),
    scene('The woman joins the dispute','pelleas-launde',[
      ['disputed-lady','Comes from the wood while both men claim her.','she came forth out of the wood'],
      ['lady-dispute-knight','Insists he should have the lady.','the knight said he would have her'],
      ['lady-dispute-dwarf','Makes the competing claim.','the dwarf said he would have her'],
    ],'She is distinct from Gawaine’s young guide. The men’s claims are not her choice yet.'),
    scene('The appeal to Gawaine','pelleas-launde-cross',[
      ['lady-dispute-dwarf','Proposes Gawaine’s arbitration.','let us put it both upon him'],
      ['lady-dispute-knight','Agrees to take the dispute to Gawaine.','I will well, said the knight'],
      ['disputed-lady','Goes with the two men to the cross.','they went all three'],
      ['gawaine','Asks whether both will accept his decision.','will ye put the matter in my hand?'],
    ],'The three move together to Gawaine; no winner has been imposed.'),
    scene('The woman’s choice','pelleas-launde-cross',[
      ['gawaine','Directs the woman to choose which man she prefers.','whether ye list better to go to'],
      ['disputed-lady','Chooses the dwarf and leaves with him.','went to the dwarf'],
      ['lady-dispute-dwarf','Departs singing with the woman.','went his way singing'],
      ['lady-dispute-knight','Leaves in sorrow.','great mourning'],
    ],'The source explicitly gives her the choice; do not replace that action with a forced award by Gawaine.'),
    scene('The two further knights','pelleas-launde',[
      ['carados-host','Arrives with another armed knight and challenges Gawaine.','two knights all armed'],
      ['young-guide-new-escort','Arrives as the challenger’s companion.','two knights'],
      ['gawaine','Is publicly challenged by name and court.','Sir Gawaine! knight of King Arthur’s'],
    ],'Carados is not named until IV.21 and the mapping follows the ensuing hosting continuity. Do not confuse him with later Carados of the Dolorous Tower without a source link.'),
    scene('Gawaine’s mounted encounter','pelleas-launde',[
      ['gawaine','Falls in the joust and begins a sword fight on foot.','either fell down'],
      ['carados-host','Falls with Gawaine and continues on foot.','on foot they drew their swords'],
    ],'Neither is killed or said to lose his horse permanently.'),
    scene('The young guide chooses another escort','pelleas-launde',[
      ['young-guide-new-escort','Offers to serve the young guide while the others fight.','I will be your faithful knight'],
      ['arroy-young-guide','Chooses the new escort after criticizing Gawaine’s failure to help Pelleas.','let us two go whilst they fight'],
    ],'The fifteen-year-old guide departs voluntarily with the new knight. This is not the earlier disputed woman’s second choice or a narrated sexual encounter.'),
    scene('The duel ends in accord','pelleas-launde',[
      ['gawaine','Agrees to end the long duel.','they accorded both'],
      ['carados-host','Offers Gawaine lodging after reconciliation.','lodge with him that night'],
    ],'Gawaine’s original host is distinct from this new fighting host. No name is given to the latter yet.'),
    scene('The account of Pelleas and Ettard','carados-lodging-road',[
      ['gawaine','Asks about the knight who defeated ten then accepted captivity.','What knight is he'],
      ['carados-host','Names Pelleas and Ettard and recounts the earlier tournament prize.','his name hight Sir Pelleas'],
    ],'Pelleas and Ettard are absent subjects; the sword and golden circlet were earlier prizes, not gifts transferred during this conversation.'),
  ]},
  {book:4,chapter:21,scenes:[
    scene('Ettard’s rejection recounted','carados-lodging',[
      ['carados-host','Continues the account of Pelleas’s repeated voluntary captivity to see Ettard.','every week she sendeth knights'],
    ],'This continues the host’s story from IV.20. Ettard’s refusal and Pelleas’s persistence are past or habitual conduct, not a new visit while Gawaine listens.'),
    scene('Gawaine resolves to seek the knight','carados-lodging',[
      ['gawaine','Promises to seek Pelleas the following morning.','to-morrow, in this forest'],
    ],'His host hears the resolve. The meeting has not happened yet.'),
    scene('Gawaine leaves Carados','carados-lodging-departure',[
      ['gawaine','Takes leave next morning and rides into the forest.','took his leave of his host Sir Carados'],
      ['carados-host','Is named Carados as his guest departs.','his host Sir Carados'],
    ],'The host’s name is now disclosed. Do not identify him with a later namesake solely by the shared name.'),
    scene('The meeting with Pelleas','pelleas-forest-meeting',[
      ['gawaine','Greets Pelleas and asks about his sorrow.','Sir Pelleas told Sir Gawaine'],
      ['pelleas','Explains why he accepts humiliating capture in hope of Ettard’s love.','to win her love'],
    ],'Pelleas is alive and mounted. His rhetorical hundred deaths are not actual deaths; Ettard remains absent.'),
    scene('Gawaine pledges help','pelleas-forest-meeting',[
      ['gawaine','Pledges his honour to help Pelleas gain the lady’s love.','I will plight you my troth'],
    ],'The promise is not a guarantee of Ettard’s feelings and does not itself establish her consent.'),
    scene('The knights identify themselves','pelleas-forest-meeting',[
      ['gawaine','Names himself and his relationship to Arthur and Lot.','my name is Sir Gawaine'],
      ['pelleas','Names himself as an island lord and asks not to be betrayed.','My name is Sir Pelleas'],
    ],'The two men learn each other’s identities here. Pelleas describes the castle four miles away and repeated confiscations, not current new losses of his horse and harness.'),
    scene('The proposed exchange and story','pelleas-forest-meeting',[
      ['gawaine','Proposes borrowing Pelleas’s horse and armour and falsely reporting his death.','tell her that I have slain you'],
    ],'The proposal precedes the actual exchange. The death story is a planned lie, not an instruction to set Pelleas dead.'),
  ]},
  {book:4,chapter:22,scenes:[
    scene('The oath and exchange of horse and harness','pelleas-forest-meeting',[
      ['gawaine','Swears fidelity and exchanges horse and harness with Pelleas.','changed horses and harness'],
      ['pelleas','Reciprocates the oath and lends his recognizable equipment.','each one plight their troth'],
    ],'The actual exchange creates a disguise. Track the two men’s personal identity separately from their armour and mounts.'),
    scene('Gawaine approaches Ettard’s pavilions','ettard-castle-exterior',[
      ['gawaine','Rides in the borrowed armour to Ettard’s pavilions outside her gate.','pavilions of this lady without the gate'],
    ],'Pelleas remains elsewhere awaiting the promised return.'),
    scene('Ettard mistakes the borrowed armour','ettard-castle-gate',[
      ['ettard','Flees toward the castle at the apparent approach of Pelleas.','she fled in toward the castle'],
      ['gawaine','Says he is another knight and falsely claims to have killed Pelleas.','I am another knight'],
    ],'Her first reaction is to recognizable borrowed armour. The reader knows the death claim is false.'),
    scene('Gawaine unhelms','ettard-castle-gate',[
      ['ettard','Orders the visitor to remove his helm so she can see his face.','Do off your helm'],
    ],'Gawaine is addressed and must reveal his face for the following recognition. This request does not expose his false purpose.'),
    scene('Gawaine admitted to the castle','ettard-castle',[
      ['ettard','Recognizes the visitor is not Pelleas and welcomes him on the claimed killing.','she saw that it was not Sir Pelleas'],
      ['gawaine','Confirms the false death and gives his name and kinship.','his name was Sir Gawaine'],
    ],'Ettard learns Gawaine’s name but believes Pelleas dead. Her stated relief reflects rejection of Pelleas’s pursuit, not knowledge of the secret bargain.'),
    scene('Gawaine’s request to Ettard','ettard-castle',[
      ['gawaine','Asks Ettard to promise help with the love of an unnamed lady.','get me the love of my lady'],
      ['ettard','Promises assistance before learning he means her.','that I promise you'],
    ],'His target is withheld until the next exchange; her promise is made under incomplete information.'),
    scene('Gawaine claims her promise','ettard-castle',[
      ['gawaine','Names Ettard as the lady and demands fulfilment of her promise.','it is yourself'],
      ['ettard','Agrees while saying refusal would break her oath.','I may not choose'],
    ],'Preserve the pressured promise and deception rather than describe an entirely informed bargain.'),
    scene('The supper outside the castle','ettard-lovers-pavilion',[
      ['gawaine','Suppers outside in May and goes to bed with Ettard.','went to bed together'],
      ['ettard','Shares the pavilion and bed with Gawaine.','she and Sir Gawaine'],
    ],'Her women and knights lodge in separate pavilions. No sexual imagery is required to preserve the narrative.'),
    scene('Two days and two nights','ettard-lovers-pavilion',[
      ['gawaine','Stays with Ettard for two days and two nights.','two days and two nights'],
      ['ettard','Remains with Gawaine during the stay.','lay with her'],
    ],'The delay breaks Gawaine’s promised return within one day and night; it is not a new unrelated visit.'),
    scene('Pelleas leaves the priory lodging','pelleas-priory-pavilions',[
      ['pelleas','Arms on the third morning after remaining sleepless since Gawaine left.','he had never slept'],
    ],'His sleepless waiting occurs elsewhere during the lovers’ stay. Gawaine’s promise is recalled, not renewed in person.'),
    scene('The first pavilion visit','ettard-knights-pavilion',[
      ['pelleas','Rides to the pavilions and finds three knights and their three squires sleeping.','three knights in three beds'],
    ],'The six sleepers are an unnamed group. Do not put Gawaine in this first tent.'),
    scene('The four sleeping gentlewomen','ettard-women-pavilion',[
      ['pelleas','Visits the second tent and finds four women in four beds.','four gentlewomen'],
    ],'This separate sleeping group does not include Ettard in the lovers’ pavilion.'),
    scene('Pelleas sees the two sleepers','ettard-lovers-pavilion',[
      ['pelleas','Sees Gawaine embracing Ettard asleep and leaves in grief.','heart wellnigh brast'],
      ['gawaine','Sleeps embracing Ettard when Pelleas discovers them.','Sir Gawaine lying in bed'],
      ['ettard','Sleeps in Gawaine’s arms unaware of Pelleas’s visit.','either clipping other in arms'],
    ],'The sleepers do not recognize Pelleas or hear an acknowledged confrontation.'),
    scene('The first half-mile retreat and return','ettard-pavilion-retreat-route',[
      ['pelleas','Rides nearly half a mile, returns intending revenge and refuses to kill sleeping people.','I will never slay him sleeping'],
    ],'Gawaine and Ettard remain asleep at the return endpoint. His murderous thought is not an actual attack.'),
    scene('Pelleas departs a second time','ettard-pavilion-retreat-route',[
      ['pelleas','Leaves the sleepers again.','he departed again'],
    ],'This departure is distinct from the first; it does not complete his return home yet.'),
    scene('The second return','ettard-pavilion-retreat-route',[
      ['pelleas','Turns back again before another half-mile, still contemplating killing both.','he returned again'],
    ],'The repeated approach must not be deduplicated as accidental duplicate source text.'),
    scene('The naked sword across the sleepers','ettard-lovers-pavilion',[
      ['pelleas','Ties his horse, enters with drawn sword, spares the sleepers and leaves the blade across their throats.','laid the naked sword overthwart both their throats'],
      ['gawaine','Remains asleep beneath the sword left by Pelleas.','they lay'],
      ['ettard','Sleeps through Pelleas’s final visit.','slay them sleeping'],
    ],'The sword is placed, not used to cut either throat. Its recognizable identity will reveal the lie to Ettard.'),
    scene('Pelleas’s charge to his household','pelleas-priory-pavilions',[
      ['pelleas','Returns, tells his retainers and orders a posthumous gift of his heart to Ettard.','when that I am dead'],
    ],'His death and the heart between silver dishes are intended future actions, never performed here. Retainers are present listeners as an unnamed group.'),
    scene('Pelleas takes to his bed','pelleas-priory-pavilions',[
      ['pelleas','Removes his armour and takes to bed in despair.','unarmed himself'],
    ],'He remains alive; withdrawal to bed is not a completed suicide or a funeral.'),
    scene('Ettard recognizes the sword','ettard-lovers-pavilion',[
      ['ettard','Wakes, recognizes Pelleas’s sword and exposes Gawaine’s lie.','he is on live'],
      ['gawaine','Wakes beside Ettard and is accused of betraying both of them.','Sir Gawaine and Ettard awoke'],
    ],'Ettard now knows Pelleas survived and could have killed them. The text does not specify who takes the sword afterward.'),
    scene('Gawaine leaves for the forest','gawaine-forest-departure',[
      ['gawaine','Prepares and leaves Ettard for the forest.','went into the forest'],
    ],'No new exchange restores the borrowed horse and harness on page. Preserve the unreported return rather than fabricate one.'),
    scene('Nimue meets the sorrowful retainer','pelleas-retainer-forest',[
      ['nimue','Hears of Pelleas’s despair and promises to save his life.','I will warrant his life'],
      ['pelleas-retainer','Explains his lord’s betrayal and resolve to stay in bed.','a knight of Sir Pelleas'],
    ],'The retainer is unnamed and on foot. Pelleas and Ettard are reported elsewhere, not physically in this meeting.'),
    scene('Nimue at Pelleas’s bedside','pelleas-priory-pavilions',[
      ['nimue','Is brought to Pelleas and admires his appearance.','that knight brought her unto him'],
      ['pelleas-retainer','Guides Nimue to his lord.','brought her'],
      ['pelleas','Lies in bed when Nimue arrives.','saw him lie in his bed'],
    ],'Nimue now directly observes him; her knowledge no longer rests solely on the retainer’s report.'),
    scene('The enchanted sleep','pelleas-priory-pavilions',[
      ['nimue','Enchants Pelleas into sleep.','she threw an enchantment upon him'],
      ['pelleas','Falls asleep under Nimue’s spell.','he fell on sleep'],
    ],'The spell is sleep, not death or a presently spoken decision to love Nimue.'),
    scene('Nimue goes for Ettard','ettard-fetch-route',[
      ['nimue','Leaves to fetch Ettard and orders Pelleas not to be woken.','she rode unto the Lady Ettard'],
    ],'Pelleas stays asleep at his own lodging. The order’s recipients are not individually named.'),
    scene('Ettard brought to the sleeping knight','pelleas-priory-pavilions',[
      ['nimue','Brings Ettard back within two hours and reproaches her.','within two hours'],
      ['ettard','Is brought to the sleeping Pelleas.','brought the Lady Ettard thither'],
      ['pelleas','Remains asleep as both women find him.','both ladies found him on sleep'],
    ],'Nimue’s accusation of murder is reproach, not a report that Pelleas has died.'),
    scene('The enchantment on Ettard','pelleas-priory-pavilions',[
      ['nimue','Enchants Ettard to love Pelleas intensely.','enchantment upon her'],
      ['ettard','Finds herself loving the man she had hated.','I love now him'],
    ],'The love is magically imposed. Nimue calls it divine judgement; that is her justification, not neutral evidence of freely chosen feelings.'),
    scene('Pelleas wakes and rejects Ettard','pelleas-priory-pavilions',[
      ['pelleas','Wakes, recognizes Ettard and orders her away in hatred.','Away, traitress'],
      ['ettard','Weeps at Pelleas’s rejection.','she wept'],
    ],'Both remain alive. Nimue stays at the bedside for the next chapter’s invitation.'),
  ]},
  {book:4,chapter:23,scenes:[
    scene('Nimue proposes departure','pelleas-priory-pavilions',[
      ['nimue','Invites Pelleas to leave with her for a reciprocated love.','come forth with me'],
      ['pelleas','Accepts and recounts his despair and changed feelings.','I hate her as much'],
    ],'The old intent to die in bed is retrospective. His acceptance is a current decision to leave alive.'),
    scene('Nimue acknowledges her working','pelleas-priory-pavilions',[
      ['nimue','Claims credit for Pelleas’s change of feeling.','Thank me'],
    ],'Her admission clarifies magical causation; it is not a new spell on a new person.'),
    scene('Pelleas orders the household to follow','pelleas-priory-departure',[
      ['pelleas','Arms, mounts and orders his men to bring his pavilions and belongings after him.','commanded his men to bring after'],
    ],'The household follows to a place Nimue will assign; the destination is not yet named.'),
    scene('Ettard’s death and the later union reported','narrative-commentary',[],
      'The narrator reports Ettard dying for sorrow and summarizes Pelleas and Nimue’s lifelong love. No exact death date or witnessed deathbed is supplied; the lifetime summary must not age both lovers to their deaths in the next present scene.','prolepsis'),
  ]},
  {book:4,chapter:24,scenes:[
    scene('The southern quest resumed','marhaus-southern-forest',[
      ['marhaus','Rides south with the thirty-year-old guide until night overtakes them.','rode with the damosel of thirty'],
      ['arroy-middle-guide','Accompanies Marhaus on the southern quest.','southward'],
    ],'This returns to the parallel departure at Arroy, not a journey after Pelleas’s completed story.'),
    scene('The householder refuses lodging','south-marches-courtelage',[
      ['marhaus','Asks for lodging and accepts a proposed adventure to obtain it.','bring me thither'],
      ['south-marches-householder','Refuses to lodge the travellers but offers to lead them elsewhere.','the man of the courtelage'],
    ],'The middle guide remains with the tired traveller; she is expressly included in his complaint of weariness.'),
    scene('The householder leads them to the castle','south-marches-castle-gate',[
      ['south-marches-householder','Opens the gate and leads the party to a castle within an hour.','within an hour'],
      ['marhaus','Follows the householder to the castle gate.','brought him unto a fair castle'],
    ],'The porter admits the householder to speak first. The travellers are not already before the duke.'),
    scene('The request to the castle’s lord','south-marches-castle-lord',[
      ['south-marches-householder','Reports the waiting knight and maiden seeking shelter.','a knight errant and a damosel'],
      ['duke-south-marches','Orders the visitor admitted and predicts regret.','Let him in'],
    ],'The lord is unnamed until the later exchange. Marhaus and his guide are waiting outside this report.'),
    scene('The torchlit arrival','south-marches-castle-court',[
      ['marhaus','Is welcomed by torchlight while his horse is taken to the stable.','Sir Marhaus was let in'],
    ],'The unnamed young men provide the welcome. The horse remains alive and stabled for tomorrow’s battle.'),
    scene('Marhaus before the duke','south-marches-castle-hall',[
      ['marhaus','Enters with his guide and gives his name, court and Irish origin.','my name is Sir Marhaus'],
      ['arroy-middle-guide','Is brought into the hall with Marhaus.','he and the damosel'],
      ['duke-south-marches','Questions the visitor’s identity and allegiance.','this lord asked him'],
    ],'Marhaus calls himself a Round Table knight here, although formal admission is narrated in IV.28. Preserve that sequence without silently rewriting either passage.'),
    scene('The duke’s challenge','south-marches-castle-hall',[
      ['duke-south-marches','Announces that he and six sons will fight Marhaus tomorrow.','I and my six sons'],
      ['marhaus','Asks whether all seven opponents must be fought together.','your six sons at once?'],
    ],'The threat concerns a future combat, not an immediate attack during supper.'),
    scene('The duke’s seven sons recalled','south-marches-castle-hall',[
      ['duke-south-marches','Explains his vow by reporting Gawaine’s killing of seven sons.','Gawaine slew my seven sons'],
    ],'Seven dead sons differ from the six living sons. Gawaine is an absent subject; the old encounter is not enacted in the hall.'),
    scene('The Duke of South Marches named','south-marches-castle-hall',[
      ['marhaus','Asks the lord’s name and recognizes his hostility to Arthur.','What is your name?'],
      ['duke-south-marches','Names himself and confirms the unavoidable battle.','Duke of South Marches'],
    ],'Reveal the title at this exchange. His promised hospitality does not remove the threat.'),
    scene('The separate night chambers','south-marches-separate-chambers',[
      ['marhaus','Is led to his own chamber.','was led to a chamber'],
      ['arroy-middle-guide','Lodges in a separate chamber.','her chamber'],
    ],'The shared audit key represents distinct rooms, not a shared bed or an implied romance.'),
    scene('The morning summons','south-marches-castle-court',[
      ['marhaus','Arms, hears mass, breakfasts and mounts for battle.','mounted on horseback in the court'],
    ],'The duke sends the summons; the sequence moves from chamber and mass to the court, not a single unmoving interior.'),
    scene('The duke and two sons make their course','south-marches-castle-court',[
      ['duke-south-marches','Attacks with two sons and breaks his spear on Marhaus.','duke and his two sons'],
      ['marhaus','Receives their courses without striking back yet.','touched none of them'],
    ],'All six living sons are ready, but only two join this first set of courses. None has been killed.'),
  ]},
  {book:4,chapter:25,scenes:[
    scene('The other four sons make their courses','south-marches-castle-court',[
      ['marhaus','Receives the remaining four sons’ attacks without using his spear.','Marhaus touched them not'],
    ],'The four attack in pairs, completing the six sons. Their broken spears do not imply fatalities.'),
    scene('Marhaus’s answer to the seven','south-marches-castle-court',[
      ['marhaus','Unhorses the duke and then his sons.','so he served his sons'],
      ['duke-south-marches','Falls with his mount under Marhaus’s spear.','horse and man fell'],
    ],'All seven are defeated but alive for the following surrender.'),
    scene('The duke called to yield','south-marches-castle-court',[
      ['marhaus','Dismounts and demands the duke’s surrender.','bad the duke yield'],
      ['duke-south-marches','Faces Marhaus’s threat on the ground.','or else he would slay him'],
    ],'The threat is not a killing. The sons begin recovering nearby.'),
    scene('The sons checked by their father','south-marches-castle-court',[
      ['marhaus','Threatens renewed violence unless the duke stops his sons.','Cease thy sons'],
      ['duke-south-marches','Orders his recovered sons to surrender.','charged them to yield'],
    ],'The sons’ attempted renewal is halted; no extra dead son is invented.'),
    scene('The seven submit their swords','south-marches-castle-court',[
      ['marhaus','Receives the seven submitted swords.','so he received them'],
      ['duke-south-marches','Kneels with his sons in surrender.','they kneeled all down'],
    ],'The pommels are offered in submission, not as seven new weapons to be displayed permanently on Marhaus’s person.'),
    scene('The pledge toward Arthur','south-marches-castle-court',[
      ['duke-south-marches','Promises with his sons to cease hostility and submit at Whitsuntide.','never to be foes'],
      ['marhaus','Accepts the pledge concerning Arthur.','promised to Sir Marhaus'],
    ],'The future court appearance is promised, not shown. Arthur is absent from this settlement.'),
    scene('The tournament of Lady de Vawse','de-vawse-tournament',[
      ['marhaus','Reaches the announced tournament within two days with his guide.','within two days'],
      ['arroy-middle-guide','Guides Marhaus to the tournament.','his damosel brought him'],
    ],'Lady de Vawse is named as organizer, not explicitly seen speaking. The circlet is a proposed prize until the award.'),
    scene('The golden circlet awarded','de-vawse-tournament',[
      ['marhaus','Excels in the jousts and wins the golden circlet.','circlet of gold was rewarded him'],
    ],'Forty knights are knocked down in the tournament, not necessarily killed. This prize differs from Pelleas’s earlier circlet.'),
    scene('The journey to Earl Fergus','fergus-estate',[
      ['marhaus','Is brought to Fergus’s estate within seven nights.','within seven nights'],
      ['arroy-middle-guide','Leads Marhaus onward to the young earl.','his damosel brought him'],
    ],'Fergus’s later service to Tristram and Taulas’s future death are anticipations. Taulurd is the nearby giant; his Cornish brother Taulas is not physically present.'),
    scene('Fergus explains the giant’s threat','fergus-estate',[
      ['fergus','Complains that the giant devastates his lands and confines his movement.','this earl made his complaint'],
      ['marhaus','Asks how the giant fights.','horseback or on foot?'],
    ],'The answer says no horse can carry the giant. Taulurd remains an absent subject until the visit.'),
    scene('The next morning’s guide','fergus-estate-departure',[
      ['marhaus','Offers to fight on foot and asks Fergus for a guide next morning.','one of his men'],
      ['fergus','Receives Marhaus’s request for a local guide.','prayed the earl'],
    ],'The requested man is distinct from Marhaus’s thirty-year-old guide. The earl does not necessarily travel to the combat.'),
    scene('Taulurd under the holly tree','taulurd-holly-tree',[
      ['marhaus','Finds Taulurd seated among iron clubs and weapons.','he saw him sit'],
      ['taulurd','Sits beneath a holly tree before the challenge.','tree of holly'],
    ],'Fergus’s man accompanies Marhaus and remains available to fetch stones. Taulas is elsewhere.'),
    scene('The iron club and broken shield','taulurd-holly-tree',[
      ['marhaus','Has his shield split by the giant’s first club stroke.','shield in two pieces'],
      ['taulurd','Uses an iron club and presses Marhaus dangerously.','the giant was a wily fighter'],
    ],'The damaged shield is not automatically restored for later scenes; the text supplies no named repair.'),
    scene('Taulurd loses his arm','taulurd-holly-tree',[
      ['marhaus','Cuts off Taulurd’s right arm above the elbow.','smote off his right arm'],
      ['taulurd','Loses the arm but remains alive to flee.','above the elbow'],
    ],'Amputation precedes the escape to water; it is not the final death.'),
    scene('The giant in the deep water','taulurd-water',[
      ['taulurd','Flees into water too deep for the pursuing knight.','the giant fled'],
      ['marhaus','Pursues but cannot wade after the much taller opponent.','might not wade after him'],
    ],'The two opponents occupy different depths; do not place Marhaus beside the giant on a dry shared ground marker.'),
    scene('Stones brought to Marhaus','taulurd-water',[
      ['marhaus','Uses supplied stones to strike Taulurd until he falls dead in the water.','with those stones'],
      ['fergus-guide-man','Fetches stones at Marhaus’s instruction.','Earl Fergus’ man'],
      ['taulurd','Falls into the water and dies.','so was he there dead'],
    ],'The death is now explicit. The guide is a physical helper, not an absent report merely because he has no personal name.'),
    scene('The captives delivered','taulurd-castle',[
      ['marhaus','Frees twenty-four women and twelve knights from the giant’s prison and takes wealth.','twenty-four ladies and twelve knights'],
    ],'The captives form two unnamed groups. Their release does not confer individual names from other Arthurian tales.'),
    scene('Fergus’s declined offer','fergus-estate',[
      ['marhaus','Returns and refuses half the earl’s lands.','he would none take'],
      ['fergus','Thanks Marhaus and offers the land grant.','half his lands'],
    ],'The declined grant must not appear as owned property in Marhaus’s inventory.'),
    scene('The long recovery with Fergus','fergus-estate',[
      ['marhaus','Stays almost half a year recovering from the giant’s bruising before departure.','nigh half a year'],
    ],'The lengthy recovery belongs to this branch of the parallel year. Do not add it sequentially to Uwaine’s later half-year recovery.'),
    scene('The road meeting with the two cousins','marhaus-cousins-road-meeting',[
      ['marhaus','Meets Gawaine and Uwaine on the road.','he met with Sir Gawaine and Sir Uwaine'],
      ['gawaine','Is encountered with Uwaine by Marhaus.','Sir Gawaine'],
      ['uwaine-morgan-son','Meets Marhaus before the final anniversary scene.','Sir Uwaine'],
    ],'The source inserts this encounter before retelling Uwaine’s branch. Do not force it to be the formal fountain rendezvous.'),
    scene('The four knights of Arthur’s court','marhaus-four-knights-road',[
      ['marhaus','Unhorses and badly hurts four knights with one spear.','with one spear smote down these four'],
      ['sagramore','Is named among the four defeated knights.','Sir Sagramore le Desirous'],
      ['osanna','Is hurt in the encounter.','Sir Osanna'],
      ['dodinas','Is one of Marhaus’s four opponents.','Sir Dodinas le Savage'],
      ['felot-listinoise','Is defeated with the other three.','Sir Felot of Listinoise'],
    ],'No deaths are stated. Felot of Listinoise is not silently merged with Felot of Langduk merely from the first name.'),
    scene('The journey toward the rendezvous','arroy-rendezvous-route',[
      ['marhaus','Departs to keep the appointed meeting.','to meet at his day aforeset'],
    ],'His middle-aged guide continues this branch and is expressly brought back in IV.27. No new route direction is supplied.'),
  ]},
  {book:4,chapter:26,scenes:[
    scene('The western quest resumed','uwaine-western-road',[
      ['uwaine-morgan-son','Travels west to a tournament near the Welsh march.','rode westward'],
      ['arroy-elder-guide','Leads Uwaine to the tournament.','she brought him'],
    ],'This restarts Uwaine’s parallel branch from Arroy, not a trip after Marhaus’s entire southern journey.'),
    scene('The gerfalcon and white steed','uwaine-welsh-march-tournament',[
      ['uwaine-morgan-son','Unhorses thirty knights and wins a gerfalcon and a white steed.','a gerfalcon, and a white steed'],
    ],'The prize horse is new custody; the text does not explicitly say he immediately replaces his current riding horse with it.'),
    scene('The journey to the Lady of the Rock','lady-of-rock-estate',[
      ['uwaine-morgan-son','Is guided through further adventures to the Lady of the Rock.','many strange adventures'],
      ['arroy-elder-guide','Brings Uwaine to the dispossessed lady.','she brought him to a lady'],
    ],'Edward and Hue’s extortion is background, not their arrival. The barony and estate lack precise coordinates.'),
    scene('The lady’s complaint','lady-of-rock-estate',[
      ['lady-of-rock','Complains to her guest about the two brothers’ seizure of her lands.','she made her complaint'],
      ['uwaine-morgan-son','Offers negotiation first and combat if necessary to defend her right.','entreat them with fairness'],
    ],'The guide is still the travelling companion; the two brothers are absent subjects of the complaint.'),
    scene('The two brothers summoned','lady-of-rock-estate-exterior',[
      ['edward-red-castle','Arrives after the summons with his brother and a hundred horses.','they came with an hundred horse'],
      ['hue-red-castle','Joins Edward at the estate after being summoned.','the two knights were sent for'],
    ],'The hundred horses do not prove a hundred named warriors or an attack already begun.'),
    scene('The parley from the tower','lady-of-rock-tower-parley',[
      ['lady-of-rock','Keeps Uwaine inside for safety and has him negotiate from a tower.','speak with them over a tower'],
      ['uwaine-morgan-son','Parleys with the brothers from the protected tower.','would not be entreated'],
      ['edward-red-castle','Refuses to restore the seized land.','they would keep that they had'],
      ['hue-red-castle','Maintains the refusal with his brother.','these two brethren'],
    ],'The sides speak across a fortified boundary; do not put the brothers inside the lady’s hall.'),
    scene('The terms of the combat','lady-of-rock-tower-parley',[
      ['uwaine-morgan-son','Accepts a two-against-one battle for the next day.','be here to-morn'],
      ['edward-red-castle','Requires both brothers to fight one opponent together.','we two will fight'],
      ['hue-red-castle','Promises restoration if Uwaine wins the agreed combat.','lady shall have her lands again'],
    ],'The land return is conditional at this stage; no restitution or death has yet occurred.'),
  ]},
  {book:4,chapter:27,scenes:[
    scene('The assurances before the battle','lady-of-rock-estate',[
      ['uwaine-morgan-son','Receives safe-conduct assurances and is entertained that night.','Sir Uwaine had great cheer'],
    ],'The brothers depart to prepare after both sides give assurances; they do not share the evening hospitality by implication.'),
    scene('The morning ride to the plain','lady-of-rock-combat-plain',[
      ['uwaine-morgan-son','Hears mass, breakfasts and rides outside the gates to the waiting brothers.','plain without the gates'],
      ['edward-red-castle','Waits outside with Hue for the agreed battle.','two brethren abiding him'],
      ['hue-red-castle','Is ready with Edward on the plain.','two brethren'],
    ],'The battle takes place outside the castle, not in the tower used for negotiations.'),
    scene('The two brothers’ courses','lady-of-rock-combat-plain',[
      ['edward-red-castle','Breaks his spear and is thrown over his horse.','Sir Edward that he fell'],
      ['hue-red-castle','Breaks his spear on Uwaine in the joint attack.','Sir Edward and Sir Hue brake their spears'],
      ['uwaine-morgan-son','Unhorses Edward without breaking his own spear.','his spear brast not'],
    ],'Edward is alive after this first fall; his fatal sword wound comes later.'),
    scene('Uwaine turns upon Hue','lady-of-rock-combat-plain',[
      ['uwaine-morgan-son','Spurs toward Hue and unhorses him.','came upon Sir Hue'],
      ['hue-red-castle','Is overthrown by Uwaine’s second course.','overthrew him'],
    ],'Neither brother is yet dead or yielded.'),
    scene('The brothers challenge on foot','lady-of-rock-combat-plain',[
      ['edward-red-castle','Recovers, draws and calls for combat on foot.','they soon recovered'],
      ['hue-red-castle','Joins the demand for a fight to the uttermost.','bade Sir Uwaine alight'],
    ],'Uwaine remains mounted until accepting their challenge in the next scene.'),
    scene('The five-hour fight','lady-of-rock-combat-plain',[
      ['uwaine-morgan-son','Dismounts and suffers grave wounds in five hours of sword fighting.','five hours'],
      ['edward-red-castle','Fights Uwaine with his brother.','these two brethren wounded Sir Uwaine'],
      ['hue-red-castle','Helps wound Uwaine during the prolonged duel.','passing grievously'],
      ['lady-of-rock','Watches in fear that Uwaine will die.','Lady of the Rock weened'],
    ],'Her fear is not a confirmed death; Uwaine remains fighting.'),
    scene('The stroke at Edward','lady-of-rock-combat-plain',[
      ['uwaine-morgan-son','Strikes through Edward’s helm to the collarbone and presses Hue.','his sword carved unto his canel bone'],
      ['edward-red-castle','Receives the fatal head and neck stroke.','smote Sir Edward upon the helm'],
      ['hue-red-castle','Loses courage at his brother’s fall.','abated his courage'],
    ],'The ensuing grief confirms Edward’s death; no invented later recovery is needed.'),
    scene('Hue yields','lady-of-rock-combat-plain',[
      ['hue-red-castle','Kneels and surrenders to Uwaine.','he kneeled down and yielded'],
    ],'This submission is accepted in the next scene, unlike Abelleus’s rejected plea in Tor’s quest.'),
    scene('Hue’s sword accepted','lady-of-rock-combat-plain',[
      ['uwaine-morgan-son','Accepts Hue’s sword and takes him by the hand toward the castle.','received his sword'],
      ['hue-red-castle','Goes with Uwaine after his accepted surrender.','went into the castle together'],
    ],'Hue is a living yielded knight. His sword changes custody as a sign of submission, not a separate sword created for Uwaine.'),
    scene('Return into the castle','lady-of-rock-castle',[
      ['lady-of-rock','Rejoices at Uwaine’s success.','passing glad'],
      ['hue-red-castle','Grieves his brother’s death.','his brother’s death'],
    ],'Uwaine continues inside after the previous entry. The grieving brother is Hue, not a third brother.'),
    scene('The land restored and Hue’s charge','lady-of-rock-castle',[
      ['lady-of-rock','Is restored to all her lands.','restored of all her lands'],
      ['hue-red-castle','Is ordered to Arthur’s court at the next Pentecost.','commanded to be at the court'],
    ],'Restitution is now completed in the narrative. The future court attendance is still an order, not a shown arrival.'),
    scene('The long recovery','lady-of-rock-castle',[
      ['uwaine-morgan-son','Spends almost half a year recovering from his great wounds.','long or he might be whole'],
    ],'This recovery overlaps the other quest branches within the anniversary year. Do not add every branch’s months sequentially.'),
    scene('The roads toward the appointed meeting','arroy-rendezvous-routes',[
      ['uwaine-morgan-son','Travels back with the eldest guide as the term approaches.','Sir Marhaus and Sir Uwaine brought their damosels'],
      ['marhaus','Returns toward the rendezvous with his guide.','every knight drew him thither'],
      ['gawaine','Travels toward the meeting without his former guide.','Sir Gawaine had lost his damosel'],
    ],'This is a summary of converging but still separate routes. The two older guides accompany their knights; the young guide’s departure is retained.'),
  ]},
  {book:4,chapter:28,scenes:[
    scene('The anniversary at the fountain','arroy-fountain',[
      ['gawaine','Meets the other two knights at the year’s end.','met all three knights'],
      ['uwaine-morgan-son','Keeps the anniversary meeting.','twelvemonths’ end'],
      ['marhaus','Rejoins the cousins at the fountain.','at the fountain'],
      ['arroy-elder-guide','Returns to the fountain among the guides.','their damosels'],
      ['arroy-middle-guide','Meets at the fountain with the party.','their damosels'],
      ['arroy-young-guide','Is described as having little praise for Gawaine at the meeting.','damosel that Sir Gawaine had'],
    ],'The previous chapter says Gawaine lost his guide; this chapter nevertheless describes all guides and her judgement. Preserve the reappearance without inventing her unreported return route.'),
    scene('The guides left at the fountain','arroy-forest-departure',[
      ['gawaine','Leaves the guides with his fellow knights.','departed from the damosels'],
      ['uwaine-morgan-son','Rides into the forest with the other knights.','rode through a great forest'],
      ['marhaus','Continues with the cousins after the rendezvous.','so they departed'],
    ],'The guides remain behind; they are not brought to Camelot as part of the returning three-knight party.'),
    scene('Arthur’s messenger in the forest','arroy-forest-messenger',[
      ['arthur-cousins-recall-messenger','Finds the cousins after nearly a year searching and delivers Arthur’s recall.','sought them well nigh a twelvemonth'],
      ['gawaine','Receives the recall and invites Marhaus to court.','prayed they Sir Marhaus'],
      ['uwaine-morgan-son','Is recalled to Arthur’s court with Gawaine.','Sir Gawaine and Sir Uwaine'],
      ['marhaus','Is invited to accompany the returning cousins.','ride with them'],
    ],'Arthur is absent. The search covered England, Wales and Scotland; those are not all coordinates occupied by the knights at once.'),
    scene('The three knights return to court','camelot-court',[
      ['gawaine','Returns to Camelot within twelve days.','within twelve days'],
      ['uwaine-morgan-son','Returns after his expulsion and year of adventures.','they came to Camelot'],
      ['marhaus','Reaches Arthur’s court with both cousins.','they came'],
      ['arthur','Joyfully welcomes the returning knights.','the king was passing glad'],
    ],'This reunion ends Uwaine’s exclusion in the current narrative; no separate confession of guilt is supplied.'),
    scene('The year’s adventures recounted','camelot-court',[
      ['arthur','Requires sworn accounts of the year’s adventures.','swear upon a book'],
      ['gawaine','Gives the required account with the returning party.','so they did'],
      ['uwaine-morgan-son','Recounts his year under oath.','all their adventures'],
      ['marhaus','Is recognized by earlier opponents and praised for prowess.','Sir Marhaus well known'],
    ],'Recognition is based on past encounters, not new duels in the hall. No blanket forgiveness of Gawaine’s betrayal is stated.'),
    scene('Nimue and Pelleas arrive','camelot-pentecost-arrival',[
      ['nimue','Comes before Pentecost and brings Pelleas.','came the damosel of the Lake'],
      ['pelleas','Arrives with Nimue for the feast.','brought with her Sir Pelleas'],
    ],'They arrive alive after the earlier lifetime summary. Ettard is not a companion.'),
    scene('The Pentecost jousts','camelot-pentecost-jousts',[
      ['pelleas','Wins the prize with exceptional strength.','Sir Pelleas had the prize'],
      ['marhaus','Is ranked next in the tournament.','Sir Marhaus was named the next'],
    ],'Only these rankings are stated here; do not populate every later knight as a contestant.'),
    scene('The two vacant seats filled','round-table-hall',[
      ['pelleas','Is formally made a Round Table knight.','Sir Pelleas and Sir Marhaus were made knights'],
      ['marhaus','Receives formal admission alongside Pelleas.','two sieges void'],
      ['arthur','Rejoices in the two admissions.','great joy had King Arthur'],
    ],'Two unnamed knights died during the year. Marhaus’s earlier self-description as a member remains a source chronology tension, not a reason to remove this explicit admission.'),
    scene('The continuing rivalry summarized','narrative-commentary',[],
      'The narrator summarizes Pelleas’s enduring hostility to Gawaine and repeated later tournament reprisals. This is habitual future history, not a fresh duel at the admission.','prolepsis'),
    scene('Marhaus’s later adventure anticipated','narrative-commentary',[],
      'Tristram’s later island fight, Marhaus’s death and Tristram’s six-month recovery are anticipations. Do not kill Marhaus in the current Pentecost scene or introduce Tristram there.','prolepsis'),
    scene('The later Grail history summarized','narrative-commentary',[],
      'The narrator calls Pelleas one of four Grail achievers and summarizes Nimue’s arrangements to avoid combat with Launcelot. Preserve this early statement alongside the later quest’s different account; it is not a current Grail achievement or present Launcelot. Retain both book colophons.','prolepsis'),
  ]},
]
