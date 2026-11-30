// Explicit editorial decisions, separate from the speaker-focused working ledger.
// Endpoint is a story-place key or null when the destination is unstated.
// No cast is inferred from adjacent scenes, names mentioned in prose or findings.
import {finalBook1BattleReviews} from './final-book-1-battle-review.mjs'
import {finalBook1LaterReviews} from './final-book-1-later-review.mjs'
import {finalBook2Reviews} from './final-book-2-review.mjs'
import {finalBook3Reviews} from './final-book-3-review.mjs'
import {finalBook4Reviews} from './final-book-4-review.mjs'
import {finalBook5Reviews} from './final-book-5-review.mjs'
import {finalBook6Reviews} from './final-book-6-review.mjs'
import {finalBook7Reviews} from './final-book-7-review.mjs'
import {finalBook8Reviews} from './final-book-8-review.mjs'
import {finalBook9Reviews} from './final-book-9-review.mjs'
import {finalBook10Reviews} from './final-book-10-review.mjs'
import {finalBook11Reviews} from './final-book-11-review.mjs'
import {finalBook12Reviews} from './final-book-12-review.mjs'
import {finalBook13Reviews} from './final-book-13-review.mjs'
import {finalBook14Reviews} from './final-book-14-review.mjs'
import {finalBook15Reviews} from './final-book-15-review.mjs'
import {finalBook16Reviews} from './final-book-16-review.mjs'
import {finalBook17Reviews} from './final-book-17-review.mjs'
import {finalBook18Reviews} from './final-book-18-review.mjs'
import {finalBook19Reviews} from './final-book-19-review.mjs'
import {finalBook20Reviews} from './final-book-20-review.mjs'
import {finalBook21Reviews} from './final-book-21-review.mjs'
export const finalCastReviews = [
  {book:1,chapter:1,scenes:[
    ['The duke’s summons','direct',[
      ['uther','person','Orders the duke to attend with Igraine.',null,'King Uther sent for this duke'],
    ],'The earlier Cornwall war is background. Duke and wife are absent recipients; the dispatch does not stage the unspecified messengers with Uther.'],
    ['At the king’s court','direct',[
      ['uther','person','Receives the duke, reaches an accord and desires Igraine.','uther-court-unnamed','the king liked and loved this lady well'],
      ['duke-tintagil','person','Attends the king with his wife and agrees to peace.','uther-court-unnamed','the duke and his wife were come unto the king'],
      ['igraine','person','Attends court and refuses the king’s sexual demand.','uther-court-unnamed','would not assent unto the king'],
      ['uther-court-mediating-great-lords','collective','Mediate the accord at the royal reception.','uther-court-unnamed','by the means of great lords they were accorded both'],
    ],'The unnamed court has no supported city identity. The mediating lords are a bounded collective, distinct from a later privy-council role unless evidence links them.'],
    ['Igraine’s counsel','direct',[
      ['igraine','person','Privately tells her husband of the feared dishonour and urges departure.','uther-court-unnamed','she told the duke her husband'],
      ['duke-tintagil','person','Hears his wife’s proposal to ride home through the night.','uther-court-unnamed','husband, I counsel you'],
    ],'Uther and the mediators are not established listeners to the marital counsel. The proposed night ride is not yet completed.'],
    ['Departure by night','direct',[
      ['igraine','person','Leaves secretly with her husband.',null,'as she said so they departed'],
      ['duke-tintagil','person','Departs without notifying king or council.',null,'neither the king nor none of his council were ware'],
    ],'Destination is not reached in the text. Null endpoints prevent falsely retaining them at court or placing them already in a named castle.'],
    ['The privy council','direct',[
      ['uther','person','Learns of the departure and consults his council.','uther-court-unnamed','called to him his privy council'],
      ['uther-privy-council','collective','Advises a renewed summons and a possible cause for war.','uther-court-unnamed','Then they asked the king'],
    ],'Igraine and duke are subjects of the report, not physically in the council meeting. No named councillor is supplied.'],
    ['The messengers’ answer','report',[],
      'The narrator compresses the renewed summons and refusal. Messengers and absent recipients are mentioned without a directly staged conversation or identifiable common endpoint; do not create a four-party physical meeting.'],
    ['The forty-day warning','direct',[
      ['uther','person','Sends a threat to force the duke from his strongest castle within forty days.','uther-court-unnamed','the king sent him plain word again'],
    ],'The king remains at his preceding court in this continuous dispatch sequence. Recipients and carriers are not staged with him. Forty days is a deadline rather than elapsed time.'],
    ['Two strong castles','summary',[
      ['duke-tintagil','person','Receives the warning and arranges provisions for Tintagil and Terrabil.',null,'he went and furnished and garnished two strong castles'],
    ],'The span covers two sites and gives no final position for the duke. No invented workmen or castle staff are individually staged.'],
    ['Igraine at Tintagil','direct',[
      ['igraine','person','Is installed for protection in Tintagil.','tintagil','Igraine he put in the castle of Tintagil'],
    ],'The duke’s arranging action does not prove he accompanies her into the castle. His own placement follows separately.'],
    ['The duke at Terrabil','direct',[
      ['duke-tintagil','person','Takes his position in Terrabil with its exits and posterns.','terrabil','himself he put in the castle of Terrabil'],
    ],'Igraine stays at Tintagil and has no snapshot here. No personally identifiable new attendant is described.'],
    ['Before Terrabil','direct',[
      ['uther','person','Arrives and establishes the siege.','terrabil-siege','came Uther with a great host'],
      ['uther-terrabil-besieging-host','collective','Pitches pavilions and fights with losses before Terrabil.','terrabil-siege','he pyght many pavilions'],
      ['terrabil-defending-force','collective','Opposes the siege from the fortress with unnamed casualties.','terrabil','great war made on both parties'],
    ],'The duke’s continued general command is known, but this cut does not personally stage him. Collective casualties do not kill every member or create named dead.'],
    ['Ulfius visits the king','direct',[
      ['uther','person','Lies ill from anger and desire and hears Ulfius’s offer.','terrabil-siege','King Uther fell sick'],
      ['ulfius','person','Visits the sick king and offers to find Merlin.','terrabil-siege','So came to the King Uther, Sir Ulfius'],
    ],'The meeting is within the siege context; the text does not yet specify this room as the later pavilion. Host, defenders, Igraine and Merlin are not in this private visit.'],
    ['A traveller in beggar’s array','direct',[
      ['ulfius','person','Leaves the king, meets Merlin and undertakes to obtain a reward.',null,'Ulfius departed'],
      ['merlin','person','Reveals himself from beggar’s clothing and promises help subject to the royal undertaking.',null,'for I am he'],
    ],'The reader learns the identity inside this scene; any alias change must be gated to it. Their meeting and final directions give no named geographic endpoint.'],
  ]},
  {book:1,chapter:2,scenes:[
    ['Ulfius returns','direct',[
      ['ulfius','person','Rides back and reports meeting Merlin.','terrabil-siege','told him he had met with Merlin'],
      ['uther','person','Asks where the expected adviser is.','terrabil-siege','Where is he? said the king'],
    ],'The visit resumes at the royal siege; Merlin is promised but not yet physically present.'],
    ['At the pavilion door','direct',[
      ['ulfius','person','Spots Merlin at the pavilion porch.','uther-pavilion','Ulfius was ware where Merlin stood'],
      ['merlin','person','Approaches the king from the pavilion doorway.','uther-pavilion','Merlin was bound to come to the king'],
      ['uther','person','Sees and welcomes Merlin.','uther-pavilion','When King Uther saw him'],
    ],'The actual pavilion setting is supplied now. No additional guards or attendants are staged by naming a doorway.'],
    ['The king’s promise','direct',[
      ['merlin','person','Requires the first child of the planned night with Igraine to be entrusted to him.','uther-pavilion','delivered to me for to nourish'],
      ['uther','person','Swears on the Evangelists and accepts the child-custody promise.','uther-pavilion','king was sworn upon the four Evangelists'],
      ['ulfius','person','Remains a silent witness to the agreement he arranged.','uther-pavilion',{from:'At the pavilion door',text:'Ulfius was ware where Merlin stood',reason:'The same royal reception continues with no departure or room change.'}],
    ],'Igraine is absent and has not consented. The child is predicted, not yet conceived or born; no physical infant snapshot is created.'],
    ['Merlin’s instructions','summary',[
      ['merlin','person','Arranges assumed likenesses and conducts the plan toward Tintagil.',null,'I will be like a knight that hight Sir Jordans'],
      ['uther','person','Is to take the duke’s appearance for the night visit.',null,'ye shall be like the duke her husband'],
      ['ulfius','person','Is assigned Brastias’s likeness in the plan.',null,'Ulfius shall be like Sir Brastias'],
    ],'The closing so-this-was-done spans preparation and execution without individual final positions. The real Brastias and Jordans are absent models, not extra travellers. The ten-mile distance is source-stated.'],
    ['The duke’s postern','direct',[
      ['duke-tintagil','person','Observes Uther leaving, sorties through a postern and is killed.','terrabil-postern-sortie','the duke himself was slain'],
      ['terrabil-defending-force','collective','Sorties from the castle to attack the royal host.','terrabil-siege','issued out of the castle at a postern for to have distressed the king’s host'],
      ['uther-terrabil-besieging-host','collective','Is the target of the night sortie.','terrabil-siege','to have distressed the king’s host'],
    ],'The duke’s personal death is explicit before Uther reaches Tintagil. His attackers are not named. Uther’s departure is observed retrospectively, not a second present endpoint for him.'],
    ['At Tintagil','direct',[
      ['uther','person','Sleeps with Igraine in the duke’s likeness more than three hours after the duke’s death.','tintagil','King Uther lay with Igraine'],
      ['igraine','person','Is deceived by the visitor’s likeness and conceives Arthur that night.','tintagil','begat on her that night Arthur'],
    ],'Identity deception prevents informed consent to Uther. Arthur is conceived but not a born child in the room. Merlin and Ulfius were participants in the plan but are not personally staged in this intimate cut.'],
    ['Before daybreak','direct',[
      ['merlin','person','Comes before dawn to summon Uther away.','tintagil','Merlin to the king'],
      ['uther','person','Kisses Igraine and departs hurriedly.',null,'departed in all haste'],
      ['igraine','person','Receives the departing visitor’s kiss.','tintagil','kissed the lady Igraine'],
    ],'Endpoints split: the visitor leaves for an unstated destination while Igraine remains. Merlin’s own departure is not explicitly traced; do not automatically move him with Uther.'],
    ['Igraine hears tidings','direct',[
      ['igraine','person','Learns her husband died before the visit, privately questions the visitor’s identity and mourns.','tintagil','she mourned privily'],
    ],'Unnamed tidings are received without a staged named messenger. The duke’s offstage death is new knowledge to her, not a second physical death event.'],
    ['An accord proposed','direct',[
      ['uther','person','Accepts the barons’ proposal of accord and commissions Ulfius.',null,'put all the trust in Ulfius'],
      ['ulfius','person','Is entrusted to negotiate with Igraine.',null,'Ulfius to entreat between them'],
      ['uther-accord-baronage','collective','Collectively petitions the king for an accord.',null,'all the barons by one assent prayed the king'],
    ],'Uther’s postdeparture court is not named. Igraine is the absent other party until the next scene; the baronage is a bounded role collective, not proof every earlier mediator attends.'],
    ['Ulfius’s proposal','direct',[
      ['uther','person','Meets Igraine under Ulfius’s mediation.',null,'the king and she met together'],
      ['igraine','person','Attends the meeting where marriage is proposed.',null,'the king and she met together'],
      ['ulfius','person','Proposes marriage of the king and widowed duchess.',null,'said Ulfius'],
      ['uther-accord-baronage','collective','Assents to the marriage proposal.',null,'they all well accorded'],
    ],'The meeting place is unstated. Igraine’s participation in the proposed later marriage does not retroactively supply informed consent to the disguised night visit.'],
    ['The morning marriage','direct',[
      ['uther','person','Assents and marries Igraine the following morning.',null,'they were married in a morning'],
      ['igraine','person','Marries Uther amid the stated public joy.',null,'great mirth and joy'],
    ],'No officiant, named guest or exact wedding venue is supplied. Do not carry the complete baronage into the ceremony solely because it approved the proposal.'],
    ['The marriage to Lot','summary',[
      ['lot','person','Marries Margawse.',null,'King Lot of Lothian and of Orkney then wedded Margawse'],
      ['margawse','person','Marries Lot under Uther’s dynastic arrangement.',null,'then wedded Margawse'],
    ],'Gawaine’s future maternity is narrator information, not the newborn or adult son physically present. No exact wedding site or synchronised ceremony with Uther is established.'],
    ['The marriage to Nentres','summary',[
      ['nentres','person','Marries Elaine at Uther’s request.',null,'King Nentres of the land of Garlot wedded Elaine'],
      ['elaine-garlot','person','Marries Nentres in the dynastic arrangement.',null,'wedded Elaine'],
    ],'Elaine is Igraine’s daughter, distinct from later women with that name. Uther requests the marriage but is not explicitly a physical attendee.'],
    ['Morgan’s schooling','summary',[
      ['morgan','person','Is educated at an unnamed nunnery and learns necromancy.','morgan-school-nunnery-unnamed','put to school in a nunnery'],
    ],'A compressed span of childhood schooling, not an instantaneous adult mastery or a named convent. No individual teacher is supplied.'],
    ['Morgan’s marriage','summary',[
      ['morgan','person','Subsequently marries Uriens.',null,'after she was wedded'],
      ['uriens','person','Marries Morgan as king of Gore.',null,'King Uriens of the land of Gore'],
    ],'This is later than the schooling, not forced onto the first royal wedding day. Ewain le Blanchemain is a genealogical reference, not a staged child at this ceremony.'],
  ]},
  {book:1,chapter:3,scenes:[
    ['The queen’s account','direct',[
      ['igraine','person','During pregnancy describes the disguised visitor and learns Uther was the father.',null,'when she knew who was the father'],
      ['uther','person','Asks about the conception and admits his own disguise and Merlin’s counsel.',null,'it was I myself'],
    ],'Within half a year is an approximate narrative interval. Igraine retrospectively confirms two accompanying likenesses, not Brastias and Jordans themselves. Arthur remains unborn and no listeners are named.'],
    ['A household proposed','direct',[
      ['merlin','person','Comes to Uther and proposes Ector’s household and an unchristened postern handoff.',null,'Soon came Merlin unto the king'],
      ['uther','person','Accepts Merlin’s proposed foster arrangement.',null,'As thou wilt'],
    ],'Igraine’s presence is not established after the scene change. Ector, wife and own child are proposed absent carers, not already attending.'],
    ['Ector’s undertaking','direct',[
      ['ector-foster','person','Comes and pledges to foster the expected infant.',null,'Sir Ector was come he made fyaunce'],
      ['uther','person','Grants rewards for the undertaking.',null,'the king granted Sir Ector great rewards'],
    ],'Merlin’s planning role does not prove he remains at this later arrival. The reward amount and place are unspecified.'],
    ['The cloth of gold','summary',[
      ['uther','person','After the birth orders four attendants to carry the child to the postern.',null,'the king commanded two knights and two ladies'],
      ['arthur','person','Is born and wrapped in cloth of gold for the arranged handoff.',null,'the child, bound in a cloth of gold'],
      ['arthur-postern-two-knights','collective','Are assigned to take the wrapped infant to the gate.',null,'two knights'],
      ['arthur-postern-two-ladies','collective','Share the child-carrying assignment with the two knights.',null,'two ladies'],
    ],'The lady’s delivery reports Igraine’s childbirth without personally staging her in the dispatch. The poor-man description is a concealment instruction and does not create an unrelated recipient.'],
    ['At the privy postern','direct',[
      ['arthur','person','Is handed over unchristened at the arranged gate.','arthur-birth-castle-postern-unnamed','the child was delivered unto Merlin'],
      ['merlin','person','Receives the infant under the poor-man cover.','arthur-birth-castle-postern-unnamed','delivered unto Merlin'],
      ['arthur-postern-two-knights','collective','Complete their assigned part in delivering the infant.','arthur-birth-castle-postern-unnamed',{from:'The cloth of gold',text:'two knights and two ladies to take the child',reason:'The next clause completes the four attendants’ immediately assigned delivery; no substituted carriers appear.'}],
      ['arthur-postern-two-ladies','collective','Assist the completed handoff to Merlin.','arthur-birth-castle-postern-unnamed',{from:'The cloth of gold',text:'two knights and two ladies to take the child',reason:'The described handoff is the direct completion of the same four-person commission.'}],
    ],'The castle is not named. Uther and Igraine are not stated at the postern. Each cohort is distinct from Merlin receiving the child.'],
    ['The child’s christening','summary',[
      ['merlin','person','Carries the infant to Ector and arranges christening.',null,'he bare it forth unto Sir Ector'],
      ['arthur','person','Is christened and receives the name Arthur.',null,'named him Arthur'],
      ['ector-foster','person','Receives the child brought to his care.',null,'unto Sir Ector'],
      ['arthur-christening-holy-man','person','Administers the baptism and naming.',null,'an holy man to christen him'],
    ],'The cut combines delivery and christening, with no exact baptism venue. Physical participants are explicit, but final location binding must not invent a named church.'],
    ['The foster household','direct',[
      ['arthur','person','Is breastfed by his foster mother.','ector-foster-household-unnamed','nourished him with her own pap'],
      ['ector-foster-wife','person','Nurses the entrusted infant herself.','ector-foster-household-unnamed',"Sir Ector's wife nourished him"],
    ],'Ector, Merlin, the holy man and the displaced own child are not physically staged in the nursing action. The mother’s name is not supplied.'],
  ]},
  {book:1,chapter:4,scenes:[
    ['The king’s malady','summary',[
      ['uther','person','Within two years falls seriously ill as enemies attack his forces.',null,'fell sick of a great malady'],
      ['uther-early-enemy-host','collective','Usurps territory and attacks the royal forces.',null,'his enemies usurped upon him'],
      ['uther-early-royal-host','collective','Suffers many deaths in the enemy attack.',null,'slew many of his people'],
    ],'This span has separated sickbed and battlefield endpoints with no named place. The claimed within-two-year timing is preserved without invented dates.'],
    ['Merlin’s counsel','direct',[
      ['merlin','person','Urges Uther to be physically present with the army even in a litter.',null,'said Merlin'],
      ['uther','person','Receives the counsel while still ill.',null,'ye may not lie so as ye do'],
    ],'The victory is predicted conditionally; no army movement or cure occurs yet.'],
    ['The horse-litter','summary',[
      ['uther','person','Is carried toward the enemy on a horse litter.',null,'carried the king forth'],
      ['uther-st-albans-host','collective','Travels with and carries the sick king.',null,'with a great host'],
    ],'Merlin’s advice is enacted without proof he personally accompanies the march. The destination is not reached until the next cut.'],
    ['At St Albans','direct',[
      ['uther','person','Is present with the royal host in the victorious engagement.','st-albans-battle','met with the king'],
      ['ulfius','person','Performs great feats in the fighting.','st-albans-battle','Sir Ulfius'],
      ['brastias','person','Fights notably beside Ulfius.','st-albans-battle','Sir Brastias did great deeds'],
      ['uther-st-albans-host','collective','Wins and puts remaining opponents to flight.','st-albans-battle',"King Uther's men overcame"],
      ['st-albans-northern-host','collective','Meets the king and suffers deaths and rout.','st-albans-battle','a great host of the North'],
    ],'This Brastias is now physically present, unlike Ulfius’s earlier disguise likeness. Named northern leaders and individual casualties are not supplied.'],
    ['The return to London','direct',[
      ['uther','person','Returns to London rejoicing in victory.','london-uther-court','the king returned unto London'],
    ],'No exact returning escort roster is supplied. Continuing illness follows immediately; joy is not a stated cure.'],
    ['The barons seek counsel','summary',[
      ['uther','person','Relapses and is speechless for three days and nights.','london-uther-sick-chamber','three days and three nights he was speechless'],
      ['uther-deathbed-baronage','collective','Grieves and asks Merlin for counsel.','london-uther-sick-chamber','all the barons made great sorrow'],
      ['merlin','person','Predicts the king will speak when the barons gather next morning.','london-uther-sick-chamber','asked Merlin what counsel'],
    ],'A sickbed/council span within the established London context, not proof each baron stands continuously over Uther for all three days.'],
    ['The royal blessing','direct',[
      ['uther','person','Blesses Arthur’s future claim and dies after speaking.','london-uther-sick-chamber','yielded up the ghost'],
      ['merlin','person','Asks the king to affirm Arthur’s succession.','london-uther-sick-chamber','Merlin said aloud'],
      ['uther-deathbed-baronage','collective','Gathers and hears the king’s final words.','london-uther-sick-chamber','in hearing of them all'],
    ],'Arthur is absent and still a foster child. The blessing and death are explicit, but no crowning of Arthur happens here.'],
    ['The court in mourning','summary',[
      ['igraine','person','Mourns the dead king after his fitting interment.',null,'Igraine, made great sorrow'],
      ['uther-deathbed-baronage','collective','Shares mourning after the burial.',null,'and all the barons'],
    ],'The corpse is buried, not active in the mourning scene. No grave site or personally observed funeral attendance for Igraine is specified, so her endpoint remains unknown.'],
  ]},
  {book:1,chapter:5,scenes:[
    ['The uncertain realm','summary',[
      ['uther-succession-rival-lords','collective','Strengthen their forces and compete for kingship across the unsettled realm.',null,'every lord that was mighty of men'],
    ],'A long interregnum without exact duration or one shared location. Do not assign all rival claims to named future kings without textual evidence.'],
    ['The Archbishop’s counsel','direct',[
      ['merlin','person','Visits Canterbury’s archbishop and proposes a Christmas assembly in London.',null,'Merlin went to the Archbishop of Canterbury'],
      ['archbishop-canterbury-early','person','Receives the counsel for a realm-wide summons.',null,'counselled him for to send'],
    ],'The bishop’s title does not place this meeting in Canterbury. He is not automatically the much later fugitive prelate at Arthur’s end. The Nativity is religious reference, not a physical visitor.'],
    ['The Christmas summons','summary',[
      ['archbishop-canterbury-early','person','Sends the summons for Christmas Eve in London.',null,'the Archbishop, by the advice of Merlin, sent'],
      ['christmas-summoned-lords-and-men-at-arms','collective','Prepare spiritually for the assembly across the realm.',null,'many of them made them clean of their life'],
    ],'Merlin’s advice is remembered, not proof of continued physical attendance. The summoned collective is distributed until arrival; no shared court endpoint is invented.'],
    ['Before day in London','direct',[
      ['christmas-london-assembled-estates','collective','Gather before dawn in London’s greatest church to pray.','london-greatest-church-interior','all the estates were long or day in the church'],
    ],'The narrator explicitly does not identify the church as St Paul’s. No named Arthur, Kay or Ector appears yet. The generic assembled estates are not a roster of all future fellowship members.'],
    ['The stone and anvil','direct',[
      ['christmas-london-assembled-estates','collective','Witness the sword, anvil and stone after the early services.','london-greatest-churchyard','there was seen in the churchyard'],
    ],'The same praying assembly witnesses the marvel, established by the next people-marvelled continuation. Sword, anvil and stone are items rather than new person characters. The high-altar relationship does not mean they stand inside the church.'],
    ['The Archbishop’s instruction','direct',[
      ['christmas-london-assembled-estates','collective','Marvel and report the discovery to the archbishop.','london-greatest-church-precinct','the people marvelled, and told it'],
      ['archbishop-canterbury-early','person','Orders continued prayer inside and forbids touching before high mass ends.','london-greatest-church-precinct','no man touch the sword'],
    ],'The exchange spans reporting and directions without stating the archbishop’s exact doorway or altar position. Use the precinct endpoint until an individual interior route is supported.'],
    ['The first attempts','direct',[
      ['christmas-london-assembled-lords','collective','Go outside after mass and some fail to move the sword.','london-greatest-churchyard','all the lords went to behold'],
    ],'The lords are the current physical participants. Unnamed would-be kings attempt; Arthur and foster family have not arrived. No result crowns any of them.'],
    ['Ten knights appointed','direct',[
      ['archbishop-canterbury-early','person','Appoints ten reputable knights as sword guards and allows public attempts.','london-greatest-churchyard','we let purvey ten knights'],
      ['sword-stone-ten-guards','collective','Are assigned the sword’s keeping.','london-greatest-churchyard','So it was ordained'],
      ['christmas-london-assembled-lords','collective','Hear the announced arrangement and permission.','london-greatest-churchyard',{from:'The first attempts',text:'all the lords went to behold the stone and the sword',reason:'The archbishop answers the failed attempts in the same continuous churchyard assembly; no dispersal is narrated.'}],
    ],'Ten is the collective size, not ten invented named Round Table guards. The proclamation speaker is unspecified; no separate crier character is needed for a single unpersonified announcement.'],
    ['The tournament ordained','summary',[
      ['new-year-london-tournament-baronage','collective','Organizes New Year’s jousts to keep lords and commons assembled.','london-jousting-field','the barons let make a jousts'],
    ],'The archbishop’s trust is a stated motive rather than direct placement at the tournament field. This planning/holding span does not yet stage Arthur’s household.'],
    ['The household rides out','direct',[
      ['ector-foster','person','Rides toward the New Year’s contest with son and foster son.','london-joust-route','Sir Ector'],
      ['kay','person','Rides as Ector’s son, already knighted at All Hallowmass.','london-joust-route','Sir Kay his son'],
      ['arthur','person','Travels as Kay’s foster brother.','london-joust-route','young Arthur'],
      ['new-year-london-tournament-baronage','collective','Rides from the service to jousts and tourney.','london-jousting-field','the barons rode unto the field'],
    ],'The barons’ field arrival and household’s approach are related but distinct endpoints. Kay’s knighting is past report, not a fresh ceremony.'],
    ['Kay’s missing sword','direct',[
      ['kay','person','Realizes his sword was left at the lodging and asks Arthur to fetch it.','london-joust-route',"left it at his father's lodging"],
      ['arthur','person','Hears Kay’s request while riding toward the field.','london-joust-route','prayed young Arthur'],
      ['ector-foster','person','Remains on the shared outward ride while the brothers discuss the missing weapon.','london-joust-route',{from:'The household rides out',text:'with him rode Sir Kay his son, and young Arthur',reason:'The next sentence explicitly continues their ride; Ector has no narrated departure while Kay asks the errand.'}],
    ],'Missing means left behind, not stolen or broken. Arthur has not yet acquired the stone sword.'],
    ['The empty lodging','direct',[
      ['arthur','person','Rides back and finds the lodging empty of the lady and household.','ector-london-lodging','when he came home'],
    ],'The lady and all others are explicitly away at the jousts; do not create their presence at the empty home. Ector and Kay remain on the contest route.'],
    ['Arthur’s resolve','direct',[
      ['arthur','person','Decides to fetch the churchyard sword for Kay instead.','ector-london-lodging','said to himself'],
    ],'The declared future ride does not place him at the churchyard until the next cut. No listener is present.'],
    ['At the churchyard stile','direct',[
      ['arthur','person','Ties his horse at the stile, finds no guards and draws the sword easily.','london-greatest-churchyard','lightly and fiercely pulled it out'],
    ],'The ten guards are explicitly away at the jousting; no guard snapshot is permitted here. The sword leaves the stone and enters Arthur’s custody; mount remains tied until he resumes riding.'],
    ['The sword delivered','direct',[
      ['arthur','person','Remounts and brings the drawn sword to Kay.','london-joust-route','delivered him the sword'],
      ['kay','person','Receives the sword from his foster brother.','london-joust-route','came to his brother Sir Kay'],
    ],'A specific handoff, not permanent royal ownership or Arthur’s coronation. Ector is not proven to hear this initial delivery; Kay goes to him next.'],
    ['Kay speaks to Ector','direct',[
      ['kay','person','Recognizes the stone sword and claims kingship before his father.','london-joust-route','I must be king of this land'],
      ['ector-foster','person','Receives Kay’s claim and sees the sword.','london-joust-route','rode to his father Sir Ector'],
    ],'Arthur is the absent source of Kay’s weapon, not a confirmed listener to this claim. The claim is false inference, not actual accession.'],
    ['Three return to the church','direct',[
      ['ector-foster','person','Brings the group back and enters the church.','london-greatest-church-interior','they alit all three'],
      ['kay','person','Dismounts and enters with his father and Arthur.','london-greatest-church-interior','went into the church'],
      ['arthur','person','Returns with the other two for inquiry.','london-greatest-church-interior','all three'],
    ],'The trio explicitly re-forms despite Arthur’s silence in the preceding claim. Their horses are left outside without named grooms.'],
    ['Ector’s questions','direct',[
      ['ector-foster','person','Requires Kay’s sworn account then questions Arthur.','london-greatest-church-interior','made Sir Kay swear upon a book'],
      ['kay','person','Swears Arthur supplied the sword.','london-greatest-church-interior','by my brother Arthur'],
      ['arthur','person','Explains the empty lodging and easy drawing, with no guards present.','london-greatest-church-interior','I found nobody at home'],
    ],'The oath book is a real object, not necessarily a specified Gospel codex. The story’s retelling does not move the three into the earlier empty lodging again.'],
    ['Ector’s understanding','direct',[
      ['ector-foster','person','Concludes that Arthur must be the rightful king.','london-greatest-church-interior','ye must be king'],
      ['arthur','person','Asks why that should follow.','london-greatest-church-interior','for what cause'],
      ['kay','person','Remains during his father’s explanation of the sword’s significance.','london-greatest-church-interior',{from:'Ector’s questions',text:'made Sir Kay swear upon a book',reason:'The same three-person inquiry continues without a departure.'}],
    ],'This is Ector’s recognition, not a completed public acceptance by all lords or Arthur’s knowledge of biological parentage.'],
    ['The sword restored','direct',[
      ['ector-foster','person','Asks Arthur to restore and draw the sword again.','london-greatest-churchyard','Now let me see'],
      ['arthur','person','Puts the sword back in the stone.','london-greatest-churchyard','he put it in the stone'],
      ['kay','person','Accompanies the family’s direct verification at the stone.','london-greatest-churchyard',{from:'Ector’s understanding',text:'Now, said Sir Ector to Arthur',reason:'The private verification continues with the same trio and no departure, now necessarily at the stone in the churchyard.'}],
    ],'Arthur’s prior delivery to Kay is superseded by restored stone custody, without a separately narrated return handoff. The move from church interior to churchyard is implied by the physical stone.'],
    ['Ector’s attempt','direct',[
      ['ector-foster','person','Tries unsuccessfully to draw the restored sword.','london-greatest-churchyard','Sir Ector assayed'],
      ['arthur','person','Watches his foster father’s failed attempt after replacing the sword.','london-greatest-churchyard',{from:'The sword restored',text:'he put it in the stone',reason:'The immediate therewithal trial occurs at the same stone with no departure.'}],
      ['kay','person','Remains beside the continuing family test.','london-greatest-churchyard',{from:'The sword restored',text:'he put it in the stone',reason:'The consecutive verification continues and Kay is the next named tester in the following chapter.'}],
    ],'The sword remains in the stone; Ector’s failure does not injure him. The named family is physically distinct from the earlier absent ten guards.'],
  ]},
  {book:1,chapter:6,scenes:[
    ['Kay’s attempt','direct',[
      ['ector-foster','person','Invites Kay to test the sword.','london-greatest-churchyard','said Sir Ector unto Sir Kay'],
      ['kay','person','Pulls with all his strength and fails.','london-greatest-churchyard','with all his might'],
      ['arthur','person','Remains with the family while Kay tests the sword.','london-greatest-churchyard',{section:'book-1-chapter-5',from:'Ector’s attempt',text:'Sir Ector assayed to pull out the sword and failed',reason:'The chapter break interrupts a continuous three-person verification; Ector next calls Kay, then Arthur, without any departure.'}],
    ],'The chapter directly continues the three-person stone test; Arthur’s physical participation resumes next sentence. The prior reviewed attendance, not the chapter heading alone, establishes his silent presence. No guards are reintroduced by the heading.'],
    ['Arthur’s turn','direct',[
      ['ector-foster','person','Calls on Arthur for the next attempt.','london-greatest-churchyard','said Sir Ector to Arthur'],
      ['arthur','person','Draws the sword easily again.','london-greatest-churchyard','pulled it out easily'],
      ['kay','person','Watches Arthur succeed after his own failed pull.','london-greatest-churchyard',{from:'Kay’s attempt',text:'he pulled at the sword with all his might',reason:'The immediate next trial continues the same family verification without Kay leaving.'}],
    ],'Arthur again takes the sword from the stone. The easy drawing proves the contrast to Kay without creating a new sword.'],
    ['Ector’s explanation','direct',[
      ['ector-foster','person','Kneels and reveals that he is not Arthur’s biological father.','london-greatest-churchyard','I was never your father nor of your blood'],
      ['kay','person','Kneels beside his father.','london-greatest-churchyard','and Sir Kay'],
      ['arthur','person','Questions the kneeling and learns the fostering history.','london-greatest-churchyard','why kneel ye to me'],
    ],'Merlin’s handoff is a retrospective account. No claim is made that Arthur learns every later detail of his conception in this scene.'],
    ['The foster family','direct',[
      ['arthur','person','Grieves the kinship discovery and promises lifelong gratitude.','london-greatest-churchyard','I am most beholden'],
      ['ector-foster','person','Asks to retain Arthur’s favour if he becomes king.','london-greatest-churchyard','will ye be my good and gracious lord'],
      ['kay','person','Remains through the family discussion of foster ties.','london-greatest-churchyard',{from:'Ector’s explanation',text:'Sir Ector knelt down to the earth, and Sir Kay',reason:'The same continuous family exchange proceeds without a departure.'}],
    ],'Ector’s wife is praised as foster mother but is not present; the promise does not place her beside the stone.'],
    ['Ector’s request','direct',[
      ['ector-foster','person','Asks the seneschalship for Kay.','london-greatest-churchyard','make my son'],
      ['arthur','person','Promises Kay the office while both live.','london-greatest-churchyard','never man shall have that office but he'],
      ['kay','person','Is the present beneficiary of the requested future office.','london-greatest-churchyard',{from:'The foster family',text:'said Ector unto Arthur',reason:'The family has remained together since the kneeling and the request addresses the present son’s future.'}],
    ],'A promised office is not the actual appointment until after coronation.'],
    ['The achievement reported','direct',[
      ['arthur','person','Goes with Ector and Kay to report the successful trial.','london-greatest-church-precinct','they went unto the Archbishop'],
      ['ector-foster','person','Shares the report to the archbishop.','london-greatest-church-precinct','told him how the sword was achieved'],
      ['kay','person','Accompanies the same family group to the report.','london-greatest-church-precinct','and by whom'],
      ['archbishop-canterbury-early','person','Receives the account of Arthur’s success.','london-greatest-church-precinct','unto the Archbishop'],
    ],'The plural they refers to the uninterrupted three-person party. The archbishop’s exact room is unknown, so the endpoint is the church precinct rather than an invented palace.'],
    ['The Twelfth-day assembly','summary',[
      ['arthur','person','Alone succeeds before the assembled barons.','london-greatest-churchyard','none take it out but Arthur'],
      ['succession-test-assembled-baronage','collective','Attempts, resents the boy’s success and postpones acceptance to Candlemas.','london-greatest-churchyard','all the barons came thither'],
      ['sword-stone-ten-guards','collective','Is assigned day-and-night keeping under a pavilion in five-man shifts.','london-greatest-churchyard','five always watched'],
    ],'Twelfth-day testing and subsequent guards’ rota span time. Ector, Kay and archbishop are not automatically on stage for every test from earlier attendance alone. Sword returns to stone between trials as the repeated tests require.'],
    ['The Candlemas assembly','direct',[
      ['arthur','person','Again draws the sword easily at Candlemas.','london-greatest-churchyard','pulled out the sword easily'],
      ['succession-test-assembled-baronage','collective','Fails again and postpones recognition to Easter.','london-greatest-churchyard','many more great lords came thither'],
      ['sword-stone-ten-guards','collective','Maintains the previously explicit watch across the delayed assemblies.','london-greatest-churchyard',{from:'The Twelfth-day assembly',text:'always the ten knights were ordained to watch the sword day and night',reason:'The ongoing day-and-night assignment explicitly covers the delay until the next guarded sword test; no release of the watch is narrated.'}],
    ],'The numbered guard collective includes rotating attendance, not all ten simultaneously beside the stone. No named guards are invented.'],
    ['The Easter assembly','direct',[
      ['arthur','person','Repeats his successful drawing at Easter.','london-greatest-churchyard','so did he at Easter'],
      ['succession-test-assembled-baronage','collective','Some resist and delay to Pentecost.','london-greatest-churchyard','some of the great lords'],
      ['sword-stone-ten-guards','collective','Continues the guarded sword-test rota during the further delay.','london-greatest-churchyard',{from:'The Candlemas assembly',text:'put it off in delay till the high feast of Easter',reason:'The established continuous guard duty remains in force at the same object and no disbandment occurs across the deferred test.'}],
    ],'The lords are not unanimous in opposition. The collective represents the changing assembly rather than a fixed list of secretly identical men.'],
    ['The knights about Arthur','summary',[
      ['archbishop-canterbury-early','person','Arranges trusted knights about Arthur under Merlin’s guidance.',null,'Archbishop of Canterbury'],
      ['arthur','person','Is protected day and night until Pentecost.',null,'put about Arthur'],
      ['baudwin-britain','person','Serves in the protective retinue.',null,'Sir Baudwin of Britain'],
      ['kay','person','Remains with his foster brother in the appointed guard.',null,'Sir Kay'],
      ['ulfius','person','Joins the trusted attendants.',null,'Sir Ulfius'],
      ['brastias','person','Is assigned alongside the other named knights.',null,'Sir Brastias'],
      ['arthur-early-protective-retinue','collective','Provides further unnamed constant companions.',null,'many other, were always about Arthur'],
    ],'The span concerns mobile protection, not fixed lodging. Merlin’s providence is an arranging role without proof he personally stands with the party every day. Baudwin of Britain remains distinct from the later Brittany surgeon until evidence supports a link.'],
  ]},
  {book:1,chapter:7,scenes:[
    ['The Pentecost assembly','direct',[
      ['arthur','person','Draws successfully before lords and commons at Pentecost.','london-greatest-churchyard','pulled it out afore all the lords'],
      ['succession-test-assembled-baronage','collective','Witnesses the final public test.','london-greatest-churchyard','lords and commons'],
      ['arthur-pentecost-commons','collective','Demands Arthur as king and threatens resistance.','london-greatest-churchyard','We will have Arthur'],
    ],'The assembly is explicit. The previous protective retinue is not individually staged in the public trial unless separately supported; no automatic extra court roster is added.'],
    ['The commons’ petition','direct',[
      ['arthur-pentecost-commons','collective','Kneels and seeks mercy for the delay.','london-greatest-churchyard','both rich and poor'],
      ['arthur','person','Forgives the petitioners.','london-greatest-churchyard','Arthur forgave them'],
    ],'The kneeling crowd continues from its spoken demand. No actual killing of dissenters follows the earlier threat.'],
    ['At the altar','direct',[
      ['arthur','person','Offers the sword on the altar and is knighted.','london-greatest-church-interior','offered it upon the altar'],
      ['archbishop-canterbury-early','person','Is at the altar for the offering.','london-greatest-church-interior','where the Archbishop was'],
      ['arthur-knighting-best-man','person','Administers Arthur’s knighting as the unnamed best man present.','london-greatest-church-interior','made knight of the best man'],
    ],'The officiating best man is unnamed and not certainly the archbishop; keep separate pending evidence rather than assert one identity. The sword’s altar placement is actual temporary custody.'],
    ['The coronation','direct',[
      ['arthur','person','Is crowned and swears righteous kingship to lords and commons.','london-greatest-church-interior','coronation made'],
      ['arthur-coronation-lords-and-commons','collective','Receives the king’s oath.','london-greatest-church-interior','sworn unto his lords and the commons'],
    ],'The immediate ceremony follows the altar offering without a named alternate venue. No named individual is automatically the crown bearer or officiant.'],
    ['The claims of the realm','summary',[
      ['arthur','person','Requires crown service, hears wrongs and restores dispossessed lands.',null,'lands to be given again'],
      ['arthur-postcoronation-petitioners','collective','Brings complaints of dispossession since Uther’s death.',null,'many complaints were made'],
      ['arthur-crown-tenant-lords','collective','Comes to fulfil required crown service.',null,'lords that held of the crown'],
    ],'A governmental span across the realm rather than one fixed group in the church. Exact recipients, borders and restitution amounts are not invented.'],
    ['The royal offices','summary',[
      ['arthur','person','After establishing the London region appoints four royal officers.',null,'he let make'],
      ['kay','person','Becomes seneschal of England.',null,'Sir Kay seneschal of England'],
      ['baudwin-britain','person','Becomes constable.',null,'made constable'],
      ['ulfius','person','Becomes chamberlain.',null,'made chamberlain'],
      ['brastias','person','Receives wardenship northward from Trent.',null,'from Trent forwards'],
    ],'Actual offices now fulfil the earlier promises. Appointment does not instantaneously put Brastias on a surveyed Trent frontier or all others in a shared named room.'],
    ['The northern realm','prolepsis',[],
      'The narrator looks forward over a few years to conquest of north, Scotland and resistant Welsh lands, already naming the Round Table collectively. No present invasion snapshot, immediate universal submission or premature individual fellowship admission is inferred.'],
  ]},
  {book:1,chapter:8,scenes:[
    ['The feast at Carlion','summary',[
      ['arthur','person','Moves into Wales and proclaims a Pentecost feast at Carlion after coronation.','carlion-royal-quarters-unnamed','the king removed into Wales'],
    ],'The relative order is explicit, but not an exact year after the preceding northern-conquest prolepsis. The invited kings have not arrived.'],
    ['The visiting kings','summary',[
      ['lot','person','Arrives with five hundred knights.','carlion-kings-quarters-unnamed','King Lot of Lothian and of Orkney'],
      ['uriens','person','Comes with four hundred followers from Gore.','carlion-kings-quarters-unnamed','King Uriens of Gore'],
      ['nentres','person','Brings seven hundred from Garlot.','carlion-kings-quarters-unnamed','King Nentres of Garlot'],
      ['king-scots-early','person','Arrives as a young ruler with six hundred knights.','carlion-kings-quarters-unnamed','he was but a young man'],
      ['hundred-knights-king','person','Comes with his notably equipped hundred-knight company.','carlion-kings-quarters-unnamed','the king with the hundred knights'],
      ['king-carados','person','Brings his own five-hundred-knight contingent to the feast.','carlion-kings-quarters-unnamed','the king of Carados'],
      ['lot-carlion-retinue','collective','Provides Lot’s five-hundred-knight accompaniment.','carlion-kings-quarters-unnamed','five hundred knights with him'],
      ['uriens-carlion-retinue','collective','Accompanies Uriens with four hundred.','carlion-kings-quarters-unnamed','four hundred knights with him'],
      ['nentres-carlion-retinue','collective','Forms Nentres’s seven-hundred-knight company.','carlion-kings-quarters-unnamed','seven hundred knights with him'],
      ['scots-carlion-retinue','collective','Arrives six hundred strong with the young king.','carlion-kings-quarters-unnamed','six hundred knights with him'],
      ['hundred-knights-carlion-retinue','collective','Is well equipped with its king.','carlion-kings-quarters-unnamed','he and his men were passing well bisene'],
      ['carados-carlion-retinue','collective','Brings Carados’s five hundred followers.','carlion-kings-quarters-unnamed','Carados with five hundred knights'],
    ],'Arrivals occur as a narrated sequence, not a single simultaneous doorway crossing. The generic quarters endpoint is within Carlion, not a claimed shared room. Carados is not the later Dolorous Tower captor merely from the name.'],
    ['Presents sent','direct',[
      ['arthur','person','Welcomes the arrivals as supposed friendship and dispatches gifts.','carlion-royal-quarters-unnamed','sent the kings and knights great presents'],
      ['arthur-carlion-gift-messengers','collective','Carry Arthur’s presents to the kings.',null,'sent the kings and knights great presents'],
    ],'The next cut confirms messengers as carriers. They leave the royal presence, while the gift recipients are elsewhere; the endpoint is unknown in transit and no personal handover by Arthur is invented.'],
    ['The answer to the messengers','direct',[
      ['lot','person','Joins the refusal and threat against the young king.','carlion-kings-quarters-unnamed','the kings would none receive'],
      ['uriens','person','Rejects Arthur’s presents with his confederates.','carlion-kings-quarters-unnamed','none of his gifts'],
      ['nentres','person','Supports the hostile answer to the emissaries.','carlion-kings-quarters-unnamed','rebuked the messengers shamefully'],
      ['king-scots-early','person','Shares the claim that the claimant lacks proper birth.','carlion-kings-quarters-unnamed','a beardless boy'],
      ['hundred-knights-king','person','Participates in the promised sword-gift threat.','carlion-kings-quarters-unnamed','hard swords betwixt the neck and the shoulders'],
      ['king-carados','person','Agrees in the collective refusal of the boy’s rule.','carlion-kings-quarters-unnamed','great shame to all them'],
      ['arthur-carlion-gift-messengers','collective','Receive the refusal and explicit hostile reply.','carlion-kings-quarters-unnamed','told to the messengers plainly'],
    ],'The prior six kings supply the explicit plural antecedent. Their insult is belief and hostility, not narrator confirmation of low birth. Retinues are not personally staged in this diplomatic exchange and Arthur is absent.'],
    ['The answer brought back','direct',[
      ['arthur-carlion-gift-messengers','collective','Return and report the kings’ threat.','carlion-royal-quarters-unnamed','messengers departed and told'],
      ['arthur','person','Receives the unwelcome answer.','carlion-royal-quarters-unnamed','told to King Arthur'],
    ],'The rejecting kings do not travel with their quoted response. Physical messenger attendance is explicit, unlike a report with no staged carrier.'],
    ['The strong tower','summary',[
      ['arthur','person','Withdraws to a stocked strong tower with five hundred defenders.','carlion-strong-tower','took him to a strong tower'],
      ['arthur-carlion-tower-defenders','collective','Garrisons the tower five hundred strong.','carlion-strong-tower','five hundred good men'],
      ['carlion-confederate-besieging-forces','collective','Encircles the tower under the visiting kings.','carlion-tower-siege-lines','laid a siege tofore him'],
    ],'The barons advise withdrawal but are not all proven to enter the tower. The hostile kings’ command is collective context; no individual siege positions are supplied. Do not put them inside with Arthur.'],
    ['Merlin at Carlion','direct',[
      ['merlin','person','Arrives within fifteen days and argues Arthur’s legitimacy to the kings.','carlion-kings-quarters-unnamed','there came Merlin among them'],
      ['lot','person','Mocks the adviser’s explanation.','carlion-kings-quarters-unnamed','laughed him to scorn, as King Lot'],
      ['uriens','person','Hears the account in the gathered kings’ company.','carlion-kings-quarters-unnamed','all the kings were passing glad'],
      ['nentres','person','Joins questioning why Arthur was made king.','carlion-kings-quarters-unnamed','asked him, For what cause'],
      ['king-scots-early','person','Hears Uther and Igraine named as parents.','carlion-kings-quarters-unnamed','King Uther Pendragon'],
      ['hundred-knights-king','person','Shares the kings’ challenge to legitimacy.','carlion-kings-quarters-unnamed','they said all'],
      ['king-carados','person','Receives the prediction of Arthur’s reign and victories.','carlion-kings-quarters-unnamed','Some of the kings had marvel'],
    ],'Arthur remains in his tower; Uther, Igraine and duke are historical subjects. Merlin’s born-in-wedlock argument conflicts with his conception-before-marriage account and thirteen-day interval; retain it as advocacy. His future victories are not enacted here.'],
    ['Assurance of safe conduct','direct',[
      ['merlin','person','Obtains a meeting with safe arrival and departure.','carlion-kings-quarters-unnamed','accorded with Merlin'],
      ['lot','person','Joins the assurance to hear Arthur.','carlion-kings-quarters-unnamed','such assurance there was made'],
      ['uriens','person','Accepts the king’s protected visit.','carlion-kings-quarters-unnamed','come safe'],
      ['nentres','person','Agrees to safe departure as well as entry.','carlion-kings-quarters-unnamed','go safe'],
      ['king-scots-early','person','Shares the confederates’ agreement.','carlion-kings-quarters-unnamed','they accorded with Merlin'],
      ['hundred-knights-king','person','Consents to the proposed parley.','carlion-kings-quarters-unnamed','speak with the kings'],
      ['king-carados','person','Remains in the consenting royal company.','carlion-kings-quarters-unnamed','King Arthur should come out'],
    ],'The six are the continuing explicit kings, with Merlin. Arthur is only the intended future visitor, not yet out of the tower.'],
    ['Merlin returns to the tower','direct',[
      ['merlin','person','Visits Arthur and reports the achieved safe conduct.','carlion-strong-tower','Merlin went unto King Arthur'],
      ['arthur','person','Hears the report and encouragement to answer boldly.','carlion-strong-tower','told him how he had done'],
    ],'The visiting kings stay outside; the tower’s broad garrison is not a personally staged audience to this direct counsel. Arthur has not yet attended the parley.'],
  ]},
  {book:1,chapter:9,scenes:[
    ['Arthur leaves the tower','direct',[
      ['arthur','person','Leaves the strong tower with double mail hidden beneath his gown.','carlion-parley','a jesseraunte of double mail'],
      ['archbishop-canterbury-early','person','Accompanies the protected royal meeting.','carlion-parley','Archbishop of Canterbury'],
      ['baudwin-britain','person','Goes with the young king to the parley.','carlion-parley','Sir Baudwin of Britain'],
      ['kay','person','Forms part of the named accompanying party.','carlion-parley','Sir Kay'],
      ['brastias','person','Attends the meeting beside Arthur.','carlion-parley','Sir Brastias'],
    ],'The hidden mail is actual protection. The list calls these the most worshipful men, not necessarily the entire escort. Merlin is not personally in this exit list.'],
    ['The parley','direct',[
      ['arthur','person','Answers defiantly and exchanges warnings before returning toward the tower.','carlion-tower-approach','King Arthur answered them'],
      ['lot','person','Joins the hostile kings’ exchange and departs angrily.','carlion-kings-quarters-unnamed','they departed with wrath'],
      ['uriens','person','Shares the confederates’ rejection of submission.','carlion-kings-quarters-unnamed','stout words on both sides'],
      ['nentres','person','Participates in the unsuccessful protected meeting.','carlion-kings-quarters-unnamed','when they were met'],
      ['king-scots-early','person','Leaves with the hostile royal company.','carlion-kings-quarters-unnamed','they bade the king keep him well'],
      ['hundred-knights-king','person','Supports the warning back to Arthur.','carlion-kings-quarters-unnamed','they bade the king'],
      ['king-carados','person','Remains among the six unreconciled kings.','carlion-kings-quarters-unnamed','stout words'],
      ['archbishop-canterbury-early','person','Stays with Arthur through the failed parley.','carlion-tower-approach',{from:'Arthur leaves the tower',text:'Archbishop of Canterbury',reason:'The specifically listed escort attends the meeting just reached; no departure occurs before its conclusion.'}],
      ['baudwin-britain','person','Accompanies the king as the meeting breaks up.','carlion-tower-approach',{from:'Arthur leaves the tower',text:'Sir Baudwin of Britain',reason:'The named escort proceeds directly into and out of the brief hostile exchange.'}],
      ['kay','person','Remains in the king’s returning party.','carlion-tower-approach',{from:'Arthur leaves the tower',text:'Sir Kay',reason:'No separation interrupts the protected party’s meeting and withdrawal.'}],
      ['brastias','person','Stays beside the king through the failed exchange.','carlion-tower-approach',{from:'Arthur leaves the tower',text:'Sir Brastias',reason:'The directly listed escort continues until the immediately following return to the tower.'}],
    ],'The six kings are explicit antecedents from the safe-conduct negotiation and the next Merlin exchange. Individual endpoints split as each party withdraws; do not place both sides inside Arthur’s tower.'],
    ['Arming in the tower','direct',[
      ['arthur','person','Returns inside and arms himself and his knights.','carlion-strong-tower','returned him to the tower again'],
      ['arthur-carlion-arming-knights','collective','Arms for the coming assault with its king.','carlion-strong-tower','armed him and all his knights'],
    ],'The collective includes the king’s unnamed armed company without assigning an unprovided individual roll. The archbishop is not treated as one of the fighting knights merely because he attended the parley.'],
    ['Merlin addresses the kings','direct',[
      ['merlin','person','Warns the confederates that numbers will not bring victory.','carlion-kings-quarters-unnamed','said Merlin to the kings'],
      ['lot','person','Mocks the warning as dream-reading.','carlion-kings-quarters-unnamed','said King Lot'],
      ['uriens','person','Hears the warning with the gathered kings.','carlion-kings-quarters-unnamed','What will ye do'],
      ['nentres','person','Remains in the addressed royal company.','carlion-kings-quarters-unnamed','to the kings'],
      ['king-scots-early','person','Receives the warning against continued resistance.','carlion-kings-quarters-unnamed','ye shall not here prevail'],
      ['hundred-knights-king','person','Is among the kings warned despite their numbers.','carlion-kings-quarters-unnamed','ten times so many'],
      ['king-carados','person','Shares the audience to Merlin’s warning.','carlion-kings-quarters-unnamed','Be we well advised'],
    ],'Arthur is inside arming. Shared pronouns refer to the six confederates, not an unnamed second set of monarchs; the prophecy has not yet been fulfilled.'],
    ['Three hundred men','summary',[
      ['merlin','person','Vanishes from the confederates and comes to urge Arthur to attack.','carlion-strong-tower','came to King Arthur'],
      ['arthur','person','Receives the instruction and is encouraged by incoming support.','carlion-strong-tower','comforted him greatly'],
      ['carlion-three-hundred-defectors','collective','Leaves the kings’ forces to join Arthur.','carlion-strong-tower','three hundred good men'],
    ],'The defectors are actual reinforcements, not three hundred additional named royals. Their allegiance changes at this arrival; no invented payment or family cause is supplied.'],
    ['The sword held in reserve','direct',[
      ['merlin','person','Orders Arthur to withhold the miracle sword until the fight turns against him.','carlion-strong-tower','fight not with the sword'],
      ['arthur','person','Receives the tactical instruction before departure.','carlion-strong-tower','said Merlin to Arthur'],
    ],'No sword is drawn now and no other adviser is a proven listener. The coming Excalibur name presents a source identity tension with the later lake acquisition.'],
    ['The kings’ lodging','direct',[
      ['arthur','person','Charges the hostile quarters mounted and fights with an ordinary sword first.','carlion-kings-quarters-battle','set upon them in their lodging'],
      ['baudwin-britain','person','Kills opponents during the assault.','carlion-kings-quarters-battle','Sir Baudwin'],
      ['kay','person','Strikes enemies beside the other named knights.','carlion-kings-quarters-battle','Sir Kay'],
      ['brastias','person','Shares the fierce attack.','carlion-kings-quarters-battle','Sir Brastias slew'],
      ['arthur-carlion-battle-force','collective','Attacks with the king and named champions.','carlion-kings-quarters-battle','King Arthur set upon them'],
      ['carlion-confederate-besieging-forces','collective','Defends the royal quarters and suffers deaths.','carlion-kings-quarters-battle','slew on the right hand'],
    ],'Some enemy kings admire Arthur but the cut does not place all six in personal combat. The ordinary sword must not be silently identified with the miracle blade held in reserve.'],
    ['The attack from behind','direct',[
      ['lot','person','Breaks out behind Arthur with two kings.','carlion-battle-rear','King Lot brake out'],
      ['hundred-knights-king','person','Joins the rear attack.','carlion-battle-rear','king with the hundred knights'],
      ['king-carados','person','Attacks Arthur from the rear with the other two.','carlion-battle-rear','King Carados'],
      ['arthur','person','Is attacked from behind while pressing forward.','carlion-kings-quarters-battle','set on Arthur fiercely behind him'],
    ],'The three named kings are directly involved. Other royal allies and specific Arthurian champions are not all personally staged in this rear strike.'],
    ['In the foremost press','direct',[
      ['arthur','person','Turns with his men, loses his horse and is knocked down by Lot.','carlion-battle-press','his horse was slain underneath him'],
      ['lot','person','Unhorses Arthur after the mount is killed.','carlion-battle-press','King Lot smote down King Arthur'],
      ['arthur-carlion-battle-force','collective','Fights forward and back with the king in the crush.','carlion-battle-press','turned with his knights'],
    ],'The mount actually dies; Arthur does not. Do not model the subsequent remount as revival of this horse.'],
    ['Arthur remounted','direct',[
      ['arthur','person','Is received and put onto a new available mount.','carlion-battle-press','set him on horseback'],
      ['arthur-carlion-four-rescuing-knights','collective','Receives the fallen king and remounts him.','carlion-battle-press','his four knights received him'],
    ],'The four are not individually enumerated here: only Baudwin, Kay and Brastias were named fighting earlier, while Ulfius was not named at this battle. Do not invent a fourth identity or make the archbishop a fighter to fill the count.'],
    ['The bright sword','direct',[
      ['arthur','person','Draws the sword now called Excalibur and drives the enemy back with its brightness.','carlion-battle-press','drew his sword Excalibur'],
      ['carlion-confederate-besieging-forces','collective','Is dazzled and suffers many deaths in the counterattack.','carlion-battle-press',"his enemies' eyes"],
    ],'Thirty-torch brightness is comparison, not thirty torches in inventory. Retain the Excalibur naming here despite the later separate acquisition account; a final identity decision must preserve the source tension.'],
    ['The commons of Carlion','direct',[
      ['carlion-armed-commons','collective','Rises with clubs and staves and kills knights.','carlion-battle-press','commons of Carlion arose'],
      ['lot','person','Retreats with the surviving confederates.',null,'all the kings held them together'],
      ['uriens','person','Leaves with his surviving knights.',null,'their knights that were left alive'],
      ['nentres','person','Shares the defeated kings’ flight.',null,'fled and departed'],
      ['king-scots-early','person','Withdraws alive with the six rulers.',null,'all the kings'],
      ['hundred-knights-king','person','Keeps with the retreating royal group.',null,'held them together'],
      ['king-carados','person','Retires after the commons join the fight.',null,'so fled and departed'],
      ['carlion-confederate-besieging-forces','collective','Withdraws its remaining living knights.',null,'knights that were left alive'],
    ],'The explicitly all-kings return justifies their full named cast here. Retreat destination is unknown. Arthur’s personal action is not restated in this local uprising span.'],
    ['The pursuit checked','direct',[
      ['merlin','person','Comes to Arthur and halts further pursuit.','carlion-battle-aftermath','Merlin came unto Arthur'],
      ['arthur','person','Receives the instruction not to follow.','carlion-battle-aftermath','follow them no further'],
    ],'The defeated kings are ahead on a different route. This counsel ends the battle without a fabricated capture or immediate permanent submission.'],
  ]},
  {book:1,chapter:10,scenes:[
    ['Council in London','direct',[
      ['arthur','person','Returns to London and asks the barons for counsel against renewed war.','london-arthur-council','drew him unto London'],
      ['arthur-london-war-baronage','collective','Professes strength and agrees to seek Merlin’s advice.','london-arthur-council','All the barons said'],
    ],'Merlin’s earlier warning is a report; he is explicitly summoned next, so he is not included in the present meeting yet. The enemy’s recruitment is offstage intelligence.'],
    ['Merlin summoned','direct',[
      ['merlin','person','Comes to advise and warns that four more kings and a duke reinforce the enemy.','london-arthur-council','Merlin was sent for'],
      ['arthur-london-war-baronage','collective','Requests his counsel and asks what to do.','london-arthur-council','said all the barons'],
      ['arthur','person','Remains at his own continuous war council.','london-arthur-council',{from:'Council in London',text:'the king asked counsel at them all',reason:'The barons summon Merlin in direct response to Arthur’s request during the same meeting; the king speaks again in the next reply.'}],
    ],'Predicted defeat and death are conditional on insufficient reinforcement. No new enemy rulers are physically in the London chamber.'],
    ['The proposed allies','direct',[
      ['merlin','person','Proposes mutual assistance with Ban and elder Bors against Claudas.','london-arthur-council','send unto the kings Ban and Bors'],
      ['arthur','person','Approves the proposed alliance.','london-arthur-council','said the king'],
      ['arthur-london-war-baronage','collective','Agrees with the king’s approval.','london-arthur-council','all the barons'],
    ],'Ban, elder Bors and Claudas are absent subjects. Their current war and disputed castle are reported background, not a second scene in London.'],
    ['Letters for Benwick','summary',[
      ['arthur-ban-bors-embassy','collective','Is appointed as the two-knight embassy carrying the devised letters.',null,'ordained to go two knights'],
    ],'The two knights are not named until the next cut. Letter drafting is passive with no named scribe; Arthur’s desire is the instruction rather than proof he personally writes. The group’s constituents become Ulfius and Brastias on departure.'],
    ['The messengers depart','summary',[
      ['ulfius','person','Departs armed and mounted, crosses the sea and rides toward Benwick.',null,'Ulfius and Brastias were made the messengers'],
      ['brastias','person','Travels with Ulfius on the two-knight mission.',null,'passed the sea and rode toward'],
    ],'The embassy collective is now individually identified and not an extra third character. Exact embarkation port, sea passage and intermediate road endpoints are unknown.'],
    ['The narrow passage','direct',[
      ['ulfius','person','Explains the embassy and requests passage.','benwick-approach-first-narrow-passage','Ulfius and Brastias'],
      ['brastias','person','Shares the request to pass toward Ban and Bors.','benwick-approach-first-narrow-passage','they were messengers'],
      ['claudas-eight-passage-knights','collective','Blocks the strait and threatens death or capture.','benwick-approach-first-narrow-passage','we be knights of King Claudas'],
    ],'The eight are the bounded current enemy party; Claudas is absent patron, not the speaker personally. Passage is narrow without a measured bridge or ford description.'],
    ['The first encounter','direct',[
      ['ulfius','person','Charges with an intact spear, unhorses a challenger and rides onward.',null,'theirs to-held'],
      ['brastias','person','Shares the successful two-against-two charge then rides on.',null,'rode their ways'],
      ['claudas-eight-passage-knights','collective','Loses two riders who are left on the ground after their spears break.','benwick-approach-first-narrow-passage','bare the two knights out of their saddles'],
    ],'No death is stated. Individual first/second pair membership is unnamed; the collective’s injury state represents members, not all eight struck simultaneously. Both envoys ride onward, so their final endpoints stay null rather than falsely fixed on the abandoned field.'],
    ['The next passage','direct',[
      ['ulfius','person','Overthrows a further knight at the next obstruction and continues.',null,'Ulfius and Brastias smote other two down'],
      ['brastias','person','Helps pass the next two-man challenge.',null,'passed on their ways'],
      ['claudas-eight-passage-knights','collective','Sends the remaining six ahead and suffers two more falls.','benwick-approach-next-passage','the other six knights rode afore'],
    ],'The scene states six move ahead before two fall. No named location or guaranteed death is provided; endpoints split as the envoys continue.'],
    ['The fourth passage','summary',[
      ['ulfius','person','Meets the last described two-against-two challenge and passes.',null,'two for two'],
      ['brastias','person','Shares the concluding passage victory.',null,'both were laid unto the earth'],
      ['claudas-eight-passage-knights','collective','Has every member ultimately hurt or bruised.',null,'none of the eight knights but he was sore hurt or bruised'],
    ],'The text jumps to fourth passage after only two narrated prior clashes. Preserve the unexpanded intermediate encounter instead of inventing another scene or two named opponents. All eight survive as far as the injury wording states.'],
    ['Arrival at Benwick','direct',[
      ['ulfius','person','Arrives at Benwick with his fellow envoy.','benwick-royal-precinct','when they come to Benwick'],
      ['brastias','person','Reaches the city with the embassy.','benwick-royal-precinct','they come to Benwick'],
      ['ban','person','Is at Benwick when the messengers arrive.','benwick-royal-precinct','both Kings Ban and Bors'],
      ['bors-king','person','Is present with his brother in Benwick.','benwick-royal-precinct','both Kings Ban and Bors'],
    ],'Shared city presence is established, not yet a face-to-face royal audience. The royal-precinct endpoint is deliberately broad; the welcoming knights conduct the next stage.'],
    ['Lionses and Phariance','direct',[
      ['lionses','person','Is sent to greet the envoys and asks their origin.','benwick-envoy-reception','Lionses, lord of the country of Payarne'],
      ['phariance','person','Shares the welcoming embrace on learning Arthur sent them.','benwick-envoy-reception','Sir Phariance'],
      ['ulfius','person','Identifies Arthur’s embassy and is welcomed.','benwick-envoy-reception','from King Arthur'],
      ['brastias','person','Exchanges the friendly embrace with the hosts.','benwick-envoy-reception','made great joy each of other'],
    ],'Ban and Bors send these two but are not personally at this reception yet. Payarne is Lionses’s title, not a change of the current city.'],
    ['The kings receive the letters','direct',[
      ['ban','person','Welcomes Arthur’s envoys, receives the letters and accepts the requested help.','benwick-royal-audience','when Ban and Bors understood'],
      ['bors-king','person','Joins the warm royal reception and agreement.','benwick-royal-audience','they would fulfil the desire'],
      ['ulfius','person','Delivers the embassy’s letters to the two kings.','benwick-royal-audience','delivered them'],
      ['brastias','person','Shares the formal audience and invitation to remain.','benwick-royal-audience','Ulfius and Brastias, tarry there'],
    ],'The kiss-and-delivery wording is compressed; preserve actual letter receipt without assigning a precise kissing actor unsupported by the sentence. Lionses and Phariance are not automatically carried into the private royal audience.'],
    ['The passage encounters reported','direct',[
      ['ulfius','person','Reports the eight Claudas knights’ challenge.','benwick-royal-audience','Ulfius and Brastias told the kings'],
      ['brastias','person','Shares the account of the passage fights.','benwick-royal-audience','adventure at their passages'],
      ['ban','person','Reactively calls the attackers good friends in the source’s ironic wording.','benwick-royal-audience','Ha! ah! said Ban and Bors'],
      ['bors-king','person','Says foreknowledge would have prevented their escape.','benwick-royal-audience','they should not have escaped so'],
    ],'The statement good friends must not reverse the explicitly hostile allegiance to Claudas. It is the kings’ speech, not a new permanent alliance or an actual killing of the eight.'],
    ['The answer entrusted','summary',[
      ['ulfius','person','Receives hospitality, portable gifts and the oral and written reply.','benwick-royal-precinct','had good cheer and great gifts'],
      ['brastias','person','Takes the shared reply promising prompt royal travel.','benwick-royal-precinct','answer by mouth and by writing'],
    ],'Hospitality and commissioning span time; unnamed givers and precise audience attendance are not added. The kings’ future crossing is promised, not already accomplished.'],
    ['The return to Arthur','summary',[
      ['ulfius','person','Crosses back and reports success and expected arrival before All Hallows.','london-arthur-court','the two knights rode on afore'],
      ['brastias','person','Shares delivery of the successful reply.','london-arthur-court','told him how they had sped'],
      ['arthur','person','Is pleased and asks when his allies will come.','london-arthur-court','At what time suppose ye'],
    ],'The endpoint follows Arthur’s established London court, without an invented exact palace. The envoys’ travel and final audience are one compressed span.'],
    ['Preparations for All Hallows','summary',[
      ['arthur','person','Orders the great feast and a proclaimed joust.','london-arthur-court','king let purvey'],
    ],'No named herald or preparer is supplied; the king’s order does not establish that the foreign guests are already present.'],
    ['The allies cross the sea','summary',[
      ['ban','person','Crosses to England by All Hallows with his brother.',null,'the two kings were come over the sea'],
      ['bors-king','person','Travels armed for peace and war with Ban.',null,'two kings'],
      ['ban-bors-three-hundred-escort','collective','Crosses as the brothers’ three-hundred-knight company.',null,'three hundred knights well arrayed'],
    ],'The overseas escort size is explicit. No exact port or royal meeting location is reached until the next cut.'],
    ['The meeting outside London','direct',[
      ['arthur','person','Meets his allies ten miles outside London.','london-ten-mile-royal-meeting','ten mile out of London'],
      ['ban','person','Joins the joyful meeting after the crossing.','london-ten-mile-royal-meeting','met with them'],
      ['bors-king','person','Is received with his brother.','london-ten-mile-royal-meeting','great joy'],
      ['ban-bors-three-hundred-escort','collective','Accompanies the arriving kings at the reception.','london-ten-mile-royal-meeting',{from:'The allies cross the sea',text:'three hundred knights well arrayed',reason:'The king meets the immediately arriving royal travelling party; no detachment or dispersal occurs between crossing and reception.'}],
    ],'The distance is text evidence without compass direction. Do not locate it at a modern surveyed crossroads.'],
    ['Service in the hall','direct',[
      ['arthur','person','Sits at the All Hallows feast with his allies.','london-all-hallows-hall','the three kings'],
      ['ban','person','Shares the royal table.','london-all-hallows-hall','sat in the hall the three kings'],
      ['bors-king','person','Dines with Arthur and Ban.','london-all-hallows-hall','the three kings'],
      ['kay','person','Directs service as seneschal.','london-all-hallows-hall','Sir Kay seneschal served'],
      ['lucan','person','Serves as Lucas the butler, son of Corneus.','london-all-hallows-hall','Sir Lucas the butler'],
      ['griflet','person','Shares service management as Cardol’s son.','london-all-hallows-hall','Sir Griflet'],
      ['all-hallows-hall-serving-household','collective','Performs the feast service under the three officers.','london-all-hallows-hall','all the service that served the kings'],
    ],'Lucas is treated as the spelling form of Lucan pending canonical decision. Parentage references do not place Corneus or Cardol at the meal.'],
    ['The jousters prepare','summary',[
      ['all-hallows-seven-hundred-jousters','collective','After washing and rising, equips and mounts for the contest.','london-all-hallows-tournament-field','seven hundred knights'],
    ],'The total includes the foreign company rather than proving 700 extra knights. No named official is automatically a jouster until the next chapter supplies participation.'],
    ['The place covered with cloth of gold','direct',[
      ['arthur','person','Sits among the judges under gold cloth.','london-all-hallows-viewing-hall','Arthur, Ban, and Bors'],
      ['ban','person','Watches and judges with the other kings.','london-all-hallows-viewing-hall','Ban, and Bors'],
      ['bors-king','person','Shares the royal judging position.','london-all-hallows-viewing-hall','Arthur, Ban, and Bors'],
      ['archbishop-canterbury-early','person','Is present among the viewing party.','london-all-hallows-viewing-hall','Archbishop of Canterbury'],
      ['ector-foster','person','Attends the viewing hall as Kay’s father.','london-all-hallows-viewing-hall',"Sir Ector, Kay's father"],
      ['all-hallows-viewing-ladies','collective','Watches with the royal and clerical judges.','london-all-hallows-viewing-hall','with ladies and gentlewomen'],
    ],'The covered viewing place is hall-like, not necessarily the earlier dining hall. No named female identity is supplied, and Kay is not placed here merely because his father attends.'],
  ]},
  {book:1,chapter:11,scenes:[
    ['The two companies','direct',[
      ['arthur','person','Divides the tournament entrants with the allied kings.','london-all-hallows-viewing-hall','King Arthur and the two kings'],
      ['ban','person','Helps arrange the two parties.','london-all-hallows-viewing-hall','the two kings let depart'],
      ['bors-king','person','Shares the tournament arrangements.','london-all-hallows-viewing-hall','let depart the seven hundred'],
      ['all-hallows-jousters-outside-foreign-contingent','collective','Forms the remaining tournament party and couches spears.','london-all-hallows-tournament-field','began to couch their spears'],
      ['ban-bors-three-hundred-escort','collective','Takes one tournament side within the seven hundred.','london-all-hallows-tournament-field','three hundred knights of the realm of Benwick and of Gaul'],
    ],'The foreign three hundred is a subset of the 700, not an additional 300. The two current cohorts partition the participants without overlap; the other party’s precise origins are not stated. The royal viewers remain apart from combatants.'],
    ['Griflet and Ladinas','direct',[
      ['griflet','person','Meets Ladinas fiercely and falls with him.','london-all-hallows-tournament-field','Griflet was the first'],
      ['ladinas-france','person','Clashes until shields break and both appear dead on the ground.','london-all-hallows-tournament-field','one Ladinas'],
    ],'Neither knight actually dies: both act again below. The French Ladinas is not automatically the later Forest Savage knight without identity evidence. Horses fall but no mount deaths are stated.'],
    ['Lucas comes to Griflet','direct',[
      ['lucan','person','Remounts Griflet and joins his feats.','london-all-hallows-tournament-field','horsed him again'],
      ['griflet','person','Resumes combat after the fall.','london-all-hallows-tournament-field','they two did marvellous deeds'],
      ['all-hallows-bachelor-jousters','collective','Engages with the two knights in the contest.','london-all-hallows-tournament-field','with many bachelors'],
    ],'Lucas now participates physically in the field, distinct from his previous feast-service role. Griflet’s survival is explicit.'],
    ['Kay’s five companions','direct',[
      ['kay','person','Charges from concealment and leads six successful takedowns.','london-all-hallows-tournament-field','Sir Kay came out of an embushment'],
      ['kay-all-hallows-five-companions','collective','Comes from the ambush with Kay and unhorses opponents.','london-all-hallows-tournament-field','five knights with him'],
      ['kay-all-hallows-six-opponents','collective','Is knocked down by the six-man charge.','london-all-hallows-tournament-field','they six smote other six down'],
    ],'The companions and opponents remain unnamed. Kay’s day-long praise is narrator assessment, not a new separate blow or death toll.'],
    ['The French knights','direct',[
      ['ladinas-france','person','Returns to active jousting after the opening fall.','london-all-hallows-tournament-field','Ladinas and Gracian'],
      ['gracian','person','Excels with his French companion.','london-all-hallows-tournament-field','two knights of France'],
    ],'Ladinas’s renewed action confirms his prior apparent death was only a fall. No exact shield or mount replacement is supplied.'],
    ['Placidas meets Kay','direct',[
      ['placidas','person','Unhorses Kay with his horse.','london-all-hallows-tournament-field','Sir Placidas'],
      ['kay','person','Falls horse and man under the challenge.','london-all-hallows-tournament-field','smote him down horse and man'],
    ],'No death is stated; Kay later receives the prize. The fall does not make Placidas a hostile wartime prisoner-taker.'],
    ['Griflet meets Placidas','direct',[
      ['griflet','person','Angrily meets Placidas after Kay’s fall.','london-all-hallows-tournament-field','Sir Griflet was wroth'],
      ['placidas','person','Falls with horse and opponent in the collision.','london-all-hallows-tournament-field','horse and man fell to the earth'],
    ],'The reciprocal collision’s wording is compressed; neither death is established. Kay is the cause of Griflet’s anger rather than a separately described actor in this clash.'],
    ['Kay’s companions answer','direct',[
      ['kay-all-hallows-five-companions','collective','Becomes angry at Kay’s fall and each brings down a knight.','london-all-hallows-tournament-field','each of them five bare down a knight'],
      ['kay-companions-five-countercharge-opponents','collective','Suffers the five retaliatory takedowns.','london-all-hallows-tournament-field','bare down a knight'],
    ],'Their knowledge of Kay’s fall is stated, but Kay’s own location and remounting are not. The five target knights are unnamed and may overlap earlier participants; no extra deaths are inferred.'],
    ['The kings call a halt','direct',[
      ['arthur','person','Leaves the viewing place on a hackney and orders the angry jousters to stop.','london-all-hallows-tournament-field','leapt on small hackneys'],
      ['ban','person','Joins the intervention as tempers rise.','london-all-hallows-tournament-field','the two kings saw'],
      ['bors-king','person','Shares the order to return to lodgings.','london-all-hallows-tournament-field','let cry that all men should depart'],
      ['all-hallows-seven-hundred-jousters','collective','Receives the order to end the contest and disperse.',null,'all men should depart unto their lodging'],
    ],'Royal hackneys are separate from knights’ fighting mounts. No named herald is given, and a command to disperse precedes actual evening lodging.'],
    ['The evening lodgings','summary',[
      ['all-hallows-evening-participants','collective','Disperses to unarm, attend evensong and eat supper.',null,'went home and unarmed them'],
    ],'The broad they describes the dispersing event company, not a single named home or identical endpoint for all 700. No exact dinner seating is invented.'],
    ['The garden prizes','direct',[
      ['arthur','person','Goes with the kings to award the three prizes.','london-all-hallows-garden','the three kings went into a garden'],
      ['ban','person','Shares the garden award ceremony.','london-all-hallows-garden','gave the prize'],
      ['bors-king','person','Joins the royal presentation.','london-all-hallows-garden','the three kings'],
      ['kay','person','Receives the prize after his earlier fall.','london-all-hallows-garden','unto Sir Kay'],
      ['lucan','person','Receives recognition as Lucas the butler.','london-all-hallows-garden','Lucas the butler'],
      ['griflet','person','Is the third prize recipient.','london-all-hallows-garden','unto Sir Griflet'],
    ],'The prize object and value are not described; do not invent a diamond or ceremonial cup from later tournaments.'],
    ['Gwenbaus joins the council','direct',[
      ['arthur','person','Returns with the kings to counsel.','london-three-kings-war-council','they went unto council'],
      ['ban','person','Counsels with his brothers and Arthur.','london-three-kings-war-council','brother unto Sir Ban and Bors'],
      ['bors-king','person','Joins the planning audience.','london-three-kings-war-council','Sir Ban and Bors'],
      ['gwenbaus','person','Enters as the kings’ brother and a wise clerk.','london-three-kings-war-council','Gwenbaus'],
      ['ulfius','person','Comes to the council.','london-three-kings-war-council','Ulfius'],
      ['brastias','person','Joins the same meeting.','london-three-kings-war-council','Brastias'],
      ['merlin','person','Attends the war council.','london-three-kings-war-council','and Merlin'],
    ],'The three kings are the immediate antecedent of they. The prize recipients do not automatically follow into this separate meeting. Gwenbaus is not a renamed royal Bors or the archbishop.'],
    ['The night interval','summary',[
      ['arthur','person','Ends the council and retires for the night.',null,{from:'Gwenbaus joins the council',text:'they went unto council',reason:'The next sentence closes the same explicitly enumerated council with no intervening arrival or departure.'}],
      ['ban','person','Leaves the finished deliberations to rest.',null,{from:'Gwenbaus joins the council',text:'Sir Ban and Bors',reason:'The retiring they continues the just-named council membership.'}],
      ['bors-king','person','Retires after the first evening council.',null,{from:'Gwenbaus joins the council',text:'Sir Ban and Bors',reason:'No separate departure excludes the royal brother from the retiring council.'}],
      ['gwenbaus','person','Concludes the clerical counsel and goes to bed.',null,{from:'Gwenbaus joins the council',text:'Gwenbaus',reason:'The same council ends immediately with its participants retiring.'}],
      ['ulfius','person','Finishes the council visit and rests.',null,{from:'Gwenbaus joins the council',text:'Ulfius',reason:'He is explicitly in the council immediately before the group retires.'}],
      ['brastias','person','Retires with the council company to unstated lodging.',null,{from:'Gwenbaus joins the council',text:'Brastias',reason:'No departure interrupts his attendance before the night interval.'}],
      ['merlin','person','Ends the first planning meeting and takes his rest.',null,{from:'Gwenbaus joins the council',text:'and Merlin',reason:'The directly named adviser is part of the immediate council-company antecedent.'}],
    ],'The seven named participants disperse to unstated bedrooms. Their individual null endpoints avoid inventing rooms or a shared bed; no generic cohort substitutes for these known people.'],
    ['The next day’s council','summary',[
      ['arthur','person','Hears mass, dines and resumes the council.','london-three-kings-war-council','they heard mass'],
      ['ban','person','Returns after the morning service and meal to discuss the war.','london-three-kings-war-council','so to their council'],
      ['bors-king','person','Continues the resumed royal deliberations.','london-three-kings-war-council','made many arguments'],
      ['gwenbaus','person','Rejoins the same council’s next-day discussion.','london-three-kings-war-council','their council'],
      ['ulfius','person','Shares the morning sequence and renewed planning.','london-three-kings-war-council','on the morn'],
      ['brastias','person','Participates in the continued discussion of the best course.','london-three-kings-war-council','what were best to do'],
      ['merlin','person','Attends the resumed council before accepting its mission.','london-three-kings-war-council','made many arguments'],
    ],'The continuous they refers to the seven named previous council members; the next instruction identifies Merlin’s resulting task. Intermediate service and meal venues are unstated; the final endpoint is the resumed meeting.'],
    ['Ban’s token','direct',[
      ['merlin','person','Is commissioned with Ban’s ring to summon the brothers’ troops.','london-three-kings-war-council','Merlin should go with a token'],
      ['ban','person','Supplies the ring and orders defensive arrangements.','london-three-kings-war-council','a ring'],
      ['bors-king','person','Shares the orders for their home territories.','london-three-kings-war-council','King Bors of Gaul had ordained'],
      ['gracian','person','Is assigned to return and secure the castles.','london-three-kings-war-council','Gracian and Placidas should go again'],
      ['placidas','person','Receives the same return duty.','london-three-kings-war-council','keep their castles and their countries'],
      ['arthur','person','Remains at the council as the reinforcement mission is agreed.','london-three-kings-war-council',{from:'The next day’s council',text:'so to their council',reason:'At the last concludes the same uninterrupted deliberations with the expedition decision.'}],
      ['gwenbaus','person','Witnesses the conclusion of the resumed war planning.','london-three-kings-war-council',{from:'The next day’s council',text:'made many arguments',reason:'The clerical councillor remains in the same meeting through its immediately ensuing conclusion.'}],
      ['ulfius','person','Stays for the agreed mission and token arrangements.','london-three-kings-war-council',{from:'The next day’s council',text:'their council',reason:'The previously established named meeting ends with this commission and no departure is narrated.'}],
      ['brastias','person','Hears the instructions for Merlin and the returning officers.','london-three-kings-war-council',{from:'The next day’s council',text:'their council',reason:'His continuous council attendance carries only across the immediately adjacent decision, not onto the expedition.'}],
    ],'The two returning officers are now explicitly commissioned; their earlier arrival into the meeting is not narrated. The seven continuing councillors remain individually represented, without a generic collective double-counting them.'],
    ['The passage to Benwick','summary',[
      ['merlin','person','Crosses back to Benwick with the token and officers.','benwick','passed the sea and came to Benwick'],
      ['gracian','person','Returns home in the commissioned party.','benwick','they passed the sea'],
      ['placidas','person','Reaches Benwick with Merlin and Gracian.','benwick','came to Benwick'],
    ],'The explicit commission defines the travelling they; the three kings remain in England. No embarkation port is supplied.'],
    ['The token shown','summary',[
      ['merlin','person','Shows the royal ring and provisions the requested force.','benwick',"by Merlin's provision"],
      ['gracian','person','Is recognized on his return beside the token-bearer.','benwick','Gracian and Placidas'],
      ['placidas','person','Confirms the returning party’s authority by his presence.','benwick','the people saw'],
      ['ban-bors-benwick-mustering-force','collective','Musters fifteen thousand mounted and foot soldiers with provisions.','benwick','fifteen thousand on horse and foot'],
      ['benwick-token-receiving-people','collective','Welcomes the token and asks after the kings.','benwick','asked how the kings fared'],
    ],'Ring custody remains with the messenger absent a narrated return. The 15,000 is total muster before the foot soldiers are dismissed later.'],
    ['The castles provisioned','summary',[
      ['gracian','person','Stays in the brothers’ countries to provision the castles.',null,'Gracian and Placidas were left'],
      ['placidas','person','Shares the defensive work against Claudas.',null,'furnish and garnish the castles'],
    ],'The duties span multiple unspecified castles, so neither officer is pinned permanently to Benwick’s city gate. Claudas is feared, not physically attacking this scene.'],
    ['The force for England','summary',[
      ['merlin','person','At the coast dismisses foot soldiers, takes ten thousand mounted men and crosses to England.',null,'sent home the foot men again'],
      ['ban-bors-ten-thousand-mounted-reinforcements','collective','Embarks provisioned for the English campaign.',null,'ten thousand men on horseback'],
      ['ban-bors-dismissed-foot-soldiers','collective','Returns home rather than joining the sea crossing.',null,'sent home the foot men'],
    ],'The 15,000 muster partitions into mounted expedition and dismissed infantry; do not carry all 15,000 to England or invent exact unit names. The first passed-the-sea wording before reaching the sea is a source compression, not evidence of a separate extra ocean crossing.'],
    ['The landing at Dover','direct',[
      ['merlin','person','Lands at Dover with the mounted expedition.','dover-landing','landed at Dover'],
      ['ban-bors-ten-thousand-mounted-reinforcements','collective','Comes ashore with its guide.','dover-landing','landed at Dover'],
    ],'This clause completes the immediately preceding embarkation. It does not include Gracian, Placidas or dismissed foot soldiers.'],
    ['The secret valley','summary',[
      ['merlin','person','Leads the expedition northward by a concealed route to a valley in Bedegraine.','bedegraine-secret-valley','he led the host northward'],
      ['ban-bors-ten-thousand-mounted-reinforcements','collective','Lodges secretly in the forest valley.','bedegraine-secret-valley','there in a valley he lodged them secretly'],
    ],'The valley is unnamed within Bedegraine; no exact modern location or measured route is supplied. The host remains hidden when Merlin next leaves to report.'],
    ['Merlin reports the muster','direct',[
      ['merlin','person','Rides from the valley to report ten thousand ready troops.','arthur-ban-bors-camp-unnamed','rode Merlin unto Arthur'],
      ['arthur','person','Receives the report and marvels at the speed.','arthur-ban-bors-camp-unnamed','Arthur and the two kings'],
      ['ban','person','Hears the expedition’s successful arrival.','arthur-ban-bors-camp-unnamed','the two kings'],
      ['bors-king','person','Shares the audience’s amazement.','arthur-ban-bors-camp-unnamed','they had great marvel'],
    ],'The three kings’ exact current camp is not named. The hidden ten thousand remain in Bedegraine, not in the reporting audience.'],
    ['Arthur’s host moves','summary',[
      ['arthur-main-marching-host','collective','Mounts for the planned movement.','arthur-ban-bors-camp-unnamed','to horseback went all the host'],
    ],'This is the host Arthur prepared, distinct from the hidden reinforcements. A named individual riding roster is not restated; preparation to mount is not yet a completed march.'],
    ['The tokens of passage','summary',[
      ['arthur','person','Leads a twenty-thousand force by night and day under token-controlled movement.',null,'with twenty thousand he passed'],
      ['arthur-main-marching-host','collective','Moves under the established passage restrictions.',null,'passed by night and day'],
    ],'Merlin’s restriction applies this side of Trent and deters enemy scouts, without personally staging Merlin at every checkpoint. Twenty thousand is the current marching force; do not add or subtract the secret ten thousand without the later explicit joining narrative.'],
  ]},
  {book:1,chapter:12,scenes:[
    ['The castle of Bedegraine','direct',[
      ['arthur','person','Arrives with the allied kings at Bedegraine castle.','bedegraine-castle','the three kings came'],
      ['ban','person','Finds a well-equipped fellowship and supplies.','bedegraine-castle','found there a passing fair fellowship'],
      ['bors-king','person','Shares the joyful reception at the castle.','bedegraine-castle','they had great joy'],
      ['bedegraine-castle-royal-garrison','collective','Receives the three rulers with adequate provisions.','bedegraine-castle','victual they wanted none'],
    ],'The castle is distinct from the hidden forest valley. Do not move the ten-thousand reinforcements into its courtyard merely because both places share Bedegraine’s name.'],
    ['The northern confederacy','summary',[
      ['carlion-six-confederate-rulers','collective','Recruits five more rulers and pledges to persist against Arthur.',null,'those six kings by their means, gat unto them five other kings'],
    ],'This is a retrospective account of the coalition’s formation, not a fresh face-to-face scene with the six named actors. The following oath explicitly names the resulting eleven leaders, whose roster does not simply repeat every earlier title.'],
    ['The rulers’ oath','direct',[
      ['duke-cambenet','person','Pledges five thousand mounted men-at-arms.',null,'Duke of Cambenet'],
      ['brandegoris-stranggore','person','Swears to bring his five-thousand mounted contingent.',null,'King Brandegoris of Stranggore'],
      ['clariance-northumberland','person','Commits three thousand men-at-arms.',null,'King Clariance of Northumberland'],
      ['hundred-knights-king','person','Promises four thousand mounted troops.',null,'bring four thousand'],
      ['lot','person','Pledges five thousand as Gawaine’s father.',null,'Sir Gawain\'s father'],
      ['uriens','person','Commits six thousand mounted men from Gore.',null,'bring six thousand'],
      ['idres-cornwall','person','Swears to supply five thousand mounted soldiers.',null,'King Idres of Cornwall'],
      ['cradelmas','person','Promises a five-thousand mounted force.',null,'King Cradelmas'],
      ['agwisance-ireland','person','Pledges five thousand men-at-arms from his following.',null,'King Agwisance of Ireland'],
      ['nentres','person','Commits his own five-thousand mounted division.',null,'King Nentres'],
      ['king-carados','person','Makes the final listed five-thousand pledge.',null,'King Carados'],
    ],'The oath is a directly staged named assembly at an unstated place. Individual pledges total 53,000 while the next aggregate states 50,000 mounted; preserve the discrepancy. Agwisance is not silently merged with Anguish of Ireland. The young Scotland king is not explicitly in this list.'],
    ['The assembled host','summary',[
      ['northern-coalition-mounted-host','collective','Is asserted to number fifty thousand men-at-arms.',null,'on horseback fifty thousand'],
      ['northern-coalition-foot-host','collective','Musters ten thousand foot soldiers.',null,'a-foot ten thousand'],
    ],'The aggregate describes the forces rather than a second individual oath by every commander. The mounted count does not reconcile the prior 53,000 by deleting three thousand from a named contingent.'],
    ['The fore-riders sent','summary',[
      ['northern-coalition-mounted-host','collective','Readies and mounts for the advance.',null,'mounted upon horse'],
      ['northern-coalition-fore-riders','collective','Is sent forward to scout ahead.',null,'sent forth their fore-riders'],
    ],'The scouts detach from the larger mounted force. No named rider or exact road endpoint is stated.'],
    ['The castle under siege','summary',[
      ['duke-cambenet','person','Moves onward toward Arthur after the coalition besieges Bedegraine.',null,'they departed and drew toward Arthur'],
      ['brandegoris-stranggore','person','Leaves only a small siege force behind on the advance.',null,'left few to abide at the siege'],
      ['clariance-northumberland','person','Advances beyond the besieged castle with the other rulers.',null,'these eleven kings in their ways'],
      ['hundred-knights-king','person','Continues toward the enemy after the siege is established.',null,'drew toward Arthur'],
      ['lot','person','Goes on with the confederate leaders.',null,'they departed'],
      ['uriens','person','Moves with the coalition away from its small remaining siege detachment.',null,'these eleven kings'],
      ['idres-cornwall','person','Shares the advance from Bedegraine’s siege.',null,'in their ways laid a siege'],
      ['cradelmas','person','Continues the confederate march toward Arthur.',null,'departed and drew'],
      ['agwisance-ireland','person','Leaves the held castle under a residual siege as he advances.',null,'left few'],
      ['nentres','person','Proceeds with the other sworn rulers.',null,'toward Arthur'],
      ['king-carados','person','Remains in the eleven-leader marching party.',null,'these eleven kings'],
      ['bedegraine-castle-royal-garrison','collective','Holds Arthur’s castle under the residual siege.','bedegraine-castle',"the men that were therein were Arthur's"],
      ['bedegraine-residual-northern-besiegers','collective','Remains outside to maintain the siege.','bedegraine-castle-siege-lines','left few to abide at the siege'],
    ],'The explicit eleven-kings antecedent is the just-named oath assembly. Final endpoints separate advancing commanders from besiegers and garrison; Arthur’s own intervening departure from his arrival at the castle is not explained by silently placing him among the besieged men.'],
  ]},
  {book:1,chapter:13,scenes:[
    ['The fore-riders’ report','summary',[
      ['arthur-royal-fore-riders','collective','Intercepts northern scouts, compels the route intelligence and reports it.','arthur-ban-bors-camp-unnamed','then they told it to Arthur'],
      ['northern-coalition-fore-riders','collective','Is intercepted and forced to disclose the host’s route.',null,'made them to tell which way'],
      ['arthur','person','Receives the report and approves devastation of the approach route.','arthur-ban-bors-camp-unnamed','they told it to Arthur'],
      ['ban','person','Advises destroying the country before the invaders.','arthur-ban-bors-camp-unnamed',"by King Ban and Bors' council"],
      ['bors-king','person','Shares the scorched-earth counsel.','arthur-ban-bors-camp-unnamed',"Ban and Bors' council"],
      ['arthur-scorched-earth-detachments','collective','Burns the country through which the northern army must ride.',null,'burn and destroy all the country afore them'],
    ],'The cut spans scout interception, report and orders enacted in different places. Merlin’s advice instigates scouting but his personal attendance at the interrogation or report is not explicit. No civilian casualty count is supplied.'],
    ['A dream before the battle','vision',[
      ['hundred-knights-king','person','Dreams two nights before battle of wind and flood destroying the towns and castles.',null,'met a wonder dream'],
    ],'The disaster is a dream, not actual demolition of every mapped settlement. Others’ interpretation is summarized without named listeners or an individually staged telling.'],
    ['The midnight approach','direct',[
      ['arthur-midnight-attacking-host','collective','Attacks the northern pavilions at midnight after learning the route.','bedegraine-northern-pavilion-camp','at midnight they set upon them'],
      ['northern-coalition-camped-host','collective','Is surprised in its night quarters.','bedegraine-northern-pavilion-camp','as they were in their pavilions'],
    ],'The attack follows Merlin’s counsel but no named individual leader is personally described in this short onset. It is not proof he physically rides in the front rank. The eleven rulers’ route is intelligence rather than all eleven receiving fresh individual snapshots here.'],
    ['The watch gives warning','direct',[
      ['northern-coalition-scout-watch','collective','Raises the alarm to the northern camp.','bedegraine-northern-pavilion-camp','the scout-watch by their host cried'],
    ],'The northern host is the addressed camp collective already established in the immediately preceding attack, not an invented named sentry. The alarm does not identify exact individual casualties or wake every commander in the same room.'],
  ]},
  ...finalBook1BattleReviews,
  ...finalBook1LaterReviews,
  ...finalBook2Reviews,
  ...finalBook3Reviews,
  ...finalBook4Reviews,
  ...finalBook5Reviews,
  ...finalBook6Reviews,
  ...finalBook7Reviews,
  ...finalBook8Reviews,
  ...finalBook9Reviews,
  ...finalBook10Reviews,
  ...finalBook11Reviews,
  ...finalBook12Reviews,
  ...finalBook13Reviews,
  ...finalBook14Reviews,
  ...finalBook15Reviews,
  ...finalBook16Reviews,
  ...finalBook17Reviews,
  ...finalBook18Reviews,
  ...finalBook19Reviews,
  ...finalBook20Reviews,
  ...finalBook21Reviews,
]
