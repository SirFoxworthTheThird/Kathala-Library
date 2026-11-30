const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookEleven = [
  {book:11,chapter:1,scenes:[
    scene('The tale turns to Launcelot before Galahad’s conception','arthur-pre-galahad-whitsun-round-table',[
      ['arthur','Receives a hermit at Whitsun before Galahad is conceived.','upon Whitsunday'],
      ['galahad-prophecy-hermit','Arrives among the seated Round Table knights.','there came in an hermit'],
    ],'Explicit retrospective reset. Galahad is named as the future son, not an already born participant, and this is not automatically the same year as the end of Book X.'),
    scene('The prophecy at the vacant Siege Perilous','arthur-pre-galahad-whitsun-round-table',[
      ['galahad-prophecy-hermit','Predicts the unborn occupant’s conception this year and future Grail achievement, then leaves.','unborn and ungotten'],
      ['arthur','Says the occupant’s identity is unknown to the court.','we wot not'],
    ],'The prophecy is knowledge received here, not a performed conception, seat occupation or Grail success. Unnamed knights answer collectively; the seat is presently vacant.'),
    scene('The welcome at Corbin’s bridge and tower','corbin-bridge-town-tower',[
      ['launcelot','After the feast reaches Corbin’s bridge and is welcomed by townspeople.','the pounte of Corbin'],
    ],'The bridge, town and tower are distinct spatial anchors. The residents recognize him; their hoped-for rescue has not occurred.'),
    scene('The people explain the lady’s torment','corbin-tower-rescue-approach',[
      ['launcelot','Hears of the woman’s scalding captivity and asks what to do.','shew me what I shall do'],
    ],'The townspeople report Gawaine’s prior failed attempt. He is absent; the captive has not yet been seen directly by Launcelot.'),
    scene('The iron doors open and Launcelot takes the lady’s hand','corbin-enchanted-hot-chamber',[
      ['launcelot','Enters as iron doors unlock and frees the naked captive by taking her hand.','took the fairest lady by the hand'],
      ['corbin-scalding-tower-lady','Is delivered after five years of enchantment.','there she had been five years'],
    ],'Morgan and North Wales’s queen are the reported past enchanters, not physically present rescuers or jailers in this chamber. The unnamed rescued woman is not automatically Elaine, who is introduced separately next chapter.'),
    scene('The lady clothed and the visit to the chapel','corbin-rescued-lady-chapel-route',[
      ['corbin-scalding-tower-lady','Receives clothing and asks to give thanks in a chapel.','the people brought her clothes'],
      ['launcelot','Agrees to accompany her.','I will go with you'],
    ],'The formerly naked woman is now clothed. Beauty comparison to Guenever is Launcelot’s appraisal, not Guenever’s physical attendance.'),
    scene('The people ask deliverance from the tomb’s serpent','corbin-chapel-serpent-request',[
      ['launcelot','Gives thanks, takes his shield and accepts the residents’ request.','Bring me thither'],
    ],'The rescued lady and townspeople accompany the thanksgiving. The serpent is reported in a tomb until it actually emerges.'),
    scene('The gold-lettered prophecy upon the tomb','corbin-dragon-tomb',[
      ['launcelot','Reads the golden inscription predicting leopard and lion.','letters of gold'],
    ],'The animals are prophetic emblems of knights and conception, not present literal leopard/lion cast members. The text’s future son is not created as an infant at this reading.'),
    scene('The dragon emerges and is slain','corbin-dragon-tomb',[
      ['launcelot','Raises the tomb, fights the fire-breathing dragon and kills it with difficulty.','slew that dragon'],
    ],'The serpent/dragon is a physically present creature with explicit death. Its fire is actually narrated here, unlike earlier purely heraldic beasts.'),
    scene('Pelles greets the victorious knight','corbin-pelles-rescue-aftermath',[
      ['pelles','Arrives and asks the victorious knight’s name.','came King Pelles'],
      ['launcelot','Exchanges greetings with the new arrival.','he him again'],
    ],'The king has not personally named himself yet. The townspeople’s knowledge of Launcelot does not override his explicit new introduction to Pelles.'),
  ]},
  {book:11,chapter:2,scenes:[
    scene('Launcelot and Pelles exchange names','corbin-pelles-launcelot-introductions',[
      ['launcelot','Gives his name openly.','my name is Sir Launcelot'],
      ['pelles','Names himself king of the foreign country and kin to Joseph.','my name is, said the king, Pelles'],
    ],'Joseph of Armathie is an absent genealogical reference. Pelles is distinct from Pellam unless the final source identity review explicitly resolves the traditions.'),
    scene('The dove, censer and miraculous meal','corbin-pelles-castle-meal',[
      ['launcelot','Enters with Pelles for a meal accompanied by the dove and fragrant food manifestation.','all manner of meats and drinks'],
      ['pelles','Shares the meal and welcome.','take their repast'],
    ],'The dove is physically narrated with an apparent golden censer. The miraculous provisioning is a source event, not a normal household delivery to rationalize.'),
    scene('The golden vessel and the company’s devotion','corbin-grail-procession-hall',[
      ['corbin-grail-bearing-maiden','Enters carrying a golden vessel.','a vessel of gold'],
      ['pelles','Kneels and prays with all present.','the king kneeled devoutly'],
    ],'The young bearer is unnamed and not automatically Elaine. Launcelot remains the guest, with the rest of the company unspecified.'),
    scene('Pelles names the Holy Sangreal','corbin-grail-procession-hall',[
      ['launcelot','Asks the meaning of the event.','what may this mean?'],
      ['pelles','Identifies the Sangreal and predicts the Round Table’s breaking when it travels.','this is the holy Sangreal'],
    ],'The vessel is identified here. The future dissolution is prophecy, not the current destruction of the table or fellowship.'),
    scene('The plan for Elaine’s promised child','pelles-elaine-galahad-conception-plan',[
      ['pelles','Wants Launcelot to father the foretold child on Elaine.','his daughter, fair Elaine'],
    ],'Elaine and Galahad are introduced as daughter and future child. Pelles’s prophetic intention supplies no consent by Launcelot and no current birth or Grail achievement.'),
    scene('Brisen proposes deception by Guenever’s likeness','pelles-brisen-deception-counsel',[
      ['brisen','Proposes making Launcelot believe he is with Guenever.','he shall not wit'],
      ['pelles','Accepts the enchantress’s undertaking.','hope ye to bring this about?'],
    ],'The scheme explicitly exploits his exclusive love for Guenever. Do not represent the ensuing encounter as his informed choice of Elaine; Guenever is absent and impersonated.'),
    scene('The false ring-message to Launcelot','launcelot-false-guenever-ring-message',[
      ['brisen-ring-messenger','Brings a familiar-looking ring and falsely locates Guenever at Case.','In the castle of Case'],
      ['launcelot','Trusts the recognizable token and intends to go that night.','Where is my lady?'],
    ],'The token is made to appear from Guenever; its true provenance is unspecified. Case is five miles away by the report, not yet reached.'),
    scene('Elaine sent with twenty-five knights to Case','elaine-twenty-five-knights-case-route',[
      ['brisen','Arranges the transfer under Pelles’s orders.','by the commandment of King Pelles'],
      ['elaine-pelles-daughter','Travels to Case with twenty-five knights.','with twenty-five knights'],
    ],'The retinue is unnamed and physically supports the scheme. Pelles authorizes but is not said to ride along.'),
    scene('Launcelot arrives at Case','case-deceptive-guenever-household',[
      ['launcelot','Arrives near night and mistakes the reception for Guenever’s secret household.','to his seeming'],
      ['brisen','Says the queen is in bed and clears away the attendants.','the people were avoided'],
    ],'The illusion controls his interpretation; the real Guenever is not here. The cleared household must not remain silently present in the later bedchamber.'),
    scene('The enchanted drink and mistaken bedfellow','case-drugged-launcelot-elaine-bedchamber',[
      ['brisen','Gives the wine that impairs Launcelot’s judgment.','a cupful of wine'],
      ['launcelot','Drinks and goes to bed believing Elaine is Guenever.','weened that maiden Elaine had been Queen Guenever'],
      ['elaine-pelles-daughter','Knowingly receives the deceived knight and expects Galahad’s conception.','she had gotten Sir Launcelot in her arms'],
    ],'The sexual encounter is achieved through drugging and identity deception; do not label it informed mutual consent. Brisen’s departure from the room is not detailed, but she is not a sexual participant. Future greatness does not erase the coercion.'),
    scene('The darkened chamber and the awakening','case-darkened-conception-bedchamber',[
      ['launcelot','Stays until morning, then rises to a blocked window.','all the windows and holes'],
      ['elaine-pelles-daughter','Remains the actual bedfellow.','they lay together'],
    ],'The sealed openings prevent daylight and prolong the deception. The opening window and end of enchantment occur next chapter.'),
  ]},
  {book:11,chapter:3,scenes:[
    scene('The open window ends the enchantment','case-conception-bedchamber-daylight',[
      ['launcelot','Opens the window, loses the enchantment and realizes the deception.','the enchantment was gone'],
    ],'His recognition now changes from apparent Guenever to an unknown woman. Shame is his response to the coercive deceit, not proof of earlier informed consent.'),
    scene('Launcelot threatens the woman who deceived him','case-conception-bedchamber-threat',[
      ['launcelot','Takes his sword and threatens the unidentified bedfellow.','Thou traitoress'],
    ],'Elaine is physically present as addressee. The threat is not a completed killing.'),
    scene('Elaine appeals for the promised child’s sake','case-conception-bedchamber-elaine-appeal',[
      ['elaine-pelles-daughter','Leaves bed naked, kneels and claims she carries his promised great son.','I have in my womb'],
      ['launcelot','Demands her identity and condemns the betrayal.','why hast thou betrayed me?'],
    ],'The pregnancy statement is Elaine’s prophetic assurance immediately after the encounter, not a modern medical diagnosis. The child is not yet a born participant.'),
    scene('Elaine named and spared','case-conception-bedchamber-elaine-pardon',[
      ['elaine-pelles-daughter','Identifies herself as Pelles’s daughter.','I am Elaine'],
      ['launcelot','Forgives the deed, lifts her and kisses her.','I will forgive you this deed'],
    ],'Mercy and later affection are current actions; they do not retroactively make the preceding drugged deception consensual or establish a marriage.'),
    scene('Launcelot threatens Brisen for the enchantment','case-conception-bedchamber-brisen-threat',[
      ['launcelot','Blames Brisen and threatens her if he can find her.','she shall lose her head'],
    ],'Brisen is absent as the threatened target. No beheading occurs and Elaine remains the immediate listener.'),
    scene('Launcelot prepares to leave','case-launcelot-departure-preparation',[
      ['launcelot','Dresses, arms and takes mild leave of Elaine.','armed him'],
    ],'The departure is repeated after Elaine’s speech. Preserve the narrative repetition without inventing two journeys between castles.'),
    scene('Elaine explains her obedience to the prophecy','case-elaine-parting-appeal',[
      ['elaine-pelles-daughter','Asks for goodwill and another visit, explaining her obedience to her father’s prophecy.','by his commandment'],
    ],'Her account of sacrificed maidenhood is her stated motive and loss. It does not absolve the scheme or give Launcelot foreknowledge of the substituted identity.'),
    scene('The departure to Corbin reiterated','launcelot-case-corbin-return',[
      ['launcelot','Leaves mildly and rides to Corbin where Pelles remains.','the castle of Corbin'],
    ],'The same arming and farewell are reiterated, followed by a definite destination. Pelles is located at Corbin but not given a new greeting exchange here.'),
    scene('The birth and naming of Galahad','elaine-galahad-birth-naming',[
      ['elaine-pelles-daughter','Gives birth when her term arrives.','as fast as her time came'],
      ['galahad','Is born, baptized, named and well cared for.','christened him Galahad'],
    ],'This advances the Elaine thread through pregnancy without a precise dated interval. Launcelot’s own earlier Galahad name and Lady of the Lake renaming are retrospective identity history, not a present renaming of the father.'),
    scene('Bromel’s suit to Elaine','elaine-bromel-postpartum-suit',[
      ['bromel-pleche','Presses a long-standing marriage suit after her churching.','Sir Bromel la Pleche'],
      ['elaine-pelles-daughter','Explicitly refuses because she loves Launcelot alone.','woo me no longer'],
    ],'No marriage to Bromel occurs. The child’s precise location during this conversation is not stated, so birth alone does not place him on every later scene stage.'),
    scene('Bromel threatens Launcelot and keeps Corbin’s bridge','bromel-corbin-bridge-vow',[
      ['bromel-pleche','Threatens Launcelot and pledges to guard Corbin’s bridge for a year.','this twelvemonth'],
      ['elaine-pelles-daughter','Warns him against treachery.','do to him no treason'],
    ],'The vow creates intended future obstruction, not a year already elapsed or a present Launcelot death. The actual bridge encounter follows.'),
  ]},
  {book:11,chapter:4,scenes:[
    scene('Bors encounters Bromel at Corbin’s bridge','corbin-bromel-bors-bridge-joust',[
      ['bors-younger','Reaches the bridge and unhorses Bromel.','bare him over his horse’s croup'],
      ['bromel-pleche','Falls to the visiting Bors.','Sir Bromel and Sir Bors jousted'],
    ],'The narrator calls Bors Launcelot’s nephew here; preserve that kin terminology for the identity review rather than automatically rewriting it to cousin.'),
    scene('The battle on foot and Bromel’s surrender','corbin-bromel-bors-bridge-foot-fight',[
      ['bromel-pleche','Challenges on foot, loses and yields before beheading.','yielded him'],
      ['bors-younger','Dismounts, wins and begins unhelming the defeated opponent.','unlace his helm'],
    ],'The intended killing is prevented by the appeal for mercy. Both are alive.'),
    scene('The oath to yield to Launcelot at Whitsunday','corbin-bromel-bors-bridge-oath',[
      ['bors-younger','Spares Bromel under an oath to submit at the next Whitsun.','Whitsunday that next cometh'],
      ['bromel-pleche','Swears on the sword cross and departs.','sware upon the cross'],
    ],'Launcelot is an absent future recipient. This is a promised court appearance, not already completed submission.'),
    scene('Bors welcomed by Pelles and Elaine','corbin-bors-pelles-elaine-welcome',[
      ['bors-younger','Rides into Corbin and receives hospitality.','rode unto King Pelles'],
      ['pelles','Welcomes the guest on learning the Launcelot kinship.','the king and Elaine'],
      ['elaine-pelles-daughter','Shares the warm welcome.','made him great cheer'],
    ],'The bridge combat is over. The family’s knowledge of the guest follows his kin identification rather than assumed prior acquaintance.'),
    scene('Bors reports Launcelot’s imprisonment','corbin-bors-launcelot-captivity-report',[
      ['elaine-pelles-daughter','Wonders why Launcelot has visited only once.','he came never here but once'],
      ['bors-younger','Reports a half-year imprisonment with Morgan.','this half year'],
    ],'This is offstage captivity news, not proof Morgan is at Corbin or an exact link to every earlier Morgan imprisonment. The later Camelot meeting supplies release implicitly without a narrated escape.'),
    scene('Galahad’s parentage confirmed to Bors','corbin-bors-galahad-recognition',[
      ['bors-younger','Sees the child’s resemblance and weeps joyfully after confirmation.','passing like Sir Launcelot'],
      ['elaine-pelles-daughter','Holds the child and identifies Launcelot as father.','this child he gat upon me'],
      ['galahad','Is physically present in his mother’s arms.','child in her arms'],
    ],'This directly confirms the infant’s presence, unlike earlier future prophecies. Bors’s prayer for his prowess is not a completed adult achievement.'),
    scene('The Grail procession and the child’s prophecy','corbin-bors-grail-procession',[
      ['corbin-grail-bearing-maiden','Carries the Grail and prophesies Galahad’s future place and success.','a maiden bare that Sangreal'],
      ['bors-younger','Receives the prophecy and joins devotion.','Sir Bors'],
      ['galahad','Is the present child identified by the bearer.','this child is Galahad'],
    ],'The dove and golden censer are narrated again. Elaine and Pelles remain from the meal context for final silent-cast completion; future Grail achievement is not current action.'),
    scene('The maiden vanishes with the Grail','corbin-bors-grail-procession',[
      ['corbin-grail-bearing-maiden','Vanishes carrying the Grail as the dove flies away.','the maiden vanished'],
    ],'The vessel leaves with its bearer; it does not remain available in Bors’s inventory. Vanishing is not an explicit death.'),
    scene('The dangers of the Castle Adventurous explained','corbin-bors-pelles-night-warning',[
      ['bors-younger','Calls the place Castle Adventurous.','Castle Adventurous'],
      ['pelles','Explains its spiritual tests and Gawaine’s prior poor result.','good living'],
    ],'The title names Corbin’s extraordinary testing setting, not necessarily a different distant castle. Gawaine is an absent previous visitor; moral assessment belongs to Pelles’s explanation.'),
    scene('Bors insists on staying and consents to confession','corbin-bors-pelles-night-warning',[
      ['bors-younger','Insists on the night’s adventure and accepts confession.','I will be shriven'],
      ['pelles','Warns of shame and advises clean confession.','confessed clene'],
    ],'The agreement precedes the performed confession. No named priest is supplied.'),
    scene('The narrator recalls Bors’ former union and child','narrative-commentary',[],
      'Bors is confessed. The narrator then recalls his only prior sexual union with Brangoris’s daughter and their child named Elaine in this text. Do not confuse this child with Pelles’s daughter, invent a present birth, or silently substitute a different traditional child name.'),
    scene('The armoured vigil in the many-doored chamber','corbin-bors-many-door-bedchamber',[
      ['bors-younger','Enters the chamber, dismisses everyone and lies down still armed.','would unarm him'],
    ],'Closed doors and solitary occupancy are explicit. Pelles, Elaine, Galahad and the household must not persist as hidden physical participants in this vigil.'),
    scene('The flaming spear wounds Bors’ shoulder','corbin-bors-many-door-bedchamber',[
      ['bors-younger','Sees a spearhead like a burning taper and suffers a shoulder wound a handbreadth deep.','into the shoulder'],
    ],'The weapon appears without a named wielder. “Seemed” qualifies the fire appearance; the painful wound is directly narrated and persists through the later fight.'),
    scene('The first sword battle in the chamber','corbin-bors-night-knight-chamber',[
      ['corbin-night-knight-pedivere','Enters armed and challenges Bors.','Arise, sir knight'],
      ['bors-younger','Fights despite his shoulder wound and pushes the opponent to a door.','I am sore hurt'],
    ],'The opponent is named Pedivere next chapter. The doors connect adjacent chambers, not an invented teleportation or a whole new castle.'),
    scene('The knight rests and renews the fight','corbin-bors-night-knight-chamber',[
      ['corbin-night-knight-pedivere','Retires to the adjoining chamber, rests and returns fresh.','rested him a great while'],
      ['bors-younger','Faces the renewed attack.','new battle with Sir Bors'],
    ],'Only the opponent receives the stated rest. Bors remains wounded and does not automatically obtain the same recovery.'),
  ]},
  {book:11,chapter:5,scenes:[
    scene('Bors bars the knight’s retreat and forces surrender','corbin-bors-night-knight-chamber',[
      ['bors-younger','Blocks the retreat door, throws the opponent and gains surrender.','betwixt the knight and that chamber door'],
      ['corbin-night-knight-pedivere','Yields after losing access to rest.','that knight yielded him'],
    ],'This resolves the renewed duel without a death. The retreat route is materially blocked rather than magically erased.'),
    scene('Pedivere named and sworn to appear at court','corbin-bors-pedivere-oath',[
      ['corbin-night-knight-pedivere','Names himself Pedivere of the Straight Marches and swears to yield at court.','Pedivere of the Straight Marches'],
      ['bors-younger','Requires next Whitsun surrender as his prisoner and releases him.','at Whitsunday next coming'],
    ],'Keep him distinct from similarly named Pedivere/Pediv ere in earlier stories pending final identity review. His future court attendance is not enacted here.'),
    scene('The arrows and quarrels from an unknown opening','corbin-bors-night-projectiles',[
      ['bors-younger','Rests and is struck in exposed places by many arrows and bolts from an unknown opening.','hurt him in the bare places'],
    ],'No visible archers or exact entry points are supplied. Do not invent named attackers, window trajectories or a fixed wound count.'),
    scene('The lion takes Bors’ shield and is slain','corbin-bors-night-lion',[
      ['bors-younger','Loses his shield to the lion and beheads the beast with his sword.','smote off the lion’s head'],
    ],'The lion is directly experienced in the night adventure and dies; the shield’s return is not narrated. Keep it separate from the ensuing symbolic dragon spectacle.'),
    scene('The vision of dragon and leopard','corbin-bors-symbolic-court-vision',[
      ['bors-younger','Sees a dragon and leopard fight and interprets forehead letters as Arthur.','thought that the letters'],
    ],'Record Bors’s witnessed symbolic vision without killing or physically moving King Arthur. The dragon/leopard are visionary forms, not confirmed transformations of historical characters.'),
    scene('The small dragons destroy the old dragon','corbin-bors-symbolic-court-vision',[
      ['bors-younger','Sees many small dragons emerge and destroy the larger one.','all the small dragons slew the old dragon'],
    ],'The approximate hundred is a visionary comparison. No literal hundred new creatures or present Arthur death should enter the ordinary world-state model.'),
    scene('The harper with two adders sings of Joseph','corbin-bors-night-harper-hall',[
      ['corbin-old-harper','Appears with apparent adders and sings of Joseph’s coming to Britain.','two adders about his neck'],
      ['bors-younger','Witnesses the old man’s song.','there came an old man'],
    ],'The passage presents a marvellous night experience. The harper is unnamed; Joseph is a historical song subject, not a new physical arrival.'),
    scene('The instruction to depart','corbin-bors-night-harper-hall',[
      ['corbin-old-harper','Tells Bors to leave after praising his achievement and future potential.','go from thence'],
    ],'Bors hears the instruction but does not immediately leave the entire castle; further visions follow before the morning departure.'),
    scene('The dove and the end of the tempest','corbin-bors-night-dove-vision',[
      ['bors-younger','Sees an apparent white dove with censer as the tempest and scent change.','tempest ceased'],
    ],'“Seemed” marks his perception. The sudden calm is part of the marvellous experience, not evidence a normal weather station or map climate has permanently changed.'),
    scene('The four tapers and the Spear of Vengeance','corbin-bors-four-children-spear-vision',[
      ['bors-younger','Sees four children with tapers and an old man with censer and spear.','four children'],
      ['corbin-spear-vengeance-old-man','Carries the named Spear of Vengeance.','the spear of vengeance'],
    ],'The four unnamed children are distinct observed figures. Do not merge this old man with the harper solely from age, or transfer the spear into Bors’s custody.'),
  ]},
  {book:11,chapter:6,scenes:[
    scene('The message about Launcelot’s worldly and spiritual deeds','corbin-bors-spear-old-man-instruction',[
      ['corbin-spear-vengeance-old-man','Sends Bors to warn Launcelot that sin prevents spiritual achievement.','go ye to your cousin'],
    ],'The old man’s spiritual judgment is spoken instruction. Launcelot is absent; the narrator now uses cousin for Bors beside earlier nephew terminology.'),
    scene('The women and the silver altar','corbin-bors-silver-altar-vision',[
      ['bors-younger','Sees four women enter the bright chamber and kneel before a silver altar.','four gentlewomen'],
    ],'The apparent bishop is described “as it had been”; do not invent a named historical bishop or conflate the four women with the preceding four children.'),
    scene('The suspended sword and the command to leave','corbin-bors-suspended-sword-vision',[
      ['bors-younger','Is temporarily blinded by the hovering sword’s brightness and hears a departure command.','as at that time Sir Bors was blind'],
    ],'The blindness is explicitly momentary. The sword hovers and is not taken; the voice has no named speaker and does not authorize a new ordinary person record.'),
    scene('The morning farewell to Pelles','corbin-bors-morning-farewell',[
      ['bors-younger','Withdraws to bed until morning.','backward to his bed'],
      ['pelles','Greets the guest joyfully next morning.','made great joy'],
    ],'No detailed treatment or healing of Bors’s shoulder and projectile wounds is supplied. Surviving to travel does not justify inventing a miracle cure.'),
    scene('Bors reports the adventures to Launcelot','camelot-bors-corbin-report',[
      ['bors-younger','Rides to Camelot and reports Corbin’s adventures.','rode to Camelot'],
      ['launcelot','Is found alive and free to hear the report.','there he found Sir Launcelot'],
    ],'This supersedes the earlier reported Morgan captivity without supplying release mechanics. Do not invent an unseen rescue or apply imprisonment after this direct presence.'),
    scene('Guenever hears of Galahad and reproaches Launcelot','camelot-guenever-child-news-rebuke',[
      ['guenever','Hears the child news and angrily calls Launcelot false.','called him false knight'],
      ['launcelot','Receives repeated reproaches.','many rebukes'],
    ],'Elaine and Galahad remain absent subjects of court news. Guenever has not yet heard the explanation of drugging and identity deception.'),
    scene('The enchantment explained and Launcelot excused','camelot-guenever-launcelot-explanation',[
      ['launcelot','Explains being made to lie with Elaine under Guenever’s likeness.','by enchantment'],
      ['guenever','Accepts the explanation and excuses him.','held Sir Launcelot excused'],
    ],'Her knowledge changes through the account. This does not establish she consented to being impersonated or took part in the earlier scheme.'),
    scene('The return from the war with Claudas and the feast proclaimed','arthur-france-return-feast-proclamation',[
      ['arthur','Is reported returned from war on Claudas and proclaims a great feast.','the king was come again'],
    ],'France’s war and territorial gains are retrospective summary, not a newly witnessed battle. Claudas remains an absent opponent; rebellious lords are expressly excluded from the invitation.'),
  ]},
  {book:11,chapter:7,scenes:[
    scene('Elaine asks Pelles leave to attend the feast','corbin-elaine-feast-permission',[
      ['elaine-pelles-daughter','Asks to attend Arthur’s announced feast.','give her leave'],
      ['pelles','Approves with instructions for lavish dress and spending.','spare not for no cost'],
    ],'Permission precedes travel. Galahad is not explicitly listed in the departing party, so do not carry the infant automatically into every court scene.'),
    scene('The rich company prepared','elaine-brisen-rich-camelot-route',[
      ['brisen','Advises preparation of the rich retinue.','advice of Dame Brisen'],
      ['elaine-pelles-daughter','Travels with twenty knights, ten ladies and further gentlewomen, on a hundred horses.','an hundred horses'],
    ],'The horse total does not establish a hundred named people. The source’s lady/maiden terms for Brisen are role descriptions, not different individuals.'),
    scene('Elaine received by Arthur and the knights','camelot-elaine-feast-arrival',[
      ['elaine-pelles-daughter','Arrives richly arrayed to general admiration.','Dame Elaine was the fairest'],
      ['arthur','Personally meets and salutes her.','he met her and saluted her'],
      ['guenever','Is named among the admiring court.','Queen Guenever'],
      ['tristram','Is explicitly among the welcoming knights.','Sir Tristram'],
      ['bleoberis','Joins the named greeters.','Sir Bleoberis'],
      ['gawaine','Welcomes her with the others.','Sir Gawaine'],
    ],'Many other knights attend without enumeration. This retrospective court scene does not inherit the end-of-Book-X itinerary as a continuous same-day route.'),
    scene('Launcelot avoids greeting Elaine','camelot-launcelot-elaine-avoidance',[
      ['launcelot','Sees Elaine and avoids speaking from shame over threatening her before.','he would not salute her'],
      ['elaine-pelles-daughter','Is the visible avoided guest.','when Sir Launcelot saw her'],
    ],'The narrator supplies the motive and continued attraction. Neither attraction nor shame retroactively grants informed consent to the drugged encounter.'),
    scene('Elaine’s distress and Brisen’s renewed promise','camelot-elaine-brisen-second-deception-plan',[
      ['elaine-pelles-daughter','Is distressed at avoidance and welcomes the plan to bring him to bed again.','That were me lever'],
      ['brisen','Promises a second night of deceptive access.','this night he shall lie with you'],
    ],'A second planned deception is distinct from the earlier Case encounter. Elaine’s emotional “slayeth me” is not actual death.'),
    scene('The courteous meeting conceals their feelings','camelot-guenever-elaine-formal-meeting',[
      ['elaine-pelles-daughter','Meets Guenever with outward courtesy only.','nothing with hearts'],
      ['guenever','Reciprocates the formal pleasant appearance without warmth.','either made other good cheer'],
    ],'Their inner hostility is explicitly narrated. Public beauty praise does not make this a sincere reconciliation.'),
    scene('The adjoining chambers assigned','camelot-guenever-elaine-adjoining-chambers',[
      ['guenever','Orders Elaine housed near her own chamber under one roof.','nigh her chamber'],
      ['elaine-pelles-daughter','Is lodged as commanded.','so it was done'],
    ],'Adjacent chambers enable overhearing later; they are distinct rooms, not a shared bed. No detailed floor plan or compass direction is supplied.'),
    scene('Guenever commands Launcelot to await her summons','camelot-guenever-launcelot-night-arrangement',[
      ['guenever','Summons Launcelot for the night and distrustfully invokes Elaine.','when I send for you'],
      ['launcelot','Reaffirms the prior encounter was against his will and promises to wait.','against my will'],
    ],'This authentic intended summons is later impersonated by Brisen. Guenever’s jealous allegation is not proof Launcelot plans a willing visit to Elaine.'),
    scene('Brisen discovers the plan and promises to impersonate the messenger','camelot-brisen-second-false-summons-plan',[
      ['brisen','Learns the private arrangement by her craft and plans to pose as Guenever’s messenger.','he shall ween'],
      ['elaine-pelles-daughter','Approves the renewed plan out of love for Launcelot.','Now well is me'],
    ],'Guenever and Launcelot do not know their plan is intercepted. Brisen is a deliberate deceiver, not a legitimate messenger appointed by the queen.'),
  ]},
  {book:11,chapter:8,scenes:[
    scene('Brisen brings the false summons to Launcelot','camelot-launcelot-bedside-false-summons',[
      ['brisen','Comes after bedtime claiming Guenever awaits.','My lady, Queen Guenever'],
      ['launcelot','Trusts the false summons and agrees to follow.','ready to go with you'],
    ],'His assent is to visit Guenever, not informed agreement to Elaine. The real queen has not sent this messenger.'),
    scene('Launcelot led to Elaine’s chamber','camelot-elaine-second-deception-bedchamber',[
      ['launcelot','Puts on a gown, carries his sword and is led to the wrong bed.','weened that he had had another'],
      ['brisen','Leads him by the finger and departs after placing them together.','she departed'],
      ['elaine-pelles-daughter','Knowingly receives the deceived knight.','the lady was glad'],
    ],'This second sexual encounter uses enchantment and identity deception; his mistaken gladness is not informed consent. Brisen explicitly leaves, preventing a false continuing physical bedchamber cast.'),
    scene('Guenever’s messenger finds the empty bed','camelot-guenever-true-messenger-route',[
      ['guenever','Sends a genuine attendant to summon Launcelot.','sent one of her women'],
      ['guenever-launcelot-true-summons-woman','Finds the bed cold and returns the report.','found the bed cold'],
    ],'The real messenger is distinct from Brisen. Launcelot is absent from his own room; the report does not establish he knowingly rejected the queen.'),
    scene('The queen’s sleepless anger','camelot-guenever-angry-night-chamber',[
      ['guenever','Lies distressed and sleepless four or five hours.','four or five hours'],
    ],'The narrative’s mad-woman comparison expresses extreme anger and sorrow, not a clinical diagnosis or actual death.'),
    scene('Launcelot speaks of Guenever in his sleep','camelot-elaine-second-deception-bedchamber',[
      ['launcelot','Falls asleep and habitually speaks aloud of Guenever.','clatter in his sleep'],
      ['elaine-pelles-daughter','Sleeps with him.','Dame Elaine both'],
    ],'The disclosed affair is actual reported sleep speech, not a conscious confession to the listening queen or proof he recognizes Elaine while asleep.'),
    scene('Guenever hears and coughs aloud','camelot-adjoining-chambers-overhearing',[
      ['guenever','Hears his loud speech from her room and coughs in anger.','the queen heard him'],
      ['launcelot','Wakes and recognizes her cough.','he knew her heming'],
    ],'Sound crosses adjacent rooms. The people do not become physically co-located merely because they can hear each other.'),
    scene('Launcelot realizes the deception and meets the queen','camelot-chamber-floor-rebuke',[
      ['launcelot','Realizes Guenever is not beside him and leaps up in his shirt.','he lay not by the queen'],
      ['guenever','Meets him and angrily banishes him from her sight and court.','never abide in my court'],
    ],'This is recognition of the renewed deception. The encounter does not show Launcelot first explaining the trick before the queen’s rebuke.'),
    scene('Launcelot collapses under the rebuke','camelot-chamber-floor-swoon',[
      ['launcelot','Swoons on the floor from sorrow.','fell down to the floor'],
      ['guenever','Leaves him after the rebuke.','Queen Guenever departed'],
    ],'His loss of consciousness is not death. The queen’s departure ends her immediate physical attendance at his waking leap.'),
    scene('The leap into the thorny garden','camelot-bay-window-thorn-garden',[
      ['launcelot','Wakes, leaps from a bay window and is scratched on face and body by thorns.','all to scratched'],
    ],'The garden injuries are explicit. No broken limbs or suicidal death is stated; the flight continues.'),
    scene('The narrator’s account of two years unrecognized','launcelot-two-year-unrecognized-wandering',[
      ['launcelot','Wanders severely disordered and unrecognized for two years in the narrator’s summary.','he ran two year'],
    ],'This summarizes a future interval that subsequent scenes unpack. Do not advance every immediate search or court reaction two years before it begins, or use dehumanizing phrasing as a diagnosis.'),
  ]},
  {book:11,chapter:9,scenes:[
    scene('Elaine reproaches Guenever for Launcelot’s flight','camelot-elaine-guenever-flight-reproach',[
      ['elaine-pelles-daughter','Says she saw the swoon and leap, blames Guenever and invokes Arthur and Galahad.','she saw how he swooned'],
      ['guenever','Receives Elaine’s accusation.','unto Queen Guenever'],
    ],'Elaine’s speech suppresses her own role in the deception; her blame is not neutral narrator exoneration. Her “mad for ever” claim is a fearful prediction, not a permanent state that overrides later recovery.'),
    scene('Elaine ordered to leave and keep Launcelot’s counsel','camelot-elaine-guenever-departure-order',[
      ['guenever','Orders daylight departure and secrecy for Launcelot’s safety.','discover not his counsel'],
    ],'Elaine is the addressee. The queen fears disclosure may kill him; no actual death occurs or immediate town-wide announcement is ordered.'),
    scene('The two women grieve over the missing knight','camelot-elaine-guenever-shared-grief',[
      ['elaine-pelles-daughter','Recalls his painful groan and fears permanent loss.','I dare undertake'],
      ['guenever','Joins the lament and believes him lost forever.','we have lost him for ever'],
    ],'Their shared despair is not evidence they know his current location or that he is dead. The source later narrates recovery.'),
    scene('Arthur escorts Elaine through the forest','arthur-elaine-hundred-knights-farewell-road',[
      ['elaine-pelles-daughter','Leaves the next morning.','took her leave'],
      ['arthur','Escorts her through a forest with more than a hundred knights.','more than an hundred knights'],
    ],'No infant is explicitly named in the escort. The rich arrival retinue and royal escort should not be mechanically merged into one exact headcount.'),
    scene('Elaine tells Bors how Launcelot fled','elaine-bors-forest-flight-report',[
      ['elaine-pelles-daughter','Reports the flight but denies having displeased Launcelot herself.','I said never nor did never'],
      ['bors-younger','Asks his whereabouts and blames both women.','betwixt you both'],
    ],'Her self-exculpation is contradicted by the actual deception narrative. The report adds his naked sword in hand at the shirt-clad leap; no retcon that he was wholly weaponless is warranted.'),
    scene('Bors asks Elaine to detain Arthur while he returns','elaine-bors-forest-search-arrangement',[
      ['bors-younger','Plans to return to rebuke Guenever and asks Elaine to distract Arthur.','hold my lord Arthur with a tale'],
      ['elaine-pelles-daughter','Promises to watch for Launcelot while continuing to blame the queen.','all that I may do'],
    ],'Arthur remains in the escort but is not an informed participant in this diversion. Elaine’s promise of self-sacrifice is not an actual fatal act.'),
    scene('Brisen urges the search and speaks of a miraculous cure','brisen-elaine-bors-search-counsel',[
      ['brisen','Urges immediate search and says recovery will need a miracle.','but by miracle'],
      ['elaine-pelles-daughter','Weeps at the warning.','wept Dame Elaine'],
      ['bors-younger','Shares the sorrow and leaves.','so did Sir Bors'],
    ],'The narrator explicitly identifies Brisen as the prior enchanter. Her concern now does not erase responsibility or itself heal Launcelot.'),
    scene('Bors reproaches the queen','camelot-bors-guenever-flight-rebuke',[
      ['bors-younger','Returns and rebukes Guenever for loss of the kin group’s leader.','Fie on your weeping'],
      ['guenever','Weeps on seeing him.','she wept'],
    ],'Bors’s accusation is a distressed character response, not a complete impartial account of the deception. Launcelot is absent and missing, not a confirmed corpse.'),
    scene('Ector and Lionel join the lament','camelot-launcelot-kin-lament',[
      ['bors-younger','Asks what the kin group will do.','what shall we do'],
      ['ector-de-maris','Joins the lament.','Sir Ector de Maris'],
      ['lionel','Adds his grief.','Lionel'],
    ],'Their direct presence is now explicit. Guenever remains the immediately preceding listener unless later movement is stated; no search party has yet departed in this cut.'),
  ]},
  {book:11,chapter:10,scenes:[
    scene('Guenever swoons and asks the three knights to search','camelot-guenever-search-appeal',[
      ['guenever','Swoons, revives and kneels to beg the three to find Launcelot.','besought them to seek him'],
      ['bors-younger','Lifts and revives the queen.','took her up, and dawed her'],
    ],'Ector and Lionel are the other two present knights. “Dead swoon” is loss of consciousness, not actual death.'),
    scene('The queen funds the three searchers','camelot-three-kin-search-departure',[
      ['guenever','Sends ample treasure for search expenses.','treasure enough'],
      ['bors-younger','Departs with the other two after arming and mounting.','Sir Bors, Sir Ector, and Sir Lionel'],
      ['ector-de-maris','Leaves as one of the three funded searchers.','took their horses and their armour'],
      ['lionel','Joins the mounted search.','departed'],
    ],'Funding is an actual provision but no exact sum is specified. The queen does not ride with them.'),
    scene('The unsuccessful quarter-year search','three-kin-quarter-year-launcelot-search',[
      ['bors-younger','Searches wilderness with the two companions for nearly a quarter year.','nigh a quarter of a year'],
      ['ector-de-maris','Shares poor lodging and fruitless inquiries.','never hear word of him'],
      ['lionel','Is one of the sorrowful searchers.','these three knights'],
    ],'Launcelot’s shirt and sword are the sought description, not direct sighting. Their unsuccessful search does not prove he is dead or outside every queried region.'),
    scene('Melion charged to carry the news','three-kin-melion-road-message',[
      ['melion-tartare','Meets the searchers en route to Arthur and agrees to carry their failure report.','Sir Melion de Tartare'],
      ['bors-younger','Asks him to inform the court they have no news.','tell my lord Arthur'],
    ],'Ector and Lionel remain Bors’s fellows. Melion is known to them already, but his destination is not a present court arrival until next.'),
    scene('The report and the new band of twenty-three','camelot-melion-twenty-three-search-party',[
      ['melion-tartare','Reaches court and delivers the report.','told the king, and the queen'],
      ['arthur','Desires a wider search.','great desire of King Arthur'],
      ['guenever','Especially urges the new expedition.','in especial by the queen'],
      ['gawaine','Joins the newly sworn search.','Sir Gawaine'],
      ['uwaine-morgan-son','Is named in the search roster.','Sir Uwaine'],
      ['sagramore','Joins the five named leaders.','Sir Sagramore le Desirous'],
      ['aglavale','Sets out among the five.','Sir Aglovale'],
      ['percivale','Joins his brother and eighteen unnamed companions.','Sir Percivale de Galis'],
    ],'Five named plus eighteen others totals twenty-three, separate from the original three. Uwaine’s exact identity needs final confirmation; regional search scope is England, Wales and Scotland.'),
    scene('The narrator recalls Launcelot’s hardship','launcelot-wilderness-hunger-cold-thirst',[
      ['launcelot','Endures cold, hunger and thirst while missing.','cold, hunger, and thirst'],
    ],'The narrative shifts to a separate offstage route without placing the searchers near him. The hardship is actual, not a reported rumor of death.'),
    scene('The search divided into smaller parties','twenty-three-search-party-division',[],
      'The twenty-three divide into groups of two, three, four and five with arranged rendezvous. Exact membership is not supplied except the following Aglavale–Percivale pair; do not invent assignments for the rest.'),
    scene('The brothers visit their mother','aglavale-percivale-mother-court',[
      ['aglavale','Rides with Percivale to their mother.','Sir Aglovale and Sir Percivale'],
      ['percivale','Shares the family visit.','rode together'],
      ['pellinore-widow','Receives her two sons with tears of joy.','their mother that was a queen'],
    ],'The mother is unnamed. The wording does not create a second queen for every later reference or put the dead father at the reunion.'),
    scene('The queen mourns her husband and two sons','aglavale-percivale-mother-court',[
      ['pellinore-widow','Says two of her four sons are dead and names Lamorak as a cause of lasting grief.','now be twain slain'],
    ],'The other dead son is not named in this speech. Do not infer that Tor, the father’s nonmarital son, belongs to her four or kill a living brother solely to reconcile totals.'),
    scene('The request to remain and Percivale’s refusal','aglavale-percivale-mother-court',[
      ['pellinore-widow','Kneels and asks both sons to stay home.','abide at home with her'],
      ['percivale','Refuses because noble lineage calls them to arms.','we may not'],
    ],'Aglavale is the other addressee. The refusal is an expressed value choice, not physical inability to remain.'),
    scene('The mother’s lament and swoon at their departure','aglavale-percivale-mother-farewell',[
      ['pellinore-widow','Recalls Pellinore’s and Lamorak’s killings and swoons as the sons leave.','fell in swooning'],
    ],'Pellinore’s murder is attributed to Gawaine and Gaheris in her account. The mother remains alive, as the next chapter explicitly revives her.'),
  ]},
  {book:11,chapter:11,scenes:[
    scene('The mother’s squire sent after the brothers','pellinore-widow-squire-dispatch',[
      ['pellinore-widow','Revives and sends a squire with ample money.','when she was awaked'],
      ['aglavale-mother-doomed-squire','Takes the provision after the departing sons.','sent a squire after them'],
    ],'The mother has not died from the prior swoon. No precise money amount is supplied.'),
    scene('The squire sent back to comfort her','brothers-mother-squire-return-road',[
      ['aglavale','Declines the squire’s travelling company with Percivale.','would not suffer him to ride'],
      ['percivale','Joins the instruction to return and comfort their mother.','sent him home again'],
      ['aglavale-mother-doomed-squire','Turns back carrying their request for blessing.','comfort their mother'],
    ],'This squire separates from the brothers and is distinct from the later surviving Aglavale squire at Cardican.'),
    scene('The baron questions the squire’s service','goodewin-castle-squire-lodging',[
      ['aglavale-mother-doomed-squire','Seeks lodging after dark and names Aglavale as his lord.','I serve a good knight'],
      ['goodewin','Questions the visitor’s origin and service.','whom he served'],
    ],'Goodewin is named below. The squire expects the name to help, without knowing the host’s grievance.'),
    scene('The order to kill the squire','goodewin-castle-squire-murder',[
      ['goodewin','Orders the innocent messenger killed as revenge for his brother.','thou shalt die on part of payment'],
      ['aglavale-mother-doomed-squire','Is dragged outside and killed by the household.','slew him without mercy'],
    ],'The master orders and unnamed men perform the killing. Aglavale is absent and cannot prevent it.'),
    scene('The body discovered at the churchyard','aglavale-percivale-squire-churchyard',[
      ['aglavale','Finds people preparing the corpse for burial and asks what happened.','What is there'],
      ['percivale','Rides with his brother to the churchyard.','Sir Aglovale and Sir Percivale'],
      ['squire-murder-churchyard-informant','Reports the shameful killing that night.','A good man start forth'],
    ],'The squire’s corpse is physically present. The burial has not yet taken place, allowing the later priory interment.'),
    scene('The cause of the murder reported','aglavale-percivale-squire-churchyard',[
      ['squire-murder-churchyard-informant','Explains the host killed him for serving Aglavale.','therefore the lord commanded'],
      ['aglavale','Identifies himself and promises swift revenge.','I am that same knight'],
    ],'The report makes the grievance known to the brother. The intended revenge is not a completed killing yet.'),
    scene('The brothers enter the castle on foot','goodewin-castle-brothers-gate',[
      ['aglavale','Orders dismounting and announces himself through the porter.','tell him that I am Sir Aglovale'],
      ['percivale','Enters on foot after handing horses to attendants.','betook their horses to their men'],
    ],'Their men keep the mounts outside. The porter is a present unnamed messenger, not automatically one of the murderers.'),
    scene('Goodewin faces Aglovale','goodewin-castle-revenge-court',[
      ['goodewin','Arms, confronts Aglavale and admits the messenger’s killing over Gawdelin.','Sir Gawdelin'],
      ['aglavale','Demands the cause of his mother’s squire’s murder.','my mother’s squire'],
    ],'Goodewin is now named and admits responsibility. Gawdelin is an absent dead brother, not a newly killed present knight.'),
    scene('Aglovale admits killing Gawdelin and condemns the squire’s murder','goodewin-castle-revenge-court',[
      ['aglavale','Admits killing Gawdelin and calls him a betrayer of women and knights.','I avow it I slew him'],
      ['goodewin','Defies the announced revenge.','I defy thee'],
    ],'The judgment of Gawdelin’s conduct is Aglavale’s stated justification. It does not supply a full witnessed earlier duel.'),
    scene('Aglovale fights Goodewin while Percivale defeats the others','goodewin-castle-two-front-fight',[
      ['aglavale','Fights the lord directly.','Then they lashed together'],
      ['goodewin','Meets Aglavale in the duel.','as eagerly as'],
      ['percivale','Kills everyone who physically withstands him and drives others away.','slain all that would withstand him'],
    ],'The remnant’s deaths are actual but unnumbered; do not turn refusal to face him into death for every resident. The lions are a comparison.'),
    scene('Goodewin beheaded','goodewin-castle-lord-death',[
      ['aglavale','Throws the lord, unhelms him and beheads him.','struck off his head'],
      ['goodewin','Dies at Aglavale’s hands.','Sir Goodewin at the earth'],
    ],'This is explicit death after the admission and duel. No later pardon or surrender is stated.'),
    scene('The squire buried at a priory','aglavale-percivale-squire-priory-burial',[
      ['aglavale','Remounts and arranges the dead squire’s priory burial with Percivale.','let carry the dead squire'],
      ['percivale','Shares the departure and interment.','there they interred him'],
    ],'The body moves from churchyard to priory. No named coffin, tomb inscription or funeral priest is supplied.'),
  ]},
  {book:11,chapter:12,scenes:[
    scene('The search brings the brothers to Cardican','cardican-brothers-search-lodging',[
      ['aglavale','Continues the fruitless search and lodges with Percivale at Cardican.','Cardican'],
      ['percivale','Shares the lodging after inquiries across many countries.','lodged together'],
    ],'The search has not found Launcelot. Cardican is a named new castle, not automatically Corbin or every earlier Cardigan spelling.'),
    scene('Percivale persuades Aglovale’s squire to ride away secretly','cardican-percivale-midnight-departure',[
      ['percivale','Orders a secret midnight ride and promises protection from his brother.','I shall be thy warrant'],
      ['aglavale-cardican-squire','Agrees despite fearing Aglavale’s anger.','he will slay me'],
    ],'This squire is alive and distinct from the messenger buried in XI.11. His feared punishment is not a narrated intention or actual killing by Aglavale.'),
    scene('The chained knight at the stone bridge','percivale-persides-chain-stone-bridge',[
      ['percivale','Arrives after noon and sees a knight chained at the waist to a stone pillar.','a bridge of stone'],
      ['persides-bridge-prisoner','Appeals to be freed.','loose me of my bonds'],
    ],'The prisoner is named next. The travelling squire’s silent attendance needs final source review; do not automatically remove him because the prose focuses on his master.'),
    scene('Persides explains his captivity','percivale-persides-chain-stone-bridge',[
      ['persides-bridge-prisoner','Names himself and reports being imprisoned for refusing a lady’s sexual demand.','my name is Sir Persides'],
      ['percivale','Asks name and cause.','for what cause'],
    ],'Possible identity with Persides de Bloise remains unresolved. The coercive lady is an absent reported captor, not physically in this bridge conversation.'),
    scene('The chain cut and Persides slightly wounded','percivale-persides-chain-stone-bridge',[
      ['percivale','Cuts the chain and hauberk, accidentally nicking the prisoner.','cut atwo the chain'],
      ['persides-bridge-prisoner','Is freed with a slight wound and praises the force.','hurt him a little'],
    ],'The hypothetical fatal stroke without the chain is not actual death. Damage to the hauberk and the small injury are explicit.'),
    scene('The guardian thrown over the bridge into a vessel','percivale-stone-bridge-guardian-fall',[
      ['persides-bridge-prisoner','Warns of the attacking rider.','Beware, sir'],
      ['percivale','Meets and throws him over the bridge edge.','over a part of the bridge'],
      ['persides-castle-bridge-guardian','Falls into a little vessel rather than drowning.','a little vessel under the bridge'],
    ],'The narrator explicitly makes drowning counterfactual. Do not kill the guardian or assign a named identity.'),
    scene('Persides mounted and his servants demanded back','persides-coercive-lady-castle-demand',[
      ['percivale','Gives the captured horse to Persides and demands the servants released.','the knight’s horse'],
      ['persides-bridge-prisoner','Receives the mount and accompanies the approach.','mount up him'],
      ['persides-coercive-castle-lady','Returns all servants from fear of the threat.','she delivered them all'],
    ],'Threatened killing of everyone is not performed. The captured guardian’s horse has a definite new rider; Persides’s original mount remains unaccounted for.'),
    scene('Percivale condemns the coercive custom','persides-coercive-lady-tower',[
      ['percivale','Rebukes the lady visible in a tower for punishing refusal of sexual service.','this is a shameful custom'],
      ['persides-coercive-castle-lady','Hears from her tower position.','a lady that stood in that tower'],
    ],'He defers abolishing the entire practice because of his greater quest. Do not claim the custom has been fully ended merely because this captive is freed.'),
    scene('Hospitality at Persides’ own castle','persides-own-castle-hospitality',[
      ['persides-bridge-prisoner','Brings his rescuer to his own castle and hosts him overnight.','his own castle'],
      ['percivale','Accepts the night’s hospitality.','all that night'],
    ],'This home is distinct from the coercive lady’s castle at the bridge. The freed servants can accompany but their individual movement is not enumerated.'),
    scene('The message to Arthur and Aglovale','percivale-persides-morning-message',[
      ['percivale','After mass and breakfast sends Persides to report the rescue and warn Aglavale not to seek him.','seek not after me'],
    ],'Persides receives the instruction. The stated refusal to return before finding Launcelot is a vow, not completed future fulfillment.'),
    scene('The vow concerning Kay and Mordred’s mockery','percivale-persides-morning-message',[
      ['percivale','Sends a challenge of reputation to Kay and Mordred over his knighting-day mockery.','their mocks and scorns'],
    ],'The earlier ceremony narrative did not detail these insults; this later recollection supplies them without a fabricated flashback scene. Kay and Mordred are absent message addressees.'),
    scene('The report at court and Aglovale’s displeasure','arthur-persides-percivale-report',[
      ['persides-bridge-prisoner','Reaches Arthur and reports Percivale’s actions.','rode unto King Arthur'],
      ['arthur','Receives the report at court.','told there'],
      ['aglavale','Learns the secret departure and calls it unkind.','unkindly'],
    ],'Aglavale is now at court without a narrated return route from Cardican. Percivale remains absent and searching; no forced reunion occurs.'),
  ]},
  {book:11,chapter:13,scenes:[
    scene('Persides delivers the challenge to Kay and Mordred','arthur-persides-percivale-reputation-message',[
      ['persides-bridge-prisoner','Praises Percivale and gives both men his challenge of reputation.','Sir Percivale greeteth you'],
      ['kay','Receives the message from the rescued knight.','Sir Kay'],
      ['mordred','Is the other named recipient.','Sir Mordred'],
    ],'Delivery is now completed, unlike the earlier request. The brothers’ future comparative reputation remains a vow, not a numerical contest already judged.'),
    scene('Arthur defends Percivale’s promise','arthur-persides-percivale-reputation-message',[
      ['kay','Recalls the youth’s unpromising appearance.','unlike to prove a good knight'],
      ['mordred','Joins Kay’s retrospective judgment.','Sir Kay and Sir Mordred'],
      ['arthur','Predicts noble deeds from Percivale’s family.','he must needs prove'],
    ],'These character opinions do not undo the direct recent rescues. Percivale is absent and does not hear this exchange.'),
    scene('The stranger with damaged shield and helm','percivale-ector-forest-unknown-joust',[
      ['percivale','Meets an armed stranger and falls in their immediate joust.','smitten to the earth'],
      ['ector-de-maris','Meets Percivale while his shield and helmet are already damaged.','a broken shield and a broken helm'],
    ],'Ector’s name is disclosed later. Prior equipment damage is observed but its exact cause is not supplied.'),
    scene('Percivale demands the foot battle','percivale-ector-forest-unknown-duel',[
      ['percivale','Rises with sword and shield and demands foot combat to the uttermost.','Alight'],
      ['ector-de-maris','Agrees and puts his horse away.','put his horse from him'],
    ],'The horse is released nearby, not slain. The initial fall has not incapacitated Percivale completely.'),
    scene('The long battle and the many wounds','percivale-ector-forest-unknown-duel',[
      ['percivale','Fights nearly half a day with little rest and at least fifteen wounds.','less wounds than fifteen'],
      ['ector-de-maris','Suffers the same minimum wounds while relying on greater experience.','a wise fighting knight'],
    ],'Both bleed severely but neither is yet dead. The minimum applies to each, not a total of fifteen shared wounds.'),
    scene('Percivale asks a name and an end to the quarrel','percivale-ector-forest-unknown-duel',[
      ['percivale','Requests a pause and name, regretting the trivial quarrel.','a simple matter'],
    ],'Ector is the addressee. The request begins recognition rather than a completed surrender or death.'),
    scene('Ector and Percivale identify one another','percivale-ector-mutual-recognition',[
      ['ector-de-maris','Names himself Launcelot’s brother and acknowledges unprecedented wounds.','my name is Sir Ector de Maris'],
      ['percivale','Gives his name and fears his quest ends in death.','my name is Sir Percivale de Galis'],
    ],'Each recognizes a fellow searcher only now. Percivale’s “ye have slain me” is a belief while alive, not a certified death event.'),
    scene('Ector asks for a priest and concealment of the cause','percivale-ector-mutual-death-fears',[
      ['ector-de-maris','Fears death, requests a priest and asks that Launcelot not learn Percivale caused it.','bring me a priest'],
    ],'The proposed account to Launcelot is a requested future concealment, not already delivered news. No priest is physically present and Ector is not dead.'),
    scene('Percivale too weak to undertake the journey','percivale-ector-mutual-death-fears',[
      ['percivale','Cannot ride for help because blood loss barely allows standing.','unnethe stand'],
    ],'The request for a priest is not fulfilled here. Both remain wounded at the same forest site until the miraculous intervention.'),
  ]},
  {book:11,chapter:14,scenes:[
    scene('The two knights despair and Percivale prays','percivale-ector-forest-grail-healing',[
      ['percivale','Stops despairing and kneels in prayer.','made his prayer devoutly'],
      ['ector-de-maris','Shares the grief before the prayer.','both great dole'],
    ],'The narrator’s praise of Percivale’s faith is an attributed character appraisal, not a medical explanation of injury severity.'),
    scene('The Grail passes and both knights are healed','percivale-ector-forest-grail-healing',[
      ['percivale','Glimpses the vessel and maiden and is instantly restored.','both were as whole'],
      ['ector-de-maris','Shares the complete bodily healing and thanksgiving.','of hide and limb'],
    ],'Actual healing is explicit and supersedes near-death wounds. The bearer is only dimly seen; do not automatically identify her with Corbin’s earlier maiden or assign her an ordinary route through the forest.'),
    scene('Ector explains the holy vessel','percivale-ector-grail-explanation',[
      ['percivale','Asks why they have been healed at the point of death.','what may this mean'],
      ['ector-de-maris','Explains the vessel and its sacred blood under the story’s religious tradition.','part of the holy blood'],
    ],'The explanation is the knight’s account within the narrative. It does not transfer the vessel to either man’s inventory.'),
    scene('Percivale describes his glimpse of the maiden','percivale-ector-grail-explanation',[
      ['percivale','Describes the white-clad bearer with a vessel in both hands.','all in white'],
    ],'This is a recollection of the just-passed vision, not a second procession or a newly named present woman.'),
    scene('The damaged harness repaired and the journey resumed','percivale-ector-post-healing-ride',[
      ['percivale','Reclaims horse and equipment, repairs what he can and rides on.','amended their harness'],
      ['ector-de-maris','Shares the repairs and mounted departure.','mounted upon their horses'],
    ],'Healing restored bodies, not automatically pristine armour: the source explicitly requires repair of the damaged gear. Both original mounts remain available.'),
    scene('The two knights share their search adventures','percivale-ector-shared-search-road',[
      ['ector-de-maris','Describes his long unsuccessful search for Launcelot.','never could hear witting'],
      ['percivale','Shares his own adventures during their ride.','either told other'],
    ],'They are now a combined two-man party. Their reports do not put Launcelot physically nearby or prove his death.'),
    scene('The transition to the twelfth book','narrative-commentary',[],
      'Retained colophon closes Book XI and announces Book XII. The narrative division is not an in-world event or a new location.'),
  ]},
]
