const scene=(title,place,cast,findings,mode='direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookTwentyOne=[
  {book:21,chapter:1,scenes:[
    scene('Mordred forges Arthur’s death and is crowned at Canterbury','mordred-false-letters-canterbury-coronation',[
      ['mordred','Forges overseas letters claiming Arthur slain by Launcelot, convenes parliament and is crowned at Canterbury.','crowned at Canterbury'],
    ],'Arthur is actually alive overseas. The forged death must remain false report; the fifteen-day coronation feast is a subsequent interval, not an immediate Arthur burial.'),
    scene('The forced marriage to Guenever proposed','mordred-guenever-winchester-forced-marriage-plan',[
      ['mordred','Goes to Winchester, seizes the queen and sets a marriage date.','he would wed her'],
      ['guenever','Is distressed but conceals her heart and outwardly agrees.','durst not discover her heart'],
    ],'The narrator explicitly calls her his uncle’s and father’s wife. Apparent agreement under threat is not free consent or a completed wedding.'),
    scene('Guenever obtains leave to go to London','guenever-mordred-london-shopping-pretext',[
      ['guenever','Requests London travel on a wedding-shopping pretext.','buy all manner of things'],
      ['mordred','Trusts the outward agreement and permits her travel.','gave her leave'],
    ],'No actual shopping inventory is specified; the next action reveals her escape strategy.'),
    scene('The Tower fortified against Mordred','guenever-tower-london-fortification',[
      ['guenever','Takes the Tower, supplies it with food and men and holds it.','the Tower of London'],
    ],'Actual defensive refuge, distinct from consenting to marriage. No invented named garrison commander is supplied.'),
    scene('Mordred unsuccessfully besieges the Tower','mordred-guenever-tower-siege-guns',[
      ['mordred','Besieges with assaults, engines and guns but cannot take the Tower.','shot great guns'],
      ['guenever','Refuses to return into his hands.','would never trust'],
    ],'Retain the text’s gun reference rather than silently remove an anachronism. Spatial endpoints are besieger outside and queen within.'),
    scene('The bishop condemns the marriage and denies Arthur’s death','canterbury-bishop-mordred-marriage-condemnation',[
      ['canterbury-bishop-hermit','Explains Mordred’s incestuous parentage, condemns the marriage plan and rejects Arthur’s death report.','that is not so'],
      ['mordred','Defies ecclesiastical warning and threatens the bishop’s beheading.','strike off thy head'],
    ],'The bishop is alive; threat is not execution. Parentage is public explanation now, not a newly occurring conception.'),
    scene('The curse and the bishop’s escape near Glastonbury','canterbury-bishop-curse-glastonbury-hermitage',[
      ['canterbury-bishop-hermit','Pronounces the curse and flees with some goods to live as a poor priest-hermit near Glastonbury.','nigh unto Glastonbury'],
      ['mordred','Seeks him with intent to kill.','for to have slain him'],
    ],'Separate routes and endpoints. The successful escape preserves the bishop for the later burial narrative; he is not the Bishop of Rochester.'),
    scene('Guenever refuses all further approaches','guenever-tower-mordred-messages-refused',[
      ['guenever','Rejects every overture and says she would rather die than marry Mordred.','than to be married with him'],
      ['mordred','Presses through letters and messengers.','letters and sondes'],
    ],'The threat of self-harm remains speech, not an actual injury. There is no marriage or agreed departure from the Tower.'),
    scene('The true news of Arthur’s return and Mordred’s summons','mordred-arthur-return-news-host-summons',[
      ['mordred','Learns Arthur is returning alive and summons the barony by writ.','he was coming homeward'],
    ],'True return news supersedes the forgery. Supporters’ praise of Mordred’s bliss is partisan opinion, not proof his reign was objectively peaceful.'),
    scene('The narrator laments the people’s changed allegiance','narrative-commentary',[],
      'The narrator rebukes English political fickleness across past and present. This broad commentary does not assign individual motives or allegiance to every named English character.','commentary'),
    scene('Mordred moves to oppose Arthur’s landing','mordred-dover-landing-opposition-route',[
      ['mordred','Brings a great host to Dover after hearing Arthur will land there.','to Dover'],
    ],'Guenever remains in the fortified Tower. The broad most-of-England claim is narrator summary, not an exhaustive county census.'),
  ]},
  {book:21,chapter:2,scenes:[
    scene('Arthur’s fleet meets Mordred at Dover','arthur-mordred-dover-fleet-confrontation',[
      ['arthur','Arrives with ships, galleys and carracks.','great navy of ships'],
      ['mordred','Waits ashore to prevent his father’s landing.','ready awaiting'],
    ],'The father-son relationship is explicit. Neither man is dead and no landfall has succeeded yet.'),
    scene('The contested landing and Mordred’s retreat','arthur-mordred-dover-landing-battle',[
      ['arthur','Forces a landing despite heavy losses on both sides.','they landed maugre'],
      ['mordred','Retreats with his force.','he fled and all his people'],
    ],'Many unnamed knights and barons die, but the retreat does not kill Mordred. No casualty count is supplied.'),
    scene('The dead buried and Gawaine found dying in a boat','arthur-gawaine-dover-boat-dying-discovery',[
      ['arthur','Orders burial and comes to embrace the dying nephew, swooning three times.','thrice he there swooned'],
      ['gawaine','Is found gravely wounded in a large boat.','more than half dead'],
    ],'Gawaine is still alive for the following letter. Arthur’s repeated fainting does not imply death.'),
    scene('Gawaine accepts blame and requests writing materials','gawaine-arthur-dover-final-responsibility',[
      ['gawaine','Says the old Benwick wound was struck again and accepts responsibility for the war, requesting pen and paper.','paper, pen, and ink'],
    ],'The new blow’s assailant is unnamed. The persistent old head wound, not a fresh invented injury site, leads to death.'),
    scene('Gawaine writes his reconciliation and appeal to Launcelot','gawaine-arthur-dover-blood-letter-writing',[
      ['gawaine','Writes forgiveness, responsibility and an urgent request for Launcelot’s aid with his own hand and blood.','subscribed with part of my heart’s blood'],
      ['arthur','Supports the weak writer upright.','set up weakly by King Arthur'],
    ],'The letter names May 10 landing and wound, and a two-and-half-hour predeath interval in retrospective wording. Preserve these source dates without forcing the broader seasonal chronology into a fabricated year. Actual dispatch or delivery is not shown yet.'),
    scene('The final communion and request to cherish Launcelot','arthur-gawaine-final-communion-reconciliation',[
      ['arthur','Recovers with Gawaine from shared swooning and arranges communion.','receive his Saviour'],
      ['gawaine','Asks Arthur to summon and cherish Launcelot.','cherish him above all other knights'],
    ],'The feud is now explicitly repented. Neither the requested aid nor an overseas message has reached Launcelot in this cut.'),
    scene('Gawaine dies and is buried at Dover castle','gawaine-dover-noon-death-chapel-burial',[
      ['gawaine','Dies at noon and is buried in the castle chapel.','yielded up the spirit'],
      ['arthur','Orders his nephew’s interment.','let inter him'],
    ],'Explicit death and grave endpoint. The narrator’s claim the skull can still be seen is later commentary, not an instruction to invent present-day archaeological certainty.'),
    scene('The next day’s victory at Barham Down','arthur-mordred-barham-down-battle',[
      ['arthur','Rides next morning to Barham Down and wins the field.','on the morn'],
      ['mordred','Retreats with his party toward Canterbury.','fled unto Canterbury'],
    ],'Gawaine’s corpse remains buried at Dover. Anonymous losses are not a licence to delete every remaining named knight.'),
  ]},
  {book:21,chapter:3,scenes:[
    scene('The wounded treated and support returns to Arthur','arthur-after-barham-burials-support',[
      ['arthur','Searches towns for dead, arranges burial and treats wounded as support increases.','much people drew'],
    ],'Treatment and rising support are summaries, not explicit full healing of every follower.'),
    scene('The Salisbury meeting set for Monday after Trinity','arthur-mordred-salisbury-trinity-meeting-plan',[
      ['arthur','Moves westward by sea toward a down beside Salisbury for Monday after Trinity.','Monday after Trinity Sunday'],
      ['mordred','Raises further forces around London and named counties.','araised much people about London'],
    ],'Separate preparation routes. The near-seaside Salisbury wording is a source geographic tension; preserve it without relocating the named city to a fabricated coast. The claim Launcelot’s admirers join Mordred is general, not proof the exiled named kin switched sides.'),
    scene('Arthur’s dream of the wheel and serpents','arthur-trinity-night-wheel-serpents-dream',[
      ['arthur','Dreams of a turning wheel and fall among deadly creatures and cries for help.','the king cried as he lay in his bed'],
    ],'Dream injury is not actual dismemberment or present death. The physical king remains in bed.'),
    scene('The waking alarm and the half-sleeping apparition','arthur-half-waking-gawaine-ladies-apparition',[
      ['arthur','Is awakened by attendants then half-slumbers and sees Gawaine with ladies.','not sleeping nor thoroughly waking'],
    ],'Gawaine is a deceased apparition, not bodily resurrected. Knights, squires and yeomen are the real waking attendants; the king’s welcome mistakenly describes seeing him alive.'),
    scene('Gawaine explains the ladies and warns against battle','gawaine-apparition-arthur-month-delay-warning',[],
      'The apparition explains the ladies as former recipients of his righteous aid and warns Arthur not to fight tomorrow. A month’s delay is proposed so Launcelot may arrive and defeat Mordred; this is a conditional predicted alternative, not an accomplished rescue or guaranteed future calendar.'),
    scene('Arthur summons advisers and recounts the warning','arthur-advisers-gawaine-vision-report',[
      ['arthur','After the apparition vanishes summons lords and bishops and recounts the warning.','fetch his noble lords'],
    ],'The vision company is gone. The advisers hear a report, not Gawaine’s direct speech to them.'),
    scene('The four envoys instructed to negotiate a month’s delay','arthur-lucan-bedivere-two-bishops-delay-commission',[
      ['arthur','Authorizes large offers to obtain a month’s delay.','lands and goods'],
      ['lucan','Is commissioned as butler.','Sir Lucan the Butler'],
      ['bedivere','Is named as Lucan’s brother and fellow envoy.','his brother Sir Bedivere'],
    ],'Two unnamed bishops complete the four-person mission. Do not assign Rochester or the fugitive Canterbury bishop without evidence.'),
    scene('The agreement over Cornwall, Kent and succession','mordred-four-envoys-cornwall-kent-treaty',[
      ['mordred','With a claimed hundred-thousand host agrees to Cornwall and Kent during Arthur’s life and England afterward.','Cornwall and Kent'],
    ],'Lucan, Bedivere and two bishops negotiate at his camp. This is a treaty provision and delay agreement, not Arthur’s present death or an already fulfilled permanent succession.'),
  ]},
  {book:21,chapter:4,scenes:[
    scene('The fourteen-person meeting and mutual orders to attack at a drawn sword','arthur-mordred-fourteen-aside-treaty-meeting',[
      ['arthur','Agrees to meet with fourteen persons but orders attack if any sword appears.','any sword drawn'],
      ['mordred','Gives the matching mistrustful order to his host.','In likewise Sir Mordred'],
    ],'Two parties each bring fourteen attendants. The contingents wait separately; no particular unnamed meeting attendant is invented.'),
    scene('The treaty meeting and shared wine','arthur-mordred-treaty-agreed-wine',[
      ['arthur','Meets and drinks after agreement.','agreed and accorded thoroughly'],
      ['mordred','Shares the negotiated meeting and wine.','they drank'],
    ],'The agreement is actual but its collapse follows accidental signalling, not a narrated deliberate sword attack by either ruler.'),
    scene('The adder bite and the accidentally drawn sword','salisbury-adder-bitten-knight-sword',[
      ['salisbury-adder-bitten-knight','Is bitten on the foot and draws solely to kill the adder.','thought of none other harm'],
    ],'The foot side and knight’s allegiance are unspecified. The sword is not an intentional signal or attempt on either king.'),
    scene('The signal misunderstood and battle begins','arthur-mordred-salisbury-battle-trigger',[
      ['arthur','Returns to his force when both armies mistake the sword and charge.','rode to his party'],
      ['mordred','Likewise rejoins and fights throughout the day.','Sir Mordred in likewise'],
    ],'The prior standing orders cause the mistaken onset. Do not claim the adder itself kills the kings or that the treaty was never agreed.'),
    scene('The day’s slaughter and the surviving three','arthur-lucan-bedivere-salisbury-nightfall-survivors',[
      ['arthur','At night sees only two of his own knights still alive.','left no more on live but two knights'],
      ['lucan','Survives with severe wounds.','Sir Lucan the Butler'],
      ['bedivere','Is likewise severely wounded.','they were full sore wounded'],
    ],'The narrator claims a hundred thousand dead, but this is not an exact reconciled sum of earlier host sizes. Mordred survives separately; the only-three claim concerns Arthur’s immediate host, not every living person in Britain.'),
    scene('Arthur demands his spear and Lucan counsels restraint','arthur-lucan-mordred-last-confrontation-counsel',[
      ['arthur','Sees Mordred leaning on his sword and demands a spear.','give me my spear'],
      ['lucan','Urges restraint, recalling the dream and their survival.','leave off by this'],
      ['mordred','Stands alone among dead bodies.','leaned upon his sword'],
    ],'Mordred is alive and apart. Lucan’s with-Mordred-none-alive means no followers, not that Mordred himself is a corpse.'),
    scene('Arthur resolves to confront Mordred','arthur-bedivere-last-charge-decision',[
      ['arthur','Chooses to attack regardless of life or death.','he shall never escape'],
      ['bedivere','Wishes him success.','God speed you well'],
    ],'Decision precedes the fatal exchange; Lucan’s protective advice is rejected.'),
    scene('Mordred killed and Arthur mortally wounded','arthur-mordred-spear-sword-fatal-exchange',[
      ['arthur','Pierces Mordred with both-handed spear and receives a sword blow through the side of his head.','pierced the helmet and the brain pan'],
      ['mordred','Pulls himself along the spear, strikes his father and falls explicitly dead.','fell stark dead'],
    ],'Mordred’s death is certain; Arthur repeatedly swoons but remains alive afterward. Side of head is given without left/right. Do not turn later burial uncertainty into uncertainty about this witnessed wounding.'),
    scene('Arthur carried alive to the seaside chapel','arthur-lucan-bedivere-small-chapel-retreat',[
      ['arthur','Is helped to a small chapel near the sea and feels eased.','thought him well eased'],
      ['lucan','Supports the wounded king with his brother.','led him betwixt them both'],
      ['bedivere','Shares the effort despite his own wounds.','Sir Bedivere'],
    ],'All three arrive alive. They hear cries from the field, which is a separate endpoint.'),
    scene('Lucan discovers the battlefield robbers','lucan-moonlit-field-robbers-observation',[
      ['lucan','Goes wounded to investigate and sees robbers killing survivors for armour and jewels.','they slew them for their harness'],
    ],'The unnamed robbers are actual arrivals, and unnamed lingering survivors complicate literal universal-death claims. Arthur and Bedivere stay at the chapel.'),
    scene('Lucan returns and proposes moving Arthur to a town','lucan-arthur-chapel-town-move-proposal',[
      ['lucan','Returns and reports the looting, proposing refuge in a town.','bring you to some town'],
      ['arthur','Wishes that were possible.','I would it were so'],
    ],'The proposal is not achieved; the following attempted lift leads to Lucan’s death instead.'),
  ]},
  {book:21,chapter:5,scenes:[
    scene('Arthur laments Launcelot’s absence','arthur-chapel-launcelot-absence-lament',[
      ['arthur','Cannot stand because of his head and mourns the absent Launcelot.','mine head works so'],
    ],'Launcelot is absent overseas, not physically refusing aid. Arthur calls his injury his death prospectively while still speaking.'),
    scene('Lucan dies while helping lift Arthur','lucan-arthur-bedivere-chapel-lift-death',[
      ['lucan','Dies as the effort of lifting the king exposes his internal injuries.','heart brast'],
      ['bedivere','Lifts from the other side.','the other part'],
      ['arthur','Swoons during the lift then wakes to see the dead helper.','when the king awoke'],
    ],'This is Lucan’s explicit death, with earlier wounds worsening under exertion. Arthur survives the swoon; Bedivere’s wounded body remains living.'),
    scene('Arthur orders Excalibur cast into the water','arthur-bedivere-excalibur-disposal-command',[
      ['arthur','Orders his good sword Excalibur thrown into nearby water and a report brought back.','take thou Excalibur'],
      ['bedivere','Mourns his brother and promises obedience.','your commandment shall be done'],
    ],'Actual handling passes to Bedivere for the task, not as a permanent gift. Lucan’s corpse remains at the chapel.'),
    scene('Bedivere first hides the sword and lies','bedivere-excalibur-first-concealment-false-report',[
      ['bedivere','Hides the jeweled sword under a tree and falsely reports throwing it.','hid Excalibur under a tree'],
      ['arthur','Detects the false report of only waves and wind and sends him again.','That is untruly'],
    ],'The sword stays hidden on land. The cut spans shore-side concealment and return to the king; do not place both at the tree.'),
    scene('The second concealment and false report','bedivere-excalibur-second-concealment-false-report',[
      ['bedivere','Retrieves, hides again and repeats a false report.','efte he hid the sword'],
      ['arthur','Asks again what he saw.','What saw thou there'],
    ],'Second failed obedience is a distinct event, not duplicate text to deduplicate. No receiving hand has appeared yet.'),
    scene('Arthur rebukes the delay and gives a final command','arthur-bedivere-final-excalibur-command',[
      ['arthur','Rebukes both lies and says delay has made him cold and endangered his life.','I have taken cold'],
    ],'The conditional threat to kill Bedivere is not fulfilled. His worsening cold concerns the wounded body, not a newly invented disease diagnosis.'),
    scene('The third journey and the hand receiving Excalibur','bedivere-excalibur-water-hand-return',[
      ['bedivere','Binds the girdle about the hilt and throws the sword far into the water.','he threw the sword'],
    ],'An unidentified arm catches, brandishes three times and vanishes with it. Excalibur now leaves earthly visible custody; do not identify the hand as Nimue or Morgan without text.'),
    scene('The true report and Arthur carried to the shore','bedivere-arthur-back-carriage-water-side',[
      ['bedivere','Reports truthfully and carries Arthur on his back to the shore.','upon his back'],
      ['arthur','Asks to be moved, fearing the delay.','help me hence'],
    ],'Lucan’s body is left behind. Bedivere performs the carry despite wounds; this does not imply he was previously whole.'),
    scene('The barge and the queens receive Arthur','arthur-three-queens-black-hooded-barge',[
      ['arthur','Is placed softly into the barge and rests his head in a queen’s lap.','King Arthur laid his head'],
      ['bedivere','Transfers the king to the waiting women.','so he did softly'],
    ],'Three queens receive him among many black-hooded ladies. One calls him brother, but their names are narrator-revealed next chapter; preserve delayed identification. Arthur is still alive.'),
    scene('Arthur’s farewell and intention to seek healing in Avilion','arthur-bedivere-avilion-farewell',[
      ['arthur','Sails away stating his intention to seek healing in Avilion and asking prayer if unheard of again.','to heal me of my grievous wound'],
      ['bedivere','Laments being left among enemies.','leave me here alone'],
    ],'Avilion is an intended destination, not a witnessed arrival or achieved cure. This is Arthur’s last direct living speech, with later burial identification explicitly uncertain.'),
    scene('Bedivere walks through the night to a hermitage','bedivere-night-forest-morning-hermitage',[
      ['bedivere','Waits until the barge disappears then walks all night through forest to a chapel and hermitage.','went all that night'],
    ],'Arthur and women leave his sight; no exact route or coast point is supplied. He does not follow them in another boat.'),
  ]},
  {book:21,chapter:6,scenes:[
    scene('Bedivere finds the former Canterbury bishop beside a new tomb','bedivere-canterbury-bishop-hermit-new-tomb',[
      ['bedivere','Enters the chapel and finds the hermit praying by a new grave.','a tomb was new graven'],
      ['canterbury-bishop-hermit','Recognizes Bedivere, having fled Mordred previously.','Bishop of Canterbury'],
    ],'Same fugitive bishop, now priest-hermit. The new tomb’s occupant is not yet conclusively named by a witness.'),
    scene('The hermit recounts the midnight burial','canterbury-hermit-bedivere-unknown-corpse-account',[
      ['bedivere','Asks who is buried.','what man is there interred'],
      ['canterbury-bishop-hermit','Says he only supposes the identity and recounts ladies bringing a corpse at midnight with tapers and besants.','I wot not verily'],
    ],'A dead body was actually buried, but he does not certify it as Arthur. The hundred tapers and hundred besants are explicit offerings, not clues proving identity.'),
    scene('Bedivere identifies Arthur by inference and swoons','bedivere-arthur-tomb-inference-swoon',[
      ['bedivere','Concludes the body was Arthur and faints.','that was my lord King Arthur'],
    ],'His conclusion is inference from the preceding farewell and burial account. Do not promote it to direct visual confirmation of Arthur’s corpse.'),
    scene('Bedivere asks to remain in prayer','bedivere-canterbury-hermit-life-choice',[
      ['bedivere','Wakes and asks to remain in fasting and prayer for Arthur.','never go, said Sir Bedivere, by my will'],
      ['canterbury-bishop-hermit','Welcomes and names him and his dead brother.','Ye are welcome'],
    ],'The lifelong intention is voluntary and not an instantaneous death or ordained priesthood. Lucan remains dead elsewhere.'),
    scene('Bedivere takes poor clothes and serves the hermit','bedivere-hermitage-poor-clothes-service',[
      ['bedivere','Relates his experiences, puts on poor clothing and serves humbly.','put upon him poor clothes'],
      ['canterbury-bishop-hermit','Receives his account and service.','served the hermit'],
    ],'His secular clothing is exchanged without a narrated disposal. Wounded status is not explicitly cured by the clothing change.'),
    scene('The narrator names the barge’s queens and Nimue','narrative-commentary',[],
      'The narrator identifies Morgan le Fay, Queen of Northgalis and Queen of the Waste Lands, with Nimue also aboard. Link Morgan to the sister who addressed Arthur, and distinguish Nimue as a fourth named woman beyond the three queens. The Waste Lands queen may relate to Percivale’s aunt but needs canonical evidence review. Pelleas’s later protected life is a summary, not current boarding or erasure of his earlier wounds.','commentary'),
    scene('The uncertainty of the buried man’s identity stated','narrative-commentary',[],
      'The narrator explicitly says the hermit did not know for certain the corpse was Arthur and attributes the account to Bedivere. Preserve the uncertainty in final death, burial and map state; the chapter heading’s dead claim cannot override the body text’s qualified evidence.','commentary'),
  ]},
  {book:21,chapter:7,scenes:[
    scene('The competing beliefs about Arthur’s end and return','narrative-commentary',[],
      'The narrator reports beliefs that Arthur lives elsewhere and will return, declines to affirm them, and gives the alleged once-and-future tomb verse. Neither miraculous survival nor verified corpse identification is certain; maintain the earlier burial qualification.','commentary'),
    scene('Bedivere’s continued life beside Glastonbury','bedivere-canterbury-hermit-glastonbury-abstinence',[
      ['bedivere','Continues prayer and fasting beside Glastonbury.','Sir Bedivere with the hermit'],
      ['canterbury-bishop-hermit','Lives with the former knight at the chapel.','there was his hermitage'],
    ],'The locality is explicitly supplied now, linking the bishop’s earlier refuge. Continued devotional life does not prove immediate priestly ordination of Bedivere.'),
    scene('Guenever hears the deaths and leaves with five ladies','guenever-five-ladies-tower-almesbury-departure',[
      ['guenever','Hears Arthur and the remnant reported slain and secretly goes to Almesbury with five ladies.','five ladies with her'],
    ],'Her knowledge is a death report, not direct view of Arthur’s body. All-noble-knights language cannot kill Launcelot’s living overseas host; the five are unnamed companions.'),
    scene('The penitential life at Almesbury','guenever-almesbury-nun-penance',[
      ['guenever','Becomes a nun in white and black, practising fasting, prayer and alms.','make herself a nun'],
    ],'A genuine change of life, not a disguise for a new marriage. No modern diagnosis is assigned to her inability to be merry.'),
    scene('Guenever’s office as abbess and the transition to Launcelot','guenever-almesbury-abbess',[
      ['guenever','Is described as abbess and ruler at Almesbury.','abbess and ruler'],
    ],'Office is explicit, though no election ceremony or exact appointment date is given. The narrative then shifts to Launcelot abroad.'),
  ]},
  {book:21,chapter:8,scenes:[
    scene('Launcelot receives the rebellion news and Gawaine’s letter','launcelot-overseas-mordred-news-gawaine-letter',[
      ['launcelot','Receives rebellion reports and Gawaine’s farewell letter, grieving his failure to kill Mordred.','doleful letter'],
    ],'Actual letter reception now supplies knowledge of Gawaine’s impending death and request. News recounts earlier events and does not mean the final English battle occurs again. His claim to have slain Gawaine refers to the old wound later struck by another.'),
    scene('Bors urges action and the fleet prepares','bors-launcelot-england-relief-fleet-plan',[
      ['bors-younger','Urges action and fulfilment of the tomb request.','see Sir Gawaine’s tomb'],
      ['launcelot','Thanks him as the host prepares ships and galleys.','made them ready'],
    ],'They do not yet know all final outcomes directly. A proposed revenge is not a successful rescue of Arthur.'),
    scene('The landing at Dover with seven kings','launcelot-seven-kings-dover-landing',[
      ['launcelot','Crosses and lands at Dover with seven kings and a great host.','landed with seven kings'],
    ],'The kings are not individually named; do not invent which earlier grantees now carry seven crowns. The earlier hundred companions do not limit the new host to exactly 100.'),
    scene('The people report Arthur’s death and the final battles','launcelot-dover-arthur-death-battle-reports',[
      ['launcelot','Asks the townspeople for Arthur and hears the reported deaths and battles.','he was slain'],
    ],'Arthur’s death remains public report rather than an independent witnessed corpse. Mordred’s death is already directly narrated; the hundred-thousand figure repeats the earlier battle claim.'),
    scene('Launcelot visits Gawaine’s tomb','launcelot-dover-castle-gawaine-tomb-prayer',[
      ['launcelot','Is shown the chapel tomb and kneels to pray for Gawaine.','Castle of Dover'],
    ],'Actual visit fulfils the letter request. Gawaine is buried and does not physically speak at the tomb.'),
    scene('The alms distributed in mourning','launcelot-dover-gawaine-mourning-alms',[
      ['launcelot','Provides food, drink and twelve pence per attendee while mourning and asking prayers.','twelve pence'],
    ],'The amounts are source-stated gifts, not a modern currency conversion. Recipients are unnamed and not limited to knights.'),
    scene('The requiem and offerings at Dover','launcelot-seven-kings-thousand-knights-dover-requiem',[
      ['launcelot','Offers a hundred pounds and spends two nights praying on the tomb.','lay two nights'],
    ],'Seven kings offer forty pounds each and a thousand knights one pound each; priests and clerks sing requiem. Keep ceremonial asserted counts distinct from the earlier host or fellowship membership.'),
    scene('The fifteen-day order while Launcelot seeks Guenever','launcelot-dover-fifteen-day-return-order',[
      ['launcelot','On the third day orders the host to wait fifteen days while he seeks the queen westward.','within fifteen days'],
    ],'Conditional departure order is not an immediate sailing of the host. His news of the queen’s flight is hearsay until he finds her.'),
  ]},
  {book:21,chapter:9,scenes:[
    scene('Bors warns Launcelot against travelling alone','bors-launcelot-dover-solitary-search-warning',[
      ['bors-younger','Warns the realm may have few friends for him.','ye shall find few friends'],
      ['launcelot','Insists on going alone and keeping Bors with the host.','no man nor child'],
    ],'The search has no escort; later reunion requires actual travel by each follower rather than assumed continuous co-presence.'),
    scene('The seven- or eight-day search reaches Almesbury','launcelot-guenever-almesbury-cloister-sighting',[
      ['launcelot','Rides west for seven or eight days and reaches the nunnery cloister.','a seven or eight days'],
      ['guenever','Sees him walking in the cloister.','was Queen Guenever ware'],
    ],'They are in the same establishment but have not yet spoken. The range is uncertain by source, not an exact eight-day itinerary.'),
    scene('Guenever swoons and has Launcelot summoned','guenever-almesbury-three-swoons-summons',[
      ['guenever','Faints three times, is supported by women and asks them to call him.','she swooned thrice'],
    ],'The supporting ladies are physically present; the faints are not her later death. Launcelot waits nearby until summoned.'),
    scene('Guenever acknowledges their role in the war','guenever-launcelot-almesbury-responsibility',[
      ['guenever','Before the women acknowledges their love’s part in the war and seeks spiritual health.','Through this man and me'],
      ['launcelot','Is brought before her for the final conversation.','brought to her'],
    ],'Her acceptance of moral causation does not identify every act as their direct killing or resolve Arthur’s burial identity with new evidence.'),
    scene('The request for permanent separation and prayer','guenever-launcelot-final-separation-request',[
      ['guenever','Requests no further face-to-face meetings, urges return to his realm and asks prayers.','never see me more'],
    ],'Her boundary is explicit and final for living contact. Advice to take a wife is not an arranged marriage or reversal of her religious commitment.'),
    scene('Launcelot refuses marriage and vows religious retirement','launcelot-guenever-religious-retirement-vow',[
      ['launcelot','Refuses marriage and resolves to adopt religious life and pray for her.','same destiny'],
    ],'A present vow, not yet ordination or completed arrival at a hermitage. He does not compel her to resume their relationship.'),
    scene('Guenever doubts his resolve and Launcelot renews it','guenever-launcelot-world-renunciation-promise',[
      ['guenever','Doubts he will stay withdrawn from the world.','turn to the world again'],
      ['launcelot','Renews his resolve and admits he had hoped to bring her to his realm if she were willing.','had cast me'],
    ],'Printed had not your lord been is scan-verified and retained, not silently corrected to love. The hoped-for emigration is unrealized because her disposition is religious separation.'),
  ]},
  {book:21,chapter:10,scenes:[
    scene('Guenever refuses the last kiss and the lovers part','guenever-launcelot-almesbury-final-kiss-refused',[
      ['launcelot','Pledges penance and asks one final kiss.','kiss me and never no more'],
      ['guenever','Refuses the kiss and is carried by the women to her room amid shared fainting and grief.','that shall I never do'],
    ],'Her refusal is respected; do not invent a final romantic kiss. The spear-sting comparison is emotional simile, not an actual assault.'),
    scene('The day-and-night ride to the hermitage','launcelot-canterbury-hermitage-mass-arrival',[
      ['launcelot','Recovers, rides day and night, ties his horse at a hermitage and attends mass.','tied his horse to the gate'],
      ['canterbury-bishop-hermit','Celebrates the mass.','Bishop of Canterbury'],
    ],'Same bishop’s chapel near Glastonbury, described between cliffs. Guenever stays at Almesbury and does not accompany him.'),
    scene('Launcelot hears the account and confesses','launcelot-bedivere-bishop-hermitage-confession',[
      ['bedivere','Recognizes Launcelot and relates the full account.','Sir Bedivere had told his tale'],
      ['canterbury-bishop-hermit','Recognizes and hears the request for absolution.','Both the Bishop'],
      ['launcelot','Grieves and kneels for confession and absolution.','shrive him and assoil him'],
    ],'Bedivere’s account includes the inferred burial; it remains no more certain in retelling than the narrator’s explicit qualification.'),
    scene('Launcelot receives the religious habit','launcelot-bishop-religious-habit',[
      ['launcelot','Requests religious fellowship and adopts prayer and fasting.','his brother'],
      ['canterbury-bishop-hermit','Agrees and puts the habit on him.','put an habit'],
    ],'Actual entry to religious life now fulfils his vow; priestly ordination follows six years later, not now.'),
    scene('Lionel’s fatal search near London and the host’s departure','lionel-london-death-bors-host-dispersal',[
      ['lionel','Leaves Dover with fifteen lords and is killed near London with many of them.','Sir Lionel was slain'],
      ['bors-younger','Sends the main host home and begins a separate search.','great host for to go home'],
      ['ector-de-maris','Joins the named searchers.','Sir Ector de Maris'],
      ['blamore','Sets out among the kin.','Sir Blamore'],
      ['bleoberis','Shares the distributed search.','Sir Bleoberis'],
    ],'Lionel’s actual death is here, not his earlier recoverable battle wounds. Killer and exact London site are unspecified. The searchers disperse rather than travel permanently as one five-man party.'),
    scene('Bors finds the chapel and joins the religious life','bors-launcelot-bedivere-bishop-hermitage-habit',[
      ['bors-younger','Finds the mass bell, attends and requests the same habit on seeing Launcelot.','same suit'],
      ['launcelot','Approaches Bors after mass in religious dress.','the Bishop, Sir Launcelot, and Sir Bedivere'],
      ['bedivere','Joins the welcome.','came to Sir Bors'],
      ['canterbury-bishop-hermit','Receives Bors into the same devotional life.','an habit put upon him'],
    ],'Bors’s actual joining follows his separate search. Ector remains missing rather than assumed silently in the chapel.'),
    scene('The seven further companions arrive','seven-kin-hermitage-arrival-within-half-year',[
      ['galihud','Arrives within half a year and adopts the habit.','Sir Galihud'],
      ['galihodin','Joins as a separate companion.','Sir Galihodin'],
      ['blamore','Enters the devotional community.','Sir Blamore'],
      ['bleoberis','Takes the same religious life.','Sir Bleoberis'],
      ['villiars-valiant','Arrives as Villiars.','Sir Villiars'],
      ['clarrus-cleremont','Is named as Clarras.','Sir Clarras'],
      ['gahalantine','Completes the seven newcomers.','Sir Gahalantine'],
    ],'Seven newcomers plus Bors and Bedivere form nine former knights around Launcelot. The arrivals span up to half a year; do not invent simultaneous entry or include the still-searching Ector.'),
    scene('The six-year penance and Launcelot’s priesthood','launcelot-hermitage-six-years-priesthood-year',[
      ['launcelot','After six years’ penance is ordained and celebrates mass for a year.','habit of priesthood'],
      ['canterbury-bishop-hermit','Confers priesthood.','of the Bishop'],
    ],'Other companions read, sing, ring bells and serve without all being explicitly ordained. Six years plus a year is a narrated span, with earlier half-year arrivals not forced into one exact global date.'),
    scene('The abandonment of worldly possessions','hermitage-companions-horses-worldly-renunciation',[],
      'The men no longer manage horses or worldly riches and endure severe abstinence with Launcelot, who grows lean. Horses wander freely; no invented sale or formal transfer of every granted estate is narrated.'),
    scene('The threefold summons to fetch Guenever’s body','launcelot-threefold-almesbury-vision',[
      ['launcelot','Receives the same vision three times in a night directing him to fetch the queen’s body.','thrice in one night'],
    ],'The vision predicts she will be dead when he reaches her. It is not present physical sight of her corpse or proof he knows an exact death time already.'),
  ]},
  {book:21,chapter:11,scenes:[
    scene('Launcelot tells the hermit of the vision','launcelot-bishop-pre-dawn-vision-account',[
      ['launcelot','Rises before dawn and recounts the vision.','rose up or day'],
      ['canterbury-bishop-hermit','Advises prompt obedience.','disobey not the avision'],
    ],'The bishop remains at the hermitage when the following party walks out; he does not automatically accompany them.'),
    scene('The two-day walk to Almesbury','launcelot-seven-fellows-glastonbury-almesbury-walk',[
      ['launcelot','Walks with seven fellows over two days from Glastonbury to Almesbury.','within two days'],
    ],'The source gives little over thirty miles and weakness as the reason for the pace. Seven are specified but not named here; do not silently select seven from the nine-member community as if proven.'),
    scene('Guenever found dead half an hour before','launcelot-almesbury-guenever-death-discovery',[
      ['launcelot','Arrives at the nunnery half an hour after Guenever’s death.','half an hour afore'],
    ],'Guenever is now explicitly dead; her last living meeting with him remains the earlier refused kiss. The death cause is not anatomically specified.'),
    scene('The ladies recount Guenever’s final knowledge and prayer','almesbury-ladies-guenever-final-prayer-report',[],
      'The nuns report Guenever’s foreknowledge of Launcelot’s priesthood, his approach and her request never to see him alive again. Their two-day prayer report explains the timing; it does not create a new living exchange between the lovers.'),
    scene('Launcelot performs the dirge and morning mass','launcelot-guenever-almesbury-dirge-mass',[
      ['launcelot','Sees her face, sighs, conducts the night dirge and celebrates morning mass.','on the morn he sang mass'],
    ],'Actual priestly service follows his established ordination. His limited tears here do not negate the later collapse at burial.'),
    scene('The torchlit procession back to Glastonbury','launcelot-seven-fellows-guenever-horse-bier-return',[
      ['launcelot','Walks around the horse bier with seven companions, praying amid a hundred torches.','from Almesbury unto Glastonbury'],
    ],'Guenever’s corpse is on the newly arranged horse bier, with incense and attendants. The men remain on foot; the earlier abandoned saddle horses are not automatically reclaimed.'),
    scene('The final dirge and requiem','bishop-launcelot-seven-guenever-glastonbury-requiem',[
      ['canterbury-bishop-hermit','Sings requiem next morning at the returned bier.','mass of requiem'],
      ['launcelot','Makes the first offering before the seven.','first that offered'],
    ],'This confirms the bishop at the receiving chapel, distinct from Launcelot’s Almesbury mass. Seven fellows also offer, but names remain unenumerated in this passage.'),
    scene('The embalmed wrapping, lead and marble burial','guenever-glastonbury-cered-cloth-lead-marble',[],
      'Guenever’s body is wrapped thirtyfold in cered Raines cloth, then lead and marble coffin. Preserve the source materials and layers without asserting a modern embalming procedure or assigning an unnamed craftsman.'),
    scene('Launcelot swoons at the burial','launcelot-bishop-guenever-burial-swoon',[
      ['launcelot','Faints when she is put in the earth.','Sir Launcelot swooned'],
      ['canterbury-bishop-hermit','Revives and rebukes his excessive grief.','awaked him'],
    ],'The faint is temporary. Burial is actually completed beside the body believed Arthur’s; the earlier identification uncertainty remains recorded.'),
    scene('Launcelot explains his grief and remorse','launcelot-bishop-royal-corpses-remorse',[
      ['launcelot','Explains grief as remorse at both royal bodies and his pride’s consequences.','his corpse and her corpse'],
    ],'He calls the earlier body Arthur’s in his own understanding. This later confident character language does not erase the narrator’s explicit uncertainty in XXI.6.'),
  ]},
  {book:21,chapter:12,scenes:[
    scene('Launcelot declines while praying at the royal tomb','launcelot-bors-bishop-royal-tomb-decline',[
      ['launcelot','Eats and drinks little, grows wasted and prays by the shared tomb.','dried, and dwined away'],
      ['bors-younger','Cannot comfort him or make him eat.','Sir Bors'],
      ['canterbury-bishop-hermit','Joins the unsuccessful attempts to help.','the Bishop'],
    ],'The cubit-shorter claim is retained as the source’s extreme wasting description, not a measured medical diagnosis. He is alive during this decline.'),
    scene('Launcelot takes to bed and requests final rites','launcelot-bishop-fellows-six-week-sickbed-rites',[
      ['launcelot','Within six weeks takes to bed and insists on final rites despite others’ reassurance.','within six weeks'],
      ['canterbury-bishop-hermit','Initially reassures him with the fellows.','ye shall be well mended'],
    ],'The reassurance is a mistaken prognosis, not an actual overnight recovery. The source’s heaviness-of-blood wording is not a modern diagnosis.'),
    scene('The request for burial at Joyous Gard','launcelot-bishop-joyous-gard-burial-request',[
      ['launcelot','Receives the rites and asks transport to Joyous Gard to fulfil an earlier vow.','bear his body to Joyous Gard'],
    ],'He is still alive requesting future burial. Alnwick and Bamborough are competing narrator identifications; keep the story place without asserting either modern site as certain.'),
    scene('The shared bedchamber and the bishop’s joyful dream','bishop-bors-fellows-shared-chamber-dream',[
      ['canterbury-bishop-hermit','Laughs in sleep after midnight in the shared bedchamber.','fell upon a great laughter'],
      ['bors-younger','Wakes with the others and asks the cause.','Wherefore'],
    ],'The group’s shared chamber is explicit, but the dream’s angels are not ordinary visible physical visitors.'),
    scene('The bishop recounts the vision of angels','bishop-bors-launcelot-heaven-dream-account',[
      ['canterbury-bishop-hermit','Recounts angels raising Launcelot to heaven and sends the men to check his bed.','go ye to his bed'],
      ['bors-younger','Initially treats it as a dream and thinks the patient is all right.','dretching of swevens'],
    ],'The vision anticipates discovery; Bors has not directly established death until he reaches the bed.'),
    scene('Launcelot found dead','bors-fellows-launcelot-sickbed-death-discovery',[
      ['bors-younger','Finds Launcelot dead with the other fellows.','they found him stark dead'],
    ],'Explicit confirmed death, smile-like face and sweet scent are the source observations. Do not treat appearance as restored life or a new perfume item.'),
    scene('The requiem and departure with the horse bier','bishop-nine-knights-launcelot-body-procession',[
      ['canterbury-bishop-hermit','Sings requiem and accompanies the body with nine former knights.','all the nine knights'],
    ],'The nine match Bors, Bedivere and seven later arrivals, although the previous trip used seven unspecified fellows. Guenever’s same horse bier is reused, with a hundred torches; her buried body is not exhumed or transported with him.'),
    scene('The arrival and vigil at Joyous Gard','launcelot-body-joyous-gard-fifteen-day-arrival',[],
      'Within fifteen days the bishop and company reach Joyous Gard, lay Launcelot’s open-faced corpse in the quire and hold prayers. Travel duration is separate from the subsequent fifteen-day vigil; neither should be collapsed into one interval.'),
    scene('Ector arrives after seven years of searching','ector-joyous-gard-seven-year-search-arrival',[
      ['ector-de-maris','Arrives at the service after searching England, Scotland and Wales for seven years.','seven years sought'],
    ],'He had not been a continuous resident at the hermitage. The search duration accords broadly with the religious-life span without requiring an exact reconciled day count.'),
  ]},
  {book:21,chapter:13,scenes:[
    scene('Ector enters the quire and Bors tells him Launcelot is dead','ector-bors-joyous-gard-quire-death-news',[
      ['ector-de-maris','Dismounts, releases his horse, enters and discards weapons on hearing the news.','threw his shield, sword, and helm'],
      ['bors-younger','Recognizes and tells him the corpse is his brother.','told him how there lay his brother'],
    ],'The community recognizes Ector before he recognizes them in religious dress. Horse and discarded equipment are not assigned invented new owners.'),
    scene('Ector swoons and laments his brother','ector-launcelot-corpse-joyous-gard-lament',[
      ['ector-de-maris','Faints, wakes and delivers his brother’s eulogy.','when he waked'],
    ],'Launcelot remains dead. The idealizing praise is Ector’s grief, not a rewrite erasing the narrator’s morally complex earlier actions.'),
    scene('The fifteen-day vigil and burial','launcelot-joyous-gard-vigil-burial',[],
      'The company keeps the corpse exposed for fifteen days and then buries it devoutly. This completes the requested burial at the same castle renamed Dolorous Gard; no additional second castle is created from the name variation.'),
    scene('The return to the hermitage for more than a month','bishop-companions-hermitage-month-return',[
      ['canterbury-bishop-hermit','Returns with the company to his hermitage for over a month.','more than a month'],
    ],'The company includes newly reunited Ector; its count now differs from the prior nine former knights. No return of Launcelot’s body is implied.'),
    scene('Constantine’s succession and the bishop’s restoration','constantine-canterbury-bishop-restoration',[
      ['constantine-cornwall','Is chosen king as Cador’s son and recalls the bishop.','chosen king of England'],
      ['canterbury-bishop-hermit','Leaves the hermitage on restoration to his bishopric.','restored unto his Bishopric'],
    ],'Actual succession now fulfils earlier proleptic references. The bishop’s title changes back; this is the same fugitive religious man, not a newly created archbishop.'),
    scene('Bedivere’s remaining life and the knights’ departure abroad','bedivere-hermit-nine-knights-return-countries',[
      ['bedivere','Remains a hermit until his life’s end.','ever still hermit'],
      ['bors-younger','Returns to his country despite Constantine’s invitation.','Sir Bors de Ganis'],
      ['ector-de-maris','Goes abroad with the returning knights.','Sir Ector de Maris'],
      ['gahalantine','Returns to his own lands.','Sir Gahalantine'],
      ['galihud','Leaves England separately identified from Galihodin.','Sir Galihud'],
      ['galihodin','Joins the departing company.','Sir Galihodin'],
      ['blamore','Returns overseas.','Sir Blamore'],
      ['bleoberis','Is named among the returning nine.','Sir Bleoberis'],
      ['villiars-valiant','Departs under the Valiant epithet.','Sir Villiars le Valiant'],
      ['clarrus-cleremont','Returns as Clarrus of Clermont.','Sir Clarrus of Clermont'],
    ],'Bedivere’s death is a future life-summary endpoint without date or scene, not witnessed now. The nine departing exclude Bedivere and include Ector; holy life does not mean identical monastic offices.'),
    scene('The narrator distinguishes competing accounts','narrative-commentary',[],
      'The narrator rejects English versions that keep the men in England, preferring the French account. Preserve the competing-tradition statement rather than silently combine incompatible ending routes.','commentary'),
    scene('The four knights’ last campaign and Good Friday deaths','bors-ector-blamore-bleoberis-holy-land-final-summary',[
      ['bors-younger','Travels after settling lands and dies on Good Friday in the Holy Land.','Sir Bors'],
      ['ector-de-maris','Shares the final campaign and reported death.','Sir Ector'],
      ['blamore','Is one of the four named campaigners.','Sir Blamore'],
      ['bleoberis','Completes the four who die in the account.','Sir Bleoberis'],
    ],'A compressed final campaign and death summary, not four invented death duels with named opponents. Year, burial sites and individual manner of death are unspecified; the other five returning knights are not included in this death claim.'),
    scene('Malory’s closing plea and statement of completion','narrative-commentary',[],
      'Malory asks readers’ prayers and states completion in Edward IV’s ninth regnal year. The 140 Round Table claim differs from earlier conventional 150; preserve it as colophon evidence, not an automatic deletion of ten named knights. The author is not a character physically joining the story.','commentary'),
    scene('Caxton’s final printing colophon','narrative-commentary',[],
      'Caxton identifies Malory’s English text, his own division into 21 books, and printing completed at Westminster on the last day of July 1485, closing Caxton me fieri fecit. Retain the full colophon literally, outside present narrative cast and geography.','commentary'),
  ]},
]
