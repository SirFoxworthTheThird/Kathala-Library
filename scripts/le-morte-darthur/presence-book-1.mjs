// Source audit, not generated world records. Places are editorial audit keys;
// an unknown place must not acquire map coordinates merely from this ledger.
// Each row: scene title, directly participating named cast, exclusions/findings.
// Each cast entry: identity key, event-specific state, endpoint place, evidence.
import {presenceBedegraine} from './presence-bedegraine.mjs'
import {presenceEarlyQuests} from './presence-early-quests.mjs'
export const presenceBookOne = [
  {book:1, chapter:1, scenes:[
    ['The duke’s summons', [
      ['uther','Sends for the duke and requires him to bring Igraine.','unknown','King Uther sent for this duke'],
    ], 'The earlier war is background; no arrival or common location is established. Unnamed intermediaries carry the summons.'],
    ['At the king’s court', [
      ['uther','Receives the reconciled duke and desires his wife.','uther-court-unnamed','the king liked and loved this lady well'],
      ['duke-tintagil','Attends the king with his wife and reaches an accord.','uther-court-unnamed','the duke and his wife were come unto the king'],
      ['igraine','Rejects the king’s desired intimacy.','uther-court-unnamed','would not assent unto the king'],
    ], 'Great lords mediate; the court is not named London.'],
    ['Igraine’s counsel', [
      ['igraine','Tells her husband she fears dishonour and urges secret departure.','uther-court-unnamed','she told the duke her husband'],
      ['duke-tintagil','Hears his wife’s proposal to leave that night.','uther-court-unnamed','husband, I counsel you'],
    ], 'Uther is the subject of her complaint, not a listener established by the prose.'],
    ['Departure by night', [
      ['duke-tintagil','Departs secretly with Igraine.','departure-route-unknown','as she said so they departed'],
      ['igraine','Leaves with her husband without notifying the king.','departure-route-unknown','neither the king nor none of his council were ware'],
    ], 'Arrival at a named castle is not narrated in this span. Uther and council are unaware and absent from the departing pair.'],
    ['The privy council', [
      ['uther','Learns of the departure and consults his council about a renewed summons.','uther-court-unnamed','he called to him his privy council'],
    ], 'The unnamed councillors advise an ultimatum. Duke and Igraine are discussed, not attending.'],
    ['The messengers’ answer', [], 'Reported response: the messengers obtain a refusal from duke and wife. The report does not establish a directly staged meeting or a common place for all named people.'],
    ['The forty-day warning', [
      ['uther','Sends a threat to force the duke from his strongest castle within forty days.','unknown','the king sent him plain word again'],
    ], 'The recipient is not physically with the sender. The forty days are a deadline, not already elapsed time.'],
    ['Two strong castles', [
      ['duke-tintagil','Receives the warning and provisions Tintagil and Terrabil.','unknown','he went and furnished and garnished two strong castles'],
    ], 'Provisioning two castles does not locate all named people in one room or imply a measured journey.'],
    ['Igraine at Tintagil', [
      ['igraine','Is placed in Tintagil for protection.','tintagil','Igraine he put in the castle of Tintagil'],
    ], 'The duke arranges the placement, but his physical attendance inside Tintagil is not established.'],
    ['The duke at Terrabil', [
      ['duke-tintagil','Takes his position in Terrabil with its posterns and exits.','terrabil','himself he put in the castle of Terrabil'],
    ], 'Igraine remains at a different castle; do not carry her into the siege.'],
    ['Before Terrabil', [
      ['uther','Arrives with his host and besieges Terrabil.','terrabil-siege','laid a siege about the castle of Terrabil'],
    ], 'The duke’s defenders oppose the host inside the fortress; he is not explicitly staged in a personal exchange in this span. Unnamed people are killed on both sides.'],
    ['Ulfius visits the king', [
      ['uther','Lies sick with anger and desire and accepts Ulfius’s proposed search.','terrabil-siege','the King Uther fell sick'],
      ['ulfius','Visits the sick king and offers to seek Merlin.','terrabil-siege','I shall seek Merlin'],
    ], 'Igraine and Merlin are discussed but neither is present.'],
    ['A traveller in beggar’s array', [
      ['ulfius','Meets the disguised Merlin and undertakes to secure the king’s reward.','unknown','by adventure he met Merlin'],
      ['merlin','Identifies himself from beggar’s array and promises help subject to the king’s oath.','unknown','seek no farther, for I am he'],
    ], 'The king is absent. The encounter’s location is unstated; the final direction to ride on does not establish an arrival.'],
  ]},
  {book:1, chapter:2, scenes:[
    ['Ulfius returns', [
      ['ulfius','Returns to the king and reports meeting Merlin.','terrabil-siege','told him he had met with Merlin'],
      ['uther','Asks where Merlin is.','terrabil-siege','Where is he? said the king'],
    ], 'Merlin has not yet entered the exchange.'],
    ['At the pavilion door', [
      ['ulfius','Sees Merlin at the pavilion porch.','uther-pavilion','Ulfius was ware where Merlin stood'],
      ['merlin','Approaches the king from the pavilion porch.','uther-pavilion','Merlin was bound to come to the king'],
      ['uther','Welcomes Merlin.','uther-pavilion','he said he was welcome'],
    ], 'The pavilion is in the siege context, not a named royal palace.'],
    ['The king’s promise', [
      ['ulfius','Remains with the king and Merlin during their agreement.','uther-pavilion',{from:'At the pavilion door',text:'Ulfius was ware where Merlin stood',reason:'The direct visit continues without a departure or change of room.'}],
      ['merlin','Requires the first child conceived with Igraine to be entrusted to his upbringing.','uther-pavilion','it shall be delivered to me'],
      ['uther','Swears the requested undertaking upon the four Evangelists.','uther-pavilion','the king was sworn upon the four Evangelists'],
    ], 'Ulfius remains a silent witness across the continuous visit; Arthur is not yet conceived.'],
    ['Merlin’s instructions', [
      ['merlin','Plans the assumed likenesses and the night visit to Tintagil.','unknown','I will be like a knight that hight Sir Jordans'],
      ['uther','Prepares to visit Igraine in the duke’s likeness.','tintagil-approach','ye shall be like the duke her husband'],
      ['ulfius','Is assigned Brastias’s likeness in the plan carried out.','tintagil-approach','Ulfius shall be like Sir Brastias'],
    ], 'Brastias and Jordans are models for disguises, not present visitors. The text says the plan is carried out but does not describe each person’s exact route.'],
    ['The duke’s postern', [
      ['duke-tintagil','Sallies from Terrabil against the host and is killed before Uther reaches Tintagil.','terrabil-sally','the duke himself was slain'],
    ], 'Uther’s departure is observed from afar, not a personal encounter. The killers are unnamed.'],
    ['At Tintagil', [
      ['uther','Sleeps with Igraine in the dead duke’s likeness and conceives Arthur.','tintagil','King Uther lay with Igraine'],
      ['igraine','Receives the man she believes is her husband.','tintagil','begat on her that night Arthur'],
    ], 'This is deception about identity, not informed recognition of Uther. Arthur’s conception does not give him a physical infant snapshot.'],
    ['Before daybreak', [
      ['merlin','Comes to the king before dawn and tells him to prepare to leave.','tintagil','came Merlin to the king'],
      ['uther','Kisses Igraine and leaves in haste.','tintagil-departure','kissed the lady Igraine and departed'],
      ['igraine','Remains at Tintagil after the visitor’s departure.','tintagil','kissed the lady Igraine'],
    ], 'Ulfius’s return journey is not described. Merlin’s exact endpoint after the instruction is unstated.'],
    ['Igraine hears tidings', [
      ['igraine','Learns her husband died before the visitor arrived and keeps her uncertainty private.','unknown','she marvelled who that might be'],
    ], 'The duke’s death is a report to her; neither the dead duke nor Uther is physically present.'],
    ['An accord proposed', [
      ['uther','Permits his barons to pursue reconciliation with Igraine and entrusts Ulfius with negotiation.','unknown','put all the trust in Ulfius'],
      ['ulfius','Undertakes to negotiate the meeting.','unknown','to entreat between them'],
    ], 'The unnamed barons participate. Igraine is the intended other party but not yet at the meeting.'],
    ['Ulfius’s proposal', [
      ['uther','Meets Igraine after the negotiations.','meeting-place-unknown','the king and she met together'],
      ['igraine','Attends the reconciliation meeting.','meeting-place-unknown','the king and she met together'],
      ['ulfius','Proposes that Uther make Igraine his queen.','meeting-place-unknown','make her his queen'],
    ], 'No named town or room is supplied.'],
    ['The morning marriage', [
      ['uther','Marries Igraine in the morning.','wedding-place-unknown','they were married in a morning'],
      ['igraine','Becomes Uther’s queen in the morning marriage.','wedding-place-unknown','with great mirth and joy'],
    ], 'The officiant and exact guests are unnamed. Do not assume all later royal couples attend.'],
    ['The marriage to Lot', [
      ['lot','Marries Margawse.','unknown','King Lot of Lothian and of Orkney then wedded Margawse'],
      ['margawse','Marries Lot at Uther’s request.','unknown','wedded Margawse'],
    ], 'Gawaine is a genealogical reference, not a wedding participant. Lothian and Orkney identify Lot’s dominions, not a supplied wedding venue.'],
    ['The marriage to Nentres', [
      ['nentres','Marries Elaine.','unknown','King Nentres of the land of Garlot wedded Elaine'],
      ['elaine-garlot','Marries Nentres.','unknown','wedded Elaine'],
    ], 'No wedding venue is established. This Elaine is not either later Launcelot-associated Elaine.'],
    ['Morgan’s schooling', [
      ['morgan','Receives schooling at a nunnery and learns necromancy.','nunnery-unknown','put to school in a nunnery'],
    ], 'This spans unspecified time; no dated school day or named teacher is supplied.'],
    ['Morgan’s marriage', [
      ['morgan','Marries Uriens after her schooling.','unknown','she was wedded to King Uriens'],
      ['uriens','Marries Morgan.','unknown','King Uriens of the land of Gore'],
    ], 'Ewain le Blanchemain is a genealogical reference; no present child or birth date is established here.'],
  ]},
  {book:1, chapter:3, scenes:[
    ['The queen’s account', [
      ['igraine','Describes the disguised visit and learns Uther fathered her unborn child.','royal-chamber-unknown','she knew who was the father of her child'],
      ['uther','Reveals that he was the man in the duke’s likeness.','royal-chamber-unknown','it was I myself that came in the likeness'],
    ], 'The earlier visitors are recalled, not present. The duke is dead. Pregnancy advances within half a year; birth has not occurred.'],
    ['A household proposed', [
      ['merlin','Proposes Ector’s household for the child and orders a secret postern handoff.','unknown','his name is Sir Ector'],
      ['uther','Accepts Merlin’s plan for foster care.','unknown','As thou wilt, said the king'],
    ], 'Ector, his wife and their own child are proposed carers and household, not present yet. Igraine’s attendance in this discussion is not established.'],
    ['Ector’s undertaking', [
      ['ector-foster','Comes and pledges to foster the child as requested.','royal-meeting-unknown','Sir Ector was come he made fyaunce'],
      ['uther','Grants Ector substantial rewards for the undertaking.','royal-meeting-unknown','the king granted Sir Ector great rewards'],
    ], 'Merlin’s continuing physical attendance is not explicit; do not infer it solely from the preceding plan.'],
    ['The cloth of gold', [
      ['igraine','Gives birth to the child.','birth-place-unknown','the lady was delivered'],
      ['arthur','Is born and wrapped in cloth of gold for the handoff.','birth-place-unknown','the child, bound in a cloth of gold'],
      ['uther','Orders two knights and two ladies to deliver the newborn at the postern.','unknown','the king commanded two knights and two ladies'],
    ], 'The birth and command are narrated together without proving the king stood at the bedside. The four attendants are anonymous; the castle is not named.'],
    ['At the privy postern', [
      ['arthur','Is handed over unchristened to Merlin.','postern-unknown','the child was delivered unto Merlin'],
      ['merlin','Receives the newborn at the agreed handoff.','postern-unknown','delivered unto Merlin'],
    ], 'The anonymous attendants perform the handoff. Neither Igraine nor Uther is stated to attend the gate.'],
    ['The child’s christening', [
      ['merlin','Carries the child to Ector and arranges baptism.','baptism-place-unknown','he bare it forth unto Sir Ector'],
      ['ector-foster','Receives the child brought by Merlin.','baptism-place-unknown','unto Sir Ector'],
      ['arthur','Is christened and named Arthur by an unnamed holy man.','baptism-place-unknown','christen him, and named him Arthur'],
    ], 'The holy man officiates but has no supplied name. Exact church and estate coordinates are unknown.'],
    ['The foster household', [
      ['ector-wife','Nurses Arthur with her own milk.','ector-household-unknown','wife nourished him with her own pap'],
      ['arthur','Is nursed by Ector’s wife in the foster household.','ector-household-unknown','nourished him with her own pap'],
    ], 'Ector, Merlin and the household’s own child are not explicitly present in this nursing action. The mother’s name is not supplied.'],
  ]},
  {book:1, chapter:4, scenes:[
    ['The king’s malady', [
      ['uther','Falls ill while enemies attack his men.','unknown','King Uther fell sick of a great malady'],
    ], 'The northern attackers and their victims are reported in parallel; they do not share the king’s sickroom. Within two years is a relative interval.'],
    ['Merlin’s counsel', [
      ['merlin','Urges the sick king to accompany the army in a horse litter.','unknown','ye must to the field'],
      ['uther','Hears that his presence is needed for victory.','unknown','ye ride on an horse-litter'],
    ], 'The promise of victory is future counsel, not an already won battle.'],
    ['The horse-litter', [
      ['uther','Is carried toward the enemy with his host.','st-albans-approach','carried the king forth in an horse-litter'],
    ], 'Merlin’s authorship of the plan does not prove he travels with the host.'],
    ['At St Albans', [
      ['uther','Accompanies the victorious host at St Albans despite illness.','st-albans-battle','there met with the king a great host of the North'],
      ['ulfius','Fights with distinction against the northern host.','st-albans-battle','Sir Ulfius and Sir Brastias did great deeds of arms'],
      ['brastias','Performs great deeds of arms in the victory.','st-albans-battle','Sir Brastias did great deeds of arms'],
    ], 'Brastias is physically present here, unlike the earlier likeness assumed by Ulfius. The northern leaders and dead are unnamed.'],
    ['The return to London', [
      ['uther','Returns to London and celebrates the victory.','london','the king returned unto London'],
    ], 'The celebration does not prove that every earlier named fighter is in the king’s room.'],
    ['The barons seek counsel', [
      ['uther','Lies gravely sick and speechless for three days and nights.','london-sickroom','three days and three nights he was speechless'],
      ['merlin','Tells the grieving barons to gather before Uther next morning.','unknown','all barons be before King Uther to-morn'],
    ], 'The counsel is not explicitly at the bedside. Keep Merlin’s location unknown rather than force co-location with the speechless king.'],
    ['The royal blessing', [
      ['merlin','Asks the dying king to confirm Arthur’s succession before the gathered barons.','london-sickroom','all the barons with Merlin came before the king'],
      ['uther','Blesses Arthur’s claim to the crown and dies after speaking.','london-sickroom','therewith he yielded up the ghost'],
    ], 'Arthur is named but absent. A future claim is authorized; Arthur is not crowned here.'],
    ['The court in mourning', [
      ['igraine','Mourns the dead Uther.','unknown','Igraine, made great sorrow'],
    ], 'Uther’s burial is narrated without an explicit graveside cast or named burial place. His remains are not a living participant. Igraine’s grief does not establish that she attends the grave.'],
  ]},
  {book:1, chapter:5, scenes:[
    ['The uncertain realm', [], 'An unspecified interval of rivalry among unnamed lords. Neither Arthur nor Merlin has a directly staged action in this opening span.'],
    ['The Archbishop’s counsel', [
      ['merlin','Proposes a Christmas gathering in London to seek a miraculous sign of the rightful king.','meeting-place-unknown','Merlin went to the Archbishop of Canterbury'],
      ['archbishop-canterbury-early','Receives Merlin’s counsel about summoning the realm.','meeting-place-unknown','counselled him for to send for all the lords'],
    ], 'Canterbury is the churchman’s title, not proof the meeting takes place there. No identity link to the final displaced bishop is approved across the story’s long generations.'],
    ['The Christmas summons', [
      ['archbishop-canterbury-early','Summons lords and men of arms to London by Christmas Eve.','unknown','the Archbishop, by the advice of Merlin, sent'],
    ], 'The recipients prepare themselves in dispersed places. Merlin is referenced as adviser, not explicitly present for dispatch.'],
    ['Before day in London', [], 'The estates pray before dawn in London’s greatest church. The narrator expressly cannot say whether it is St Paul’s; no named individual is separately placed in this span.'],
    ['The stone and anvil', [], 'The stone, steel anvil, naked sword and gold inscription appear after matins and first mass. The inscription’s rightful king is a condition, not a physical person at the altar.'],
    ['The Archbishop’s instruction', [
      ['archbishop-canterbury-early','Receives the marvel’s report and forbids touching the sword until high mass ends.','london-church','no man touch the sword till the high mass be all done'],
    ], 'The reporting people are unnamed. The report reaches him; his precise position within the church precinct is not stated.'],
    ['The first attempts', [], 'Unnamed would-be kings attempt to move the sword and fail. Do not add Arthur or Ector before their narrated arrival.'],
    ['Ten knights appointed', [
      ['archbishop-canterbury-early','Orders ten reputable knights to guard the sword and permits public attempts.','london-church-precinct','we let purvey ten knights'],
    ], 'The guards are unnamed. Their appointment does not mean they remain physically present at Arthur’s later attempt.'],
    ['The tournament ordained', [], 'The barons arrange New Year’s jousts to keep the assembly together. The Archbishop’s trust is narrated, not a separately staged speech at the tournament ground.'],
    ['The household rides out', [
      ['ector-foster','Rides toward the New Year’s jousts with his son and foster son.','london-joust-route','Sir Ector, that had great livelihood about London'],
      ['kay','Rides with Ector after having been knighted at the preceding All Hallowmass.','london-joust-route','with him rode Sir Kay his son'],
      ['arthur','Accompanies the household as Kay’s foster brother.','london-joust-route','young Arthur that was his nourished brother'],
    ], 'Kay’s knighting is recalled, not enacted again. The exact lodging is unnamed.'],
    ['Kay’s missing sword', [
      ['ector-foster','Continues toward the jousts while Kay asks Arthur to return.','london-joust-route',{from:'The household rides out',text:'Sir Ector, that had great livelihood about London',reason:'This is the same ride by the three; Arthur departs only in the following scene.'}],
      ['kay','Realizes he left his sword at the lodging and asks Arthur to fetch it.','london-joust-route','he prayed young Arthur for to ride for his sword'],
      ['arthur','Receives Kay’s request to return for the sword.','london-joust-route','prayed young Arthur'],
    ], 'Ector is silently present in the continuing ride. Kay’s own sword has not moved to the stone.'],
    ['The empty lodging', [
      ['arthur','Rides back but finds nobody home to deliver Kay’s sword.','ector-london-lodging','when he came home, the lady and all were out'],
    ], 'The absent lady and household are not snapshots at the lodging. Kay and Ector remain away.'],
    ['Arthur’s resolve', [
      ['arthur','Decides to take the churchyard sword so Kay will not be swordless.','ector-london-lodging','I will ride to the churchyard'],
    ], 'This resolve precedes arrival at the churchyard; do not move his icon there before the next span.'],
    ['At the churchyard stile', [
      ['arthur','Ties his horse, finds no guards and draws the sword from the stone.','london-churchyard','lightly and fiercely pulled it out of the stone'],
    ], 'The guards are explicitly at the jousts. The horse remains tied at the stile until Arthur retrieves it in the next span. Only the stone sword is handled here.'],
    ['The sword delivered', [
      ['arthur','Rides to Kay and hands him the sword drawn from the stone.','kay-location-unknown','delivered him the sword'],
      ['kay','Receives Arthur’s borrowed substitute for his own missing sword.','kay-location-unknown','came to his brother Sir Kay'],
    ], 'The exact spot where Kay waits is not named. Single custody transfers from Arthur to Kay.'],
    ['Kay speaks to Ector', [
      ['kay','Recognizes the stone sword and claims its possession makes him king.','ector-location-unknown','wherefore I must be king of this land'],
      ['ector-foster','Hears Kay’s claim and sees the stone sword.','ector-location-unknown','he rode to his father Sir Ector'],
    ], 'Arthur’s participation resumes explicitly with all three on the return; his exact position during this claim is unstated. The claim is false inference, not coronation.'],
    ['Three return to the church', [
      ['ector-foster','Brings the inquiry back to the church.','london-church','he returned again and came to the church'],
      ['kay','Dismounts and enters the church with Ector and Arthur.','london-church','there they alit all three'],
      ['arthur','Returns with Ector and Kay to the church.','london-church','went into the church'],
    ], 'Kay still holds the sword unless the inquiry explicitly changes custody.'],
    ['Ector’s questions', [
      ['ector-foster','Requires Kay’s sworn account, then questions Arthur about the drawing.','london-church','made Sir Kay swear upon a book'],
      ['kay','Admits that Arthur brought him the sword.','london-church','by my brother Arthur'],
      ['arthur','Explains the empty lodging, unguarded sword and effortless drawing.','london-church','pulled it out of the stone without any pain'],
    ], 'The account recalls earlier places but does not put the three back at the lodging.'],
    ['Ector’s understanding', [
      ['kay','Hears Ector identify Arthur as the rightful claimant after admitting how the sword was obtained.','london-church',{from:'Ector’s questions',text:'by my brother Arthur',reason:'The three-person inquiry continues without Kay leaving.'}],
      ['ector-foster','Concludes that Arthur must be the rightful king.','london-church','I understand ye must be king'],
      ['arthur','Asks why the act establishes his claim.','london-church','for what cause?'],
    ], 'Kay remains during the continuous inquiry. The revelation is succession, not yet parentage.'],
    ['The sword restored', [
      ['kay','Accompanies the repeated test after his claim has been corrected.','london-churchyard',{from:'Ector’s understanding',text:'I understand ye must be king',reason:'The inquiry immediately continues at the stone, with no separation of the three.'}],
      ['ector-foster','Asks Arthur to repeat the test.','london-churchyard','put the sword there as it was'],
      ['arthur','Puts the sword back into the stone.','london-churchyard','he put it in the stone'],
    ], 'Movement from inside church to the stone is implied by the action. The handoff from Kay is not described; do not invent a second sword.'],
    ['Ector’s attempt', [
      ['arthur','Watches the test immediately after restoring the sword.','london-churchyard',{from:'The sword restored',text:'he put it in the stone',reason:'Ector tries the sword immediately after Arthur replaces it; Arthur has no intervening movement.'}],
      ['kay','Remains at the stone while his father fails to draw it.','london-churchyard',{from:'The sword restored',text:'put the sword there as it was',reason:'The same three-person test continues without an exit.'}],
      ['ector-foster','Attempts to draw the restored sword and fails.','london-churchyard','Sir Ector assayed to pull out the sword and failed'],
    ], 'Arthur and Kay remain through the continuous test. The sword stays in the stone.'],
  ]},
  {book:1, chapter:6, scenes:[
    ['Kay’s attempt', [
      ['ector-foster','Directs Kay to try the sword after his own failure.','london-churchyard','said Sir Ector unto Sir Kay'],
      ['kay','Pulls with all his strength but cannot move the sword.','london-churchyard','he pulled at the sword with all his might'],
      ['arthur','Remains beside the stone after Ector’s unsuccessful attempt.','london-churchyard','Now assay'],
    ], 'This continues the same three-person test from the preceding chapter. The sword remains in the stone.'],
    ['Arthur’s turn', [
      ['ector-foster','Invites Arthur to repeat the drawing.','london-churchyard','said Sir Ector to Arthur'],
      ['arthur','Draws the sword easily again.','london-churchyard','pulled it out easily'],
      ['kay','Witnesses Arthur succeed where he failed.','london-churchyard',{from:'Kay’s attempt',text:'he pulled at the sword with all his might',reason:'The consecutive attempts take place without Kay leaving the three-person test.'}],
    ], 'The sword passes from the stone to Arthur. Kay’s own sword remains elsewhere.'],
    ['Ector’s explanation', [
      ['ector-foster','Kneels and discloses that he is not Arthur’s father or blood relation.','london-churchyard','I was never your father nor of your blood'],
      ['kay','Kneels with Ector before Arthur.','london-churchyard','Sir Ector knelt down to the earth, and Sir Kay'],
      ['arthur','Asks why his presumed father and brother kneel to him.','london-churchyard','why kneel ye to me?'],
    ], 'Merlin is recalled as the child’s deliverer, not present now. Ector’s disclosure does not by itself reveal Uther’s paternity to Arthur.'],
    ['The foster family', [
      ['arthur','Grieves at learning Ector is not his father and offers future gratitude to the foster household.','london-churchyard','Arthur made great doole'],
      ['ector-foster','Asks whether Arthur will be his gracious lord if crowned.','london-churchyard','will ye be my good and gracious lord'],
      ['kay','Hears the foster-family exchange after kneeling.','london-churchyard',{from:'Ector’s explanation',text:'Sir Ector knelt down to the earth, and Sir Kay',reason:'The same family conversation continues without a departure.'}],
    ], 'Ector’s wife is remembered for nursing Arthur; she is not physically in this conversation.'],
    ['Ector’s request', [
      ['ector-foster','Requests the seneschalship for Kay.','london-churchyard','make my son, your foster brother, Sir Kay, seneschal'],
      ['arthur','Promises Kay the office for as long as both live.','london-churchyard','never man shall have that office but he'],
      ['kay','Is promised the seneschalship in his presence, without yet being formally appointed.','london-churchyard',{from:'The foster family',text:'Arthur made great doole',reason:'Kay remains in the unbroken three-person exchange; the request directly concerns him.'}],
    ], 'Formal appointment follows after coronation in the next chapter.'],
    ['The achievement reported', [
      ['arthur','Goes with Ector and Kay to report the successful drawing.','archbishop-place-unknown','they went unto the Archbishop'],
      ['ector-foster','Brings the family’s discovery to the Archbishop.','archbishop-place-unknown','told him how the sword was achieved'],
      ['kay','Accompanies the report after acknowledging Arthur brought the sword.','archbishop-place-unknown','they went unto the Archbishop'],
      ['archbishop-canterbury-early','Receives the report of Arthur’s achievement.','archbishop-place-unknown','and by whom'],
    ], 'The text does not give a named room or locate this meeting at Canterbury.'],
    ['The Twelfth-day assembly', [
      ['arthur','Alone succeeds in drawing the sword before the assembled barons.','london-churchyard','none take it out but Arthur'],
    ], 'Unnamed barons reject his lowly appearance and delay the decision to Candlemas. Five of the ten unnamed guards watch at a time beneath a pavilion. Earlier family witnesses are not individually placed at every seasonal gathering.'],
    ['The Candlemas assembly', [
      ['arthur','Again draws the sword easily despite the larger gathering of lords.','london-churchyard','he did at Candlemas, and pulled out the sword easily'],
    ], 'The barons postpone recognition until Easter; this is a separate seasonal assembly.'],
    ['The Easter assembly', [
      ['arthur','Repeats his success at Easter while dissenting lords demand another delay.','london-churchyard','as Arthur sped before, so did he at Easter'],
    ], 'Pentecost is still in the future. No new sword or coronation is created by this repeated trial.'],
    ['The knights about Arthur', [
      ['archbishop-canterbury-early','Arranges trusted protectors for Arthur under Merlin’s guidance.','unknown','let purvey then of the best knights'],
      ['arthur','Receives continuous protection until Pentecost.','unknown','always about Arthur, day and night'],
      ['baudwin-britain','Serves among Arthur’s protective knights.','unknown','Sir Baudwin of Britain'],
      ['kay','Joins the protectors placed around his foster brother.','unknown','Sir Kay, Sir Ulfius, Sir Brastias'],
      ['ulfius','Keeps watch with the knights formerly trusted by Uther.','unknown','Sir Ulfius, Sir Brastias'],
      ['brastias','Protects Arthur through the interval before Pentecost.','unknown','Sir Brastias'],
    ], 'This is a narrated interval, not a single shared chamber. Merlin’s providence establishes his involvement in the arrangement but not physical attendance throughout. Do not merge this Baudwin with every later similar-named hermit without source review.'],
  ]},
  {book:1, chapter:7, scenes:[
    ['The Pentecost assembly', [
      ['arthur','Draws the sword before lords and commons at Pentecost.','london-churchyard','none might prevail but Arthur'],
    ], 'The named protectors’ preceding service ends at this feast; whether each attends this precise public trial needs final review. The commons declare support and threaten opponents, but do not kill anyone in the span.'],
    ['The commons’ petition', [
      ['arthur','Forgives the kneeling assembly for delaying his recognition.','london-churchyard','Arthur forgave them'],
    ], 'The rich and poor kneel collectively. Do not invent named kneelers from offices assigned later.'],
    ['At the altar', [
      ['arthur','Offers the drawn sword on the altar and is made knight.','london-church-altar','offered it upon the altar'],
      ['archbishop-canterbury-early','Is at the altar when Arthur offers the sword.','london-church-altar','where the Archbishop was'],
    ], 'An unnamed best man there knights Arthur. The source does not say the Archbishop performs the knighting. The sword is placed on the altar rather than left simultaneously in Arthur’s inventory and the stone.'],
    ['The coronation', [
      ['arthur','Is crowned and swears to govern with justice.','coronation-place-unknown','sworn unto his lords and the commons'],
    ], 'The source says the coronation follows immediately but does not identify the crowning officiant; retain the Archbishop’s attendance as an open endpoint question.'],
    ['The claims of the realm', [
      ['arthur','Requires crown service and orders wrongfully taken lands restored.','unknown','made the lands to be given again'],
    ], 'Many unnamed dispossessed people bring complaints. The acts span administration, not a single fixed-location hearing. Uther’s death is past context.'],
    ['The royal offices', [
      ['arthur','Establishes officers after securing the districts around London.','unknown','the king had stablished all the countries about London'],
      ['kay','Receives the office of seneschal of England.','unknown','Sir Kay seneschal of England'],
      ['baudwin-britain','Becomes constable.','unknown','Sir Baudwin of Britain was made constable'],
      ['ulfius','Becomes chamberlain.','unknown','Sir Ulfius was made chamberlain'],
      ['brastias','Receives wardenship northward from Trent.','unknown','Sir Brastias was made warden'],
    ], 'These are actual appointments, but the narrative does not identify one common investiture room or assert that Brastias has already reached Trent.'],
    ['The northern realm', [
      ['arthur','Overcomes opposition in the north, Scotland and Wales over the following years.','campaign-region-unresolved','within few years after, Arthur won all the north'],
    ], 'The Round Table knights are a collective attribution of prowess, not a list of individually located soldiers. The campaigns cover several years and regions.'],
  ]},
  {book:1, chapter:8, scenes:[
    ['The feast at Carlion', [
      ['arthur','Moves into Wales and proclaims a Pentecost feast at Carlion after his coronation.','carlion','at the city of Carlion'],
    ], 'The text supplies relative order, not an absolute year. The declaration does not put the absent kings at the feast yet.'],
    ['The visiting kings', [
      ['lot','Arrives with five hundred knights.','carlion','King Lot of Lothian and of Orkney'],
      ['uriens','Comes from Gore with four hundred knights.','carlion','King Uriens of Gore with four hundred knights'],
      ['nentres','Arrives with seven hundred knights.','carlion','King Nentres of Garlot'],
      ['king-scots-early','Comes as a young king with six hundred knights.','carlion','the king of Scotland with six hundred knights'],
      ['hundred-knights-king','Arrives with his well-equipped company.','carlion','king with the hundred knights'],
      ['king-carados','Comes with five hundred knights.','carlion','the king of Carados with five hundred knights'],
    ], 'These arrivals are narrated together, not proof that every king enters one room at the same instant. King Carados is not automatically the later captor Carados of the Dolorous Tower.'],
    ['Presents sent', [
      ['arthur','Mistakes the kings’ purpose for friendship and sends generous presents.','carlion-royal-place-unknown','sent the kings and knights great presents'],
    ], 'The gifts travel with unnamed messengers; the king does not personally present them in this span.'],
    ['The answer to the messengers', [
      ['lot','Joins the kings’ rejection of gifts and threat against Arthur.','carlion-kings-quarter-unknown','the kings would none receive'],
      ['uriens','Rejects the proposed tribute of friendship with the confederate kings.','carlion-kings-quarter-unknown','rebuked the messengers shamefully'],
      ['nentres','Refuses Arthur’s gifts as part of the hostile kings’ answer.','carlion-kings-quarter-unknown','they would none of his gifts'],
      ['king-scots-early','Supports the hostile reply against the young claimant.','carlion-kings-quarter-unknown','so they told to the messengers plainly'],
      ['hundred-knights-king','Shares the kings’ threat of armed opposition.','carlion-kings-quarter-unknown','hard swords betwixt the neck and the shoulders'],
      ['king-carados','Participates in the rejection of Arthur’s rule.','carlion-kings-quarter-unknown','great shame to all them'],
    ], 'The six kings are the collective speakers previously enumerated. The insult is their belief; the narrator has already supplied Arthur’s parentage. Arthur is absent from the messenger exchange.'],
    ['The answer brought back', [
      ['arthur','Receives the messengers’ report of the kings’ hostility.','carlion-royal-place-unknown','told to King Arthur this answer'],
    ], 'The six kings are reported speakers, not physically at this royal reception.'],
    ['The strong tower', [
      ['arthur','Withdraws with five hundred men into a provisioned strong tower.','carlion-tower','he took him to a strong tower'],
    ], 'The hostile kings establish a siege outside; their individual positions are not supplied. Do not put them inside the tower.'],
    ['Merlin at Carlion', [
      ['merlin','Arrives within fifteen days and argues Arthur’s legitimacy to the kings.','carlion-kings-quarter-unknown','there came Merlin among them'],
      ['lot','Scorns Merlin’s explanation of Arthur’s birth.','carlion-kings-quarter-unknown','laughed him to scorn, as King Lot'],
      ['uriens','Hears Merlin’s argument as one of the gathered kings.','carlion-kings-quarter-unknown','all the kings were passing glad of Merlin'],
      ['nentres','Participates in questioning why Arthur was made king.','carlion-kings-quarter-unknown','asked him, For what cause'],
      ['king-scots-early','Hears the explanation of Uther’s son and the promised victories.','carlion-kings-quarter-unknown','he is King Uther Pendragon'],
      ['hundred-knights-king','Is among the kings disputing the claimant’s legitimacy.','carlion-kings-quarter-unknown','Then is he a bastard, they said all'],
      ['king-carados','Hears Merlin’s forecast of Arthur’s long reign.','carlion-kings-quarter-unknown','Some of the kings had marvel'],
    ], 'Uther, Igraine and the duke are recalled, not present. Merlin’s born-in-wedlock argument conflicts with his own conception-before-marriage chronology; preserve attribution.'],
    ['Assurance of safe conduct', [
      ['merlin','Obtains assurance that Arthur may come and go safely for a parley.','carlion-kings-quarter-unknown','accorded with Merlin'],
      ['lot','Joins the assurance of safe entry and departure.','carlion-kings-quarter-unknown','such assurance there was made'],
      ['uriens','Consents with the confederates to a parley.','carlion-kings-quarter-unknown','King Arthur should come out and speak with the kings'],
      ['nentres','Agrees that Arthur may leave safely after speaking.','carlion-kings-quarter-unknown','to come safe and to go safe'],
      ['king-scots-early','Shares in the kings’ agreement for the meeting.','carlion-kings-quarter-unknown','they accorded with Merlin'],
      ['hundred-knights-king','Participates in the safe-conduct agreement.','carlion-kings-quarter-unknown','they accorded with Merlin'],
      ['king-carados','Remains among the confederates agreeing to hear Arthur.','carlion-kings-quarter-unknown','speak with the kings'],
    ], 'Arthur has not yet left the tower. The kings’ individual formulas are not quoted separately; their collective assent is explicit.'],
    ['Merlin returns to the tower', [
      ['merlin','Reports the agreement and urges Arthur to answer boldly.','carlion-tower','Merlin went unto King Arthur'],
      ['arthur','Hears the safe-conduct terms and Merlin’s promised victory.','carlion-tower','told him how he had done'],
    ], 'The confederate kings remain outside; the parley itself follows in the next chapter.'],
  ]},
  {book:1, chapter:9, scenes:[
    ['Arthur leaves the tower', [
      ['arthur','Leaves the tower wearing double mail beneath his gown.','carlion-parley','a jesseraunte of double mail'],
      ['archbishop-canterbury-early','Accompanies Arthur out to the kings.','carlion-parley','there went with him the Archbishop of Canterbury'],
      ['baudwin-britain','Goes with Arthur to the protected meeting.','carlion-parley','Sir Baudwin of Britain'],
      ['kay','Attends Arthur’s party for the parley.','carlion-parley','Sir Kay'],
      ['brastias','Escorts Arthur from the tower.','carlion-parley','Sir Brastias'],
    ], 'Ulfius is not named among this escort. The mail is worn beneath the gown rather than openly described tournament armour.'],
    ['The parley', [
      ['arthur','Answers the kings defiantly and warns them as the meeting breaks up.','carlion-tower-approach','said he would make them to bow'],
      ['lot','Shares the hostile exchange and warning to Arthur.','carlion-kings-quarter-unknown','stout words on both sides'],
      ['uriens','Remains with the confederates during the angry parley.','carlion-kings-quarter-unknown','they departed with wrath'],
      ['nentres','Participates in the kings’ rejection of Arthur.','carlion-kings-quarter-unknown','they bade the king keep him well'],
      ['king-scots-early','Stands with the hostile kings rather than accepting Arthur’s rule.','carlion-kings-quarter-unknown','stout words on both sides'],
      ['hundred-knights-king','Joins the confederates’ warning at the end of the parley.','carlion-kings-quarter-unknown','they bade the king keep him well'],
      ['king-carados','Leaves the failed meeting with the opposing kings.','carlion-kings-quarter-unknown','they departed with wrath'],
      ['archbishop-canterbury-early','Remains in Arthur’s escort through the protected meeting.','carlion-tower-approach',{from:'Arthur leaves the tower',text:'there went with him the Archbishop of Canterbury',reason:'The named escort accompanies the immediately following parley; no separate departure is narrated.'}],
      ['baudwin-britain','Stays beside Arthur during the hostile exchange.','carlion-tower-approach',{from:'Arthur leaves the tower',text:'Sir Baudwin of Britain',reason:'The protected party proceeds directly into the meeting.'}],
      ['kay','Attends as Arthur answers the confederate kings.','carlion-tower-approach',{from:'Arthur leaves the tower',text:'Sir Kay',reason:'The same escort remains through the continuous parley.'}],
      ['brastias','Withdraws with Arthur’s party when words fail.','carlion-tower-approach',{from:'Arthur leaves the tower',text:'Sir Brastias',reason:'No separation from the king’s escort is narrated at the parley.'}],
    ], 'The kings’ individual speeches are not transcribed. Merlin is next shown with the kings, but the prose does not separately place him as a participant in this exchange.'],
    ['Arming in the tower', [
      ['arthur','Returns to the tower and arms himself and his knights.','carlion-tower','armed him and all his knights'],
    ], 'The collective knights arm, but the Archbishop is not thereby a combatant. Exact named attendance at the arming is not supplied.'],
    ['Merlin addresses the kings', [
      ['merlin','Warns the confederates that even greater numbers will not prevail.','carlion-kings-quarter-unknown','ye were better for to stynte'],
      ['lot','Dismisses Merlin as a dream-reader.','carlion-kings-quarter-unknown','said King Lot'],
      ['uriens','Hears Merlin’s warning with the other kings.','carlion-kings-quarter-unknown','said Merlin to the kings'],
      ['nentres','Remains among the kings warned against continued resistance.','carlion-kings-quarter-unknown','ye shall not here prevail'],
      ['king-scots-early','Receives the warning as one of the opposing kings.','carlion-kings-quarter-unknown','ten times so many'],
      ['hundred-knights-king','Stays with the confederate council while Lot answers Merlin.','carlion-kings-quarter-unknown','said Merlin to the kings'],
      ['king-carados','Hears the forecast of defeat before the fighting resumes.','carlion-kings-quarter-unknown','ye shall not here prevail'],
    ], 'Arthur is back at the tower; this conversation is outside his presence.'],
    ['Three hundred men', [
      ['merlin','Vanishes from the kings and urges Arthur to attack.','carlion-tower','came to King Arthur'],
      ['arthur','Receives Merlin and three hundred men changing allegiance.','carlion-tower','that comforted him greatly'],
    ], 'The defectors are an unnamed body of men. They are not the later three hundred knights brought from France.'],
    ['The sword held in reserve', [
      ['merlin','Advises keeping the miraculous sword sheathed until the battle turns against Arthur.','carlion-tower','fight not with the sword that ye had by miracle'],
      ['arthur','Receives instructions for when to draw the miraculous sword.','carlion-tower','then draw it out and do your best'],
    ], 'The sword is not yet drawn here. The next combat begins with another sword in use, without requiring the miraculous blade to be simultaneously unsheathed.'],
    ['The kings’ lodging', [
      ['arthur','Attacks the kings at their lodging and fights on horseback with a sword.','carlion-kings-lodging','King Arthur set upon them in their lodging'],
      ['baudwin-britain','Kills opposing men during the assault.','carlion-battle','Sir Baudwin, Sir Kay, and Sir Brastias slew'],
      ['kay','Fights and kills among the king’s attacking knights.','carlion-battle','slew on the right hand and on the left hand'],
      ['brastias','Presses the assault with Baudwin and Kay.','carlion-battle','Sir Brastias slew'],
    ], 'The kings’ responses are collective observation here. Merlin’s prior advice does not prove a mounted combat role.'],
    ['The attack from behind', [
      ['lot','Breaks out behind Arthur to attack his rear.','carlion-battle-rear','King Lot brake out on the back side'],
      ['hundred-knights-king','Joins the rear attack against Arthur.','carlion-battle-rear','the king with the hundred knights'],
      ['king-carados','Attacks Arthur from behind with the other two kings.','carlion-battle-rear','King Carados, and set on Arthur fiercely behind him'],
      ['arthur','Is attacked from behind while engaged at the kings’ lodging.','carlion-battle','set on Arthur fiercely behind him'],
    ], 'Uriens, Nentres and the Scots king are not individually placed in this rear movement.'],
    ['In the foremost press', [
      ['arthur','Turns to fight, loses his horse and is knocked down by Lot.','carlion-battle','his horse was slain underneath him'],
      ['lot','Strikes Arthur down after the king’s horse is killed.','carlion-battle','King Lot smote down King Arthur'],
    ], 'Arthur survives. The other kings and Arthur’s knights continue collectively, but individual positions are not supplied in this span.'],
    ['Arthur remounted', [
      ['arthur','Is received by four knights and set on another horse.','carlion-battle','set him on horseback'],
    ], 'The four helpers are not named in this clause. Do not invent Ulfius as the fourth or turn the Archbishop into a mounted rescuer merely to complete a count. The replacement horse is distinct from the slain mount.'],
    ['The bright sword', [
      ['arthur','Draws the sword now named Excalibur and drives the enemy back.','carlion-battle','he drew his sword Excalibur'],
    ], 'The sword’s light is likened to thirty torches. This source names the stone sword Excalibur here; the later lake-sword acquisition still requires separate custody.'],
    ['The commons of Carlion', [
      ['lot','Retreats with the surviving confederates.','carlion-retreat-route','all the kings held them together'],
      ['uriens','Escapes with the kings and remaining knights.','carlion-retreat-route','their knights that were left alive'],
      ['nentres','Withdraws after the townspeople join the fighting.','carlion-retreat-route','fled and departed'],
      ['king-scots-early','Remains alive among the retreating kings.','carlion-retreat-route','all the kings held them together'],
      ['hundred-knights-king','Leaves the field with the surviving company.','carlion-retreat-route','fled and departed'],
      ['king-carados','Retires with the confederate kings.','carlion-retreat-route','their knights that were left alive'],
    ], 'The unnamed commons attack with clubs and staves and kill knights. Do not interpret the collective slaughter as death of any of the six kings.'],
    ['The pursuit checked', [
      ['merlin','Returns to Arthur and advises against further pursuit.','carlion-battle','Merlin came unto Arthur'],
      ['arthur','Receives the instruction not to pursue the fleeing kings.','carlion-battle','follow them no further'],
    ], 'The retreating kings are not present in this final exchange.'],
  ]},
  {book:1, chapter:10, scenes:[
    ['Council in London', [
      ['arthur','Returns to London and asks his barons how to meet the threatened revenge.','london-council','King Arthur drew him unto London'],
    ], 'Merlin’s earlier warning is recalled; he is summoned in the next scene rather than already seated with the council.'],
    ['Merlin summoned', [
      ['merlin','Warns the barons that the strengthened enemy cannot be defeated with the king’s present chivalry.','london-council','Merlin was sent for'],
      ['arthur','Hears the warning that defeat and death will follow without more allies.','london-council','unless that our king have more chivalry'],
    ], 'The additional four kings and duke are reported enemies, not visitors at this council. The king’s death is conditional, not an event already occurring.'],
    ['The proposed allies', [
      ['merlin','Proposes reciprocal help with Ban and Bors against Claudas.','london-council','send unto the kings Ban and Bors'],
      ['arthur','Accepts the proposal with his barons.','london-council','This is well counselled, said the king'],
    ], 'Ban, Bors and Claudas are introduced by report, not present. King Bors of Gaul is not the later knight Sir Bors.'],
    ['Letters for Benwick', [], 'Two messengers are appointed and letters prepared according to Arthur’s desire. This administrative narration does not individually stage the writers or recipients; the messengers are named in the next span.'],
    ['The messengers depart', [
      ['ulfius','Rides armed with the royal letters and crosses the sea toward Benwick.','benwick-approach','Ulfius and Brastias were made the messengers'],
      ['brastias','Travels beside Ulfius as Arthur’s second envoy.','benwick-approach','passed the sea and rode toward the city of Benwick'],
    ], 'Arthur remains behind. The sea departure port is not given here.'],
    ['The narrow passage', [
      ['ulfius','Asks the eight opposing knights to let the envoys pass.','benwick-passage-1','they prayed them that they might pass'],
      ['brastias','Faces threatened capture beside Ulfius while explaining the mission.','benwick-passage-1','messengers unto King Ban and Bors'],
    ], 'The eight claim allegiance to Claudas. Their later description as the kings’ good friends is a source tension, not authority to erase this claim.'],
    ['The first encounter', [
      ['ulfius','Unhorses one of the first pair opposing the passage.','benwick-passage-1','Ulfius and Brastias dressed their spears'],
      ['brastias','Drives the other opposing rider from his saddle.','benwick-passage-1','bare the two knights out of their saddles'],
    ], 'The opponents are left hurt on the ground, not explicitly killed. Neither royal envoy is reported wounded.'],
    ['The next passage', [
      ['ulfius','Meets the next ambush and strikes an opponent down.','benwick-passage-2','Ulfius and Brastias smote other two down'],
      ['brastias','Passes the second defended crossing after unhorsing another man.','benwick-passage-2','so passed on their ways'],
    ], 'Six opponents had ridden ahead. The prose does not separately narrate every intervening crossing.'],
    ['The fourth passage', [
      ['ulfius','Overcomes an opponent in the encounter called the fourth passage.','benwick-passage-4','there met two for two'],
      ['brastias','Survives the last narrated passage encounter and continues toward Benwick.','benwick-passage-4','both were laid unto the earth'],
    ], 'The text totals all eight opponents as bruised or hurt despite only three pair encounters being narrated. Preserve the gap rather than invent a missing third fight or fatalities.'],
    ['Arrival at Benwick', [
      ['ulfius','Reaches Benwick with the embassy.','benwick','when they come to Benwick'],
      ['brastias','Arrives where both allied kings happen to be staying.','benwick','it fortuned there were both Kings Ban and Bors'],
      ['ban','Is at Benwick when Arthur’s envoys arrive.','benwick','both Kings Ban and Bors'],
      ['bors-king','Stays with Ban at Benwick.','benwick','both Kings Ban and Bors'],
    ], 'Presence in one town is explicit, but the first personal reception follows after intermediary contact. Do not force all four into a common room before that reception.'],
    ['Lionses and Phariance', [
      ['lionses','Goes to the envoys and welcomes them after learning they come from Arthur.','benwick-envoy-reception','Lionses, lord of the country of Payarne'],
      ['phariance','Joins the greeting and embraces the messengers.','benwick-envoy-reception','Sir Phariance a worshipful knight'],
      ['ulfius','Identifies the embassy as coming from Arthur of England.','benwick-envoy-reception','they said from King Arthur'],
      ['brastias','Shares the warm greeting from the two receiving knights.','benwick-envoy-reception','made great joy each of other'],
    ], 'Ban and Bors sent these intermediaries; that does not make them physically present in this first greeting.'],
    ['The kings receive the letters', [
      ['ban','Welcomes Arthur’s envoys and agrees to the written request.','benwick-royal-reception','Ban and Bors understood the letters'],
      ['bors-king','Offers hospitality and accepts the desired alliance.','benwick-royal-reception','they would fulfil the desire'],
      ['ulfius','Delivers the letters and receives the kings’ favourable answer.','benwick-royal-reception','they kissed the letters and delivered them'],
      ['brastias','Is welcomed and invited to remain as long as the embassy wishes.','benwick-royal-reception','Ulfius and Brastias, tarry there'],
    ], 'Lionses and Phariance have no explicit exit, but their continuing attendance at the royal audience remains an open final-cast question.'],
    ['The passage encounters reported', [
      ['ulfius','Tells the kings of the encounters with eight knights.','benwick-royal-reception','Ulfius and Brastias told the kings'],
      ['brastias','Recounts the defended passages with his fellow envoy.','benwick-royal-reception','the adventure at their passages'],
      ['ban','Calls the ambushers good friends while saying they should not have escaped.','benwick-royal-reception','Ha! ah! said Ban and Bors'],
      ['bors-king','Joins Ban’s ambiguous answer about the eight knights.','benwick-royal-reception','they were my good friends'],
    ], 'The eight are recalled, not present captives. Retain the speakers’ difficult wording instead of assigning them a new allegiance.'],
    ['The answer entrusted', [
      ['ulfius','Receives gifts and the written and spoken promise of the kings’ prompt visit.','benwick','had their answer by mouth and by writing'],
      ['brastias','Accepts the embassy’s hospitality and gifts before returning.','benwick','Ulfius and Brastias had good cheer and great gifts'],
    ], 'Ban and Bors promise to come, but their attendance at every gift presentation is not separately staged. The gifts are portable possessions, not new named artifacts without narrative identity.'],
    ['The return to Arthur', [
      ['ulfius','Returns across the sea and reports success to Arthur.','arthur-reception-unknown','told him how they had sped'],
      ['brastias','Says the two kings should arrive before All Hallowmass.','arthur-reception-unknown','afore All Hallowmass'],
      ['arthur','Receives the favourable reply and asks when to expect the allies.','arthur-reception-unknown','At what time suppose ye the two kings will be here?'],
    ], 'The return crosses the sea but gives no named port. London remains the court context without a supplied room.'],
    ['Preparations for All Hallows', [
      ['arthur','Orders a great feast and proclaims jousts for the allies’ visit.','unknown','the king let purvey for a great feast'],
    ], 'The proclamation is not the tournament itself. The envoys have completed their report.'],
    ['The allies cross the sea', [
      ['ban','Crosses with the allied company by All Hallowmass.','england-arrival-unknown','the two kings were come over the sea'],
      ['bors-king','Arrives with the three hundred knights prepared for peace and war.','england-arrival-unknown','three hundred knights well arrayed'],
    ], 'These are the French allies, not the earlier three hundred men who deserted the hostile kings at Carlion. No landing port is specified.'],
    ['The meeting outside London', [
      ['arthur','Meets the two kings ten miles outside London.','london-approach-meeting','met with them ten mile out of London'],
      ['ban','Is welcomed by Arthur on the approach to London.','london-approach-meeting','there was great joy'],
      ['bors-king','Joins the joyful meeting before the feast.','london-approach-meeting','King Arthur met with them'],
    ], 'Distance is supplied but no compass direction; do not turn ten miles into a precise map coordinate.'],
    ['Service in the hall', [
      ['arthur','Sits at the All Hallowmass feast with Ban and Bors.','london-feast-hall','sat in the hall the three kings'],
      ['ban','Shares the royal table at the feast.','london-feast-hall','the three kings'],
      ['bors-king','Dines with Arthur and Ban at the formal welcome.','london-feast-hall','the three kings'],
      ['kay','Directs service in his role as seneschal.','london-feast-hall','Sir Kay seneschal served in the hall'],
      ['lucan','Serves as butler, introduced as Corneus’ son.','london-feast-hall','Sir Lucas the butler'],
      ['griflet','Shares responsibility for the service to the kings.','london-feast-hall','Sir Griflet, that was the son of Cardol'],
    ], 'Lucas/Lucan is an orthographic identity to maintain consistently; Corneus and Cardol are genealogical mentions, not dinner guests.'],
    ['The jousters prepare', [], 'Seven hundred unnamed knights prepare after washing and rising. Named officers from the feast are not automatically participants in every preparatory action; their individual tournament roles follow next chapter.'],
    ['The place covered with cloth of gold', [
      ['arthur','Takes a covered viewing place to judge the jousts.','london-tourney-viewing','Arthur, Ban, and Bors'],
      ['ban','Watches the tourney with his fellow kings.','london-tourney-viewing','Arthur, Ban, and Bors'],
      ['bors-king','Joins the judging party beneath cloth of gold.','london-tourney-viewing','Arthur, Ban, and Bors'],
      ['archbishop-canterbury-early','Sits with the royal observers.','london-tourney-viewing','with the Archbishop of Canterbury'],
      ['ector-foster','Watches the contest as Kay’s father.','london-tourney-viewing','Sir Ector, Kay'],
    ], 'Unnamed ladies and gentlewomen are also present. Kay, Lucas and Griflet served earlier but are not in this explicit observing party.'],
  ]},
  {book:1, chapter:11, scenes:[
    ['The two companies', [
      ['arthur','Divides the seven hundred tourney knights into two parties with the allied kings.','london-tourney-viewing','King Arthur and the two kings let depart'],
      ['ban','Helps arrange the opposing companies for the tournament.','london-tourney-viewing','three hundred knights of the realm of Benwick'],
      ['bors-king','Shares in organizing the Gaul and Benwick side.','london-tourney-viewing','and of Gaul turned on the other side'],
    ], 'The three hundred French knights are part of seven hundred total, not an additional seven hundred. The general arming does not identify each rider.'],
    ['Griflet and Ladinas', [
      ['griflet','Clashes with Ladinas and falls with his horse after their shields break.','london-tourney-field','Griflet was the first that met'],
      ['ladinas-france','Falls with Griflet after the fierce encounter.','london-tourney-field','one Ladinas'],
    ], 'Both lie so long that witnesses think them dead; the next actions prove they survive. Do not merge this Ladinas automatically with every other similar name.'],
    ['Lucas comes to Griflet', [
      ['lucan','Remounts Griflet and joins him in further feats.','london-tourney-field','Lucas the butler saw Griflet'],
      ['griflet','Returns to the saddle and fights beside Lucas.','london-tourney-field','he horsed him again anon'],
    ], 'Griflet’s previous fall is not death or resurrection. Ladinas’ location after the fall is not given until he re-enters.'],
    ['Kay’s five companions', [
      ['kay','Comes from an ambush with five unnamed knights and unhorses opponents.','london-tourney-field','Sir Kay came out of an embushment'],
    ], 'Kay and the five make six riders. The companions’ later reactions refer to this same group, not five new named characters.'],
    ['The French knights', [
      ['ladinas-france','Returns to vigorous tournament action after his earlier fall.','london-tourney-field','Ladinas and Gracian, two knights of France'],
      ['gracian','Distinguishes himself beside Ladinas.','london-tourney-field','did passing well'],
    ], 'The source explicitly resumes Ladinas alive. No leechcraft or replacement identity is required to explain the mistaken death impression.'],
    ['Placidas meets Kay', [
      ['placidas','Unhorses Kay in their encounter.','london-tourney-field','Sir Placidas, a good knight'],
      ['kay','Falls with his horse under Placidas’ blow.','london-tourney-field','smote him down horse and man'],
    ], 'Kay is not said to die or lose his office.'],
    ['Griflet meets Placidas', [
      ['griflet','Attacks Placidas in anger over Kay’s fall.','london-tourney-field','Sir Griflet was wroth'],
      ['placidas','Meets Griflet in a collision that brings both riders down.','london-tourney-field','met with Sir Placidas so hard'],
    ], 'Both horse and man fall; neither knight is explicitly killed. Kay’s earlier fall is the cause, not an active blow in this span.'],
    ['Kay’s companions answer', [], 'The five unnamed companions each unhorse an opponent on learning of Kay’s fall. Kay is discussed but not given another direct action; no additional named cast is justified.'],
    ['The kings call a halt', [
      ['arthur','Mounts a small hackney and orders the growing anger stopped.','london-tourney-field','they leapt on small hackneys'],
      ['ban','Joins the royal intervention to disperse the jousters.','london-tourney-field','the two kings saw them begin to wax wroth'],
      ['bors-king','Helps end the contest before further escalation.','london-tourney-field','all men should depart unto their lodging'],
    ], 'Their hackneys are deliberate mounts for intervention, not the tournament horses of the earlier fallen knights.'],
    ['The evening lodgings', [
      ['arthur','Returns from the field, unarms and attends the evening’s worship and supper.','london-lodging-unknown','they went home and unarmed them'],
      ['ban','Withdraws with the royal company for evensong and supper.','london-lodging-unknown','so to evensong and supper'],
      ['bors-king','Ends the tourney day before the garden awards.','london-lodging-unknown','they went home'],
    ], 'This is a narrated interval through lodgings, worship and meal, not proof of one shared sleeping chamber. The plural also covers jousters; their individual movements are not all named.'],
    ['The garden prizes', [
      ['arthur','Goes into a garden and shares the award of the prizes.','london-garden','the three kings went into a garden'],
      ['ban','Helps recognize the day’s three distinguished knights.','london-garden','gave the prize unto Sir Kay'],
      ['bors-king','Joins the award to Kay, Lucas and Griflet.','london-garden','and unto Sir Griflet'],
      ['kay','Receives a prize for his tournament performance.','london-garden','the prize unto Sir Kay'],
      ['lucan','Is honoured among the three prize recipients.','london-garden','to Lucas the butler'],
      ['griflet','Receives recognition after his falls and recovery.','london-garden','unto Sir Griflet'],
    ], 'The award is not a kingship or new knighting. Exact objects or prize values are not supplied.'],
    ['Gwenbaus joins the council', [
      ['arthur','Enters a strategic council after the awards.','london-council','they went unto council'],
      ['ban','Counsels with his fellow kings and brother Gwenbaus.','london-council','the brother unto Sir Ban and Bors'],
      ['bors-king','Joins the conference with Gwenbaus and Arthur’s advisers.','london-council','the brother unto Sir Ban and Bors'],
      ['gwenbaus','Attends as the wise clerk and brother of Ban and Bors.','london-council','Gwenbaus'],
      ['ulfius','Comes to the council after the tournament day.','london-council','thither went Ulfius and Brastias'],
      ['brastias','Joins the kings’ council with Ulfius.','london-council','Ulfius and Brastias'],
      ['merlin','Attends the planning conference.','london-council','and Merlin'],
    ], 'The prize winners do not automatically remain in the council. The plural they most naturally resumes the three kings, but final cast review must check the prize recipients’ transition rather than assume every guest departed.'],
    ['The night interval', [
      ['arthur','Rests after the council.','london-lodging-unknown','they went unto bed'],
      ['ban','Ends the evening’s deliberation and retires.','london-lodging-unknown','after they had been in council'],
      ['bors-king','Rests before the following day’s discussion.','london-lodging-unknown','they went unto bed'],
      ['gwenbaus','Leaves the council for the night interval.','london-lodging-unknown','after they had been in council'],
      ['ulfius','Retires with the council company for the night.','london-lodging-unknown','they went unto bed'],
      ['brastias','Pauses the deliberations until morning.','london-lodging-unknown','after they had been in council'],
      ['merlin','Ends the conference before its morning resumption.','london-lodging-unknown','they went unto bed'],
    ], 'The plural covers the council company, not a single common bedroom. No exact lodging is supplied for each man.'],
    ['The next day’s council', [
      ['arthur','Resumes deliberation after mass and dinner.','london-council','so to their council'],
      ['ban','Considers how best to proceed against the hostile kings.','london-council','made many arguments what were best to do'],
      ['bors-king','Joins the resumed strategic discussion.','london-council','on the morn they heard mass'],
      ['gwenbaus','Continues in the council company after the night’s rest.','london-council',{from:'The night interval',text:'after they had been in council',reason:'The same plural council company resumes after mass and dinner; no change of membership is narrated.'}],
      ['ulfius','Returns to the council after the overnight interval.','london-council',{from:'The night interval',text:'they went unto bed',reason:'The meeting resumes with the same named council company.'}],
      ['brastias','Participates in the continuing plans for reinforcements.','london-council',{from:'The night interval',text:'after they had been in council',reason:'No separate departure is supplied before the same council resumes.'}],
      ['merlin','Takes part in the debate that will assign him the recruiting mission.','london-council','made many arguments what were best to do'],
    ], 'Attendance across the night is an explicit editorial reading of the unchanged plural subject; retain that rationale for final approval.'],
    ['Ban’s token', [
      ['merlin','Is commissioned to recruit men using Ban’s ring as authority.','london-council','Merlin should go with a token'],
      ['ban','Provides the ring by which his men will recognize the command.','london-council','a ring'],
      ['bors-king','Directs that his own forces join the muster and his territories remain guarded.','london-council','as King Ban of Benwick, and King Bors of Gaul had ordained'],
      ['gracian','Is assigned to return and keep the French castles.','london-council','Gracian and Placidas should go again'],
      ['placidas','Receives orders to help safeguard the kings’ countries.','london-council','keep their castles and their countries'],
    ], 'The commission references the full council, whose silent attendance is to be reconciled in final review. Ban’s ring passes to Merlin; neither Ban nor Bors travels with the returning three.'],
    ['The passage to Benwick', [
      ['merlin','Crosses the sea with Ban’s token to raise reinforcements.','benwick','they passed the sea and came to Benwick'],
      ['gracian','Returns to the French lands with Merlin and Placidas.','benwick','they passed the sea'],
      ['placidas','Reaches Benwick on the mission to secure the castles.','benwick','came to Benwick'],
    ], 'Arthur, Ban and Bors remain in England. The three travellers must not be replaced by the earlier envoys Ulfius and Brastias.'],
    ['The token shown', [
      ['merlin','Shows Ban’s ring and provisions a force of fifteen thousand.','benwick-muster','King Ban'],
      ['gracian','Is recognized beside the authority token and reports the kings’ welfare.','benwick-muster','Gracian and Placidas'],
      ['placidas','Helps bring the royal orders to the men of war.','benwick-muster','according unto the sovereign lords'],
    ], 'The fifteen thousand comprise horse and foot. The men’s joyful recognition of the ring is not a physical return of Ban.'],
    ['The castles provisioned', [
      ['gracian','Remains to provision and guard the castles against Claudas.','french-castles-unresolved','Gracian and Placidas were left'],
      ['placidas','Stays in the kings’ lands instead of accompanying the sea expedition.','french-castles-unresolved','furnish and garnish the castles'],
    ], 'Claudas is a feared absent enemy, not a visitor at the provisioning. No particular castle is named in this span.'],
    ['The force for England', [
      ['merlin','Sends the foot soldiers home and ships ten thousand mounted men for England.','channel-crossing','took no more with him but ten thousand men on horseback'],
    ], 'The order of the first passed-the-sea phrase and subsequent embarkation is compressed. The explicit final force is mounted; neither the five thousand foot nor Gracian and Placidas belongs in the English valley.'],
    ['The landing at Dover', [
      ['merlin','Lands the mounted reinforcements at Dover.','dover-landing','landed at Dover'],
    ], 'The royal leaders have not met the arriving army here.'],
    ['The secret valley', [
      ['merlin','Leads the host north by a concealed route and lodges it in a Bedegraine valley.','bedegraine-valley','there in a valley he lodged them secretly'],
    ], 'The exact covert route is not supplied. Do not make the absence of named waypoints into invented intermediate stops.'],
    ['Merlin reports the muster', [
      ['merlin','Rides to the three kings and reports the ten thousand ready in Bedegraine.','royal-rendezvous-unknown','rode Merlin unto Arthur and the two kings'],
      ['arthur','Hears that the reinforcements have arrived swiftly.','royal-rendezvous-unknown','they had great marvel'],
      ['ban','Receives news of the recruited force awaiting the kings.','royal-rendezvous-unknown','ten thousand were in the forest of Bedegraine'],
      ['bors-king','Learns that the reinforcements are fully armed.','royal-rendezvous-unknown','well armed at all points'],
    ], 'The report is not necessarily made in the secret valley. Gracian and Placidas stay in France.'],
    ['Arthur’s host moves', [
      ['arthur','Sets his previously prepared host in motion on horseback.','bedegraine-approach','to horseback went all the host'],
    ], 'Ban and Bors’ presence in the travelling host is implied by the next chapter’s arrival, but the instant of departure does not individually name them. No arrival is yet narrated.'],
    ['The tokens of passage', [
      ['arthur','Travels with twenty thousand under the token-controlled movement ordinance.','bedegraine-approach','with twenty thousand he passed by night and day'],
    ], 'Merlin’s ordinance restricts armed passage south of Trent without Arthur’s token. It explains security, not a new present scene of every enemy scout being arrested.'],
  ]},
  {book:1, chapter:12, scenes:[
    ['The castle of Bedegraine', [
      ['arthur','Reaches Bedegraine castle and finds the gathered force well provisioned.','bedegraine-castle','the three kings came unto the castle of Bedegraine'],
      ['ban','Arrives with Arthur and Bors to the welcome at Bedegraine.','bedegraine-castle','they had great joy'],
      ['bors-king','Finds the fellowship supplied without lack of victual.','bedegraine-castle','victual they wanted none'],
    ], 'The royal arrival is distinct from the following account of enemy recruitment. Merlin’s individual arrival at the castle is not narrated.'],
    ['The northern confederacy', [], 'Retrospective explanation: the six kings defeated at Carlion recruit five more rulers and resolve to destroy Arthur. Their individual oaths are staged in the following span; Arthur is the absent target, not an attendee.'],
    ['The rulers’ oath', [
      ['eustace-cambenet','Pledges five thousand mounted men as the Duke of Cambenet.','enemy-council-unknown','The first that began the oath was the Duke of Cambenet'],
      ['brandegoris','Promises five thousand mounted men from Stranggore.','enemy-council-unknown','King Brandegoris of Stranggore'],
      ['clariance-northumberland','Swears to bring three thousand men of arms.','enemy-council-unknown','King Clariance of Northumberland'],
      ['hundred-knights-king','Pledges four thousand mounted men.','enemy-council-unknown','he would bring four thousand'],
      ['lot','Commits five thousand mounted men.','enemy-council-unknown','Then there swore King Lot'],
      ['uriens','Promises six thousand mounted men from Gore.','enemy-council-unknown','he would bring six thousand'],
      ['idres','Swears to bring five thousand mounted men from Cornwall.','enemy-council-unknown','King Idres of Cornwall'],
      ['cradelmas','Pledges five thousand mounted men.','enemy-council-unknown','King Cradelmas to bring five thousand'],
      ['agwisance','Commits five thousand mounted men from Ireland.','enemy-council-unknown','King Agwisance of Ireland'],
      ['nentres','Swears his contribution of five thousand mounted men.','enemy-council-unknown','there swore King Nentres'],
      ['king-carados','Makes the last listed pledge of five thousand mounted men.','enemy-council-unknown','there swore King Carados'],
    ], 'The eleven include a duke. The stated contributions sum to fifty-three thousand, while the following host total is fifty thousand mounted; preserve the discrepancy. Gawaine and Uwaine are genealogical references. Cradelmas/Cradelment identity remains open rather than silently merged.'],
    ['The assembled host', [], 'The narrator totals fifty thousand mounted and ten thousand foot. This panoramic muster does not separately stage a new action by each named ruler. Preserve the stated totals without changing them to match arithmetic.'],
    ['The fore-riders sent', [], 'The confederates mount and send advance riders. The action is collective and the scouting men are unnamed; do not invent a named commander or put the kings in the advance patrol.'],
    ['The castle under siege', [], 'The eleven rulers leave a small force besieging Arthur’s Bedegraine castle while the main host moves toward him. The defenders belong to Arthur, but the text does not enumerate named defenders. Keep this division separate from the earlier royal welcome and the secret valley muster.'],
  ]},
  {book:1, chapter:13, scenes:[
    ['The fore-riders’ report', [
      ['arthur','Receives reconnaissance on the northern army’s route.','royal-camp-unknown','they told it to Arthur'],
      ['ban','Advises destruction of the country along the enemy’s approach.','royal-camp-unknown','by King Ban and Bors'],
      ['bors-king','Counsels a scorched route before the northern host.','royal-camp-unknown','let burn and destroy all the country'],
    ], 'Merlin’s advice prompts unnamed scouts to question enemy scouts. That report and the kings’ order do not put Merlin, all three kings and both scouting parties at one physical encounter.'],
    ['A dream before the battle', [
      ['hundred-knights-king','Dreams two nights before battle that wind and water destroy his towns and castles.','enemy-sleeping-place-unknown','met a wonder dream two nights afore the battle'],
    ], 'The devastation is dream imagery, not actual ruined map locations. Unnamed hearers interpret the dream; do not place Arthur or Merlin among those hearers.'],
    ['The midnight approach', [], 'Following Merlin’s counsel, the allied army attacks the enemy’s pavilions at midnight. The three royal attackers are explicitly named in the next chapter; this brief collective transition does not individually place Merlin in a charge.'],
    ['The watch gives warning', [], 'The enemy scout-watch cries for its lords to arm. The watchmen are unnamed and the warning does not locate every king in one pavilion.'],
  ]},
  ...presenceBedegraine,
  ...presenceEarlyQuests,
]
