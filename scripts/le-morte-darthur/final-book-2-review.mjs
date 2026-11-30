// Final source-anchored editorial decisions, independent of the working ledger.
const court='camelot-balin-sword-court'
const p=(id,state,quote,place=court)=>[id,'person',state,place,quote]
const g=(id,state,quote,place=court)=>[id,'collective',state,place,quote]
export const finalBook2Reviews=[{book:2,chapter:1,scenes:[
  ['The wars of the early reign','commentary',[],
    'Retrospective reign summary. Uther is already dead; the many unnamed kings and Arthur’s wars are not a newly staged physical meeting or fresh death.'],
  ['Tidings brought to London','direct',[
    p('arthur','Receives eyewitness news of Rience’s invasion and promises resistance.','King Arthur was at London','london-royal-court'),
    p('rience-invasion-eyewitness-knight','Reports that he personally saw the invading host.','I saw the host myself','london-royal-court'),
  ],'Rience’s host, burned lands and victims are reported offstage. The reporting knight is not automatically Rience’s earlier beard-demand messenger.'],
  ['The summons to Camelot','direct',[
    p('arthur','Orders a proclamation summoning armed nobles to Camelot for council and jousts.','said the king','london-royal-court'),
  ],'The decree does not yet place Arthur or every summoned noble at Camelot. No named herald is supplied. Camelot’s name is expressly period-qualified in the source.'],
  ['The maiden from Avelion','direct',[
    p('arthur','Arrives with his barons and receives Lile’s messenger.','the king was come thither'),
    g('camelot-summoned-baronage','Arrives and lodges for the gathering.','all his baronage'),
    p('lile-sword-messenger','Presents herself as the messenger of Lile of Avelion.','there was come a damosel'),
  ],'Lile is the absent sender, not the physically present sword-bearing messenger. The exact lodging rooms are not specified.'],
  ['The sword at the girdle','direct',[
    p('lile-sword-messenger','Reveals the girded sword and explains the claimed conditions for drawing it.','she girt with a noble sword'),
    p('arthur','Asks why she wears the encumbering sword.','said, Damosel, for what cause'),
  ],'The maiden reports previous failures at Rience’s court. The virtue conditions are her claims, not a validated moral ranking of every knight. No past tester is physically here through that report.'],
  ['Arthur undertakes the test','direct',[
    p('arthur','Offers to try first as an example for his barons.','I will myself assay'),
    p('lile-sword-messenger','Receives Arthur’s offer to test the sword.','draw at your sword'),
  ],'Arthur expressly avoids claiming he is the best knight. The proposed test has not yet occurred.'],
  ['Arthur’s attempt','direct',[
    p('arthur','Fails to draw the sword despite pulling eagerly.','the sword would not out'),
    p('lile-sword-messenger','Says the successful knight will need little force and adds lineage conditions.','said the damosel'),
  ],'Failure alone does not prove Arthur guilty of every vice listed in the test. The instruction to the barons precedes their actual attempts. The sword remains sheathed at her girdle.'],
  ['The barons’ attempts','direct',[
    g('camelot-sword-testing-round-table-barons','Attempts in succession without drawing the sword.','Most of all the barons of the Round Table'),
    p('lile-sword-messenger','Laments that no one has succeeded at this court.','the damosel made great sorrow'),
    p('arthur','Defends his knights’ worth despite their failure.','said Arthur'),
  ],'Most of those present attempt; not every Round Table member in all time. The early Round Table reference precedes the later marriage gift and must be retained as a source chronology tension.'],
]},{book:2,chapter:2,scenes:[
  ['Balin’s release recalled','summary',[
    p('balin','Is released after more than half a year’s imprisonment for killing Arthur’s cousin.','he was delivered out of prison',null),
    g('balin-release-mediating-barons','Secures Balin’s release through intercession.','good means of the barons',null),
  ],'This recalls the release explaining his presence, not a fresh killing of Arthur’s cousin at the sword test. Northumberland is his origin, not the current prison endpoint. Arthur is named as imprisoning king but not individually staged at the release.'],
  ['The poorly clothed knight','direct',[
    p('balin','Enters the court quietly and watches from outside the press.','he went privily into the court'),
  ],'His confidence and poor clothing are explicit; neither establishes magic nor absence of merit. The anonymous onlookers are not individually enumerated by his viewpoint.'],
  ['Balin asks to try','direct',[
    p('balin','Calls to the departing maiden and argues that clothing does not determine worth.','this knight Balin called unto her'),
    p('lile-sword-messenger','Initially doubts him because of his clothing, then grants the trial.','ye shall assay to do what ye may'),
    p('arthur','Receives the maiden’s leave-taking before Balin interrupts.','leave of Arthur'),
    g('camelot-sword-testing-round-table-barons','Is addressed in the maiden’s farewell.','of all the barons'),
  ],'She begins departure but does not leave before Balin’s request. Her initial prejudice and later concession are successive judgments, not two different women.'],
  ['The sword drawn','direct',[
    p('balin','Draws the sword easily and admires it.','drew it out easily'),
    p('arthur','Marvels at Balin’s successful drawing.','the king and all the barons great marvel'),
    p('lile-sword-messenger','Praises Balin and predicts further marvels.','said the damosel'),
    g('camelot-sword-testing-round-table-barons','Marvels at the success after the earlier failures.','all the barons great marvel'),
    g('camelot-knights-envious-of-balin','Resents Balin’s success.','many knights had great despite of Balin'),
  ],'The resentment group is a subset of the court, not additional bodies in counts. Her praise of perfect virtue is attributed speech. The sword is actually drawn, distinct from Arthur’s lake sword.'],
  ['The sword requested back','direct',[
    p('lile-sword-messenger','Requests the drawn sword back.','give me the sword again'),
    p('balin','Refuses to surrender the sword unless forced.','this sword will I keep'),
  ],'Drawing the sword does not by itself establish that its bearer consented to Balin retaining it. The dispute concerns actual custody.'],
  ['The maiden’s warning','direct',[
    p('lile-sword-messenger','Warns that the sword will kill Balin’s dearest friend and destroy him.','said the damosel'),
    p('balin','Accepts the risk and still refuses to return the weapon.','said Balin'),
  ],'Future killing and destruction are warnings, not present death states. The dearest friend is not yet named as a participant.'],
  ['The maiden departs','direct',[
    p('lile-sword-messenger','Leaves sorrowfully after her unsuccessful demand.','the damosel departed'),
  ],'Her endpoint is unstated; do not fabricate an immediate arrival in Avelion or return the sword to her custody.'],
  ['Balin prepares to leave','direct',[
    p('balin','Sends for horse and armour and takes leave of Arthur.','took his leave of King Arthur'),
    p('arthur','Receives Balin’s request to depart.','King Arthur'),
  ],'This is preparation and leave-taking, not his completed exit. Unspecified equipment-fetchers are not named physical attendants.'],
  ['Arthur asks Balin to remain','direct',[
    p('arthur','Admits misinformation, offers advancement and asks Balin to stay or return soon.','said the king'),
    p('balin','Thanks Arthur but insists on departing for now.','said Balin'),
  ],'Arthur acknowledges prior wrong treatment; this does not retroactively erase the stated killing or the imprisonment. Balin remains preparing to leave at the final boundary.'],
  ['The knights’ judgement','direct',[
    g('camelot-balin-witchcraft-accusers','Claims that Balin succeeded by witchcraft rather than might.','most part of the knights of the Round Table'),
  ],'This is the knights’ accusation, not a proven explanation of the sword test. Balin and Arthur are not individually restaged as listeners by this short collective speech.'],
]},{book:2,chapter:3,scenes:[
  ['The Lady of the Lake arrives','direct',[
    p('sword-lady-of-lake','Arrives mounted and requests the promised gift.','a lady that hight the Lady of the Lake'),
    p('arthur','Is greeted and reminded of his promise.','saluted King Arthur'),
    p('balin','Is still making ready to leave when the Lady arrives.','this knight was making him ready to depart'),
  ],'The promise and sword identify her as Arthur’s first lake benefactor, distinct from later Nimue. Balin has not yet left town.'],
  ['The lake sword named','direct',[
    p('arthur','Asks the name of his lake sword and reaffirms the gift within his power.','said Arthur'),
    p('sword-lady-of-lake','Names the sword Excalibur and glosses it as Cut-steel.','The name of it, said the lady, is Excalibur'),
  ],'This explicit lake naming coexists with the earlier name used for the broken sword. Balin’s separately drawn sword is not Excalibur.'],
  ['The Lady’s demand','direct',[
    p('sword-lady-of-lake','Demands Balin’s head or the sword maiden’s, alleging family killings.','I ask the head of the knight'),
    p('arthur','Hears the demanded payment under his promise.',{from:'The lake sword named',text:'ask what ye will',reason:'The Lady immediately answers Arthur’s invitation to name the gift; the exchange is uninterrupted.'}),
  ],'The deaths of her brother and father are claims about prior events. Neither corpse nor the sword maiden is physically introduced by this demand.'],
  ['Arthur refuses the demand','direct',[
    p('arthur','Refuses either head as incompatible with his honour.','said King Arthur'),
    p('sword-lady-of-lake','Insists she will accept no other gift.','said the lady'),
  ],'Arthur does not authorize either killing. The refusal does not settle every allegation about the prior family deaths.'],
  ['Balin sees the Lady','direct',[
    p('balin','Recognizes the Lady as his mother’s destroyer and threatens her.','When Balin was ready to depart'),
    p('sword-lady-of-lake','Is confronted by Balin after demanding his head.','he went to her straight'),
  ],'The narrative attributes his mother’s death to her means, while later dialogue specifies burning. The unnamed person who tells Balin of the demand is not individually staged.'],
  ['The blow in Arthur’s court','direct',[
    p('balin','Beheads the Lady with his sword in Arthur’s presence.','he smote off her head'),
    ['sword-lady-of-lake','body','Is killed by beheading in the royal court.',court,'smote off her head'],
    p('arthur','Witnesses the beheading under his safe-conduct.','before King Arthur'),
  ],'The Lady is actually dead, not merely threatened or enchanted. This act violates Arthur’s refusal and protection; no transfer of the lake sword occurs.'],
  ['Arthur’s rebuke','direct',[
    p('arthur','Condemns the safe-conduct violation and orders Balin out of court.','said Arthur'),
    p('balin','Justifies himself by accusing the Lady of causing his mother’s burning.','said Balin'),
  ],'Arthur rejects the justification as grounds for killing her in his presence. The mother’s death and other destroyed knights are prior claims, not current physical victims. The order precedes Balin’s actual departure.'],
  ['The head carried to the hostelry','direct',[
    p('balin','Carries the severed head to his lodging and meets his squire.','bare it with him to his hostelry','balin-camelot-hostelry'),
    p('balin-squire','Meets Balin and regrets the offence to Arthur.','he met with his squire','balin-camelot-hostelry'),
    ['sword-lady-severed-head','body','Is carried by Balin to the hostelry.','balin-camelot-hostelry','took up the head of the lady'],
  ],'The head is a part of the dead Lady, not a second living character. Her remaining body is not carried to the lodging by this sentence.'],
  ['Balin and his squire outside town','summary',[
    p('balin','Rides out of town with his squire.','they rode forth out of the town','camelot-outside-town'),
    p('balin-squire','Accompanies Balin beyond the town.','they rode forth','camelot-outside-town'),
  ],'The plural continues the explicitly paired knight and squire. The next cut locates the head in their custody but no unnamed travelling companions are supplied.'],
  ['The charge to the squire','direct',[
    p('balin','Orders the head sent to his Northumberland friends and plans to confront Rience.','said Balin','camelot-outside-town'),
    p('balin-squire','Receives the head and mission, then asks where to meet again.','said the squire','camelot-outside-town'),
    ['sword-lady-severed-head','body','Is entrusted to the squire for Balin’s friends.','camelot-outside-town','take thou this head'],
  ],'Arthur’s court is a proposed reunion place, not their current endpoint. Balin hopes defeating Rience will restore favour; neither success nor pardon has occurred.'],
  ['The two part ways','summary',[
    p('balin','Separates from his squire to pursue his own undertaking.','his squire and he departed'),
    p('balin-squire','Leaves on the separate head-delivery errand.','departed at that time'),
  ],'Their actual destinations are not yet reached. The Northumberland friends are absent recipients, not another present party.'],
  ['The Lady’s burial','summary',[
    p('arthur','Mourns and arranges a rich burial for the Lady.','the king buried her richly'),
    g('camelot-mourning-lake-lady-court','Mourns the death and shame of the court killing.','all the court made great dole'),
    ['sword-lady-of-lake','body','Is richly buried after the court mourns her.',null,'buried her richly'],
  ],'The burial site is unstated and the head has departed separately. Do not restore the head or conflate the dead Lady with a later living lake woman.'],
]},{book:2,chapter:4,scenes:[
  ['Lanceor asks leave','direct',[
    p('lanceor','Requests permission to pursue Balin from envy and anger.','his name was Lanceor'),
    p('arthur','Gives Lanceor leave to avenge the offence to his court.','said Arthur'),
  ],'Lanceor is an Irish king’s son but his father is unnamed; no automatic link to Anguish, Agwisance or Rience. The narrator’s orgulous and his self-ranking are preserved as characterization, not a universal combat ranking.'],
  ['Lanceor prepares at his lodging','direct',[
    p('lanceor','Goes to his lodging to prepare for pursuit.','went to his hostelry','lanceor-camelot-hostelry'),
  ],'This is his lodging, not necessarily Balin’s earlier hostelry. He has not yet reached the mountain.'],
  ['Merlin hears the account','direct',[
    p('merlin','Arrives at court and hears about the sword test and the Lady’s death.','came Merlin unto the court'),
  ],'The informant is unnamed. Balin, the dead Lady and prior testers are the subjects of a report, not newly attending the briefing.'],
  ['Merlin explains the maiden’s errand','direct',[
    p('merlin','Accuses the sword maiden of seeking revenge on her brother.','said Merlin'),
    p('lile-sword-messenger','Is explicitly present again during Merlin’s accusation.','this same damosel that here standeth'),
    g('camelot-merlin-errand-listeners','Protests Merlin’s initial accusation.','Say not so, said they'),
  ],'The maiden departed in II.2 and is here again without a narrated return; preserve that gap. Her brother, slain lover and Lile appear only in Merlin’s account. His accusation is attributed testimony, not an enacted past scene.'],
]},{book:2,chapter:5,scenes:[
  ['Merlin’s account continues','direct',[
    p('merlin','Explains Lile’s sword scheme and predicts Balin’s destruction.','I know it as well as ye'),
    p('arthur','Hears the prediction that Balin will honour him before dying.','my Lord Arthur'),
    p('lile-sword-messenger','Remains the accused subject in the continuing court explanation.',{section:'book-2-chapter-4',from:'Merlin explains the maiden’s errand',text:'this same damosel that here standeth',reason:'The next chapter opens by continuing Merlin’s unfinished explanation, with no departure of the explicitly standing maiden.'}),
  ],'The chapter is the uninterrupted second half of Merlin’s speech, not Lile actually handing over the sword here. Balin and the maiden’s brother are offstage. The future destruction is not a current death.'],
  ['Lanceor rides after Balin','summary',[
    p('lanceor','Arms fully and rides rapidly in pursuit of Balin.','the knight of Ireland armed him'),
  ],'The prepared Irish pursuer is Lanceor. Balin is the target ahead, not yet a co-located combatant.'],
  ['The challenge on the mountain','direct',[
    p('lanceor','Catches sight of Balin and challenges him over the court offence.','the knight Lanceor','balin-lanceor-mountain'),
    p('balin','Turns to answer and reluctantly accepts the encounter.','said Balin','balin-lanceor-mountain'),
  ],'Balin’s explanation repeats his grievance against the Lady; she is dead, not present. Lanceor confirms Arthur’s court as his origin without proving Arthur ordered this precise lethal challenge.'],
  ['The mounted encounter','direct',[
    p('balin','Pierces Lanceor’s shield, armour and body into his horse’s croup.','Balin hit him through the shield','balin-lanceor-mountain'),
    p('lanceor','Shatters his spear and suffers the penetrating thrust.','the Irish knight smote Balin','balin-lanceor-mountain'),
    ['lanceor-mountain-horse','animal','Is pierced through the croup by Balin’s spear.','balin-lanceor-mountain','the horse’s croup'],
  ],'The fatal outcome is explicitly confirmed in the next cut; this immediate blow records the injury rather than guessing a separate death time. The horse’s death is not stated.'],
  ['Balin turns back toward Lanceor','direct',[
    p('balin','Turns and draws his sword before realizing he has already killed Lanceor.','wist not that he had slain him','balin-lanceor-mountain'),
    ['lanceor','body','Lies dead after Balin’s spear thrust.','balin-lanceor-mountain','lie as a dead corpse'],
  ],'The narrator explicitly confirms he had slain him. The drawn sword delivers no additional death blow; Balin’s knowledge catches up with the actual outcome.'],
]},{book:2,chapter:6,scenes:[
  ['The maiden on the palfrey','direct',[
    p('balin','Sees a maiden approaching rapidly on a palfrey.','he looked by him','balin-lanceor-mountain'),
    p('colombe','Rides quickly toward the fallen Lanceor.','a damosel that came riding full fast','balin-lanceor-mountain'),
  ],'The later inscription identifies this woman as Colombe. That name is not yet spoken to Balin. Her palfrey is a distinct live animal, not Lanceor’s wounded mount.'],
  ['The maiden sees Lanceor','direct',[
    p('colombe','Sees her lover dead and condemns Balin in grief.','she espied that Lanceor was slain','balin-lanceor-mountain'),
    p('balin','Is addressed as responsible for the loss.','O Balin','balin-lanceor-mountain'),
    ['lanceor','body','Lies slain where Colombe finds him.','balin-lanceor-mountain','Lanceor was slain'],
  ],'Two bodies slain is her figurative expression while she still lives. It must not set her death before the later explicit act.'],
  ['Lanceor’s sword taken','direct',[
    p('colombe','Takes Lanceor’s sword and faints.','she took the sword','balin-lanceor-mountain'),
    ['lanceor','body','Remains dead as his lover takes his weapon.','balin-lanceor-mountain','her love that lay dead'],
  ],'The acquired weapon is Lanceor’s sword, neither of Balin’s two swords. A swoon is not Colombe’s death.'],
  ['Balin tries to take the sword','direct',[
    p('colombe','Revives, grieves and retains a tight grip on the sword.','when she arose','balin-lanceor-mountain'),
    p('balin','Tries to take the weapon but stops short of hurting her.','he went unto her','balin-lanceor-mountain'),
  ],'The attempted disarming fails; custody stays with Colombe. Balin’s restraint and the later dispute over prevention are preserved separately.'],
  ['The maiden’s last act','direct',[
    ['colombe','body','Dies by falling upon her lover’s sword.','balin-lanceor-mountain','rove herself through the body'],
    p('balin','Is beside Lanceor’s beloved when she suddenly uses the retained sword.',{from:'Balin tries to take the sword',text:'he went unto her',reason:'The fatal act immediately interrupts the attempted disarming, without time or place change.'},'balin-lanceor-mountain'),
  ],'The narrative and following burial confirm her death. This act is distinct from the earlier swoon and does not involve a new attack by Balin.'],
  ['Balin’s remorse','direct',[
    p('balin','Regrets Lanceor’s death and mourns the lovers’ loss.','said Balin','balin-lanceor-mountain'),
    ['colombe','body','Lies dead after her sudden self-inflicted wound.','balin-lanceor-mountain','had destroyed herself'],
    ['lanceor','body','Remains dead beside his lover.','balin-lanceor-mountain','death of this knight'],
  ],'Balin now understands the grief arising from both deaths. His regret does not undo them or settle Merlin’s later accusation.'],
  ['The arms at the forest edge','direct',[
    p('balin','Turns from the bodies and recognizes Balan by his arms.','turned his horse','balin-lanceor-mountain'),
    p('balan','Is seen near the great forest in recognizable arms.','his brother Balan','balin-mountain-forest-edge'),
  ],'Recognition is by heraldry at a distance, before their physical reunion. The dead lovers are behind Balin rather than riding with him.'],
  ['The brothers meet','direct',[
    p('balin','Removes his helm and embraces his brother with tears.','they put off their helms','balin-mountain-forest-edge'),
    p('balan','Kisses Balin in joy and pity at the reunion.','kissed together','balin-mountain-forest-edge'),
  ],'The two are distinct brothers even though the later fatal encounter will involve failed recognition. Neither dies or swaps identity here.'],
  ['Balan’s search recalled','direct',[
    p('balan','Explains hearing of Balin’s release at Four Stones and searching for him.','Then Balan said','balin-mountain-forest-edge'),
    p('balin','Hears his brother’s account of the search.','met with you','balin-mountain-forest-edge'),
  ],'The earlier informant and Four Stones meeting are reported, not physically replayed. No current relocation to that castle occurs.'],
  ['Balin recounts his adventures','direct',[
    p('balin','Tells Balan about the sword, the Lady’s death and Arthur’s anger.','Balin told his brother','balin-lanceor-mountain'),
    p('balan','Shares sorrow over Lanceor’s beloved and counsels acceptance of adventure.','said Balan','balin-lanceor-mountain'),
    ['lanceor','body','Is indicated as lying dead where the brothers speak.','balin-lanceor-mountain','lieth here dead'],
    ['colombe','body','Remains the dead maiden whose loss they lament.','balin-lanceor-mountain','death of this damosel'],
  ],'The source’s here explicitly locates the brothers by the bodies again; the short return from the sightline is compressed. Arthur, the Lake Lady and earlier court witnesses are only reported.'],
  ['The proposed journey to Terrabil','direct',[
    p('balin','Proposes confronting Rience at Terrabil to regain Arthur’s favour.','said Balin','balin-lanceor-mountain'),
    p('balan','Agrees to help his brother in the venture.','said Balan','balin-lanceor-mountain'),
  ],'Rience’s siege is reported and Terrabil is their intended destination. They have not yet ridden there or obtained pardon.'],
]},{book:2,chapter:7,scenes:[
  ['The brothers prepare to depart','direct',[
    p('balin','Urges departure after the reunion.','said Balin','balin-lanceor-mountain'),
    p('balan','Receives his brother’s proposal to ride on.','well be we met','balin-lanceor-mountain'),
  ],'The plural invitation continues the two-brother exchange, not an accomplished journey before the dwarf arrives.'],
  ['The dwarf from Camelot','direct',[
    p('camelot-lanceor-mourning-dwarf','Arrives, mourns the bodies and warns of vengeance from Lanceor’s kin.','there came a dwarf','balin-lanceor-mountain'),
    p('balin','Admits killing Lanceor but explains the defensive combat.','said Balin','balin-lanceor-mountain'),
    p('balan','Asks why the newcomer demands to know the killer.','said Balan','balin-lanceor-mountain'),
    ['lanceor','body','Is found dead by the arriving dwarf.','balin-lanceor-mountain','this knight that is here dead'],
    ['colombe','body','Lies among the dead lovers found at the site.','balin-lanceor-mountain','found the dead bodies'],
  ],'The threatened kin pursuit is future and unnamed. Balin’s account of motive is attributed to him; Colombe’s death is separately confirmed.'],
  ['Mark comes upon the bodies','direct',[
    p('mark','Arrives, learns of the deaths from the brothers and mourns.','King Mark','balin-lanceor-mountain'),
    p('balin','Helps explain the lovers’ deaths to Mark.','by the two knights above said','balin-lanceor-mountain'),
    p('balan','Joins the explanation to the arriving king.','the two knights above said','balin-lanceor-mountain'),
    ['lanceor','body','Is seen dead by Mark.','balin-lanceor-mountain','these two bodies dead'],
    ['colombe','body','Lies beside her dead lover when Mark arrives.','balin-lanceor-mountain','two bodies dead'],
  ],'The dwarf has no explicit role in Mark’s exchange and is not automatically carried forward. Mark is now physically introduced rather than merely a future Cornwall name.'],
  ['Mark orders a tomb','summary',[
    p('mark','Vows to stay until a tomb is made and establishes his pavilions.','I will not depart','balin-lanceor-mountain'),
    g('mark-tomb-search-party','Finds a rich tomb in a church while searching the country.','in a church they found one','mark-tomb-source-church'),
  ],'The search is collective and dispersed; the church is unnamed. Mark’s pavilions and the located tomb are different endpoints. His command does not prove the burial already occurred.'],
  ['The burial and inscription','summary',[
    p('mark','Orders burial and an inscription naming both lovers.','the king let put them both in the earth','lanceor-colombe-tomb'),
    ['lanceor','body','Is buried as the Irish king’s son slain by Balin.','lanceor-colombe-tomb','here lieth Lanceor'],
    ['colombe','body','Is buried beside Lanceor and named in the inscription.','lanceor-colombe-tomb','his lady, Colombe'],
  ],'The inscription supplies Colombe’s name and recounts the deaths rather than reenacting them. The tomb is placed over the bodies at the site, not proof they were transported into the church where the tomb was found.'],
]},{book:2,chapter:8,scenes:[
  ['Merlin at the tomb','direct',[
    p('merlin','Arrives and predicts a great nonfatal battle at this site.','in came Merlin','lanceor-colombe-tomb'),
    p('mark','Receives Merlin’s prophecy during the tomb work.','to King Mark','lanceor-colombe-tomb'),
  ],'The two future fighters are not yet named or present. The ongoing burial works provide the endpoint, not a new royal palace.'],
  ['The golden names','direct',[
    p('merlin','Writes Launcelot and Tristram’s future encounter on the tomb in gold letters.','Merlin wrote their names','lanceor-colombe-tomb'),
  ],'Writing names does not physically introduce the named knights or make their later fight happen now. The golden lettering is an actual change to the tomb.'],
  ['Mark asks the stranger’s name','direct',[
    p('mark','Asks the strange prophet’s name.','said King Mark','lanceor-colombe-tomb'),
    p('merlin','Withholds his name and predicts later unwelcome news.','said Merlin','lanceor-colombe-tomb'),
  ],'Mark does not learn Merlin’s identity here. The reference to Tristram and his sovereign lady is future and unnamed regarding the woman.'],
  ['Merlin addresses Balin','direct',[
    p('merlin','Blames Balin for not saving Colombe and predicts the Dolorous Stroke.','said Merlin to Balin','lanceor-colombe-tomb'),
    p('balin','Insists he could not prevent her sudden act.','said Balin','lanceor-colombe-tomb'),
  ],'Their disagreement about prevention remains explicit. The future wounded knight and three impoverished kingdoms are not current injury or devastation states. Colombe is dead and buried, not the living addressee.'],
  ['Balin’s answer to the warning','direct',[
    p('merlin','Takes leave after delivering the warning.','Merlin took his leave','lanceor-colombe-tomb'),
    p('balin','Says he would kill himself if certain of the predicted deed.','Balin said','lanceor-colombe-tomb'),
  ],'Conditional speech does not enact Balin’s death or a self-inflicted wound.'],
  ['Merlin vanishes','direct',[
    p('merlin','Vanishes suddenly after the exchange.','Merlin vanished away suddenly',null),
  ],'Disappearance is an unknown destination, not death or proof he has reached another named place.'],
  ['The knight with two swords','direct',[
    p('balin','Takes leave while visibly bearing two swords.','Balan and his brother','lanceor-colombe-tomb'),
    p('balan','Offers the descriptive title Knight with the Two Swords for Balin.','said Balan','lanceor-colombe-tomb'),
    p('mark','Asks the departing brothers for a name.','said the king','lanceor-colombe-tomb'),
  ],'The title is a descriptive alias for Balin, not Balan or a third knight. The two swords remain distinct objects.'],
  ['The roads part','summary',[
    p('mark','Departs toward Arthur at Camelot.','departed King Mark unto Camelot',null),
    p('balin','Takes the road toward Rience.','Balin took the way toward King Rience',null),
  ],'The directional wording does not prove arrival at either destination. Balan’s continued companionship is explicit in the next two-knight encounter rather than separately inferred from this singular clause.'],
  ['The unnamed traveller','direct',[
    p('balin','Meets the disguised Merlin and demands his name.','said Balin','balin-rience-road'),
    p('balan','Joins his brother in questioning the unnamed traveller.','said the two knights','balin-rience-road'),
    p('merlin','Withholds his identity and offers guidance against Rience.','Merlin disguised','balin-rience-road'),
  ],'The pair does not initially recognize Merlin. A new disguise is not a second man; their destination is learned by the speaker, not reached by the travellers.'],
  ['Balin recognizes Merlin','direct',[
    p('balin','Recognizes Merlin and agrees to follow his advice.','ye are Merlin','balin-rience-road'),
    p('merlin','Urges the brothers onward and warns they will need prowess.','said Merlin','balin-rience-road'),
    p('balan','Is included in his brother’s plural agreement to accept guidance.','we will be ruled by your counsel','balin-rience-road'),
  ],'Recognition changes their knowledge at this boundary. Promised worship and future need are not an accomplished victory or reward.'],
]},{book:2,chapter:9,scenes:[
  ['The woodland lodging','direct',[
    p('merlin','Lodges the brothers in leaves beside the highway and unbridles their horses.','Merlin lodged them','balin-rience-roadside-wood'),
    p('balin','Rests concealed until near midnight.','laid them down to rest them','balin-rience-roadside-wood'),
    p('balan','Shares his brother’s woodland rest.','lodged them in a wood','balin-rience-roadside-wood'),
    ['balin-balan-road-horses','animal','Grazes unbridled while the brothers rest.','balin-rience-roadside-wood','put them to grass'],
  ],'The plural rests and mounts refer to Balin and Balan. No inn or permanent camp is invented.'],
  ['Near midnight','direct',[
    p('merlin','Wakes the brothers and tells them Rience is nearby.','Merlin bade them rise','balin-rience-roadside-wood'),
    p('balin','Is told to rise and prepare for the king’s passage.','bade them rise','balin-rience-roadside-wood'),
    p('balan','Readies with his brother near midnight.','make them ready','balin-rience-roadside-wood'),
  ],'The sixty mounted companions, twenty forward messengers and Lady de Vance’s planned meeting are intelligence in Merlin’s explanation. Neither the lady nor Rience is yet co-located with the brothers.'],
  ['The narrow way','direct',[
    p('balin','Asks which rider is the king.','said Balin','rience-narrow-road-ambush'),
    p('merlin','Points out Rience and the narrow place for interception.','said Merlin','rience-narrow-road-ambush'),
    p('balan','Is shown the passing king with Balin.','Balin and his brother','rience-narrow-road-ambush'),
    p('rience','Is seen riding toward the interception point.','where he rode','rience-narrow-road-approach'),
  ],'The sightline does not yet place the king in hand-to-hand combat. The unnamed narrow road has no exact modern alignment.'],
  ['The attack on Rience’s company','direct',[
    p('balin','Helps knock Rience down, wound him and rout his followers.','Balin and his brother','rience-narrow-road-ambush'),
    p('balan','Shares the attack on the king and his company.','his brother met with the king','rience-narrow-road-ambush'),
    p('rience','Is fiercely wounded and thrown to the ground.','wounded him fiercely','rience-narrow-road-ambush'),
    ['rience-more-than-forty-road-dead','body','Numbers more than forty followers slain in the ambush.','rience-narrow-road-ambush','more than forty of his men'],
    g('rience-surviving-road-retinue','Flees from the brothers’ attack.','the remnant fled',null),
  ],'The earlier sixty riders and twenty advance messengers do not yield a clean exact casualty arithmetic; preserve more than forty. Merlin is not automatically a sword-fighting participant.'],
  ['Rience yields','direct',[
    p('rience','Yields and argues that taking him alive will profit the victors.','slay me not','rience-narrow-road-ambush'),
    p('balin','Returns to the wounded king and receives his surrender.','went they again to King Rience','rience-narrow-road-ambush'),
    p('balan','Joins his brother in accepting the king’s appeal.','yielded him unto their grace','rience-narrow-road-ambush'),
  ],'The king is a living prisoner. The threatened killing is averted, unlike the actual deaths of his followers.'],
  ['Rience placed on the litter','direct',[
    p('balin','Agrees to spare Rience and places him on a horse-litter.','these two knights','rience-narrow-road-ambush'),
    p('balan','Helps place the captured king on the litter.','laid him on a horse-litter','rience-narrow-road-ambush'),
    p('rience','Is laid wounded on the horse-litter for transport.','laid him on a horse-litter','rience-narrow-road-ambush'),
  ],'The litter is actual conveyance preparation. No unseen healer or recovery from wounds is supplied.'],
  ['Merlin reaches Arthur first','direct',[
    p('merlin','Vanishes and reaches Arthur with news of the capture before the brothers.','came to King Arthur aforehand'),
    p('arthur','Asks who captured his enemy and is told he will learn tomorrow.','said King Arthur'),
  ],'The return is narrated as completed, but the captors and Rience remain absent subjects of this report. Merlin withholds their names for now.'],
  ['Rience delivered to the porters','direct',[
    p('balin','Delivers Rience to the porters under his two-sword title.','the knight with the two swords'),
    p('balan','Helps transfer the captured king into porter custody.','Balan his brother'),
    p('rience','Is handed over alive to Arthur’s porters.','King Rience of North Wales'),
    g('arthur-rience-receiving-porters','Accepts custody of the prisoner.','delivered him to the porters'),
  ],'The destination is Arthur’s receiving court gate, with no asserted physical audience of Arthur at this handoff. Custody changes from brothers to porters.'],
  ['The brothers depart at dawn','summary',[
    p('balin','Leaves again at dawn after delivering the prisoner.','they two returned again',null),
    p('balan','Departs with Balin in the early daylight.','in the dawning of the day',null),
  ],'No endpoint for their return is stated and the prisoner stays behind.'],
  ['Arthur questions Rience','direct',[
    p('arthur','Asks the prisoner how he came and who captured him.','King Arthur came then to King Rience'),
    p('rience','Identifies his captors by the two-sword title and brotherhood.','said King Rience'),
  ],'Arthur does not yet connect the title to Balin. The brothers have departed; their praise by the prisoner is not fresh physical presence.'],
  ['The captors identified','direct',[
    p('merlin','Names Balin and Balan and predicts Balin’s short life and further service.','said Merlin'),
    p('arthur','Recognizes his debt to Balin and regrets his prior treatment.','said King Arthur'),
    p('rience','Remains the prisoner during the immediate identification of his captors.',{from:'Arthur questions Rience',text:'King Arthur came then to King Rience',reason:'Merlin answers Arthur’s just-stated ignorance in the continuing prisoner interview, without Rience’s removal.'}),
  ],'Balin’s predicted death is not applied now. Arthur’s gratitude is real but no separate formal pardon is stated.'],
  ['The warning about Nero','direct',[
    p('merlin','Warns that Rience’s brother Nero will attack before noon tomorrow.','said Merlin'),
    p('arthur','Receives the warning to prepare his defence.','make you ready'),
  ],'Nero is now explicitly identified as Rience’s brother, not physically arriving in this conversation. Merlin announces departure without a destination.'],
]},{book:2,chapter:10,scenes:[
  ['The hosts before Terrabil','summary',[
    p('arthur','Arranges his host into ten divisions before the battle.','King Arthur made ready his host','terrabil-battlefield'),
    p('nero','Readies a larger army in ten divisions before Terrabil.','Nero was ready in the field','terrabil-battlefield'),
    g('arthur-terrabil-ten-divisions','Musters for battle under Arthur.','his host in ten battles','terrabil-battlefield'),
    g('nero-terrabil-ten-divisions','Outnumbers Arthur’s force in the opposing formation.','many more people than Arthur had','terrabil-battlefield'),
  ],'Battles here means army divisions. No exact headcount is given. Lot is not yet alongside Nero.'],
  ['Nero’s vanguard','direct',[
    p('nero','Leads the vanguard with most of his people.','Nero had the vanguard','terrabil-battlefield'),
    g('nero-terrabil-vanguard','Forms most of Nero’s force in the forward battle.','most part of his people','terrabil-battlefield'),
  ],'The main force and vanguard are overlapping descriptions, not additive populations.'],
  ['Merlin detains Lot','summary',[
    p('merlin','Holds Lot away from the battle with prophetic storytelling.','Merlin came to King Lot','lot-delayed-terrabil-approach'),
    p('lot','Is detained while Nero’s army is destroyed.','held him with a tale of prophecy','lot-delayed-terrabil-approach'),
  ],'The outcome clause summarizes simultaneous offstage battle; it does not put Nero’s corpse beside Lot or count Lot dead yet.'],
  ['Arthur’s first battle','direct',[
    p('arthur','Kills twenty knights and maims forty in the first battle.','King Arthur slew that day twenty knights','terrabil-battlefield'),
    p('kay','Distinguishes himself as seneschal in the fighting.','Sir Kay the Seneschal','terrabil-battlefield'),
    p('hervis-revel','Performs notable deeds beside Arthur.','Sir Hervis de Revel','terrabil-battlefield'),
    ['arthur-terrabil-twenty-slain','body','Numbers twenty knights personally slain by Arthur.','terrabil-battlefield','twenty knights'],
    g('arthur-terrabil-forty-maimed','Suffers forty maimings by Arthur without stated individual deaths.','maimed forty','terrabil-battlefield'),
  ],'The twenty dead and forty maimed are distinct stated outcomes. The fame lasting Kay’s life is proleptic, not a second present event.'],
  ['The brothers join the field','direct',[
    p('balin','Enters battle under the two-sword title and astonishes the army.','the knight with the two swords','terrabil-battlefield'),
    p('balan','Joins his brother’s remarkable attack.','his brother Balan','terrabil-battlefield'),
    p('arthur','Praises the brothers as the best knights he has seen.','King Arthur said himself','terrabil-battlefield'),
    g('arthur-terrabil-observing-knights','Marvels at the brothers’ prowess.','all the knights marvelled','terrabil-battlefield'),
  ],'Angels or devils are the onlookers’ similes, not a supernatural species change.'],
  ['Nero’s defeat reported to Lot','direct',[
    p('lot-nero-defeat-messenger','Reports Nero and his people destroyed and Nero slain.','came one to King Lot','lot-delayed-terrabil-approach'),
    p('lot','Laments the delay and accuses Merlin of deception.','said King Lot','lot-delayed-terrabil-approach'),
  ],'Nero’s death is explicitly reported; his body is not present at the report. All his people is the messenger’s aggregate claim, not a complete named casualty list. Merlin is blamed but not newly staged by the insult.'],
  ['Merlin’s choice explained','commentary',[],
    'Narrator explains Merlin’s foreknowledge and preference for Arthur’s survival over Lot’s. Counterfactual destruction if Lot had arrived earlier is not an actual Arthur death or a replayed consultation.'],
  ['Lot considers his course','direct',[
    p('lot','Debates treaty or renewed attack and resolves to fight.','said King Lot of Orkney','lot-delayed-terrabil-approach'),
    p('lot-fresh-attack-adviser','Urges attack because Arthur’s army is tired.','said a knight','lot-delayed-terrabil-approach'),
  ],'The adviser is an unnamed individual, not automatically Merlin. Weariness of Arthur’s host is the tactical assessment, not an invented medical diagnosis.'],
  ['Lot’s host advances','direct',[
    p('lot','Advances with his host and is put to the worse.','King Lot and his host','terrabil-battlefield'),
    p('balin','Helps Arthur’s force defeat Lot’s attack.','the knight with the two swords','terrabil-battlefield'),
    p('balan','Shares the renewed action against Orkney.','his brother Balan','terrabil-battlefield'),
    g('arthur-terrabil-fighting-knights','Meets and defeats the fresh attack.','Arthur’s knights','terrabil-battlefield'),
    g('lot-orkney-terrabil-host','Advances banners and joins the spear clash.','they advanced banners','terrabil-battlefield'),
  ],'Arthur is the possessive commander reference in this cut, not a separately described individual blow.'],
  ['Lot in the foremost front','direct',[
    p('lot','Maintains the foremost fighting position despite being overmatched.','King Lot held him in the foremost front','terrabil-battlefield'),
    g('lot-orkney-terrabil-host','Is sustained by Lot’s resistance.','all his host was borne up by his hands','terrabil-battlefield'),
  ],'His former service to Arthur and marital grievance are historical explanation. Neither Margawse nor Mordred is physically on the battlefield.'],
  ['Pellinore meets Lot','direct',[
    p('pellinore','Misses his intended stroke and cuts Lot’s horse’s neck.','his right name was called Pellinore','terrabil-battlefield'),
    p('lot','Falls with his struck horse.','fell to the ground with King Lot','terrabil-battlefield'),
    ['lot-terrabil-horse','animal','Falls after Pellinore strikes its neck.','terrabil-battlefield','smote the horse’s neck'],
  ],'The Strange Beast title identifies Pellinore. No horse recovery or explicit death is supplied here.'],
  ['The stroke through Lot’s helm','direct',[
    p('pellinore','Strikes Lot through helm and head to the brows.','Pellinore smote him','terrabil-battlefield'),
    ['lot','body','Receives the fatal head blow confirmed by the ensuing rout.','terrabil-battlefield','through the helm and head unto the brows'],
  ],'The next clause explicitly calls this Lot’s death. The blow is by Pellinore, not Balin or Balan despite Merlin’s earlier broad prediction about the eleven.'],
  ['The Orkney host breaks','direct',[
    g('lot-orkney-terrabil-host','Flees after its king’s death.','all the host of Orkney fled',null),
    ['orkney-rout-slain','body','Includes many killed during the rout.','terrabil-battlefield','slain many mothers’ sons'],
  ],'An unnamed number dies and others flee. Mothers’ sons is descriptive, not proof every mother is physically at the battle.'],
  ['The later vengeance anticipated','prolepsis',[],
    'Gawaine’s killing of Pellinore ten years after his knighting is future narrative. Pellinore remains alive in the current sequence; Gawaine is not inserted into this battlefield as his killer now.'],
  ['The fallen kings interred','summary',[
    ['terrabil-twelve-fallen-kings','body','Is interred in Saint Stephen’s, including Lot and Nero.','camelot-saint-stephens','twelve kings on the side of King Lot with Nero'],
    ['terrabil-other-fallen','body','Is buried in a great rock apart from the royal interment.','camelot-great-rock-burial','the remnant of knights and of others'],
  ],'The source gives twelve kings, not a verified identity list equalling all eleven Bedegraine rulers plus Nero. Do not kill Uriens or other later living kings to force that interpretation.'],
]},{book:2,chapter:11,scenes:[
  ['The family at the interment','direct',[
    ...[['margawse','Margawse'],['gawaine','Gawaine'],['agravaine','Agravaine'],['gaheris','Gaheris'],['gareth','Gareth'],['uriens','King Uriens'],['morgan','Morgan le Fay']].map(([id,name],i)=>p(id,`Attends the royal interment among the explicitly named family (${i+1} of seven).`,name,'camelot-saint-stephens')),
  ],'Uriens is physically alive at this burial, showing why the anonymous twelve cannot automatically be the Bedegraine eleven. Ewaine is identified through his father but is not listed as attending.'],
  ['Lot’s rich tomb','summary',[
    p('arthur','Orders Lot’s tomb made especially rich beside his own.','King Arthur let make the tomb','camelot-saint-stephens'),
  ],'Arthur’s own tomb is prepared while he is alive; the possessive does not signify his present burial.'],
  ['The twelve metal figures','summary',[
    p('arthur','Commissions twelve gilded royal figures beneath his own sword-bearing image.','Arthur let make twelve images','camelot-saint-stephens'),
  ],'The metal figures and perpetual tapers are objects, not twelve resurrected kings or an actual second Arthur standing above them.'],
  ['Merlin speaks of the candles','direct',[
    p('merlin','Explains his craft and predicts the candles will end at his death before the Grail adventures.','All this made Merlin','camelot-saint-stephens'),
    p('arthur','Hears the explanation of the magical monument.','he told the king','camelot-saint-stephens'),
  ],'The future extinction and Grail adventures are not enacted. Candles remain lit at this point.'],
  ['The warning about Balin','direct',[
    p('merlin','Again predicts Balin’s Dolorous Stroke and ensuing vengeance.','he told Arthur','camelot-saint-stephens'),
    p('arthur','Receives the repeated warning about Balin.','Arthur','camelot-saint-stephens'),
  ],'The continuing speaker is Merlin, not an unidentified new adviser. Balin is absent from this report.'],
  ['Arthur asks after his knights','direct',[
    p('arthur','Asks where the brothers and Pellinore are, wishing Balin would stay.','said King Arthur','camelot-saint-stephens'),
    p('merlin','Predicts Pellinore’s and Balin’s return and Balan’s permanent departure.','said Merlin','camelot-saint-stephens'),
  ],'The named absent knights are subjects of inquiry. Balan’s departure from Arthur’s sight is not a present death.'],
  ['The scabbard’s keeping','direct',[
    p('merlin','Warns Arthur to retain Excalibur’s blood-loss-preventing scabbard.','said Merlin','camelot-saint-stephens'),
    p('arthur','Receives the renewed warning about the scabbard.','while ye have the scabbard upon you','camelot-saint-stephens'),
  ],'Protection is conditional on possession/wearing and does not prove immunity after the coming handoff.'],
  ['The scabbard’s later custody','summary',[
    p('arthur','Entrusts the true scabbard to Morgan.','Arthur betook the scabbard to Morgan le Fay',null),
    p('morgan','Makes an enchanted imitation and gives the true scabbard to her lover.','gave the scabbard Excalibur to her love',null),
    p('accolon','Receives the true scabbard as Morgan’s lover.','the knight’s name was called Accolon',null),
  ],'This is an expressly later compressed custody summary. The substitute’s manufacture is explicit; its exact delivery to Arthur is not detailed here. Accolon’s near-killing of Arthur is proleptic and Uriens is only an absent husband reference.'],
  ['Merlin’s further prophecy','direct',[
    p('merlin','Predicts the Salisbury battle with Mordred and describes Basdemegus’s kinship.','Merlin told unto King Arthur',null),
    p('arthur','Hears the Salisbury warning and cousin relationships.','King Arthur',null),
  ],'No move to Salisbury or physical appearance of Mordred or Basdemegus occurs. Basdemegus/Bagdemagus naming and germain kinship require explicit canonical resolution rather than a new invented relative.'],
]},{book:2,chapter:12,scenes:[
  ['Arthur’s meadow pavilion','direct',[
    p('arthur','Lies somewhat sick on a pallet and cannot rest.','King Arthur was somewhat sick','arthur-meadow-pavilion'),
  ],'The pavilion is in a meadow a day or two later, not a confirmed permanent room at Camelot. No specific diagnosis or named attendant is given.'],
  ['The sorrowful rider passes','direct',[
    p('arthur','Calls from his pavilion to ask the grieving rider’s trouble.','said Arthur','arthur-meadow-pavilion'),
    p('herlews','Declines the king’s help and rides toward Meliot’s castle.','said the knight',null),
  ],'The later tomb names the rider Herlews le Berbeus. Passing toward the castle does not prove arrival there; the pavilion and passing rider have separate final endpoints.'],
  ['Balin visits Arthur','direct',[
    p('balin','Dismounts, greets Arthur and accepts the task of bringing back the sorrowful knight.','said Balin','arthur-meadow-pavilion'),
    p('arthur','Welcomes Balin and requests the rider’s return by consent or force.','said Arthur','arthur-meadow-pavilion'),
  ],'Balin is actually welcome here after the earlier disgrace. The absent rider is the object of the task, not standing in the pavilion.'],
  ['The knight and maiden in the forest','direct',[
    p('balin','Finds the pair and threatens force if the knight refuses to return.','said Balin','herlews-forest-meeting'),
    p('herlews','Refuses at first, saying the return will harm him.','said the knight','herlews-forest-meeting'),
    p('herlews-guide-maiden','Is with the sorrowful knight when Balin finds him.','with a damosel in a forest','herlews-forest-meeting'),
  ],'Arthur is absent commissioner, not a companion in the forest. Balin’s courteous language does not erase the explicit threat of forced return.'],
  ['Balin gives assurance','direct',[
    p('herlews','Asks Balin to warrant his safety on the return.','Will ye be my warrant','herlews-forest-meeting'),
    p('balin','Promises safety on pain of his own life.','said Balin','herlews-forest-meeting'),
  ],'This is a promise, not proof safety is achieved. The silent maiden has no new action in this brief focused exchange.'],
  ['The maiden left in the forest','summary',[
    p('herlews','Makes ready to go back with Balin.','he made him ready to go with Balin',null),
    p('balin','Leaves with the knight toward Arthur.','with Balin',null),
    p('herlews-guide-maiden','Stays behind when the two knights depart.','left the damosel still','herlews-forest-meeting'),
  ],'Split endpoints are essential: the maiden does not witness the ensuing spear stroke merely because she travels with Balin later.'],
  ['The invisible spear stroke','direct',[
    p('balin','Reaches Arthur’s pavilion with the knight under his protection.','this knight that went with Balin','arthur-meadow-pavilion'),
    p('herlews','Is pierced through the body by the invisible attacker.','throughout the body with a spear','arthur-meadow-pavilion'),
    p('garlon','Physically attacks while invisible.','there came one invisible','arthur-meadow-pavilion'),
  ],'Herlews names Garlon next. Invisibility does not mean absence or an apparition. Arthur’s pavilion is the location, not explicit evidence Arthur personally witnesses the stroke.'],
  ['The knight’s charge to Balin','direct',[
    p('herlews','Names Garlon and asks Balin to take his better horse, guide and quest.','said the knight','arthur-meadow-pavilion'),
    p('balin','Receives the dying knight’s instructions and request for vengeance.','take my horse','arthur-meadow-pavilion'),
  ],'Herlews is mortally wounded but still speaking; his death is confirmed by the burial. Garlon and the waiting maiden are named offstage, not newly co-located here.'],
  ['Balin accepts the quest','direct',[
    p('balin','Vows to fulfil the knight’s quest and departs sorrowfully.','said Balin',null),
    p('herlews','Is left behind after giving his charge.','departed from this knight','arthur-meadow-pavilion'),
  ],'Departure does not assert the exact instant of Herlews’s death or Balin’s arrival at the maiden. The next burial confirms the loss.'],
  ['The name on Herlews’s tomb','summary',[
    p('arthur','Orders a rich burial naming the slain knight and Garlon’s treachery.','King Arthur let bury this knight richly',null),
    ['herlews','body','Is buried as Herlews le Berbeus slain by Garlon.',null,'slain Herlews le Berbeus'],
  ],'The tomb gives the victim’s full name. Its precise site is unstated; the killer is credited in writing rather than physically attending the burial.'],
  ['The maiden’s truncheon','summary',[
    p('herlews-guide-maiden','Carries the fragment of the spear that killed Herlews.','the damosel bare the truncheon',null),
  ],'Custody is explicit but the recovery and transfer from the wound to the maiden are not narrated. Do not invent a witness at the killing or a precise pickup scene.'],
]},{book:2,chapter:13,scenes:[
  ['The hunter in the forest','direct',[
    p('balin','Explains his grief to a hunter who then pledges lifelong company.','said Balin','balin-perin-forest'),
    p('herlews-guide-maiden','Accompanies Balin through the forest meeting.','Balin and the damosel rode','balin-perin-forest'),
    p('perin-mountbeliard','Meets the pair after hunting and promises to stay with Balin.','a knight that had been a-hunting','balin-perin-forest'),
  ],'The next attack names the hunter Perin de Mountbeliard. His unarmed challenge does not actually begin a fight with Balin.'],
  ['The hunter arms himself','summary',[
    p('perin-mountbeliard','Goes to a hostelry, arms and rides on with Balin.','armed them',null),
    p('balin','Continues the journey with the newly armed hunter.','rode forth with Balin',null),
    p('herlews-guide-maiden','Continues with the travelling pair after the hostelry stop.','they went to the hostelry',null),
  ],'The preceding travelling party supplies they; the hostelry has no named keeper or exact site. Arming the hunter does not make the maiden a combatant.'],
  ['The stroke by the churchyard','direct',[
    p('garlon','Strikes Perin invisibly near a churchyard hermitage.','the knight Garlon invisible','perin-churchyard-hermitage'),
    p('perin-mountbeliard','Is pierced through the body and declares himself slain.','Perin de Mountbeliard','perin-churchyard-hermitage'),
    p('balin','Recognizes another outrage against his companions.','said Balin','perin-churchyard-hermitage'),
    p('herlews-guide-maiden','Arrives with the party at the hermitage encounter.','as they came by an hermitage','perin-churchyard-hermitage'),
  ],'The physical attacker is invisible, not offstage. Perin still speaks while mortally wounded; the following burial confirms death.'],
  ['Perin’s burial','summary',[
    p('balin','Helps bury his companion under a rich stone.','Balin buried the knight','perin-churchyard-hermitage'),
    p('perin-burying-hermit','Assists Balin in the royal-style burial.','the hermit and Balin','perin-churchyard-hermitage'),
    ['perin-mountbeliard','body','Is buried beneath a rich stone and tomb.','perin-churchyard-hermitage','buried the knight under a rich stone'],
  ],'The hermit is a newly explicit local participant, not Arthur’s earlier healer by default. Garlon is absent from the burial.'],
  ['The golden letters','direct',[
    p('balin','Finds golden writing foretelling Gawaine’s vengeance the next morning.','they found letters of gold','perin-churchyard-hermitage'),
    p('perin-burying-hermit','Shares the discovery after assisting the burial.','on the morn they found','perin-churchyard-hermitage'),
  ],'The nearest explicit plural actors are the hermit and Balin. The author of the golden letters is not identified. Gawaine, Lot and Pellinore are named in the future inscription, not present.'],
  ['The castle gate','direct',[
    p('balin','Rides to a castle, dismounts and approaches its entrance.','Balin alit','maiden-blood-custom-castle-gate'),
    p('herlews-guide-maiden','Approaches the gate beside Balin.','he and the damosel','maiden-blood-custom-castle-gate'),
  ],'A new unnamed castle, not proof of return to the churchyard or arrival at Pellam’s later feast.'],
  ['The portcullis falls','direct',[
    p('balin','Is trapped inside the gate while the maiden is attacked outside.','portcullis fell down at his back','maiden-blood-custom-castle-gate-inside'),
    p('herlews-guide-maiden','Is surrounded and threatened by castle men.','many men about the damosel','maiden-blood-custom-castle-gate-outside'),
    g('maiden-blood-castle-enforcers','Threatens to kill the maiden under the castle’s custom.','would have slain her','maiden-blood-custom-castle-gate-outside'),
  ],'The barrier physically separates Balin from the threatened woman. The text does not enact her death.'],
  ['The tower and ditch','direct',[
    p('balin','Climbs the tower and jumps over the walls into the ditch unharmed.','leapt over walls into the ditch','maiden-blood-custom-castle-ditch'),
  ],'The explicit lack of injury governs this jump; no broken leg or magic flight is invented. The enforcers and maiden remain outside, not carried up the tower.'],
  ['Balin confronts the castle men','direct',[
    p('balin','Draws his sword to fight the men after escaping the gate.','pulled out his sword','maiden-blood-custom-castle-gate-outside'),
    g('maiden-blood-castle-enforcers','Faces Balin’s threatened attack.','would have foughten with them','maiden-blood-custom-castle-gate-outside'),
  ],'The resumed confrontation supplies the relative movement from ditch to men, without an invented named bridge. Sword combat has not yet occurred.'],
  ['The custom explained','direct',[
    g('maiden-blood-castle-enforcers','Refuses combat and explains the blood levy for the sick lady.','they all said nay','maiden-blood-custom-castle-gate-outside'),
    p('balin','Allows only nonfatal bleeding and vows to protect the maiden’s life.','said Balin','maiden-blood-custom-castle-gate-outside'),
  ],'The sick lady is offstage in this explanation. The claim that a virgin princess’s blood will heal her is reported customary belief, not yet a demonstrated cure.'],
  ['The silver dish','summary',[
    p('balin','Oversees the maiden’s willing bleeding, which fails to cure the lady.','Balin made her to bleed',null),
    p('herlews-guide-maiden','Gives blood willingly but does not heal the sick lady.','by her good will',null),
  ],'Her blood is actually drawn without a stated fatal outcome. The lady’s failed response does not require a fabricated bedside audience or unnamed healer.'],
  ['The night at the castle','summary',[
    p('balin','Stays overnight and receives hospitality.','he and she rested there all night','maiden-blood-custom-castle'),
    p('herlews-guide-maiden','Rests overnight after the unsuccessful bleeding.','had there right good cheer','maiden-blood-custom-castle'),
  ],'Good hospitality is not explicit full recovery of lost blood. The hosts are not named.'],
  ['The morning departure','summary',[
    p('balin','Leaves the castle on the following morning.','they passed on their ways',null),
    p('herlews-guide-maiden','Continues the journey with Balin after surviving the blood levy.','on the morn',null),
  ],'No named next destination or route endpoint is stated.'],
  ['The later account anticipated','prolepsis',[],
    'Percivale’s sister’s future fatal blood donation is anticipated, not enacted in Balin’s present journey. The current guide survives; she is not the later sister.'],
]},{book:2,chapter:14,scenes:[
  ['Three or four days on the road','summary',[
    p('balin','Travels three or four days without a new adventure.','they rode three or four days',null),
    p('herlews-guide-maiden','Shares the uneventful journey.','never met with adventure',null),
  ],'The preceding departing pair continues. The duration is explicitly approximate and should not be forced to an exact date.'],
  ['The rich man’s house','direct',[
    p('balin','Lodges with a wealthy gentleman.','they were lodged','balin-rich-host-house'),
    p('herlews-guide-maiden','Receives lodging with Balin at the gentleman’s home.','they were lodged','balin-rich-host-house'),
    p('balin-garlon-victim-host','Welcomes the travellers as a prosperous host.','a gentle man that was a rich man','balin-rich-host-house'),
  ],'The host is unnamed and should not be merged with a later named castle lord. No wounded son is yet individually introduced.'],
  ['The wounded son’s complaint','direct',[
    p('balin','Hears a man groaning near the supper and asks why.','said Balin','balin-rich-host-house'),
    p('balin-garlon-victim-host','Explains his son’s incurable wound after offending Pellam’s brother.','said his host','balin-rich-host-house'),
    p('balin-host-wounded-son','Complains from a chair with a wound said to require the attacker’s blood.','one complain grievously by him in a chair','balin-rich-host-house'),
  ],'The host’s prior jousts and the invisible attack are reported. The speaker does not know the attacker’s name yet. The guide is not independently staged at this supper by a repeated they alone.'],
  ['Balin names Garlon','direct',[
    p('balin','Identifies Garlon as the invisible killer of his two companions.','said Balin','balin-rich-host-house'),
    p('balin-garlon-victim-host','Hears the name of the man who wounded his son.',{from:'The wounded son’s complaint',text:'said his host',reason:'Balin immediately answers the host’s explanation and ignorance of the attacker’s name.'},'balin-rich-host-house'),
  ],'Herlews and Perin are the earlier victims, not physically present corpses here. Garlon is identified, not encountered.'],
  ['Pellam’s feast announced','direct',[
    p('balin-garlon-victim-host','Announces Pellam’s feast and its female-companion entry rule.','said his host','balin-rich-host-house'),
    p('balin','Promises some of Garlon’s blood to heal the son.','said Balin','balin-rich-host-house'),
  ],'Pellam and Garlon remain absent. The feast within twenty days and departure tomorrow are plans, not already completed travel.'],
  ['The fifteen-day journey','summary',[
    p('balin','Completes the fifteen-day journey to Pellam as the feast begins.','they rode all three toward Pellam','pellam-feast-castle'),
    p('herlews-guide-maiden','Travels as one of the three to the feast.','all three','pellam-feast-castle'),
    p('balin-garlon-victim-host','Arrives at Pellam’s castle with Balin and the guide.','fifteen days’ journey','pellam-feast-castle'),
  ],'The wounded son stays behind; the three are the two travellers plus the announcing host, not four with an invented accompanying invalid.'],
  ['The feast’s entrance rule','direct',[
    p('balin','Dismounts and proceeds into the castle.','they alit and stabled their horses','pellam-feast-castle-entry'),
    p('herlews-guide-maiden','Enters as Balin’s accompanying lady.','went into the castle','pellam-feast-castle-entry'),
    p('balin-garlon-victim-host','Is refused entry because he lacks a lady.','might not be let in','pellam-feast-castle-outside'),
  ],'The host’s exclusion is explicit. Do not place him beside Balin at the feast without accounting for the later compressed summons.'],
  ['Balin’s chamber and robes','direct',[
    p('balin','Unarms and accepts robes but insists on keeping his sword.','brought unto a chamber','pellam-feast-guest-chamber'),
    g('pellam-balin-guest-attendants','Brings robes and asks Balin to leave his weapon.','would have had Balin leave his sword','pellam-feast-guest-chamber'),
  ],'Balin retains a sword while surrendering armour. The narrator does not specify which of his two swords is the one later broken; avoid a fabricated custody choice.'],
  ['Balin takes his place at the feast','direct',[
    p('balin','Is allowed to wear his sword and takes his place among honoured knights.','set among knights of worship','pellam-feast-hall'),
    p('herlews-guide-maiden','Sits before Balin as his accompanying lady.','his lady afore him','pellam-feast-hall'),
    g('pellam-feast-honoured-knights','Forms the company among whom Balin is seated.','knights of worship','pellam-feast-hall'),
  ],'The guide is presented under the feast’s convention, not established as Balin’s spouse or sexual partner. Pellam is host by context but not yet personally staged.'],
  ['Garlon pointed out','direct',[
    p('balin','Asks a knight to identify Garlon and sees the indicated man.','Balin asked a knight','pellam-feast-hall'),
    p('pellam-feast-garlon-identifying-knight','Points Garlon out and describes his invisible attacks.','said a knight','pellam-feast-hall'),
    p('garlon','Is visible walking in the hall when pointed out.','Yonder he goeth','pellam-feast-hall'),
  ],'Garlon is currently visible despite the power used in earlier attacks. The black-face description is retained without inventing an ethnic identity or explaining it as armour not specified here.'],
  ['Balin considers the encounter','direct',[
    p('balin','Weighs attacking now against the risk of never meeting Garlon again.','Balin advised him long','pellam-feast-hall'),
  ],'His internal calculation does not itself perform the killing or prove that escape is impossible. Garlon’s future harm is feared, not enacted in this reflective cut.'],
  ['Garlon strikes Balin','direct',[
    p('garlon','Notices Balin staring and strikes him with the back of his hand.','smote Balin on the face','pellam-feast-hall'),
    p('balin','Receives the face blow and rebuke.','this Balin beheld him','pellam-feast-hall'),
  ],'A visible physical insult precedes Balin’s lethal response. No severe wound from the slap is stated.'],
  ['Balin answers Garlon','direct',[
    p('balin','Rises and splits Garlon’s head to the shoulders.','clave his head to the shoulders','pellam-feast-hall'),
    ['garlon','body','Is killed by Balin’s retaliatory sword blow.','pellam-feast-hall','clave his head to the shoulders'],
  ],'Garlon’s actual death is distinct from his earlier invisible appearances. The following spear-fragment thrust is into the same dead man, not a second killing of a restored Garlon.'],
  ['The truncheon handed over','direct',[
    p('balin','Asks the guide for the fragment that killed Herlews.','said Balin to his lady','pellam-feast-hall'),
    p('herlews-guide-maiden','Hands the carried spear fragment to Balin.','Anon she gave it him','pellam-feast-hall'),
  ],'Actual custody changes from guide to Balin. The referred dead knight is Herlews; this does not introduce him physically into the feast.'],
  ['The truncheon in Garlon’s body','direct',[
    p('balin','Thrusts Herlews’s spear fragment through Garlon’s body.','Balin smote him through the body','pellam-feast-hall'),
    ['garlon','body','Has the avenging spear fragment lodged in his body.','pellam-feast-hall','now it sticketh in thy body'],
  ],'The fragment remains in Garlon’s corpse at this boundary. It is not automatically returned to the guide.'],
  ['The host called for blood','direct',[
    p('balin','Calls his host to take Garlon’s blood for his son.','Balin called unto him his host','pellam-feast-hall'),
    p('balin-garlon-victim-host','Is summoned to collect the proposed healing blood.','Now may ye fetch blood enough',null),
  ],'The host was barred at the entrance; this compressed call does not establish his exact current room or a narrated admission. Actual collection and the son’s healing follow, not here.'],
]},{book:2,chapter:15,scenes:[
  ['The feast rises against Balin','direct',[
    p('balin','Challenges Pellam to avenge Garlon himself.','said Balin','pellam-feast-hall'),
    p('pellam','Claims sole right to fight his brother’s killer.','King Pellam himself arose','pellam-feast-hall'),
    g('pellam-feast-angered-knights','Rises to attack Balin before Pellam intervenes.','all the knights arose','pellam-feast-hall'),
  ],'Pellam is now personally staged and identifies Garlon as his brother. The initial general threat becomes a single combat by his order, not proof all the guests strike Balin.'],
  ['Pellam’s stroke','direct',[
    p('pellam','Strikes eagerly with a formidable weapon.','King Pellam caught in his hand a grim weapon','pellam-feast-hall'),
    p('balin','Interposes his sword to protect his head.','Balin put the sword betwixt','pellam-feast-hall'),
  ],'Pellam’s weapon is not named as a particular axe, mace or sword. Balin’s defensive blade is the sword retained despite the entrance rule.'],
  ['Balin’s sword breaks','direct',[
    p('balin','Loses his usable sword when it breaks under the stroke.','his sword burst in sunder','pellam-feast-hall'),
    p('pellam','Remains the striker whose blow breaks the interposed sword.',{from:'Pellam’s stroke',text:'smote eagerly at Balin',reason:'The break is the immediate result of the same stroke, with no intervening movement.'},'pellam-feast-hall'),
  ],'Although Balin is the two-sword knight, the next sentence calls him weaponless. Do not silently supply his other sword or explain its absence without source evidence.'],
  ['The flight through the chambers','direct',[
    p('balin','Runs through successive chambers seeking any weapon.','from chamber to chamber','pellam-castle-chamber-route'),
    p('pellam','Pursues Balin through the chambers.','always King Pellam after him','pellam-castle-chamber-route'),
  ],'The route is sequential and no weapon has yet been found. The hall guests are not all proven to follow the pursuit.'],
  ['The bed and golden table','direct',[
    p('balin','Reaches the rich chamber with the bed and marvellous spear.','he entered into a chamber','pellam-sacred-bedchamber'),
    ['joseph-arimathea-bed-presence','body','Lies in the rich bed, identified retrospectively in II.16.','pellam-sacred-bedchamber','one lying therein'],
  ],'II.16 identifies the bed’s occupant as Joseph of Arimathea without narrating a living conversation or resurrection. Record the resting remains with the interpretation explicit; the current cut does not give a name. Pellam’s exact position along the pursuit is unstated here.'],
  ['The spear taken from the table','direct',[
    p('balin','Seizes the marvellous spear and turns toward Pellam.','he gat it in his hand','pellam-sacred-bedchamber'),
    p('pellam','Confronts Balin as the pursuer he turns to face.','turned him to King Pellam','pellam-sacred-bedchamber'),
  ],'The spear actually changes custody from the gold table to Balin. Its later sacred history is not yet explained to him.'],
  ['The stroke at Pellam','direct',[
    p('balin','Strikes Pellam severely with the recovered spear.','smote him passingly sore','pellam-sacred-bedchamber'),
    p('pellam','Falls wounded in a swoon under the Dolorous Stroke.','King Pellam fell down in a swoon','pellam-sacred-bedchamber'),
  ],'A swoon is not death. This cut does not specify legs or thighs; later Grail traditions must not retroactively invent a wound site here.'],
  ['The castle falls','direct',[
    p('balin','Falls immobilized as the roof and walls collapse.','might not stir foot nor hand','pellam-castle-ruins'),
    p('pellam','Remains fallen under the immediate collapse.',{from:'The stroke at Pellam',text:'King Pellam fell down in a swoon',reason:'The collapse follows that same fall immediately, and the next cut explicitly places both beneath the ruins.'},'pellam-castle-ruins'),
  ],'Castle destruction is actual, unlike earlier dream devastation. The unnamed occupants’ individual outcomes are not supplied by the collapse alone.'],
  ['Three days beneath the ruins','summary',[
    p('balin','Lies trapped beneath the fallen castle for three days.','lay upon Pellam and Balin three days','pellam-castle-ruins'),
    p('pellam','Remains wounded under the same debris through the three-day interval.','upon Pellam and Balin','pellam-castle-ruins'),
  ],'Both remain alive when later described; immobility and elapsed days do not constitute death.'],
]},{book:2,chapter:16,scenes:[
  ['Merlin at the ruins','direct',[
    p('merlin','Lifts Balin from the ruins and supplies a horse.','Merlin came thither','pellam-castle-ruins'),
    p('balin','Is rescued and told to ride out of the country.','took up Balin','pellam-castle-ruins'),
    ['balin-ruins-dead-horse','body','Has died by the time Merlin supplies a replacement.','pellam-castle-ruins','for his was dead'],
    ['balin-post-ruins-horse','animal','Is supplied alive by Merlin for Balin’s departure.','pellam-castle-ruins','gat him a good horse'],
  ],'The source does not say whether the dead horse is Herlews’s recommended mount or a later one. Retain the unreported acquisition gap instead of fabricating a chain. Pellam is not described as extracted here.'],
  ['The maiden found among the ruins','direct',[
    p('balin','Asks for his guide after being rescued.','said Balin','pellam-castle-ruins'),
    p('merlin','Points out the guide lying dead.','said Merlin','pellam-castle-ruins'),
    ['herlews-guide-maiden','body','Lies dead after the collapse.','pellam-castle-ruins','where she lieth dead'],
  ],'Her actual death is now confirmed. No earlier fatal blood donation, escape from the castle or offstage rescue is invented.'],
  ['The spear’s history and Pellam’s wound','commentary',[],
    'Narrator explains the sacred blood, Joseph in the bed and Longius’s spear, while summarizing Pellam’s many-year wound and future healing by Galahad. This is not a current arrival of Galahad, Joseph or Longius. The Pellam/Pelles and healed-king traditions require explicit continuity treatment.'],
  ['Balin leaves Merlin','direct',[
    p('balin','Leaves Merlin, saying they will never meet again.','departed Balin from Merlin',null),
    p('merlin','Receives Balin’s final farewell.','from Merlin','pellam-castle-ruins'),
  ],'The statement anticipates their final separation, not a present death or a named arrival for Balin.'],
  ['The damaged countries','summary',[
    p('balin','Rides through devastated countries and hears the survivors blame his stroke.','he rode forth through the fair countries',null),
    g('dolorous-stroke-surviving-inhabitants','Accuses Balin of causing the destruction of three countries.','all that were alive cried',null),
    ['dolorous-stroke-country-dead','body','Lies slain throughout the damaged countries.',null,'people dead, slain on every side'],
  ],'The encountered devastation and bodies are actual. The survivors’ attribution and threatened vengeance are their speech; the three countries are unnamed and cannot be plotted as invented modern borders.'],
  ['Eight days on the road','summary',[
    p('balin','Passes out of the damaged countries and rides eight days without another adventure.','he rode eight days',null),
  ],'Departure from destruction does not restore the countries. No companion remains alive with him in this interval.'],
  ['The knight by the tower','direct',[
    p('balin','Finds a mourning knight in a forest valley and offers help.','Balin said','garnish-forest-valley-tower'),
    p('garnish','Sits distressed near a tower and resents Balin’s interruption.','a fair knight on the ground','garnish-forest-valley-tower'),
    ['garnish-tower-warhorse','animal','Waits tied to a tree by the mourning knight.','garnish-forest-valley-tower','horse of war, tied to a tree'],
  ],'Garnish names himself below. The nearby tower is not automatically Hermel’s castle six miles away.'],
  ['Balin hears the drawn sword','direct',[
    p('balin','Steps aside toward his horse and hears the knight threaten self-killing.','Balin went a little from him','garnish-forest-valley-tower'),
    p('garnish','Draws the sword while lamenting a lady’s broken appointment.','and pulled it out','garnish-forest-valley-tower'),
  ],'The threat has not yet been enacted; the lady is absent from the missed noon meeting.'],
  ['Balin takes the knight’s hand','direct',[
    p('balin','Seizes the knight’s hand and offers to help find the lady.','took him by the hand','garnish-forest-valley-tower'),
    p('garnish','Threatens Balin, then recognizes the two-sword knight after hearing his name.','I know you well enough','garnish-forest-valley-tower'),
  ],'Intervention prevents the immediate act. The knight knows Balin’s reputation, not necessarily a prior personal acquaintance.'],
  ['Garnish names himself','direct',[
    p('garnish','Names himself and describes Hermel’s patronage and daughter.','My name is Garnish of the Mount','garnish-forest-valley-tower'),
    p('balin','Asks the knight’s name and the lady’s distance.','said Balin','garnish-forest-valley-tower'),
  ],'Hermel and his daughter are reported offstage; she is six miles away according to Garnish. His belief in mutual love is qualified by as I deemed.'],
  ['The ride to Hermel’s castle','summary',[
    p('balin','Rides with Garnish to the walled and moated castle.','they rode more than a pace','hermel-castle-entry'),
    p('garnish','Accompanies Balin to the castle.','these two knights','hermel-castle-entry'),
  ],'A completed arrival, without a separate sighting of Duke Hermel himself.'],
  ['Balin searches the chambers','direct',[
    p('balin','Enters alone, searches the rooms and finds the lady’s bed empty.','he went in and searched','hermel-castle-chambers'),
  ],'Garnish waits outside this search; the daughter’s absence from bed is not her death or proof she has left the castle grounds.'],
  ['The laurel-tree garden','direct',[
    p('balin','Sees the lady embracing another knight under a laurel tree.','Balin looked into a fair little garden','hermel-castle-garden'),
    p('hermel-daughter','Lies embracing a knight upon green samite.','her lie upon a quilt','hermel-castle-garden'),
    p('hermel-daughter-garden-lover','Lies in the daughter’s arms in the garden.','a knight in her arms','hermel-castle-garden'),
  ],'The next cut confirms sleep. The text does not describe a marriage ceremony or intercourse at this moment; the visible embrace suffices.'],
  ['Balin returns for Garnish','summary',[
    p('balin','Reports the discovery and brings Garnish to the sleeping pair.','so brought him in the place','hermel-castle-garden'),
    p('garnish','Is led to the place where the lady sleeps.','told the knight how he found her','hermel-castle-garden'),
    p('hermel-daughter','Remains asleep in the garden when the two arrive.','she lay fast sleeping','hermel-castle-garden'),
    p('hermel-daughter-garden-lover','Remains beside the sleeping lady whom Balin found.',{from:'The laurel-tree garden',text:'a knight in her arms',reason:'Balin returns immediately to bring Garnish to the same resting pair, with no departure of the knight before the ensuing two-person killing.'},'hermel-castle-garden'),
  ],'Foulest is Balin’s judgment of the knight’s appearance, not a proven moral record. His choice to reveal the pair has consequences but does not make him their actual killer.'],
]},{book:2,chapter:17,scenes:[
  ['Garnish in the garden','direct',[
    p('garnish','Bleeds from mouth and nose on seeing the sleeping lady.','Garnish beheld her','hermel-castle-garden'),
    p('hermel-daughter','Is still lying asleep when Garnish sees her.','her so lying','hermel-castle-garden'),
  ],'The bleeding is actual distress, not a sword wound from Balin. The next cut identifies two victims; no fight with an awake opponent precedes it.'],
  ['The two sleeping people struck','direct',[
    p('garnish','Beheads both sleeping people with his sword.','with his sword he smote off both their heads','hermel-castle-garden'),
    ['hermel-daughter','body','Is beheaded by Garnish while lying with her lover.','hermel-castle-garden','both their heads'],
    ['hermel-daughter-garden-lover','body','Is killed beside the lady by the same attack.','hermel-castle-garden','smote off both their heads'],
  ],'Two actual killings by Garnish, not Balin and not a mutual joust. The unnamed lover was explicitly present in the prior chapter even though not separately restaged by Garnish’s initial glance.'],
  ['Garnish reproaches Balin','direct',[
    p('garnish','Blames Balin for showing him the sight.','much sorrow hast thou brought unto me','hermel-castle-garden'),
    p('balin','Explains that he intended to end Garnish’s attachment, not cause these deaths.','said Balin','hermel-castle-garden'),
  ],'The disputed intentions and blame remain attributed speech. Both victims are dead; Balin’s explanation does not absolve or replace Garnish’s actual act.'],
  ['Garnish’s last act','direct',[
    ['garnish','body','Dies by driving his own sword into his body after killing his beloved.','hermel-castle-garden','rove himself on his own sword unto the hilts'],
    p('balin','Remains beside Garnish when the sudden fatal act occurs.',{from:'Garnish reproaches Balin',text:'said Balin',reason:'Garnish replies immediately to Balin’s explanation and acts before Balin’s departure next cut.'},'hermel-castle-garden'),
  ],'The ensuing reference to all three being slain confirms this death. There is no second successful intervention by Balin.'],
  ['Balin leaves the garden','direct',[
    p('balin','Leaves to avoid being accused of killing the three people.','he dressed him thenceward',null),
  ],'Fear of an accusation is not evidence he delivered their blows. No burial is narrated here and the three bodies remain behind.'],
  ['The cross beside the road','direct',[
    p('balin','Reaches a cross after three days and reads a warning against riding alone.','within three days he came by a cross','balin-island-road-cross'),
  ],'The inscription warns of the castle ahead; it does not physically introduce another knight as companion.'],
  ['The old man’s warning','direct',[
    p('balin','Is warned by name to turn back.','Balin le Savage','balin-island-road-cross'),
    p('balin-island-warning-old-man','Approaches and warns that Balin passes his bounds.','an old hoar gentleman','balin-island-road-cross'),
  ],'The old man is not identified as Merlin. Keeping him distinct avoids manufacturing a reunion after Balin’s final farewell.'],
  ['The sound of the horn','direct',[
    p('balin','Hears a horn and interprets it as a call for his own death.','said Balin','balin-island-road-cross'),
    p('balin-island-warning-old-man','Vanishes after delivering his warning.','he vanished away anon',null),
  ],'The horn’s blower and literal purpose are not identified. The beast-death comparison does not add a killed animal; Balin explicitly remains alive.'],
  ['The castle’s welcome','summary',[
    p('balin','Is welcomed and led inside amid dancing and music.','led him into the castle','balin-island-custom-castle'),
    g('balin-island-hundred-ladies','Welcomes Balin with apparent good cheer.','an hundred ladies','balin-island-custom-castle'),
    g('balin-island-welcoming-knights','Joins the welcome and escort.','many knights','balin-island-custom-castle'),
  ],'Fair semblance is the appearance of welcome; it does not negate the coercive custom explained next. The musicians are not individually named.'],
  ['The island custom','direct',[
    p('balin-island-chief-lady','Requires Balin to joust with the island’s keeper.','chief lady of the castle','balin-island-custom-castle'),
    p('balin','Condemns the custom but accepts the encounter despite weariness.','said Balin','balin-island-custom-castle'),
  ],'The defender is not yet named or physically present. Balin’s willingness to face death does not make him dead here. His horse’s fatigue is explicit, not a new mount.'],
  ['The borrowed shield','direct',[
    p('balin-island-shield-lender','Offers a bigger shield in place of Balin’s own.','said a knight to Balin','balin-island-custom-castle'),
    p('balin','Takes the unfamiliar shield and leaves his own behind.','took the shield that was unknown','balin-island-custom-castle'),
  ],'An actual shield exchange changes his recognizable arms. The lender is unnamed and not proven to be the island defender or old warning man.'],
  ['The great boat','direct',[
    p('balin','Puts himself and his horse into the crossing boat.','put him and his horse in a great boat','balin-island-crossing-boat'),
    ['balin-post-ruins-horse','animal','Boards the vessel with Balin for the island crossing.','balin-island-crossing-boat','his horse in a great boat'],
  ],'The crossing is not walking the narrow bridge later made by Merlin. No named ferryman is provided.'],
  ['The maiden on the island','direct',[
    p('balin','Reaches the far side and refuses to turn back from shame.','when he came on the other side','balan-island-landing'),
    p('balin-island-warning-maiden','Warns that his original shield would have identified him.','met with a damosel','balan-island-landing'),
  ],'The warning maiden is not Balin’s dead guide or the chief lady by assumption. She knows his identity, but the defender has not yet recognized him.'],
  ['Balin prepares on the island','direct',[
    p('balin','Checks his armour, blesses himself and mounts.','mounted upon his horse','balan-island-field'),
  ],'Preparation is complete, with the borrowed shield still in use. No combat wound has yet been inflicted on this island.'],
]},{book:2,chapter:18,scenes:[
  ['The rider in red','direct',[
    p('balin','Sees the red-clad island defender ride from the castle.','afore him he saw come riding','balan-island-field'),
    p('balan','Approaches in red armour with matching horse trappings.','himself in the same colour','balan-island-field'),
  ],'The narrator and subsequent dialogue identify the defender as Balan. Balin has not recognized him; the red is his current equipment, not proof of another person.'],
  ['The unfamiliar shield','direct',[
    p('balan','Suspects his brother by the two swords but rejects the thought because of the shield.','he deemed it was not he','balan-island-field'),
    p('balin','Approaches bearing the borrowed unfamiliar shield.','by cause he knew not his shield','balan-island-field'),
  ],'Misidentification is explicit, not actual transformation. Two-sword recognition is overridden by the changed shield, so the later name revelation remains necessary.'],
  ['The mounted collision','direct',[
    p('balin','Falls in a swoon and is badly bruised by his tired horse’s fall.','Balin was bruised sore','balan-island-field'),
    p('balan','Falls with his horse and lies unconscious after the collision.','they lay both in a swoon','balan-island-field'),
    ['balin-balan-island-fallen-horses','animal','Falls with both riders in the spear collision.','balan-island-field','bare down horse and man'],
  ],'Both knights live after the swoon. No explicit horse death is supplied, and their fatigue differs: Balin has been travelling.'],
  ['Balan rises first','direct',[
    p('balan','Rises first and strikes through Balin’s shield onto his helm.','Balan smote Balin first','balan-island-field'),
    p('balin','Rises to meet his brother and receives the first sword blow.','he arose and went against him','balan-island-field'),
  ],'Neither knows the other’s identity. Getting up does not erase Balin’s bruising or mean his horse remounted him.'],
  ['The brothers’ sword fight','direct',[
    p('balin','Returns a blow with the ill-fated sword and nearly fells Balan.','Balin smote him again','balan-island-field'),
    p('balan','Trades blows until both fighters lose breath.','till their breaths failed','balan-island-field'),
  ],'The ill-fated sword is usable here despite the earlier weaponless/broken-sword passage. Preserve that custody/identity issue rather than inventing a repair between chapters.'],
  ['The ladies in the towers','direct',[
    p('balin','Looks up and sees the towers filled with spectators.','Balin looked up','balan-island-field'),
    g('balan-island-tower-lady-spectators','Watches from the castle towers.','towers stand full of ladies','balan-island-castle-towers'),
  ],'The spectators are above the field, not physical participants in the duel. Balan is not separately restaged by the brief viewpoint cut.'],
  ['The renewed battle','direct',[
    p('balin','Renews the duel, suffers severe wounds and pauses for breath.','wounded every each other dolefully','balan-island-field'),
    p('balan','Trades further wounds with Balin in repeated bouts.','they breathed ofttimes','balan-island-field'),
  ],'They explicitly resumes the two combatants. The blood-red ground is narrative description, not a new mapped river or weather event.'],
  ['Seven wounds apiece','direct',[
    p('balin','Has seven great wounds and badly opened armour, yet continues.','either smitten other seven great wounds','balan-island-field'),
    p('balan','Suffers seven great wounds and fights on with broken mail.','their hauberks unnailed','balan-island-field'),
  ],'The giant-death comparison does not add a giant victim. Both remain living despite wounds described as individually mortal. Naked on every side describes armour gaps, not a deliberate disrobing ceremony.'],
  ['Balan withdraws','direct',[
    p('balan','Withdraws a little and lies down from his wounds.','Balan the younger brother withdrew','balan-island-field'),
  ],'The text calls him the younger brother. Lying down precedes his explicit later death and must not be recorded as that death.'],
  ['The names exchanged','direct',[
    p('balin','Asks his opponent’s name and faints on hearing Balan’s answer.','fell backward in a swoon','balan-island-field'),
    p('balan','Names himself as brother to Balin.','My name is, said he, Balan','balan-island-field'),
  ],'Balin now recognizes the relationship; Balan’s uncertainty is resolved in the following exchanges. Another swoon is not Balin’s death.'],
  ['The helm removed','direct',[
    p('balan','Crawls to Balin and removes his helm but cannot recognize the ravaged face.','put off the helm of his brother','balan-island-field'),
    p('balin','Lies with his face too cut and bloody for recognition.','might not know him by the visage','balan-island-field'),
  ],'Balan’s crawling is the result of severe injury, not a change of species. The two are not yet dead.'],
  ['The brothers recognize one another','direct',[
    p('balin','Wakes, names Balan as his brother and blames the shield change.','O Balan, my brother','balan-island-field'),
    p('balan','Confirms the mistaken recognition caused by the borrowed shield.','said Balan','balan-island-field'),
  ],'Each says the other has slain him while both still speak. Record mortal wounds and recognition now; their actual deaths occur separately later. The shield lender’s supposed intent is not independently proven.'],
  ['Balan’s island service recalled','direct',[
    p('balan','Explains that killing the former island keeper trapped him in service.','said Balan','balan-island-field'),
    p('balin','Hears how the custom would also have trapped him if he survived.','brother','balan-island-field'),
  ],'The prior keeper’s death is reported history. The hypothetical survival does not rescue either brother or impose a newly enacted future service.'],
  ['The lady and her household arrive','direct',[
    p('balin-island-chief-lady','Comes to the wounded brothers with her household.','lady of the tower','balan-island-field'),
    g('balan-island-four-arriving-knights','Accompanies the lady to the field.','four knights','balan-island-field'),
    g('balan-island-six-arriving-ladies','Comes with the lady and hears the brothers’ lament.','six ladies','balan-island-field'),
    g('balan-island-six-arriving-yeomen','Joins the lady’s field escort.','six yeomen','balan-island-field'),
    p('balin','Laments the shared birth and prospective shared grave.','they made their moan either to other','balan-island-field'),
    p('balan','Shares the brothers’ lament before the arriving household.','We came both out of one tomb','balan-island-field'),
  ],'The one tomb at birth is explicitly glossed as their mother’s womb. They are living mourners of their own imminent death, not already buried. The arriving six ladies need not equal every tower spectator.'],
  ['The request for one grave','direct',[
    p('balan','Requests one burial for both brothers at the battle site.','Balan prayed the lady','balan-island-field'),
    p('balin-island-chief-lady','Agrees weeping to a rich shared burial.','she granted them','balan-island-field'),
    p('balin','Remains the mortally wounded brother included in the request.',{from:'The lady and her household arrive',text:'they made their moan either to other',reason:'The request immediately follows the shared lament over the two wounded brothers; Balin does not leave the field.'},'balan-island-field'),
  ],'The request and promise precede both deaths. The lady does not yet know Balin’s personal name, as the eventual inscription explains.'],
  ['The priest and the last rites','direct',[
    p('balin','Receives the sacrament and speaks of future prayers at their tomb.','said Balin','balan-island-field'),
    p('balan','Receives the requested last rites with his brother.','gave them their rites','balan-island-field'),
    p('balin-island-chief-lady','Sends for a priest to minister to the brothers.','said the lady','balan-island-field'),
    p('balin-balan-last-rites-priest','Comes at the summons and administers the rites.','sent for a priest and gave them their rites','balan-island-field'),
    g('balan-island-mourning-ladies','Weeps at the brothers’ condition.','all the ladies and gentlewomen wept','balan-island-field'),
  ],'Rites are actually administered, not just requested. The priest is distinct from the earlier churchyard hermit; no name is supplied.'],
  ['Balan’s death','direct',[
    ['balan','body','Dies first from the duel’s wounds.','balan-island-field','Then anon Balan died'],
  ],'This explicit death occurs after the rites. Balin is still alive until midnight, not killed at the same instant.'],
  ['The midnight death','direct',[
    ['balin','body','Dies at the following midnight after surviving his brother.','balan-island-field','Balin died not till the midnight after'],
  ],'The separate death time completes the mutual mortal wounding. Do not add a new attack or claim a simultaneous death.'],
  ['The brothers buried together','summary',[
    ['balin','body','Is buried with Balan, initially without his own name on the monument.','balin-balan-island-tomb','they buried both'],
    ['balan','body','Is buried with an inscription naming his death at his brother’s hands.','balin-balan-island-tomb','mention of Balan'],
    p('balin-island-chief-lady','Orders the shared burial but does not know Balin’s name.','she knew not Balin\'s name','balin-balan-island-tomb'),
  ],'The grave is at the field as promised. The lady’s lack of Balin’s name is preserved despite his descriptive two-sword title.'],
]},{book:2,chapter:19,scenes:[
  ['Merlin at the tomb in the morning','direct',[
    p('merlin','Arrives next morning and has Balin’s name and deeds written in gold.','came Merlin','balin-balan-island-tomb'),
  ],'He visits the dead brothers’ tomb, not a living reunion with Balin. His added inscription supplies the name the lady lacked.'],
  ['The perilous bed','summary',[
    p('merlin','Makes a bed whose occupant would lose his wits.','Merlin let make there a bed','balin-balan-island-tomb'),
  ],'Launcelot’s eventual undoing of the bed is proleptic. Do not put him physically in this construction scene or infer he sleeps in it now.'],
  ['The sword’s changed pommel','direct',[
    p('merlin','Takes Balin’s sword and replaces its pommel.','Merlin took his sword','balin-balan-island-tomb'),
  ],'Actual custody and equipment modification occur after Balin’s death. The relation to the earlier broken sword remains a source continuity question, not an invented reforging step.'],
  ['The handling test','direct',[
    p('merlin','Asks an attending knight to handle the altered sword.','Merlin bad a knight','balin-balan-island-tomb'),
    p('balin-sword-testing-knight','Attempts but cannot handle the sword.','he might not handle it','balin-balan-island-tomb'),
  ],'The unnamed tester is physically present. Failure does not establish an individual moral crime or turn him into a known Round Table knight.'],
  ['Merlin explains the future wielders','direct',[
    p('merlin','Predicts Launcelot or Galahad will wield it and has the prophecy written in the pommel.','said Merlin','balin-balan-island-tomb'),
    p('balin-sword-testing-knight','Asks why Merlin laughs after the failed attempt.','said the knight','balin-balan-island-tomb'),
  ],'Launcelot, Galahad and Gawaine are future subjects, not present. The predicted killing of the best-loved man identified as Gawaine requires later continuity comparison; it is not a current Gawaine death.'],
  ['The narrow bridge','summary',[
    p('merlin','Makes a half-foot-wide iron and steel bridge into the island.','Merlin let make a bridge','balan-island-narrow-bridge'),
  ],'The virtue restriction describes future passage. It does not retrospectively replace Balin’s boat crossing or supply an actual current tester.'],
  ['The scabbard beside the island','direct',[
    p('merlin','Leaves Balin’s scabbard on this side for Galahad to find.','Merlin left it on this side the island','balan-island-near-shore'),
  ],'The scabbard is left ashore, separate from the sword’s following stone setting. Galahad’s discovery is intended future, not current custody. This is Balin’s scabbard, not Arthur’s blood-saving one.'],
  ['The sword in floating stone','summary',[
    p('merlin','Sets Balin’s sword upright in a floating marble stone.','Merlin let make by his subtilty','balan-island-water'),
  ],'The sword’s transfer to the stone is actual. Many years afloat is summarized rather than many years of Merlin physically standing there.'],
  ['The stone’s later journey','prolepsis',[],
    'Narrator jumps to the stone reaching Camelot, expressly glossed as Winchester, and Galahad achieving the sword on Whitsunday with the scabbard. This future Grail event must not insert Galahad into the current aftermath of Balin’s death or move Arthur’s whole court years ahead.'],
  ['Merlin reports the two brothers','direct',[
    p('merlin','Returns to Arthur and reports the stroke, fatal duel and shared burial.','Merlin came to King Arthur'),
    p('arthur','Laments the deaths of the two brothers.','said King Arthur'),
  ],'The report resumes soon after Merlin’s work despite the preceding long prolepsis. The brothers remain dead at their island tomb and Pellam remains an absent wounded subject. Sequitur iii. liber is retained as the book transition.'],
]}]
