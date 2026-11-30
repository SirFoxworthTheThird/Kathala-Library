// Editorial source findings, not permission to fabricate a reconciled history.
export const continuityFindings = [
  {id:'turquine-carados-later-tournament', kind:'chronology-conflict', references:[
    [6,8,'he slew my brother, Sir Carados'], [6,9,'smote his neck in sunder'],
    [7,26,'Sir Carados of the dolorous tower, a noble knight, and Sir Turquine his brother']],
    finding:'Book VI reports Carados dead and narrates Turquine’s death; Book VII lists both brothers as active tournament participants.',
    treatment:'Preserve the reading-order discontinuity and both source accounts. Do not invent a resurrection or duplicate brothers merely to force a linear chronology.', stateAudit:'OPEN'},
  {id:'gilbert-corpse-location-gap', kind:'unreported-custody-transition', references:[
    [6,14,'in middes of a great hall'], [6,15,'that knight that lieth there dead in yonder chapel, Sir Gilbert the Bastard']],
    finding:'Launcelot first sees Gilbert’s corpse in a manor hall, then the chapel corpse is identified as Gilbert without a narrated transfer.',
    treatment:'Keep the two witnessed endpoints and the missing transition explicit. Do not invent a named escort, a second Gilbert, or an on-page funeral procession.', stateAudit:'OPEN'},
  {id:'merlin-heading-and-living-voice', kind:'heading-narrative-tension', references:[
    [4,1,'UNDER A STONE AND THERE DIED'], [4,5,'he bad leave his labour']],
    finding:'The heading announces Merlin’s death, but Bagdemagus subsequently hears Merlin explain his live confinement.',
    treatment:'Retain the heading and gate the main action as imprisonment alive. The later speech is not a resurrection.', stateAudit:'OPEN'},
  {id:'marhaus-admission-order', kind:'chronology-conflict', references:[
    [4,24,'I am a knight of King Arthur’s and knight of the Table Round'], [4,28,'Sir Pelleas and Sir Marhaus were made knights of the Table Round']],
    finding:'Marhaus calls himself a Round Table knight during his quest, before the narrated joint admission at the next feast.',
    treatment:'Retain the self-description and the later formal admission separately. Do not rewrite the earlier claim or silently move the ceremony.', stateAudit:'OPEN'},
  {id:'gawaine-guide-return-gap', kind:'unreported-return', references:[
    [4,20,'let us two go whilst they fight'], [4,27,'Sir Gawaine had lost his damosel'], [4,28,'the damosel that Sir Gawaine had could say but little worship of him']],
    finding:'The young guide leaves Gawaine and he returns without her, but the anniversary scene nevertheless describes her judgement among the guides.',
    treatment:'Retain the reported reappearance. Do not invent a reunion scene, new escort route or second guide merely to reconcile the transition.', stateAudit:'OPEN'},
  {id:'pelleas-early-grail-claim', kind:'tradition-conflict', references:[
    [4,28,'was one of the four that achieved the Sangreal'], [17,23,'that was Launcelot, Percivale, Galahad, and himself']],
    finding:'The early summary includes Pelleas among four Grail achievers; the later closing account names a different four including Bors as narrator.',
    treatment:'Preserve the early anticipation as the narrator’s claim without adding Pelleas to later Grail scenes where the source does not put him.', stateAudit:'OPEN'},
  {id:'scabbard-battlefield-pickup-gap', kind:'unreported-custody-transition', references:[
    [4,10,'threw it from him as far as he might throw it'], [4,12,'I have my sword Excalibur and the scabbard']],
    finding:'Arthur throws the true scabbard away in the duel, then reports possessing it at the abbey without a narrated retrieval.',
    treatment:'Keep the thrown endpoint until the later possession report. Do not invent a named retriever or confuse this throw with Morgan’s later permanent sinking.', stateAudit:'OPEN'},
  {id:'accolon-sword-custody-duration', kind:'custody-ambiguity', references:[
    [4,8,'she hath sent you here Excalibur Arthur’s sword'], [4,11,'this sword hath been in my keeping the most part of this twelvemonth']],
    finding:'The messenger delivers Excalibur, while Accolon later claims custody for most of a year and also repeats that Morgan sent it yesterday.',
    treatment:'Retain both the witnessed delivery and Accolon’s duration statement. A detailed earlier custody chain is not supplied and must not be fabricated.', stateAudit:'OPEN'},
  {id:'uwaine-later-roster', kind:'contradiction', references:[
    [16,3,'departed the soul from the body'], [19,11,'Sir Uwaine les Avoutres']],
    finding:'Uwaine les Avoutres dies after Gawaine’s joust but is named in the later healing roster.',
    treatment:'Retain both passages. Do not infer resurrection or invent another person solely to reconcile the roster.', stateAudit:'OPEN'},
  {id:'colgrevance-two-deaths', kind:'identity-conflict', references:[
    [16,16,'he had slain Colgrevance'], [20,4,'his name was Colgrevance of Gore']],
    finding:'Lionel kills Colgrevance; a later Colgrevance of Gore is killed by Launcelot.',
    treatment:'Keep the two source claims explicit. Whether the later qualifier distinguishes a person is unresolved; neither automatic merging nor invented genealogy is approved.', stateAudit:'OPEN'},
  {id:'bagdemagus-after-tomb', kind:'contradiction', references:[
    [17,17,'Here lieth King Bagdemagus'], [20,19,'Then spake King Bagdemagus']],
    finding:'Launcelot reads Bagdemagus’ death inscription, but Bagdemagus subsequently speaks in the continental war council.',
    treatment:'Retain the contradiction and gate the earlier death report at its discovery. No unrecorded resurrection is authorized.', stateAudit:'OPEN'},
  {id:'lamorak-same-chapter', kind:'contradiction', references:[
    [18,23,'Sir Lamorak de Galis had been alive'], [18,23,'Sir Lionel, Sir Lamorak de Galis']],
    finding:'The same tournament chapter says Lamorak is dead and then names him among the active company.',
    treatment:'Preserve both readings. The active roster cannot silently override his narrated murder.', stateAudit:'OPEN'},
  {id:'arthur-burial-identity', kind:'explicit-uncertainty', references:[
    [21,6,'the hermit knew not in certain']],
    finding:'Bedivere identifies the buried man as Arthur, while the hermit cannot certify the identity.',
    treatment:'Keep witnessed departure alive, reported burial and uncertain corpse identity distinct. The narrator also reports competing return traditions.', stateAudit:'OPEN'},
  {id:'ship-child-reading', kind:'printed-ambiguity', references:[
    [17,2,'a fair child and rich']],
    finding:'The opened printed page confirms child, despite the unusual wording and lack of a subsequent child narrative.',
    treatment:'Do not silently emend to shield or invent a named passenger. The exact printed reading and scan are retained.', stateAudit:'OPEN'},
  {id:'child-versus-shield-rescue', kind:'tradition-conflict', references:[
    [8,20,'a fair child and a rich'], [8,21,'bring the child to the lady again'],
    [9,7,'there he rescued this black shield with the white hand']],
    finding:'The earlier Breuse rescue concerns a child; the later messenger recalls Tristram rescuing her black shield at Camelot.',
    treatment:'Preserve both source accounts without replacing the child with a shield or inventing an unrecorded second rescue. Keep their object histories separate pending final source review.', stateAudit:'OPEN'},
  {id:'darras-five-sons-return-and-deaths', kind:'chronology-conflict', references:[
    [9,33,'they came home all five well beaten'], [9,36,'three of his sons were slain at that tournament']],
    finding:'All five sons are first said to return home beaten; later news says three were slain at the tournament and two gravely wounded.',
    treatment:'Retain the first return and later death report in their source order. Do not invent an intervening deathbed sequence, erase the earlier return, or treat the later report as knowledge available before it arrives.', stateAudit:'OPEN'},
  {id:'launcelot-black-shield-explanation', kind:'knowledge-conflict', references:[
    [9,33,'The knight with the black shield, make thee ready to joust with me'],
    [9,34,'that I hurt him was for I saw not his shield']],
    finding:'Launcelot’s narrated challenge explicitly names the black shield, yet his later explanation says he wounded Tristram because he did not see the shield.',
    treatment:'Preserve the challenge and the later first-person explanation as distinct source claims. Do not rewrite the challenge or invent a different shield to reconcile the discrepancy.', stateAudit:'OPEN'},
]
