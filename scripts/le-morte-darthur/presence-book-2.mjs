const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookTwo = [
  {book:2,chapter:1,scenes:[
    scene('The wars of the early reign','narrative-commentary',[],
      'The reign and wars are retrospective framing. Uther is dead; the introduction does not stage another death or a conference of every regional king.'),
    scene('Tidings brought to London','london-arthur-court',[
      ['arthur','Hears an eyewitness account of Rience’s invasion and promises resistance.','King Arthur was at London'],
      ['rience-invasion-witness','Reports personally seeing the hostile army burning and killing in Arthur’s lands.','I saw the host myself'],
    ],'The eyewitness is unnamed and distinct from Rience’s earlier threatening messenger. Rience and his host are absent subjects of the report.'),
    scene('The summons to Camelot','london-arthur-court',[
      ['arthur','Summons lords and men of arms to Camelot for a council and jousts.','a castle called Camelot'],
    ],'This is an order to assemble, not the assembly itself. The early castle is not assigned precise modern coordinates from later identifications.'),
    scene('The maiden from Avelion','camelot-early-court',[
      ['arthur','Reaches Camelot with his baronage and receives a messenger from Avelion.','the king was come thither'],
      ['lile-sword-maiden','Arrives on a mission from Lile of Avelion.','sent on message from the great lady Lile'],
    ],'Lile sends the messenger but does not attend. The barons find their own lodgings; no single room is imposed on the whole moving court.'),
    scene('The sword at the girdle','camelot-early-court',[
      ['lile-sword-maiden','Reveals the sword at her girdle and describes the qualities needed to draw it.','was she girt with a noble sword'],
      ['arthur','Questions why she wears the weapon and hears of failed attempts at Rience’s court.','for what cause are ye girt with that sword?'],
    ],'Rience’s earlier trials are reported, not repeated here. The girded sword is distinct from Arthur’s first and lake Excaliburs.'),
    scene('Arthur undertakes the test','camelot-early-court',[
      ['arthur','Offers to try first as an example rather than a claim of supreme virtue.','I will myself assay'],
      ['lile-sword-maiden','Hears Arthur’s proposal to begin the test.','said Arthur'],
    ],'The offer precedes the actual pull. Arthur’s speech does not establish that he meets the sword’s condition.'),
    scene('Arthur’s attempt','camelot-early-court',[
      ['arthur','Pulls strongly at girdle and sheath but fails to draw the sword.','the sword would not out'],
      ['lile-sword-maiden','Says the successful knight will need little force and reiterates the required qualities.','you need not to pull half so hard'],
    ],'The sword stays in its sheath; no ownership or curse transfer occurs from the failed attempt.'),
    scene('The barons’ attempts','camelot-early-court',[
      ['lile-sword-maiden','Grieves when the assembled barons fail.','the damosel made great sorrow'],
      ['arthur','Defends his knights’ worth despite their inability to help.','here are good knights'],
    ],'The unsuccessful barons are unnamed in this span. Do not mark every familiar knight treacherous merely because the sword does not yield.'),
  ]},
  {book:2,chapter:2,scenes:[
    scene('Balin’s release recalled','camelot-background',[
      ['balin','Has been released after over half a year’s imprisonment for killing Arthur’s cousin.','name of this knight was called Balin'],
    ],'The imprisonment and release precede his court entrance; the slain cousin is unnamed and absent. Northumberland is Balin’s origin, not the prison’s supplied location.'),
    scene('The poorly clothed knight','camelot-early-court',[
      ['balin','Enters quietly and hopes to attempt the sword despite poor clothing.','he went privily into the court'],
    ],'The observed trial is ongoing. Poor array does not prove cowardice or villainy.'),
    scene('Balin asks to try','camelot-early-court',[
      ['balin','Calls the departing maiden and argues that worth is not outward apparel.','this knight Balin called unto her'],
      ['lile-sword-maiden','Initially doubts the poorly dressed knight, then grants a trial.','therefore ye shall assay'],
    ],'Arthur and the barons are the people from whom she was taking leave, but no exit has been completed yet. Their precise silent attendance needs final review.'),
    scene('The sword drawn','camelot-early-court',[
      ['balin','Easily draws the girded sword and admires it.','drew it out easily'],
      ['lile-sword-maiden','Praises the knight who has completed her test.','this is a passing good knight'],
      ['arthur','Marvels at Balin’s success with the barons.','the king and all the barons great marvel'],
    ],'Some knights resent the success, but no named envious opponent is supplied. The drawn weapon is not either Excalibur.'),
    scene('The sword requested back','camelot-early-court',[
      ['lile-sword-maiden','Asks Balin to return the sword.','give me the sword again'],
      ['balin','Refuses to relinquish the sword except by force.','this sword will I keep'],
    ],'Balin’s possession continues after refusal; the request is not a completed return handoff.'),
    scene('The maiden’s warning','camelot-early-court',[
      ['lile-sword-maiden','Warns that the retained sword will kill Balin’s dearest friend and destroy him.','the sword shall be your destruction'],
      ['balin','Accepts the risk and refuses to surrender the weapon.','I shall take the adventure'],
    ],'The future victim is not named here. Neither predicted death happens during this conversation.'),
    scene('The maiden departs','camelot-departure',[
      ['lile-sword-maiden','Leaves sorrowfully after Balin rejects her warning.','the damosel departed'],
    ],'Her reappearance later in the court is not to be erased merely because no return journey is narrated.'),
    scene('Balin prepares to leave','camelot-early-court',[
      ['balin','Sends for horse and armour and takes leave of Arthur.','Balin sent for his horse and armour'],
      ['arthur','Receives Balin’s intended farewell.','took his leave of King Arthur'],
    ],'The maiden has departed. Balin has not yet ridden out of the town.'),
    scene('Arthur asks Balin to remain','camelot-early-court',[
      ['arthur','Regrets having been misinformed and offers Balin advancement and welcome.','I was misinformed against you'],
      ['balin','Thanks Arthur but insists on departing now.','at this time I must needs depart'],
    ],'The offered advancement is not a formal office conferred. Balin is preparing to depart when the next chapter’s Lady arrives.'),
    scene('The knights’ judgement','camelot-early-court',[],
      'Most of the Round Table knights ascribe Balin’s success to witchcraft. This is their judgment, not a narrator-confirmed mechanism or a new witnessed spell.'),
  ]},
  {book:2,chapter:3,scenes:[
    scene('The Lady of the Lake arrives','camelot-early-court',[
      ['first-lake-lady','Arrives mounted and invokes Arthur’s promised gift for the lake sword.','a lady that hight the Lady of the Lake'],
      ['arthur','Receives the Lady’s request to honour his promise.','saluted King Arthur'],
    ],'The explicit earlier sword bargain identifies her with the first lake Lady, not Nimue. Balin is preparing to depart elsewhere in the court.'),
    scene('The lake sword named','camelot-early-court',[
      ['arthur','Acknowledges the promise and asks the sword’s forgotten name.','forgotten the name of my sword'],
      ['first-lake-lady','Names the lake blade Excalibur and glosses it as Cut-steel.','The name of it'],
    ],'The first stone blade was also called Excalibur before it broke. Shared naming does not authorize merging the broken and newly received objects.'),
    scene('The Lady’s demand','camelot-early-court',[
      ['first-lake-lady','Demands Balin’s or the sword maiden’s head for alleged family wrongs.','I ask the head of the knight'],
      ['arthur','Hears the demand for heads under the promised gift.','said the lady'],
    ],'Her brother and father are reported dead relatives, not physically in court. The sword maiden is the target of the demand, not proof she has returned yet.'),
    scene('Arthur refuses the demand','camelot-early-court',[
      ['arthur','Refuses to grant either head and offers another request.','I may not grant neither of their heads'],
      ['first-lake-lady','Insists on the same demand and rejects a substitute.','I will ask none other thing'],
    ],'Arthur does not command an execution. The promise is constrained by what he can honourably grant.'),
    scene('Balin sees the Lady','camelot-early-court',[
      ['balin','Recognizes the woman he blames for his mother’s death and threatens revenge.','he saw the Lady of the Lake'],
      ['first-lake-lady','Faces Balin after he learns she asked for his head.','he went to her straight'],
    ],'Balin’s mother’s burning and his three-year search are past accounts, not new deaths or a three-year interval now.'),
    scene('The blow in Arthur’s court','camelot-early-court',[
      ['balin','Beheads the Lady before Arthur.','he smote off her head'],
      ['first-lake-lady','Is killed by Balin’s sword in the court.','before King Arthur'],
      ['arthur','Witnesses the killing under his safe conduct.','before King Arthur'],
    ],'Balin has retained the maiden’s sword, but the generic his sword does not conclusively select which of the two blades later attributed to him delivers this blow. Her death is irreversible in this episode; later Ladies of the Lake are not automatically this woman alive again.'),
    scene('Arthur’s rebuke','camelot-early-court',[
      ['arthur','Condemns the killing of a protected visitor and orders Balin out.','withdraw you out of my court'],
      ['balin','Regrets offending Arthur but accuses the Lady of causing his mother’s death.','me forthynketh of your displeasure'],
    ],'The Lady is dead and not a speaking participant in the rebuke. Balin’s claims about sorcery and other victims remain attributed to him.'),
    scene('The head carried to the hostelry','balin-hostelry',[
      ['balin','Carries the severed head to his lodging.','bare it with him to his hostelry'],
      ['balin-squire','Meets Balin and grieves that he offended Arthur.','there he met with his squire'],
    ],'The head is remains in Balin’s custody, not a living Lady snapshot or a resurrected person.'),
    scene('Balin and his squire outside town','camelot-outskirts',[
      ['balin','Rides out with his squire after leaving the court.','they rode forth out of the town'],
      ['balin-squire','Accompanies his master beyond the town.','they rode forth'],
    ],'Arthur remains at court. The journey to Northumberland has not yet been assigned.'),
    scene('The charge to the squire','camelot-outskirts',[
      ['balin','Gives the head to his squire to carry to friends in Northumberland and announces his plan against Rience.','take thou this head'],
      ['balin-squire','Receives the head and asks where to meet Balin again.','Where shall I meet with you?'],
    ],'The promised rendezvous is Arthur’s court, not a completed return. Rience is an intended opponent, not physically present. Custody of the remains passes to the squire.'),
    scene('The two part ways','roads-from-camelot',[
      ['balin','Parts from his squire to pursue the proposed recovery of Arthur’s favour.','his squire and he departed'],
      ['balin-squire','Separates to carry the message and remains toward Balin’s friends.','at that time'],
    ],'The routes separate; neither endpoint is reached in this short span.'),
    scene('The Lady’s burial','camelot-court-and-burial-unknown',[
      ['arthur','Mourns the killing with his court and arranges rich burial.','the king buried her richly'],
    ],'The Lady’s body is buried, while her head has left with the squire. Balin and the squire do not reappear as mourners at this funeral.'),
  ]},
  {book:2,chapter:4,scenes:[
    scene('Lanceor asks leave','camelot-early-court',[
      ['lanceor','Resents Balin’s achievement and asks permission to avenge the affront to Arthur.','his name was Lanceor'],
      ['arthur','Permits Lanceor to pursue Balin while still angry about the killing.','Do your best'],
    ],'Lanceor’s Irish royal father is mentioned, not present. Balin has already left the town.'),
    scene('Lanceor prepares at his lodging','lanceor-hostelry',[
      ['lanceor','Goes to his lodging to prepare for pursuit.','Lanceor went to his hostelry'],
    ],'Preparation is separate from the later mounted pursuit. The hostelry is not Arthur’s audience room.'),
    scene('Merlin hears the account','camelot-early-court',[
      ['merlin','Arrives and hears of the sword trial and Lake Lady’s death.','came Merlin unto the court'],
    ],'Balin, the dead Lady and absent Lanceor are reported subjects. The speakers who brief Merlin are not named.'),
    scene('Merlin explains the maiden’s errand','camelot-early-court',[
      ['merlin','Accuses the present sword maiden of seeking revenge against her own brother.','this same damosel that here standeth'],
      ['lile-sword-maiden','Is present while Merlin reveals the motive behind her errand.','that here standeth'],
    ],'She is explicitly back despite her earlier departure. Her brother, dead lover and Lile belong to Merlin’s past account, not the present court cast. Arthur is addressed in the continuing explanation next chapter.'),
  ]},
  {book:2,chapter:5,scenes:[
    scene('Merlin’s account continues','camelot-early-court',[
      ['merlin','Explains Lile’s intended revenge and predicts the sword will destroy Balin.','my Lord Arthur'],
      ['arthur','Hears that Balin will perform service but will not live long.','he shall do unto you'],
      ['lile-sword-maiden','Remains the present subject of the explanation begun before her.',{section:'book-2-chapter-4',from:'Merlin explains the maiden’s errand',text:'this same damosel that here standeth',reason:'The chapter break divides Merlin’s uninterrupted explanation before the same audience; no departure occurs between its clauses.'}],
    ],'The maiden’s continuation across the chapter boundary needs source evidence from II.4; Lile and Balin remain absent. Their forecast deaths do not occur in the council.'),
    scene('Lanceor rides after Balin','balin-pursuit-road',[
      ['lanceor','Arms fully, mounts and rides rapidly after Balin.','the knight of Ireland armed him'],
    ],'This returns to the pursuer at his lodging and on the road; Merlin’s court account does not place him there.'),
    scene('The challenge on the mountain','balin-lanceor-mountain',[
      ['lanceor','Calls Balin to halt and says he comes from Arthur’s court for revenge.','a loud voice he cried'],
      ['balin','Turns to face the challenge and regrets having to fight a man of Arthur’s court.','When Balin heard the noise'],
    ],'The Lake Lady’s death is discussed, not repeated. Arthur is an absent source of permission, not a spectator at this duel.'),
    scene('The mounted encounter','balin-lanceor-mountain',[
      ['lanceor','Shatters his spear on Balin’s shield and receives a fatal wound through body and horse’s croup.','the Irish knight smote Balin'],
      ['balin','Pierces Lanceor through shield and hauberk in the charge.','Balin hit him through the shield'],
    ],'Lanceor is killed though Balin has not yet realized it. The horse is pierced but its death is not expressly counted here.'),
    scene('Balin turns back toward Lanceor','balin-lanceor-mountain',[
      ['balin','Turns with drawn sword before seeing that his opponent already lies dead.','wist not that he had slain him'],
    ],'Lanceor is remains, not an active participant. Balin draws a sword but does not deliver a second fatal strike in this span.'),
  ]},
  {book:2,chapter:6,scenes:[
    scene('The maiden on the palfrey','balin-lanceor-mountain',[
      ['balin','Sees a woman approaching rapidly on a palfrey.','Then he looked by him'],
      ['colombe','Rides to the place where Lanceor lies.','a damosel that came riding full fast'],
    ],'Her name is not given until the later tomb inscription. The internal identity key must not leak into her first displayed label.'),
    scene('The maiden sees Lanceor','balin-lanceor-mountain',[
      ['colombe','Recognizes her lover dead and grieves before Balin.','she espied that Lanceor was slain'],
      ['balin','Hears the maiden accuse him of destroying their shared love.','O Balin'],
    ],'Her figurative statement about two bodies and one heart does not mean she is already dead.'),
    scene('Lanceor’s sword taken','balin-lanceor-mountain',[
      ['colombe','Takes Lanceor’s sword and collapses in a swoon.','took the sword from her love'],
    ],'The weapon is Lanceor’s, not Balin’s newly won girded sword. Balin remains nearby but does not cause the faint with another blow.'),
    scene('Balin tries to take the sword','balin-lanceor-mountain',[
      ['colombe','Revives and holds the sword too tightly for Balin to remove without hurting her.','she held it so fast'],
      ['balin','Tries unsuccessfully to take the weapon from her hand.','he went unto her'],
    ],'The attempt fails: ownership and immediate custody remain with her. Do not narrate successful disarmament.'),
    scene('The maiden’s last act','balin-lanceor-mountain',[
      ['colombe','Turns the sword against herself and dies.','rove herself through the body'],
    ],'This is the source’s fatal act, not an instruction for the reader. Keep artwork non-graphic. Balin does not stab her.'),
    scene('Balin’s remorse','balin-lanceor-mountain',[
      ['balin','Grieves and regrets Lanceor’s death because of the lovers’ attachment.','When Balin espied her deeds'],
    ],'Both lovers are dead. The remorse is not a healing or resurrection scene.'),
    scene('The arms at the forest edge','forest-edge-near-lovers',[
      ['balin','Turns from the bodies and recognizes Balan by his arms.','his brother Balan'],
      ['balan','Approaches within sight wearing recognizable arms.','he was ware, by the arms'],
    ],'Recognition is based on heraldry before either brother removes his helmet. Their likeness is not an unknown duplicate identity.'),
    scene('The brothers meet','forest-edge-near-lovers',[
      ['balin','Unhelms, kisses his brother and weeps with relief.','put off their helms'],
      ['balan','Greets Balin with joy and pity.','kissed together'],
    ],'The brothers remain distinct people even though later disguised gear will prevent another recognition.'),
    scene('Balan’s search recalled','forest-edge-near-lovers',[
      ['balan','Recounts learning of Balin’s release at Four Stones and coming to find him.','in the castle of Four Stones'],
      ['balin','Hears why his brother was searching in this country.','I am right glad of your deliverance'],
    ],'The Four Stones informant and castle belong to a past report, not this meeting’s physical cast or location.'),
    scene('Balin recounts his adventures','forest-edge-near-lovers',[
      ['balin','Tells Balan of the sword, the Lady’s killing, Arthur’s anger and the dead lovers.','Balin told his brother'],
      ['balan','Offers sympathy and urges acceptance of the adventure ahead.','So doth it me'],
    ],'The court and dead people are recalled, not brought to this roadside conversation.'),
    scene('The proposed journey to Terrabil','forest-edge-near-lovers',[
      ['balin','Proposes winning Arthur’s favour by attacking Rience at Terrabil.','King Rience lieth at a siege'],
      ['balan','Agrees to join the proposed exploit and mutual support.','we will help each other'],
    ],'The brothers are not yet at Terrabil. This named siege must be reviewed separately from Uther’s earlier siege before reusing a castle marker.'),
  ]},
  {book:2,chapter:7,scenes:[
    scene('The brothers prepare to depart','lovers-death-place',[
      ['balin','Proposes departure after meeting Balan.','Now go we hence'],
      ['balan','Remains with Balin as they prepare to leave.',{section:'book-2-chapter-6',from:'The proposed journey to Terrabil',text:'we will help each other',reason:'The brothers’ conversation and proposal continue directly over the chapter break.'}],
    ],'The proposal is interrupted by the arriving dwarf; no completed journey to Terrabil occurs here.'),
    scene('The dwarf from Camelot','lovers-death-place',[
      ['camelot-dwarf-lovers','Arrives from Camelot, mourns the bodies and warns Balin of Lanceor’s kin.','there came a dwarf from the city of Camelot'],
      ['balin','Admits killing Lanceor in defence and regrets offending Arthur.','It was I'],
      ['balan','Asks why the dwarf seeks to know who killed the lovers.','Whereby askest thou it?'],
    ],'The lovers are dead remains. The threat from Lanceor’s kin is a warning, not an actual pursuit in this span.'),
    scene('Mark comes upon the bodies','lovers-death-place',[
      ['mark','Arrives, hears the brothers’ account and grieves for the lovers.','hight King Mark'],
      ['balin','Explains the deaths with Balan to the arriving king.','by the two knights above said'],
      ['balan','Joins the account given to Mark.','by the two knights above said'],
    ],'The dwarf has no narrated departure; whether he remains through Mark’s reception must be retained as a final continuity question rather than an assumed exit.'),
    scene('Mark orders a tomb','lovers-death-place',[
      ['mark','Sets up pavilions and orders a rich tomb found before he will leave.','I will not depart'],
    ],'The search finds a tomb in an unnamed church, but Mark’s personal entry into that church is not stated. The tomb is brought for the lovers’ burial.'),
    scene('The burial and inscription','lovers-tomb',[
      ['mark','Burys the lovers and orders the names and account inscribed.','the king let put them both in the earth'],
    ],'The inscription first supplies Colombe’s name to the reader. Its account of self-killing with Lanceor’s sword is memorial testimony. The dead are not active speakers.'),
  ]},
  {book:2,chapter:8,scenes:[
    scene('Merlin at the tomb','lovers-tomb',[
      ['merlin','Arrives while the tomb is being prepared and foretells a great duel at the place.','in came Merlin to King Mark'],
      ['mark','Hears the prediction beside the lovers’ burial.','seeing all his doing'],
    ],'The two future champions are not present. The prophecy says neither will kill the other.'),
    scene('The golden names','lovers-tomb',[
      ['merlin','Writes Launcelot’s and Tristram’s names in gold on the tomb.','Merlin wrote their names'],
    ],'These names belong to a forecast duel; no physical portraits, ages or completed relationship events follow merely from the inscription. Mark remains the nearby audience from the preceding exchange.'),
    scene('Mark asks the stranger’s name','lovers-tomb',[
      ['mark','Asks the apparent rustic prophet to identify himself.','What is thy name?'],
      ['merlin','Withholds his name and predicts unwelcome news involving Tristram and his lady.','I will not tell'],
    ],'The reader knows the speaker is Merlin, but Mark does not receive that name here.'),
    scene('Merlin addresses Balin','lovers-tomb',[
      ['merlin','Blames Balin for failing to save the maiden and foretells the Dolorous Stroke.','Then said Merlin to Balin'],
      ['balin','Denies he could have prevented her sudden act.','I might not save her'],
    ],'The wounded holy knight, three impoverished kingdoms and twelve-year suffering are future predictions. No such wound is inflicted at the tomb.'),
    scene('Balin’s answer to the warning','lovers-tomb',[
      ['merlin','Takes leave after delivering the warning.','Merlin took his leave of Balin'],
      ['balin','Says he would rather die than commit the predicted deed if certain of it.','I would slay myself'],
    ],'This conditional utterance is not a completed self-harm event or instruction. He remains alive to continue the journey.'),
    scene('Merlin vanishes','lovers-tomb',[
      ['merlin','Vanishes from the tomb party.','Merlin vanished away suddenly'],
    ],'The later disguised encounter is a new arrival on the road, not continuing visible attendance here.'),
    scene('The knight with two swords','lovers-tomb',[
      ['balin','Takes leave while identified by the two swords he carries.','he beareth two swords'],
      ['balan','Offers the descriptive title rather than Balin’s personal name.','said Balan'],
      ['mark','Asks the departing brothers for their name.','tell me your name'],
    ],'The identifying title becomes explicit here. It is not evidence that the second sword is either Arthur’s blade or Lanceor’s sword used by Colombe.'),
    scene('The roads part','roads-from-lovers-tomb',[
      ['mark','Travels toward Camelot to Arthur.','departed King Mark unto Camelot'],
      ['balin','Takes the way toward Rience.','Balin took the way toward King Rience'],
    ],'Balan continues with Balin in the next explicit paired ride. Mark’s arrival at Camelot is not yet described.'),
    scene('The unnamed traveller','rience-approach-road',[
      ['merlin','Meets the brothers in disguise and offers needed counsel without naming himself.','Merlin disguised'],
      ['balin','Questions the traveller and initially doubts his trustworthiness.','what is thy name? said Balin'],
      ['balan','Travels beside Balin and shares the response to the stranger.','said the two knights'],
    ],'The reader is told the traveller is Merlin throughout. Neither brother recognizes him at the initial meeting.'),
    scene('Balin recognizes Merlin','rience-approach-road',[
      ['balin','Identifies Merlin and accepts his counsel for the exploit.','ye are Merlin'],
      ['merlin','Urges the brothers to follow and act courageously.','Come on'],
      ['balan','Joins Balin in accepting the guide for their shared undertaking.','we will be ruled by your counsel'],
    ],'Their promised prowess is an intention; the attack on Rience is not yet underway.'),
  ]},
  {book:2,chapter:9,scenes:[
    scene('The woodland lodging','rience-road-woodland-rest',[
      ['merlin','Lodges the brothers among leaves and has their horses unbridled to graze.','Merlin lodged them in a wood'],
      ['balin','Rests with Balan beside the highway until near midnight.','laid them down to rest'],
      ['balan','Puts his horse to grass and rests with his brother.','put them to grass'],
    ],'This is a roadside shelter, not a named inn or castle. The horses remain living and available for the coming action.'),
    scene('Near midnight','rience-road-woodland-rest',[
      ['merlin','Wakes the brothers as Rience approaches away from his army.','Merlin bade them rise'],
      ['balin','Gets ready for the approaching opportunity.','make them ready'],
      ['balan','Rises with Balin for the planned interception.','bade them rise'],
    ],'Rience’s intended night with Lady de Vance and the twenty advance riders are reported context. The lady is not at the ambush.'),
    scene('The narrow way','rience-ambush-passage',[
      ['balin','Asks which approaching rider is Rience.','Which is the king?'],
      ['merlin','Shows the brothers where the king rides and positions the interception.','showed Balin and his brother'],
      ['balan','Receives Merlin’s direction for meeting the king.','his brother where he rode'],
    ],'Rience is the pointed-out approaching target, not conversing with the guide. The attackers have not struck yet.'),
    scene('The attack on Rience’s company','rience-ambush-passage',[
      ['balin','Unhorses and wounds Rience, then fights his escort.','Balin and his brother met with the king'],
      ['balan','Helps defeat the escort and leaves Rience wounded on the ground.','wounded him fiercely'],
      ['rience','Is struck down while more than forty of his men are killed.','laid him to the ground'],
    ],'The remaining escort flees. Rience is wounded but alive; Lady de Vance and the twenty foreriders are not shown at the clash.'),
    scene('Rience yields','rience-ambush-passage',[
      ['balin','Returns to the fallen king and accepts his plea for life.','would have slain him had he not yielded'],
      ['balan','Joins the decision to spare the useful captive.','unto their grace'],
      ['rience','Yields and argues that his life is worth more to them than his death.','slay me not'],
    ],'His plea prevents the intended killing. The wounds are not magically healed by surrender.'),
    scene('Rience placed on the litter','rience-ambush-passage',[
      ['balin','Agrees to spare Rience and helps place him on a horse litter.','laid him on a horse-litter'],
      ['balan','Prepares the wounded captive for transport with Balin.','these two knights'],
      ['rience','Is carried as a living prisoner on the litter.','laid him on a horse-litter'],
    ],'The litter is transport for the captive. Do not put him on the same ridden horse as both brothers.'),
    scene('Merlin reaches Arthur first','arthur-reception-unknown',[
      ['merlin','Vanishes from the ambush and tells Arthur his greatest enemy is captured without naming the captors.','came to King Arthur aforehand'],
      ['arthur','Asks who won the captive and is told he will learn next day.','By whom?'],
    ],'Balin, Balan and Rience are absent from this advance report. The remaining transport journey is offstage.'),
    scene('Rience delivered to the porters','arthur-gate-unknown',[
      ['balin','Brings the captive to Arthur’s gate and entrusts him to the porters.','the knight with the two swords'],
      ['balan','Shares the handover of Rience.','Balan his brother'],
      ['rience','Passes into the porters’ custody as a wounded prisoner.','delivered him to the porters'],
    ],'The porters are anonymous. Arthur has not yet personally questioned the captive, and the brothers do not wait for that interview.'),
    scene('The brothers depart at dawn','arthur-gate-departure',[
      ['balin','Leaves with Balan in the dawn.','they two returned again'],
      ['balan','Goes away with his brother after the delivery.','the dawning of the day'],
    ],'Their exact destination is not supplied in this clause. Rience remains in Arthur’s custody.'),
    scene('Arthur questions Rience','arthur-prisoner-reception-unknown',[
      ['arthur','Welcomes the captive and asks how he was taken.','King Arthur came then to King Rience'],
      ['rience','Names the knight with two swords and his brother as his captors.','the knight with the two swords and his brother'],
    ],'Arthur says he does not know the captors from that description. Balin and Balan are reported, not still standing beside the prisoner.'),
    scene('The captors identified','arthur-prisoner-reception-unknown',[
      ['merlin','Names Balin and Balan and foretells Balin’s short life and further service.','it is Balin that achieved the sword'],
      ['arthur','Regrets his poor treatment of the knight who has served him so well.','I am much beholden unto him'],
    ],'Rience’s ongoing attendance in the same interview requires final continuity approval. Neither brother re-enters merely because Merlin names him.'),
    scene('The warning about Nero','arthur-prisoner-reception-unknown',[
      ['merlin','Warns that Nero’s host will attack before noon next day and announces his departure.','the host of Nero'],
      ['arthur','Receives warning to prepare for Rience’s brother.','make you ready'],
    ],'Nero is absent and not yet dead. Merlin’s warning is not a new executed battle.'),
  ]},
  {book:2,chapter:10,scenes:[
    scene('The hosts before Terrabil','terrabil-battle',[
      ['arthur','Orders his host into ten divisions for the fight.','his host in ten battles'],
      ['nero','Faces Arthur with ten larger divisions before Terrabil.','Nero was ready in the field'],
    ],'Rience remains a captive elsewhere; his brother commands the opposing host.'),
    scene('Nero’s vanguard','terrabil-battle',[
      ['nero','Leads the vanguard with most of his men.','Nero had the vanguard'],
    ],'Lot has not yet joined this field. Do not combine him with Nero’s first attack.'),
    scene('Merlin detains Lot','lot-held-camp-unknown',[
      ['merlin','Keeps Lot listening to prophecy while Nero’s battle is lost.','held him with a tale of prophecy'],
      ['lot','Remains away from the battle while hearing Merlin.','King Lot of the Isle of Orkney'],
    ],'Nero’s destruction is the parallel outcome, not something happening at this conversation’s location.'),
    scene('Arthur’s first battle','terrabil-battle',[
      ['kay','Distinguishes himself in the fighting against Nero’s army.','Sir Kay the Seneschal'],
      ['hervis-revel','Performs great deeds beside Arthur.','Sir Hervis de Revel'],
      ['arthur','Kills twenty knights and maims forty in the battle.','King Arthur slew that day twenty knights'],
    ],'The slain and maimed men are unnamed. Nero’s actual fall is not individually staged before the report reaches Lot.'),
    scene('The brothers join the field','terrabil-battle',[
      ['balin','Arrives with two swords and astonishes the observers with his blows.','the knight with the two swords'],
      ['balan','Fights beside his brother with extraordinary effect.','his brother Balan'],
      ['arthur','Praises the two as the best knights he has seen.','King Arthur said himself'],
    ],'Observers compare them with angels or devils; this is astonishment, not literal transformation.'),
    scene('Nero’s defeat reported to Lot','lot-held-camp-unknown',[
      ['lot','Learns that Nero is dead and blames the delay on Merlin’s prophecy.','told him while he tarried there'],
    ],'The unnamed messenger reports Nero and his people destroyed. Nero is not a surviving listener, and Merlin’s precise location after the news is not explicitly supplied.'),
    scene('Merlin’s choice explained','narrative-commentary',[],
      'The narrator explains Merlin’s foreknowledge and preference that Lot rather than Arthur die. This is explanatory access to Merlin’s motive, not a fresh physical conference or the completed death of Lot.'),
    scene('Lot considers his course','lot-camp-unknown',[
      ['lot','Asks whether to negotiate or attack and accepts the argument for fresh troops against tired men.','Now what is best to do?'],
    ],'An unnamed knight recommends attack. Merlin is not automatically present to hear this tactical choice.'),
    scene('Lot’s host advances','terrabil-battle',[
      ['lot','Advances his banners and engages Arthur’s fatigued army.','they advanced banners'],
      ['balin','Helps Arthur’s force drive Lot’s host back.','help of the knight with the two swords'],
      ['balan','Joins the counterstroke against the new attack.','his brother Balan'],
    ],'Arthur’s army is the engaged host, but his individual stroke is not described in this short span. The first and second enemy attacks must remain sequential.'),
    scene('Lot in the foremost front','terrabil-battle',[
      ['lot','Maintains the front of his failing army and resists every challenger.','King Lot held him in the foremost front'],
    ],'His marriage and Arthur’s conception of Mordred explain the conflict retrospectively. Margawse and Mordred are not present on the field.'),
    scene('Pellinore meets Lot','terrabil-battle',[
      ['pellinore','Misses Lot with the first stroke and instead cuts the horse’s neck.','his right name was called Pellinore'],
      ['lot','Falls with his struck horse under Pellinore’s attack.','he fell to the ground with King Lot'],
    ],'This is the nonlethal-to-the-rider first action. The fatal head stroke follows in the next span.'),
    scene('The stroke through Lot’s helm','terrabil-battle',[
      ['pellinore','Strikes through Lot’s helmet and head to the brows.','Pellinore smote him a great stroke'],
      ['lot','Receives the mortal head blow after falling.','through the helm and head'],
    ],'Lot’s death is explicit in the immediately following collapse of his host. He is not one of the kings to be carried forward alive from this field.'),
    scene('The Orkney host breaks','terrabil-retreat',[],
      'Lot’s men flee because their king is dead, with many unnamed deaths in the rout. The dead king is not a living commander during the retreat.'),
    scene('The later vengeance anticipated','narrative-commentary',[],
      'The narrator anticipates Gawaine killing Pellinore in revenge in the tenth year after Gawaine’s knighting. This is not Pellinore’s death at Terrabil or a present fight with Gawaine.'),
    scene('The fallen kings interred','camelot-st-stephen',[],
      'Twelve kings of Lot’s side with Nero are said slain and buried at St Stephen’s, with others buried in a great rock. The unnamed ten must not be selected automatically from the earlier confederate roster: Uriens attends alive in the next chapter.'),
  ]},
  {book:2,chapter:11,scenes:[
    scene('The family at the interment','camelot-st-stephen',[
      ['margawse','Attends her husband’s interment with her four sons.','wife Margawse with her four sons'],
      ['gawaine','Comes to the funeral with his mother and brothers.','Gawaine'],
      ['agravaine','Is present among Margawse’s sons.','Agravaine'],
      ['gaheris','Attends the royal burial with the Orkney family.','Gaheris'],
      ['gareth','Comes with his brothers to the interment.','Gareth'],
      ['uriens','Attends alive with Morgan.','King Uriens'],
      ['morgan','Comes as Uriens’ wife and Arthur’s sister.','Morgan le Fay his wife'],
    ],'Lot and the other fallen kings are remains. Ewaine is a genealogical mention, not a separately stated attendee. Uriens’ presence rules out inferring his death from the twelve-king total.'),
    scene('Lot’s rich tomb','camelot-st-stephen',[
      ['arthur','Orders Lot’s tomb made especially rich beside his own planned tomb.','Arthur let make the tomb of King Lot'],
    ],'Arthur is alive. His own tomb is a prepared monument, not a burial or death event for him.'),
    scene('The twelve metal figures','camelot-st-stephen',[
      ['arthur','Commissions twelve gilt metal kings with perpetual candles and his own triumphant figure above.','Arthur let make twelve images'],
    ],'The twelve are effigies in laton and copper, not resurrected rulers. Arthur’s raised sword is part of the figure, not necessarily a new bodily pose in the chapel.'),
    scene('Merlin speaks of the candles','camelot-st-stephen',[
      ['merlin','Explains that his death will end the tapers and precede the Grail adventures.','All this made Merlin by his subtle craft'],
      ['arthur','Hears the meaning attached to the candles.','he told the king'],
    ],'The candles are burning now. Neither Merlin’s death nor the Grail’s achievement occurs at this funeral.'),
    scene('The warning about Balin','camelot-st-stephen',[
      ['merlin','Foretells the vengeance following Balin’s Dolorous Stroke.','he told Arthur how Balin'],
      ['arthur','Receives the warning about the absent Balin.','he told Arthur'],
    ],'Balin and the future victim are absent. The prediction does not inflict a current wound.'),
    scene('Arthur asks after his knights','camelot-st-stephen',[
      ['arthur','Asks where Balin, Balan and Pellinore are and wishes Balin would remain with him.','where is Balin and Balan and Pellinore?'],
      ['merlin','Predicts Pellinore’s and Balin’s return but says Arthur will not see Balan again.','the other brother will depart'],
    ],'All three queried knights are absent from this conversation. The forecast about Balan does not kill him here.'),
    scene('The scabbard’s keeping','camelot-st-stephen',[
      ['merlin','Warns Arthur to keep the protective scabbard close.','keep well the scabbard of Excalibur'],
      ['arthur','Is reminded that wearing it prevents blood loss.','while ye have the scabbard upon you'],
    ],'The reminder does not hand the scabbard to anyone in this span.'),
    scene('The scabbard’s later custody','proleptic-custody-account',[
      ['arthur','Later entrusts the true scabbard to Morgan.','Arthur betook the scabbard to Morgan'],
      ['morgan','Has a counterfeit made and gives the true scabbard to Accolon.','another scabbard like it by enchantment'],
      ['accolon','Receives the true scabbard as Morgan’s lover in the anticipatory account.','gave the scabbard Excalibur to her love'],
    ],'This explicitly begins So after: it is a future custody account, not a witnessed funeral handoff. It needs a separate proleptic event policy before snapshots are approved. The text here transfers the scabbard, not Arthur’s sword; true and counterfeit must remain distinct.','prolepsis'),
    scene('Merlin’s further prophecy','arthur-merlin-meeting-unknown',[
      ['merlin','Foretells the Salisbury battle against Mordred and gives Basdemegus’ kinship.','Merlin told unto King Arthur'],
      ['arthur','Hears that his son will oppose him in the future battle.','Mordred his own son should be against him'],
    ],'The narrative returns from the anticipatory custody account. Mordred, Basdemegus and the future dead are not physically present listeners.'),
  ]},
  {book:2,chapter:12,scenes:[
    scene('Arthur’s meadow pavilion','arthur-meadow-pavilion',[
      ['arthur','Lies unwell on a pallet in a meadow pavilion but cannot rest.','King Arthur was somewhat sick'],
    ],'The source gives a day or two since the preceding context, not a specific calendar date or named meadow.'),
    scene('The sorrowful rider passes','arthur-meadow-pavilion',[
      ['arthur','Looks out at a grieving rider and asks why he sorrows.','the king looked out at the porch'],
      ['herlews','Refuses to stop for Arthur and rides toward Meliot.','passed forth to the castle of Meliot'],
    ],'The rider is unnamed until the later tomb. Meliot is his stated direction, not an arrival or the name of a present second knight.'),
    scene('Balin visits Arthur','arthur-meadow-pavilion',[
      ['balin','Dismounts to greet Arthur and accepts the request to fetch the sorrowing rider.','there came Balin'],
      ['arthur','Welcomes Balin and asks him to bring the rider back.','fetch again that knight'],
    ],'The rider has already passed and is an absent subject of the request. Balin’s arrival confirms his return, not Balan’s.'),
    scene('The knight and maiden in the forest','herlews-forest-meeting',[
      ['balin','Finds the rider with a maiden and insists he return to Arthur.','found the knight with a damosel in a forest'],
      ['herlews','Refuses because the return will endanger him.','it will scathe me greatly'],
      ['herlews-companion','Is with the sorrowing knight when Balin finds him.','with a damosel'],
    ],'The maiden is not Colombe or the sword maiden. Arthur is at his pavilion, not part of the forest exchange.'),
    scene('Balin gives assurance','herlews-forest-meeting',[
      ['herlews','Asks Balin to guarantee his safety on the return.','Will ye be my warrant'],
      ['balin','Promises protection at the cost of his own life if necessary.','or else I will die therefor'],
    ],'The maiden remains in the same meeting until the explicit separation next; final physical presence must preserve that continuity.'),
    scene('The maiden left in the forest','herlews-forest-meeting',[
      ['herlews','Gets ready and leaves with Balin under the promised protection.','ready to go with Balin'],
      ['balin','Leads the knight back while leaving his companion behind.','go with Balin'],
      ['herlews-companion','Remains in the forest instead of joining the return.','left the damosel still'],
    ],'The split is explicit. She cannot witness the spear stroke at the king’s pavilion merely because she later carries the fragment.'),
    scene('The invisible spear stroke','arthur-meadow-pavilion',[
      ['herlews','Is pierced through the body as he returns under Balin’s protection.','smote this knight'],
      ['balin','Is present when the protected knight is struck.','that went with Balin'],
      ['invisible-striker','Delivers the spear thrust while unseen.','there came one invisible'],
    ],'Invisibility is not absence. The assailant’s name is given by the wounded man next, not before this first stroke. Arthur’s exact position during the attack is not stated merely by the pavilion’s ownership.'),
    scene('The knight’s charge to Balin','arthur-meadow-pavilion',[
      ['herlews','Names Garlon, gives Balin his horse and directs him to the maiden and quest.','a knight called Garlon'],
      ['balin','Hears the wounded man’s charge to pursue vengeance.','take my horse that is better than yours'],
    ],'The rider’s own name remains undisclosed. His assailant is now identified by testimony; the invisible striker is not necessarily still within the conversation. The horse transfer is requested here.'),
    scene('Balin accepts the quest','arthur-meadow-pavilion',[
      ['balin','Vows to avenge the attack and departs sorrowfully.','that I make vow unto knighthood'],
    ],'The dying knight has finished his charge; the burial confirms the death in the next span. Balin is to rejoin the maiden in the forest, not take her from the pavilion.'),
    scene('The name on Herlews’s tomb','herlews-burial-unknown',[
      ['arthur','Orders rich burial and a tomb naming Herlews and Garlon’s treachery.','King Arthur let bury this knight richly'],
    ],'The tomb reveals Herlews le Berbeus. He is dead remains, not an active participant; Garlon is named as killer without a physical return to the funeral.'),
    scene('The maiden’s truncheon','herlews-companion-route-unresolved',[
      ['herlews-companion','Carries the spear fragment with which Herlews was killed.','the damosel bare the truncheon'],
    ],'The fragment is no longer left in the buried victim’s inventory. The text does not narrate how it reached her, so do not invent her witnessing the attack or fetching it at the grave.'),
  ]},
  {book:2,chapter:13,scenes:[
    scene('The hunter in the forest','balin-forest-hunter-meeting',[
      ['balin','Tells an unarmed hunter of his grief after an initial reluctance.','Balin and the damosel rode'],
      ['herlews-companion','Travels with Balin into the forest.','Balin and the damosel'],
      ['perin','Asks about Balin’s grief and pledges to remain with him.','never to depart from you while my life lasteth'],
    ],'The hunter is not named until the later stroke. His demand for a fight is hypothetical while unarmed; no duel is fought here.'),
    scene('The hunter arms himself','hunter-hostelry',[
      ['perin','Goes to the hostelry for arms before riding with Balin.','went to the hostelry and armed them'],
      ['balin','Continues with the newly equipped companion.','rode forth with Balin'],
    ],'The maiden’s continuing journey is explicit before and after this preparation, but her exact participation inside the hostelry is unstated.'),
    scene('The stroke by the churchyard','perin-hermitage-churchyard',[
      ['garlon','Strikes invisibly beside the hermitage and churchyard.','the knight Garlon invisible'],
      ['perin','Is pierced and dies after identifying the invisible attack.','Perin de Mountbeliard'],
      ['balin','Recognizes the repeated outrage done to him.','it is not the first despite'],
    ],'The narrator directly confirms Garlon here. Perin’s name is revealed at the fatal strike, not at the first encounter with the unarmed hunter.'),
    scene('Perin’s burial','perin-hermitage-churchyard',[
      ['balin','Helps bury the newly slain companion.','the hermit and Balin buried the knight'],
      ['perin-hermit','Assists Balin with the rich stone and tomb.','the hermit and Balin'],
    ],'The hermit is unnamed and not automatically Arthur’s earlier healer. Perin is dead remains.'),
    scene('The golden letters','perin-hermitage-churchyard',[],
      'Golden letters are found next morning foretelling Gawaine’s revenge on Pellinore for Lot’s death. The discovery is not a present duel or a new death. Exact named finders are not specified by the plural they.'),
    scene('The castle gate','blood-custom-castle-approach',[
      ['balin','Reaches a castle and dismounts to enter with the maiden.','Balin alit'],
      ['herlews-companion','Approaches the gate on foot with Balin.','he and the damosel'],
    ],'The source later explicitly connects this blood custom with Percivale’s sister’s fate. Do not create a different identical castle solely because the chronology is long.'),
    scene('The portcullis falls','blood-custom-castle-gate',[
      ['balin','Is shut inside by the falling portcullis and cannot reach the threatened maiden.','the portcullis fell down at his back'],
      ['herlews-companion','Is surrounded and threatened by the castle’s men outside Balin’s reach.','many men about the damosel'],
    ],'The gate separates their positions. Final map placement needs an inside and outside marker, not one shared doorway coordinate.'),
    scene('The tower and ditch','blood-custom-castle-ditch',[
      ['balin','Climbs into the tower and leaps the walls into the ditch without injury.','leapt over walls into the ditch'],
    ],'The maiden remains threatened outside. The explicit lack of injury forbids adding a fall wound here.'),
    scene('Balin confronts the castle men','blood-custom-castle-outside',[
      ['balin','Draws his sword and offers battle against the men threatening the maiden.','he pulled out his sword'],
    ],'The opponents are anonymous and decline combat next. No sword blow or defender death is described.'),
    scene('The custom explained','blood-custom-castle-outside',[
      ['balin','Agrees to bloodletting only within the maiden’s capacity and refuses to let her die.','I will not lose the life of her'],
    ],'Unnamed men describe their sick lady and the required silver dish of a virgin princess’s blood. The lady is reported, not explicitly brought into this conversation.'),
    scene('The silver dish','blood-custom-castle',[
      ['herlews-companion','Gives blood willingly, but it does not heal the castle’s lady.','by her good will'],
      ['balin','Oversees the agreed bloodletting under his promise to preserve her life.','Balin made her to bleed'],
    ],'She survives. The source’s remedy is narrative magic, not medical guidance. The amount she loses is not quantified by a modern unit.'),
    scene('The night at the castle','blood-custom-castle',[
      ['balin','Stays overnight and receives good hospitality after the dispute.','he and she rested there all night'],
      ['herlews-companion','Rests at the castle after giving blood.','had there right good cheer'],
    ],'No new wound, cure or relationship is supplied by the hospitality.'),
    scene('The morning departure','blood-custom-castle-departure',[
      ['balin','Leaves the castle next morning with his companion.','they passed on their ways'],
      ['herlews-companion','Continues the journey alive beside Balin.','on the morn'],
    ],'The departure confirms she is not the maiden who later dies providing the cure.'),
    scene('The later account anticipated','narrative-commentary',[],
      'The narrator anticipates Percivale’s sister’s fatal gift of blood in the Grail story. She does not arrive or die in this chapter. The anticipation does not retroactively identify her with Balin’s surviving companion.'),
  ]},
  {book:2,chapter:14,scenes:[
    scene('Three or four days on the road','balin-companion-road',[
      ['balin','Travels three or four days without a new adventure.','they rode three or four days'],
      ['herlews-companion','Continues beside Balin after the blood-custom castle.','they rode'],
    ],'The duration is an explicit range. Do not convert it into a definite four-day calendar merely for arithmetic convenience.'),
    scene('The rich man’s house','garlon-victim-host-house',[
      ['balin','Finds lodging with a wealthy gentleman.','lodged with a gentle man'],
      ['herlews-companion','Shares the lodging during the continued journey.','they were lodged'],
      ['garlon-victim-host','Welcomes the travellers to his well-supplied household.','a rich man and well at ease'],
    ],'The host is unnamed and must not be merged with a later similar rich householder solely by role.'),
    scene('The wounded son’s complaint','garlon-victim-host-house',[
      ['balin','Hears someone groaning beside supper and asks the cause.','Balin overheard one complain'],
      ['garlon-victim-host','Explains that an invisible opponent wounded his son in revenge for two jousting defeats.','he wounded my son'],
      ['garlon-victim-son','Sits in a chair suffering a wound that has not healed.','by him in a chair'],
    ],'The father’s prior jousts and Garlon’s attack are recounted, not performed at supper. The companion’s silent attendance at the meal is to be reconciled with the shared lodging.'),
    scene('Balin names Garlon','garlon-victim-host-house',[
      ['balin','Identifies the invisible attacker as Garlon and recalls the two knights killed with him.','his name is Garlon'],
      ['garlon-victim-host','Hears Balin identify the man who wounded his son.','I know that knight'],
    ],'The two dead companions are Herlews and Perin, not living dinner guests. Balin’s wording knights of mine describes affiliation, not literal ownership.'),
    scene('Pellam’s feast announced','garlon-victim-host-house',[
      ['garlon-victim-host','Announces Pellam’s feast within twenty days and its requirement to bring a female companion.','King Pellam of Listeneise'],
      ['balin','Promises some of Garlon’s blood for the son’s cure.','part of his blood to heal your son'],
    ],'Pellam and Garlon are absent described figures. The host proposes departure tomorrow, not instant arrival at the feast.'),
    scene('The fifteen-day journey','pellam-feast-approach',[
      ['balin','Travels with the host and maiden for fifteen days, arriving on the feast’s first day.','fifteen days'],
      ['herlews-companion','Makes the long journey as Balin’s companion.','they rode all three'],
      ['garlon-victim-host','Guides the travellers toward Pellam’s feast.','they rode all three'],
    ],'The wounded son is not one of the three travellers. No intermediate route or town is named.'),
    scene('The feast’s entrance rule','pellam-castle-entrance',[
      ['balin','Stables his horse and is allowed to enter with the maiden.','they alit and stabled their horses'],
      ['herlews-companion','Qualifies as Balin’s accompanying lady for admission.','went into the castle'],
      ['garlon-victim-host','Is refused admission because he has no lady with him.','host might not be let in'],
    ],'The host is left outside. His later call to collect blood does not establish that he had secretly entered all intervening rooms.'),
    scene('Balin’s chamber and robes','pellam-castle-guest-chamber',[
      ['balin','Unarms and accepts robes but refuses to leave his sword behind.','unarmed him'],
    ],'The attendants are unnamed. The text permits a sword to remain, without specifying which of his two blades; do not settle that ambiguity by inventing a weapon exchange.'),
    scene('Balin takes his place at the feast','pellam-castle-feast',[
      ['balin','Is permitted to wear his sword and takes his place among the guests.','leave to wear his sword'],
      ['herlews-companion','Sits before Balin at the feast.','his lady afore him'],
    ],'The lady is his travelling companion, not a newly introduced wife or a new romantic commitment.'),
    scene('Garlon pointed out','pellam-castle-feast',[
      ['balin','Asks a guest to identify Garlon.','Soon Balin asked a knight'],
      ['garlon','Is pointed out walking visibly in the court.','Yonder he goeth'],
    ],'An unnamed guest describes his black face and power of invisibility. The phrase alone does not establish ethnicity; artwork should not invent a racialized villain. The maiden remains at the same table but is silent.'),
    scene('Balin considers the encounter','pellam-castle-feast',[
      ['balin','Weighs the danger of attacking Garlon against losing the chance to stop him.','Then Balin advised him long'],
    ],'This is an internal decision before Garlon’s next act, not an actual attack or a completed death.'),
    scene('Garlon strikes Balin','pellam-castle-feast',[
      ['garlon','Notices Balin staring and strikes his face with the back of his hand.','smote Balin on the face'],
      ['balin','Receives Garlon’s insult and the blow.','eat thy meat'],
    ],'Garlon is visible and directly participating; invisibility is an ability, not his permanent state at every event.'),
    scene('Balin answers Garlon','pellam-castle-feast',[
      ['balin','Rises and cleaves Garlon’s head to the shoulders.','rose up fiercely'],
      ['garlon','Is killed by Balin’s retaliatory sword stroke.','clave his head to the shoulders'],
    ],'Do not postpone Garlon’s death until the following spear-fragment action or claim the first stroke merely stunned him.'),
    scene('The truncheon handed over','pellam-castle-feast',[
      ['balin','Asks for the fragment that killed Herlews and receives it.','Give me the truncheon'],
      ['herlews-companion','Hands Balin the fragment she has carried throughout.','Anon she gave it him'],
    ],'Custody passes from the maiden to Balin. Garlon is already dead and cannot hand over or reclaim the weapon.'),
    scene('The truncheon in Garlon’s body','pellam-castle-feast',[
      ['balin','Thrusts the fragment into Garlon’s dead body and declares the revenge.','Balin smote him through the body'],
    ],'The fragment is left in the corpse at the end of this act, not simultaneously carried by the maiden. No second Garlon death should be generated.'),
    scene('The host called for blood','pellam-castle-feast',[
      ['balin','Calls for the host to obtain blood for his wounded son.','Balin called unto him his host'],
    ],'The father had been refused admission. This call does not yet show his arrival, blood collection or the son’s cure. Those outcomes remain unconfirmed.'),
  ]},
  {book:2,chapter:15,scenes:[
    scene('The feast rises against Balin','pellam-castle-feast',[
      ['pellam','Demands vengeance for his brother and insists on fighting Balin alone.','King Pellam himself arose'],
      ['balin','Challenges the king to act personally.','do it yourself'],
    ],'The surrounding knights rise to attack but Pellam reserves the combat. Garlon is dead, not another active opponent.'),
    scene('Pellam’s stroke','pellam-castle-feast',[
      ['pellam','Strikes at Balin with a grim weapon.','caught in his hand a grim weapon'],
      ['balin','Raises his sword to intercept the blow to his head.','put the sword betwixt his head and the stroke'],
    ],'The attacking weapon is not identified by a proper name or as the sacred spear later found in the chamber.'),
    scene('Balin’s sword breaks','pellam-castle-feast',[
      ['balin','Loses the defending blade when it breaks apart.','his sword burst in sunder'],
    ],'The narrator does not choose which of the two swords this is. The maiden’s enchanted blade must not be silently destroyed and then repaired without evidence. Pellam is the adjacent attacker in the continuing action.'),
    scene('The flight through the chambers','pellam-castle-chambers',[
      ['balin','Flees weaponless from chamber to chamber seeking a weapon.','he ran into a chamber'],
      ['pellam','Pursues Balin through the rooms.','always King Pellam after him'],
    ],'The maiden, host and feast guests are not carried into the pursuit automatically. The source’s weaponless wording is a custody ambiguity given Balin’s earlier two swords.'),
    scene('The bed and golden table','pellam-sacred-chamber',[
      ['balin','Enters a richly furnished room and sees a spear on the gold table.','a marvellous spear strangely wrought'],
    ],'A figure lies on the gold-clothed bed but is not named or given a living action here. The four silver pillars support the table. Pellam follows the search but has no separately narrated doorway crossing until the turn to meet him.'),
    scene('The spear taken from the table','pellam-sacred-chamber',[
      ['balin','Takes the strange spear from the table and turns to Pellam.','he gat it in his hand'],
      ['pellam','Is the pursuing opponent toward whom Balin turns.','turned him to King Pellam'],
    ],'The spear’s sacred identity is revealed in the next chapter. Its current custody passes from the table to Balin.'),
    scene('The stroke at Pellam','pellam-sacred-chamber',[
      ['balin','Strikes Pellam severely with the captured spear.','smote him passingly sore'],
      ['pellam','Falls unconscious from the spear wound.','fell down in a swoon'],
    ],'Pellam is alive, not killed. The Dolorous Stroke’s consequences begin with this wound and the following collapse.'),
    scene('The castle falls','pellam-castle-ruins',[
      ['balin','Falls immobilized as the castle’s roof and walls collapse.','might not stir foot nor hand'],
      ['pellam','Is trapped beneath the collapsed castle after his wound.','the castle roof and walls brake'],
    ],'The castle changes to ruins now. The travelling maiden’s death is not yet disclosed; do not reveal it in a standing description at the feast.'),
    scene('Three days beneath the ruins','pellam-castle-ruins',[
      ['balin','Remains trapped under the fallen structure for three days.','lay upon Pellam and Balin three days'],
      ['pellam','Lies wounded under the debris during the same interval.','lay upon Pellam and Balin three days'],
    ],'The men do not move between map layers during these three days. Later rescue and the king’s long incapacity remain distinct events.'),
  ]},
  {book:2,chapter:16,scenes:[
    scene('Merlin at the ruins','pellam-castle-ruins',[
      ['merlin','Finds Balin, lifts him from the ruin and supplies a new horse.','Merlin came thither'],
      ['balin','Is rescued and receives a mount because his own horse died.','for his was dead'],
    ],'Balin’s former horse is explicitly dead. The replacement must not reuse that mount’s life state.'),
    scene('The maiden found among the ruins','pellam-castle-ruins',[
      ['balin','Asks for his companion and learns she is dead.','I would have my damosel'],
      ['merlin','Shows Balin the maiden’s body.','where she lieth dead'],
    ],'Her death is revealed now, not at the earlier feast. Her remains are not a living companion for the next journey.'),
    scene('The spear’s history and Pellam’s wound','narrative-commentary',[],
      'Pellam’s long wound and eventual Grail healing are anticipated. The text explains Joseph in the rich bed, Christ’s blood and the spear used by Longius. These are historical explanation and prolepsis, not a present assembly of Joseph, Christ and Galahad in the ruined chamber.'),
    scene('Balin leaves Merlin','ruined-country-departure',[
      ['balin','Takes leave, saying that he and Merlin will not meet again in this world.','Then departed Balin from Merlin'],
      ['merlin','Receives Balin’s farewell at the ruins.','we meet never no more'],
    ],'The farewell is not either man’s death. The new mount carries Balin out of the country.'),
    scene('The damaged countries','dolorous-stroke-countries',[
      ['balin','Rides through ruined cities and hears survivors blame the Dolorous Stroke.','found the people dead'],
    ],'The unnamed survivors’ curse foretells vengeance. They are not the earlier battle dead, and no named person is revived by the journey.'),
    scene('Eight days on the road','balin-solitary-road',[
      ['balin','Passes beyond the devastated countries and rides eight uneventful days.','he rode eight days'],
    ],'The dead companion is absent. An explicit interval is preserved without inventing stops or calendar dates.'),
    scene('The knight by the tower','garnish-forest-tower',[
      ['balin','Sees a knight mourning beside a tied warhorse and offers help.','Balin said, God save you'],
      ['garnish','Sits grieving and says Balin’s interruption increases his pain.','a fair knight on the ground'],
    ],'The knight is not yet named to the reader. His tied horse is living and distinct from Balin’s replacement mount.'),
    scene('Balin hears the drawn sword','garnish-forest-tower',[
      ['balin','Moves a little away and hears the knight threatening himself with a drawn sword.','Balin went a little from him'],
      ['garnish','Blames a lady’s missed noon rendezvous and draws the sword she gave him.','with this sword I slay myself'],
    ],'This threat is not completed. The absent lady has not yet been found.'),
    scene('Balin takes the knight’s hand','garnish-forest-tower',[
      ['balin','Grasps the armed hand and promises help finding the lady.','took him by the hand'],
      ['garnish','Threatens the intervener, then recognizes Balin’s name and reputation.','ye are the knight with the two swords'],
    ],'The first self-killing attempt is prevented. Balin names himself here; Garnish’s own name follows.'),
    scene('Garnish names himself','garnish-forest-tower',[
      ['garnish','Names himself and says he loves Duke Hermel’s daughter six miles away.','My name is Garnish of the Mount'],
      ['balin','Asks the knight’s identity and how far the lady is away.','How far is she hence?'],
    ],'Hermel’s earlier grant of knighthood and lands is background. He is not present at the tower.'),
    scene('The ride to Hermel’s castle','hermel-castle-approach',[
      ['balin','Rides with Garnish to the walled and ditched castle.','Now ride we hence'],
      ['garnish','Travels with Balin to seek the lady.','these two knights'],
    ],'The six-mile distance is the lover’s report; it is not permission to place the castle at an exact real-world coordinate.'),
    scene('Balin searches the chambers','hermel-castle-chambers',[
      ['balin','Enters alone, searches the rooms and finds the lady’s bed empty.','I will into the castle'],
    ],'Garnish remains outside the search until Balin returns for him. The empty bed is not proof the lady has fled the country.'),
    scene('The laurel-tree garden','hermel-castle-garden',[
      ['balin','Finds the lady embracing a knight under a laurel tree.','under a laurel tree'],
      ['hermel-daughter','Lies asleep on green samite in another knight’s embrace.','a quilt of green samite'],
      ['hermel-daughter-lover','Sleeps beside the lady with their arms around each other.','a knight in her arms'],
    ],'The description of the man’s appearance is Balin’s judgment, not grounds for a caricature. Garnish does not yet witness the scene.'),
    scene('Balin returns for Garnish','hermel-castle-garden-approach',[
      ['balin','Returns through the rooms, reports the sight and leads Garnish to the sleepers.','told the knight how he found her'],
      ['garnish','Is brought into the place where the lady sleeps.','brought him in the place'],
      ['hermel-daughter','Is still asleep in the garden to which Balin brings Garnish.','there she lay fast sleeping'],
      ['hermel-daughter-lover','Lies with the lady at the place Balin returns to show Garnish.','with the foulest knight'],
    ],'The sleeping pair remain alive at this point. The next chapter’s violence must not be placed earlier in their standing descriptions.'),
  ]},
  {book:2,chapter:17,scenes:[
    scene('Garnish in the garden','hermel-castle-garden',[
      ['balin','Remains beside Garnish after bringing him to the sleeping pair.',{section:'book-2-chapter-16',from:'Balin returns for Garnish',text:'brought him in the place',reason:'The new chapter directly continues Garnish’s arrival with Balin; no exit intervenes before Garnish addresses him.'}],
      ['garnish','Sees the sleeping pair and begins bleeding from mouth and nose in distress.','Garnish beheld her so lying'],
      ['hermel-daughter','Remains asleep beside the other knight.','her so lying'],
      ['hermel-daughter-lover','Lies with the lady as Garnish sees them.',{section:'book-2-chapter-16',from:'Balin returns for Garnish',text:'her lie so with the foulest knight',reason:'The next chapter directly resumes Garnish being brought to the same sleeping pair; no change in their posture or company is narrated.'}],
    ],'Balin has just led Garnish in and remains an observer, though not named in this first distress clause.'),
    scene('The two sleeping people struck','hermel-castle-garden',[
      ['garnish','Kills both sleepers with his sword.','he smote off both their heads'],
      ['hermel-daughter','Is killed in Garnish’s attack.','both their heads'],
      ['hermel-daughter-lover','Dies with the lady in the same attack.','both their heads'],
    ],'Balin is not the killer. The act is fatal and the subsequent grief does not restore either victim.'),
    scene('Garnish reproaches Balin','hermel-castle-garden',[
      ['garnish','Blames Balin for showing him the sight.','O Balin, much sorrow'],
      ['balin','Says he intended the discovery to help Garnish abandon the unfaithful attachment.','I did it to this intent'],
    ],'The explanation of intent does not erase the deaths. Both victims are now remains, not speakers.'),
    scene('Garnish’s last act','hermel-castle-garden',[
      ['garnish','Kills himself with his own sword after lamenting what he has done.','his own sword unto the hilts'],
    ],'The final act is not another attempted intervention successfully prevented by Balin. Keep any illustration non-graphic.'),
    scene('Balin leaves the garden','hermel-castle-departure',[
      ['balin','Leaves to avoid being blamed for the three deaths.','lest folk would say he had slain them'],
    ],'This is fear of an accusation, not proof he struck any of the three.'),
    scene('The cross beside the road','balin-warning-cross',[
      ['balin','After three days reaches a cross warning solitary knights away from the castle.','within three days he came by a cross'],
    ],'The inscription is a warning, not a magic barrier physically preventing him from retreating.'),
    scene('The old man’s warning','balin-warning-cross',[
      ['balin','Hears a warning to turn back from the dangerous road.','Balin le Savage'],
      ['balin-warning-old-man','Approaches, names Balin and urges him to return.','an old hoar gentleman'],
    ],'The old man is unnamed. Do not identify him automatically as Merlin in another disguise without source support.'),
    scene('The sound of the horn','balin-warning-cross',[
      ['balin-warning-old-man','Vanishes after delivering the warning.','he vanished away anon'],
      ['balin','Hears a horn and interprets it as a death signal for himself.','I am the prize and yet am I not dead'],
    ],'No visible horn-player is established. Balin is alive and his interpretation is foreboding, not completed death.'),
    scene('The castle’s welcome','balin-welcome-castle',[
      ['balin','Is welcomed by a hundred ladies and many knights amid music and dancing.','welcomed him with fair semblance'],
    ],'The hosts are collective at this arrival. Their welcome does not identify the later island opponent.'),
    scene('The island custom','balin-welcome-castle',[
      ['island-custom-chief-lady','Requires Balin to joust with the island’s keeper before passing.','the chief lady of the castle'],
      ['balin','Objects to the compulsory joust but agrees despite his horse’s weariness.','That is an unhappy custom'],
    ],'The single opponent is described, not yet seen. The chief lady and the later lady of the tower need identity review rather than an automatic merge across shores.'),
    scene('The borrowed shield','balin-welcome-castle',[
      ['balin','Accepts a larger unfamiliar shield and leaves his own behind.','left his own'],
      ['balin-shield-lender','Offers the replacement shield for Balin’s use.','I will lend you a bigger'],
    ],'This is a loan and custody exchange, not a second shield kept simultaneously on the same arm. The replacement conceals the heraldry by which his brother might know him.'),
    scene('The great boat','balin-island-crossing',[
      ['balin','Loads himself and his horse into a large boat and crosses toward the island.','put him and his horse in a great boat'],
    ],'Unlike the earlier lake-sword barge, this boat explicitly carries a horse. The lender and welcome party are not said to cross with him.'),
    scene('The maiden on the island','balan-island-shore',[
      ['balin','Lands and hears that changing his shield has put him in danger.','when he came on the other side'],
      ['island-warning-maiden','Recognizes Balin and laments the loss of his recognizable shield.','why have ye left your own shield?'],
    ],'This maiden is not automatically the castle’s chief lady. The warning does not identify the red knight to Balin.'),
    scene('Balin prepares on the island','balan-island-field',[
      ['balin','Checks his armour, blesses himself and mounts for the encounter.','blessed him and mounted upon his horse'],
    ],'The borrowed shield remains his current shield. The next chapter’s fatal outcome is not yet a present wound.'),
  ]},
  {book:2,chapter:18,scenes:[
    scene('The rider in red','balan-island-field',[
      ['balin','Sees a knight ride out in red with red horse trappings.','afore him he saw'],
      ['red-island-knight','Comes from the castle mounted and arrayed in red.','a knight, and his horse trapped all red'],
    ],'The opponent is not yet named to the reader in this chapter. Do not expose Balan’s identity through a displayed roster before the narrator gives it.'),
    scene('The unfamiliar shield','balan-island-field',[
      ['red-island-knight','Suspects the two-sword knight is Balin but dismisses the thought because of the unfamiliar shield.','he knew not his shield'],
      ['balin','Approaches behind the borrowed shield that conceals his usual heraldry.','his two swords'],
    ],'The opponent’s mistaken inference is explicit. The narrator’s coming identification and the brothers’ later mutual recognition occur at different points.'),
    scene('The mounted collision','balan-island-field',[
      ['balin','Collides with the red knight, falls unconscious and is badly bruised by his tired horse’s fall.','Balin was bruised sore'],
      ['red-island-knight','Falls with his horse and lies in a swoon after the charge.','they lay both in a swoon'],
    ],'Both survive this first fall. No horse death is expressly stated.'),
    scene('Balan rises first','balan-island-field',[
      ['balan','Rises first, draws his sword and strikes Balin’s shield and helmet.','Balan was the first that rose'],
      ['balin','Gets up and receives the first sword blow.','he arose and went against him'],
    ],'The narrator now names Balan to the reader, linking the red knight’s identity. Neither brother yet recognizes the other in dialogue.'),
    scene('The brothers’ sword fight','balan-island-field',[
      ['balin','Strikes back with the unhappy sword and nearly fells his brother.','Balin smote him again with that unhappy sword'],
      ['balan','Endures Balin’s reply and fights until both need breath.','till their breaths failed'],
    ],'The sword’s designation connects the fatal course with Balin’s earlier blade. Do not revive the sword broken at Pellam’s merely to supply a second usable weapon.'),
    scene('The ladies in the towers','balan-island-field',[
      ['balin','Looks up and sees the towers filled with watching ladies.','saw the towers stand full of ladies'],
    ],'Balan remains in the fight’s brief pause, not away from the island. The observers are unnamed; the sight does not give Balin knowledge of his opponent’s identity.'),
    scene('The renewed battle','balan-island-field',[
      ['balin','Renews the sword fighting and sheds much blood.','they went unto battle again'],
      ['balan','Trades grievous wounds and repeated breathless pauses with Balin.','wounded every each other dolefully'],
    ],'Both continue alive through repeated pauses. Their injuries must not be reset to the earlier bruising only.'),
    scene('Seven wounds apiece','balan-island-field',[
      ['balin','Has received seven grave wounds and fights with armour broken open.','seven great wounds'],
      ['balan','Also bears seven potentially fatal wounds as his hauberk comes apart.','their hauberks unnailed'],
    ],'The comparison with killing a mighty giant is a measure of severity, not a physical giant present in the fight.'),
    scene('Balan withdraws','balan-island-field',[
      ['balan','Withdraws a short distance and lies down from his wounds.','Balan the younger brother withdrew'],
    ],'The text calls him the younger brother. His withdrawal is not death or escape from the island.'),
    scene('The names exchanged','balan-island-field',[
      ['balin','Asks the opponent’s name, hears Balan’s answer and collapses in recognition.','What knight art thou?'],
      ['balan','Names himself as Balin’s brother.','My name is'],
    ],'Balan’s identity was already given to the reader when he rose first. This dialogue brings Balin’s knowledge to the recognition.'),
    scene('The helm removed','balan-island-field',[
      ['balan','Crawls to Balin and removes his helmet but cannot recognize his cut and bleeding face.','Balan yede on all four feet and hands'],
      ['balin','Lies unconscious while Balan examines his face.','might not know him by the visage'],
    ],'The injuries obstruct visual recognition. No new blow or completed death occurs during the unhelming.'),
    scene('The brothers recognize one another','balan-island-field',[
      ['balin','Wakes and tells Balan that each has fatally wounded the other.','O Balan, my brother'],
      ['balan','Explains how the two swords suggested Balin but the shield convinced him otherwise.','by cause ye had another shield'],
    ],'They are dying but still speak. Balin’s wish to destroy the oppressive castle is conditional on survival, not an actual later expedition.'),
    scene('Balan’s island service recalled','balan-island-field',[
      ['balan','Recounts killing the former island keeper and being unable to leave afterward.','I had never grace to depart'],
      ['balin','Hears why victory over Balan would have bound him to the same service.','no more should ye, brother'],
    ],'The previous keeper is an earlier slain man, not another live opponent. The tale is retrospective, not a second combat now.'),
    scene('The lady and her household arrive','balan-island-field',[
      ['island-tower-lady','Arrives with four knights, six ladies and six yeomen and hears the brothers’ lament.','the lady of the tower'],
      ['balin','Shares the lament about coming from one mother and lying in one grave.','We came both out of one tomb'],
      ['balan','Mourns their common origin and approaching shared burial.','one mother'],
    ],'The household members are unnamed. The earlier chief lady and this island lady are not automatically one physical person without reviewing the boat crossing and castle relations.'),
    scene('The request for one grave','balan-island-field',[
      ['balan','Asks the lady to bury both brothers at the place of their battle.','Balan prayed the lady'],
      ['island-tower-lady','Promises an honourable joint burial.','she granted them'],
    ],'Balin remains beside his dying brother. The promised grave is not yet filled.'),
    scene('The priest and the last rites','balan-island-field',[
      ['balin','Receives the rites and asks that the tomb record the brothers killing one another.','Now, said Balin'],
      ['balan','Shares the brothers’ requested sacrament.','gave them their rites'],
      ['island-tower-lady','Sends for a priest to administer the rites.','she sent for a priest'],
      ['balin-balan-priest','Gives the dying brothers their final rites.','gave them their rites'],
    ],'The priest is unnamed. All accompanying women weep; none is identified as a later named heroine.'),
    scene('Balan’s death','balan-island-field',[
      ['balan','Dies before his brother.','Then anon Balan died'],
    ],'Balin remains alive until the following midnight. The death order must not be collapsed into a simultaneous event.'),
    scene('The midnight death','balan-island-field',[
      ['balin','Dies at midnight after Balan.','Balin died not till the midnight after'],
    ],'Balan is already dead and does not receive a second living snapshot in this later death event.'),
    scene('The brothers buried together','balin-balan-tomb',[
      ['island-tower-lady','Has the brothers buried and records Balan’s name but cannot supply Balin’s.','she knew not Balin'],
    ],'Both are dead remains. The lady’s limited knowledge differs from the reader’s; Merlin supplies the missing name next morning.'),
  ]},
  {book:2,chapter:19,scenes:[
    scene('Merlin at the tomb in the morning','balin-balan-tomb',[
      ['merlin','Arrives and has Balin’s name and deeds added in gold.','In the morning came Merlin'],
    ],'Balin and Balan remain dead. The gold naming is not a resurrection or a claim that the lady knew Balin’s identity before this visit.'),
    scene('The perilous bed','balin-balan-island',[
      ['merlin','Causes a perilous bed to be made.','Merlin let make there a bed'],
    ],'Launcelot’s later overcoming of the bed is anticipatory narration, not his physical arrival now. The full scene mixes construction with a future outcome and needs explicit timeline handling.'),
    scene('The sword’s changed pommel','balin-balan-island',[
      ['merlin','Takes Balin’s sword and replaces its pommel.','set on another pommel'],
    ],'This is a modification to the surviving blade, not repair of a broken sword or creation of a duplicate. Balin is dead; custody now rests with Merlin.'),
    scene('The handling test','balin-balan-island',[
      ['merlin','Orders a present knight to try handling the changed sword.','bad a knight that stood afore him'],
      ['balin-sword-test-knight','Tries but cannot handle the blade.','he might not handle it'],
    ],'The testing knight is unnamed. Failure is not proof that he is a villain or a disguised future Grail knight.'),
    scene('Merlin explains the future wielders','balin-balan-island',[
      ['merlin','Names Launcelot and Galahad as future potential wielders and has the forecast inscribed.','Sir Launcelot or else Galahad his son'],
      ['balin-sword-test-knight','Asks why Merlin laughs at the failed test.','Why laugh ye?'],
    ],'The foreseen Gawaine death is not current, nor does the prophecy itself establish the exact eventual killing sequence. All three named future knights are absent.'),
    scene('The narrow bridge','balin-balan-island-bridge',[
      ['merlin','Has an iron-and-steel bridge half a foot wide made to the island.','a bridge of iron and of steel'],
    ],'The bridge comes into existence only now, after Balin crossed by boat. It must not be drawn as his earlier arrival route.'),
    scene('The scabbard beside the island','balin-sword-scabbard-bank',[
      ['merlin','Leaves Balin’s scabbard on one side of the island for Galahad’s future discovery.','the scabbard of Balin'],
    ],'Sword and scabbard are separated here. The scabbard is not Arthur’s protective lake sheath, and Galahad has not yet picked it up.'),
    scene('The sword in floating stone','balin-sword-floating-stone',[
      ['merlin','Sets the sword upright in a marble stone that floats above the water.','Balin'],
    ],'This anchors the later Grail-sword continuity. It does not fuse the weapon with Arthur’s earlier sword-and-anvil marvel.'),
    scene('The stone’s later journey','proleptic-camelot-winchester',[
      ['galahad-grail','Eventually arrives at Camelot, brings the scabbard and achieves the floating-stone sword on Whitsunday.','Galahad the haughty prince'],
    ],'The stone floats for many years before this future acquisition. Camelot is glossed Winchester in the prolepsis; do not insert Galahad’s actual arrival into Balin’s immediate chronology.','prolepsis'),
    scene('Merlin reports the two brothers','arthur-reception-unknown',[
      ['merlin','Tells Arthur about the Dolorous Stroke, mutual killing and shared tomb.','Merlin came to King Arthur'],
      ['arthur','Mourns the two extraordinary knights after hearing their deaths.','this is the greatest pity'],
    ],'The narrative returns to soon after the island work, not to the distant Grail arrival just summarized. The brothers’ bodies do not appear at this report.'),
  ]},
]
