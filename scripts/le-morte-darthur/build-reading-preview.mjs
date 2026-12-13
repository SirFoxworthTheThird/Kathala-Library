import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {once} from 'node:events'
import {finished} from 'node:stream/promises'
import {sceneStateReview} from './build-scene-state-review.mjs'
import {canonicalIdentity} from './cast-identities.mjs'
import {validateManuscript} from './validate-manuscript.mjs'
import {validatePreviewReferences} from './validate-preview-references.mjs'
import {applyScenePacing} from './scene-pacing.mjs'

const read = name => new URL(name, import.meta.url)
const world = JSON.parse(fs.readFileSync(read('./manuscript-draft.pwk')))
const {id: worldId, createdAt, updatedAt} = world.world
const stamp = {worldId, createdAt, updatedAt}
const readingVolumes = [
  ['The Rise of Arthur', 'Books I–V', 1, 5],
  ['The Knights of the Round Table', 'Books VI–XII', 6, 12],
  ['The Quest of the Holy Grail', 'Books XIII–XVII', 13, 17],
  ['The Fall of Arthur', 'Books XVIII–XXI', 18, 21],
]
world.world.readingVolumes = readingVolumes.map(([title, sourceRange, firstBook, lastBook]) => {
  const first = world.chapters.find(chapter => chapter.id === `morte-book-${firstBook}-chapter-1`)
  const last = world.chapters.findLast(chapter => chapter.id.startsWith(`morte-book-${lastBook}-chapter-`))
  assert.ok(first && last, `Missing source chapters for ${title}`)
  return {title, sourceRange, firstChapter: first.number, lastChapter: last.number}
})
for (const [index, volume] of world.world.readingVolumes.entries()) {
  const previous = world.world.readingVolumes[index - 1]
  assert.ok(volume.firstChapter <= volume.lastChapter)
  if (previous) assert.equal(previous.lastChapter + 1, volume.firstChapter)
}
world.world.coverImageId = 'morte-image-cover'
world.blobs.push({
  ...stamp, id: world.world.coverImageId, mimeType: 'image/webp',
  dataBase64: fs.readFileSync(read('./art/cover.webp')).toString('base64'),
  url: 'library/le-morte-darthur/art/generated/cover.webp',
})
const characterId = key => `morte-character-${key}`
const principalCast = new Map([
  ['arthur', 'Arthur'], ['guenever', 'Guenever'], ['launcelot', 'Launcelot'],
  ['gawaine', 'Gawaine'], ['mordred', 'Mordred'], ['bedevere', 'Bedevere'],
  ['lucan', 'Lucan'], ['bors', 'Bors'], ['lionel', 'Lionel'],
  ['tristram', 'Tristram'], ['percivale', 'Percivale'], ['merlin', 'Merlin'],
  ['palamides', 'Palamides'], ['dinadan', 'Dinadan'], ['mark', 'King Mark'],
  ['ector-de-maris', 'Ector de Maris'], ['isoud-fair', 'Isoud the Fair'],
  ['kay', 'Kay'], ['lamorak', 'Lamorak'], ['balin', 'Balin'],
  ['bleoberis', 'Bleoberis'], ['gaheris', 'Gaheris'], ['lavaine', 'Lavaine'],
  ['agravaine', 'Agravaine'], ['gouvernail', 'Gouvernail'],
  ['marhaus', 'Marhaus'], ['linet', 'Linet'], ['pellinore', 'Pellinore'],
  ['morgan', 'Morgan le Fay'], ['blamore', 'Blamore'], ['tor', 'Tor'],
  ['sagramore', 'Sagramore'], ['safere', 'Safere'], ['griflet', 'Griflet'],
  ['uriens', 'Uriens'], ['pelleas', 'Pelleas'], ['elaine-pelles-daughter', 'Elaine of Corbin'],
  ['galihud', 'Galihud'], ['galihodin', 'Galihodin'], ['pelles', 'King Pelles'],
  ['ban', 'King Ban'], ['accolon', 'Accolon'], ['lot', 'King Lot'],
  ['bagdemagus', 'Bagdemagus'], ['liones', 'Liones'], ['mador-de-la-porte', 'Mador de la Porte'],
  ['urre-hungary', 'Urre of Hungary'], ['elaine-astolat', 'Elaine of Astolat'],
  ['ulfius', 'Ulfius'], ['melias-lile', 'Melias de Lile'], ['meliagaunce', 'Meliagaunce'],
  ['breuse-saunce-pite', 'Breuse Saunce Pité'], ['balan', 'Balan'],
  ['gahalantine', 'Gahalantine'], ['bragwaine', 'Bragwaine'], ['brastias', 'Brastias'],
  ['villiars-valiant', 'Villiars the Valiant'], ['clarrus-cleremont', 'Clarrus of Cleremont'],
  ['nentres', 'King Nentres'], ['uther', 'Uther Pendragon'], ['plenorius', 'Plenorius'],
  ['ector-foster', 'Sir Ector'], ['turquine', 'Turquine'], ['aglavale', 'Aglavale'],
  ['priamus', 'Priamus'], ['gringamore', 'Gringamore'], ['bernard-astolat', 'Bernard of Astolat'],
  ['dagonet', 'Dagonet'], ['galahad', 'Galahad'], ['gareth', 'Gareth'],
  ['percivale-sister', 'Percivale’s sister'], ['eliazar-pelles-son', 'Eliazar'], ['isoud-white-hands', 'Isoud of the White Hands'],
  ['uwaine-morgan-son', 'Uwaine'], ['bors-king', 'King Bors'],
  ['duke-cambenet', 'Duke of Cambenet'], ['idres-cornwall', 'Idres of Cornwall'],
  ['cradelmas', 'Cradelmas'], ['clariance-northumberland', 'Clariance of Northumberland'],
  ['brandegoris-stranggore', 'Brandegoris of Stranggore'], ['igraine', 'Igraine'],
  ['lucius', 'Lucius'], ['ettard', 'Ettard'], ['hue-red-castle', 'Hue of the Red Castle'],
  ['ablamar', 'Ablamar'], ['duke-south-marches', 'Duke of the South Marches'],
  ['ontzlake', 'Ontzlake'], ['rience', 'Rience'], ['aries', 'Aries'],
  ['garnish', 'Garnish'], ['pellam', 'King Pellam'], ['damas', 'Damas'],
  ['manassen', 'Manassen'], ['edward-red-castle', 'Edward of the Red Castle'],
  ['herlews', 'Herlews'], ['abelleus', 'Abelleus'], ['duke-tintagil', 'Duke of Tintagil'],
  ['placidas', 'Placidas'], ['cador-cornwall', 'Cador of Cornwall'],
  ['baudwin-britain', 'Baudwin of Britain'], ['phariance', 'Phariance'],
  ['gracian', 'Gracian'], ['leodegrance', 'Leodegrance'], ['lanceor', 'Lanceor'],
  ['sorlouse-forest', 'Sorlouse of the Forest'], ['gwenbaus', 'Gwenbaus'],
  ['colombe', 'Lanceor’s beloved'], ['garlon', 'Garlon'],

  ['margawse', 'Margawse'], ['nimue', 'Nimue'],
  ['sword-lady-of-lake', 'Lady of the Lake'], ['archbishop-canterbury-early', 'Archbishop of Canterbury'],
  ['bishop-canterbury-refuge-hermit', 'Bishop of Canterbury'],
  ['hundred-knights-king', 'King with the Hundred Knights'], ['king-carados', 'King Carados'],
  ['king-scots-early', 'King of Scots'], ['lady-of-rock', 'Lady of the Rock'],
  ['lile-sword-messenger', 'The messenger from Lile of Avelion'], ['king-northgalis', 'King of Northgalis'],
  ['queen-northgalis', 'Queen of Northgalis'],

  ['alisander-orphelin', 'Alisander le Orphelin'], ['galahad-haut-prince', 'Galahad the Haut Prince'],
  ['kehydius', 'Kehydius'], ['maledisant', 'Maledisant'], ['anguish-ireland', 'King Anguish of Ireland'],
  ['brandiles', 'Brandiles'], ['dinas-seneschal', 'Dinas the Seneschal'],
  ['andred-tristram-cousin', 'Andred'], ['segwarides', 'Segwarides'],
  ['persides-bloise', 'Persides of Bloise'], ['epinegris', 'Epinegris'],
  ['dodinas-savage', 'Dodinas le Savage'], ['anglides', 'Anglides'], ['meliodas', 'Meliodas'],
  ['elias-sessoin', 'Elias of Sessoin'], ['ozana-cure-hardy', 'Ozana le Cure Hardy'],
  ['harry-fise-lake', 'Harry le Fise Lake'], ['anguish-queen', 'Queen of Ireland'],
  ['darras', 'Darras'], ['sadok', 'Sadok'], ['amant', 'Amant'],
  ['uwaine-aventurous', 'Uwaine les Aventurous'], ['ebel', 'Ebel'],
  ['frol-out-isles', 'Frol of the Out Isles'], ['hemison', 'Hemison'],
  ['lambegus', 'Lambegus'], ['alice-beale-pilgrim', 'Alice la Beale Pilgrim'],
  ['helius', 'Helius'], ['hebes-renoumes', 'Hebes le Renoumes'], ['driant', 'Driant'],

  ['nacien-grail-hermit', 'Nacien the hermit'], ['carbonek-pelles-niece', 'The maiden at Carbonek'],
  ['carbonek-crowned-maimed-king', 'The wounded king at Carbonek'],
  ['brisen', 'Brisen'], ['bliant', 'Bliant'], ['colgrevance', 'Colgrevance'],
  ['galleron-galway', 'Galleron of Galway'], ['bromel-pleche', 'Bromel la Pleche'],
  ['goodewin', 'Goodewin'], ['bertelot-breuse-brother', 'Bertelot'],
  ['castor-pelles-nephew', 'Castor'], ['pridam-le-noire', 'Pridam le Noire'],
  ['bors-younger-tower-lady', 'The lady of the tower'],
  ['bors-elder-tower-claimant', 'The elder claimant'],
  ['bors-rescued-virgin-maiden', 'The maiden rescued by Bors'],
  ['bors-dream-explaining-abbot', 'The abbot who interprets Bors’s dream'],
  ['white-shield-guarding-white-knight', 'The guardian of the white shield'],
  ['white-hart-hermit-priest', 'The priest at the white hart’s chapel'],

  ['astamore', 'Astamore'], ['ladinas-forest-savage', 'Ladinas of the Forest Savage'],
  ['felelolie', 'Felelolie'], ['bellangere-beuse', 'Bellangere le Beuse'],
  ['urre-hungary-mother', 'Urre’s mother'], ['aliduk', 'Aliduk'],
  ['patrise', 'Patrise'], ['pinel-le-savage', 'Pinel le Savage'], ['king-northumberland', 'King of Northumberland'],
  ['menaduke', 'Menaduke'], ['selises-dolorous-tower', 'Selises'],
  ['westminster-queen-trial-constable', 'The constable at Westminster'],
  ['gingalin', 'Gingalin'], ['florence-gawaine-son', 'Florence'], ['lovel-gawaine-son', 'Lovel'],
  ['petipase-winchelsea', 'Petipase of Winchelsea'], ['melion-mountain', 'Melion of the Mountain'],
  ['gromore-somir-joure', 'Gromore Somir Joure'], ['curselaine', 'Curselaine'],
  ['baudwin-brittany', 'Baudwin of Brittany'], ['tirre-astolat', 'Tirre of Astolat'],
  ['meliagrance-prison-keeper-lady', 'The lady at Meliagaunce’s prison'],
  ['bishop-rochester-peace-envoy', 'Bishop of Rochester'],
  ['elaine-astolat-funeral-boatman', 'The boatman from Astolat'],
  ['windsor-bow-huntress', 'The huntress at Windsor'],

  ['meliot-logres', 'Meliot de Logres'], ['persant-inde', 'Persant of Inde'],
  ['kay-de-stranges', 'Kay de Stranges'],
  ['red-laundes-knight', 'The Red Knight of the Laundes'],
  ['la-cote-male-taile', 'La Cote Male Taile'],
  ['questing-beast', 'The strange beast'],
  ['constantine-cador-son', 'Constantine'],
  ['arthur-quest-remount', 'Arthur’s replacement horse'],
  ['arthur-hunt-remount-yeoman', 'The yeoman who brings Arthur’s horse'],

  ['green-knight-gareth', 'The Green Knight in Gareth’s quest'],
  ['red-white-tower-knight', 'The Red Knight of the White Tower'],
  ['gareth-dwarf', 'Gareth’s dwarf'], ['segwarides-wife', 'Segwarides’s wife'],
  ['herlews-guide-maiden', 'Herlews’s guide'], ['tor-pavilion-dwarf', 'The dwarf at the roadside pavilions'],
  ['wedding-brachet-claiming-lady', 'The lady who claims the brachet'],
  ['launcelot-turquine-distressed-maiden', 'The distressed maiden who meets Launcelot'],
  ['bleoberis-abduction-squire', 'The squire who reports Bleoberis’s departure'],
  ['bagdemagus-white-shield-message-squire', 'Bagdemagus’s squire'],
  ['raynold', 'Raynold'], ['pedivere', 'The knight in the valley'], ['frol-well-lady', 'The lady at Frol’s well'],
  ['lamorak-grieving-well-squire', 'The grieving squire at the well'],
  ['la-beale-regard-heiress', 'The heiress of La Beale Regard'],
  ['forest-galahad-knowing-recluse', 'The recluse who knows Galahad'],
  ['launcelot-cross-confession-hermit', 'The hermit who hears Launcelot’s confession'],
  ['alisander-malgrin-castle-maiden', 'The maiden at Malgrin’s castle'],
  ['howell-brittany', 'Howell of Brittany'], ['tristram-stepmother', 'Tristram’s stepmother'],

  ['dalan', 'Dalan'], ['eliot-harper', 'Eliot the harper'], ['berluse', 'Berluse'],
  ['malgrin', 'Malgrin'], ['helake', 'Helake'], ['chaleins-clarance', 'Chaleins'],
  ['corsabrin', 'Corsabrin'], ['bersules', 'Bersules'], ['hermind', 'Hermind'],
  ['trian-bridge-guardian', 'Trian'], ['boudwin-mark-brother', 'Boudwin'],
  ['harsouse-berbuse', 'Harsouse of Berbuse'], ['archade', 'Archade'],
  ['marsil-pomitain', 'Marsil of Pomitain'],
  ['epinegris-beloved-earl-daughter', 'The earl’s daughter'],
  ['goneries-dispossessed-maiden', 'The dispossessed maiden'],
  ['tristram-brother-grievance-castle-host', 'Tristram’s host at the castle'],
  ['tristram-correspondence-maiden', 'The maiden who carries Tristram’s messages'],
  ['bellangere-arundel-constable', 'Bellangere, constable of Arundel'],
  ['launcelot-peron-duel-servant', 'Launcelot’s servant at Peron'],
  ['mark-palamides-refreshment-varlet', 'The varlet who brings refreshment'],
  ['bandes-daughter', 'Bandes’s daughter'],
  ['mark-forged-papal-letter-clerk', 'The clerk who writes Mark’s letter'],
  ['hermance-quest-rival-knight', 'The rival knight in Hermance’s quest'],
  ['palamides-prisoner-message-friend', 'The friend who brings word to Palamides'],
  ['pal-duel-tristram-bedside-squire', 'Tristram’s bedside squire'],

  ['edward-orkney', 'Edward of Orkney'], ['helior-preuse', 'Helior le Preuse'],
  ['fergus', 'Fergus'], ['elias-gomeret', 'Elias of Gomeret'], ['cari-gomeret', 'Cari of Gomeret'],
  ['guy-camiliard', 'Guy of Camiliard'], ['garaunt-camiliard', 'Garaunt of Camiliard'],
  ['earl-pase', 'Earl of Pase'], ['hewgon', 'Hewgon'], ['sauseise', 'Sauseise'],
  ['ossaise-surluse', 'Ossaise'], ['dornar', 'Dornar'], ['cambines-duke', 'Duke of Cambines'],
  ['covered-shield-sleeping-strong-knight', 'The sleeping knight with the covered shield'],
  ['mark-dinadan-tor-informing-host', 'The host who tells Mark about Dinadan and Tor'],
  ['elias-tribute-combat-messenger', 'The messenger for Elias’s combat'],
  ['red-city-two-brothers-challenge-messenger', 'The messenger at the Red City'],
  ['galihodin-challenge-squire', 'The squire who brings Galihodin’s challenge'],
  ['galardoun-grieving-wife', 'Galardoun’s wife'],
  ['dinadan-unknown-friendly-road-challenger', 'The knight who challenges Dinadan on the road'],
  ['alisander-companion-mark-informant', 'Alisander’s companion'],
  ['alisander-varlet', 'Alisander’s varlet'],
  ['berrant-helm-taking-varlet', 'Berrant’s varlet'],
  ['pal-duel-helm-sergeant', 'The sergeant who brings the helm'],
  ['pal-duel-spear-sergeant', 'The sergeant who brings the spear'],
  ['pal-duel-sword-sergeant', 'The sergeant who brings the sword'],

  ['king-scots-lonazep', 'The King of Scots at Lonazep'],
  ['king-wales-lonazep-role', 'The King of Wales at Lonazep'],
  ['king-north-wales-lonazep', 'The King of North Wales'],
  ['scots-king-son-lonazep', 'The Scottish prince at Lonazep'],
  ['marhalt-ireland-father-of-marhaus-role', 'King Marhalt of Ireland'],
  ['sadok-orkney-edward-brother', 'Sadok of Orkney'],
  ['selises', 'Selises, the king’s nephew'],

  ['tristram-strong-knight-priory-good-man', 'The good man at the priory'],
  ['tristram-strong-knight-departure-widow-role', 'The widow at the priory'],
  ['mark-tristram-admission-informing-knight', 'The knight who brings word to Mark'],
  ['dagonet-mark-trick-old-host', 'The old host in Dagonet’s adventure'],
  ['palamides-affiliation-inquiring-squire', 'The squire who questions Palamides'],
  ['palamides-mother-refreshment-lady', 'The lady who brings Palamides refreshment'],
  ['dinadan-palamides-informing-deer-chaser', 'The deer hunter who brings news'],
  ['lamorak-red-shield-horse-handling-squire-role', 'The squire who handles Lamorak’s horse'],
  ['morgan-fifth-red-shield-guardian', 'The fifth guardian of the red shield'],
  ['morgan-custom-ending-unarmed-spokesman', 'The unarmed spokesman'],
  ['ganis-seven-defeated-reporter-role', 'The knight who reports the seven defeats'],

  ['galahalt-mountain-castle-host', 'Galahalt of the Mountain'],
  ['percivale-speaking-maiden', 'The maiden who speaks to Percivale'],
  ['percivale-speaking-maiden-priest', 'The priest with the maiden'],
  ['mark-secret-carlion-letter-varlet', 'The bearer of Mark’s secret letter'],
  ['argius-mark-kinsman', 'Argius'], ['mark-tristram-siege-summons-varlet', 'The bearer of Mark’s summons'],
  ['elias-battle-challenge-messenger', 'Elias’s messenger'],
  ['tristram-war-council-summoner', 'The summoner at Tristram’s council'],
  ['alisander-tournament-reporting-maiden', 'The maiden who reports the tournament'],
  ['gerine-le-grose', 'Gerine le Grose'], ['vains', 'Vains'], ['harvis-marches', 'Harvis of the Marches'],
  ['perin-montaine', 'Perin de la Montaine'], ['goneries', 'Goneries'],
  ['goneries-maiden-advising-varlet', 'The varlet who advises the maiden'],
  ['dinadan-identity-informer-surluse', 'The informant at Surluse'],
  ['semound-valiant', 'Semound the Valiant'], ['marsil-avenging-knight', 'The knight who avenges Marsil'],
  ['arrouse-earl', 'Earl Arrouse'], ['elis-noire', 'Elis le Noire'],
  ['lamorak-four-spear-challenge-varlet', 'The bearer of Lamorak’s challenge'],
  ['aristance', 'Aristance'], ['lambaile-earl', 'Earl Lambaile'],
  ['launcelot-seated-judge-substitute', 'The substitute judge'],
  ['tristram-prison-food-man', 'The man who brings food to Tristram'],
  ['tristram-prison-food-woman', 'The woman who brings food to Tristram'],
  ['bleoberis-well-shield-attendant', 'The attendant with Bleoberis’s shield'],
  ['bleoberis-well-spear-attendant', 'The attendant with Bleoberis’s spear'],
  ['lonazep-court-proclamation-varlet', 'The bearer of the Lonazep proclamation'],
  ['joyous-gard-dinadan-arrival-varlet', 'The varlet at Dinadan’s arrival'],
  ['joyous-gard-palamides-arrival-townsman', 'The townsman at Palamides’s arrival'],
  ['lonazep-horn-explaining-knight', 'The knight who explains the horn at Lonazep'],
  ['king-listinoise-lonazep', 'The King of Listinoise at Lonazep'],
  ['king-straight-marches', 'The King of the Straight Marches'],
  ['orkney-duke-son-second-day', 'The son of the Duke of Orkney'],
  ['palamides-disguise-armour-lender', 'The knight who lends Palamides armour'],
  ['kainus-strange', 'Kainus le Strange'],
  ['irish-king-palamides-courser-messenger', 'The messenger with the Irish king’s courser'],
  ['mourning-manor-praying-old-man', 'The old man at the mourning manor'],
  ['mourning-manor-palamides-recognizing-knight', 'The knight who recognizes Palamides'],
  ['tristram-accidental-thigh-arrow-archer', 'The archer who accidentally wounds Tristram'],

  ['meliagaunce-horse-killing-request-knight', 'The knight approached by Meliagaunce'],
  ['galahalt-second-day-next-fallen-knight', 'The knight unhorsed after Galahalt'],
  ['breuse-pomitain-tournament-role', 'Breuse at the Pomitain tournament'],
  ['arthur-uncle-duke-fifth-day', 'Arthur’s uncle at the tournament'],
  ['elise-son-fifth-day-role', 'The son of Elise'],
  ['uwaine-fifth-day-arthur-kin', 'Uwaine at the fifth day’s jousts'],
  ['gerin-surluse-fifth-day', 'Gerin at Surluse'], ['ulbawes-earl', 'Earl Ulbawes'],
  ['mark-warning-near-broken-neck-knight', 'The knight with the neck injury'],
  ['mark-warning-amputated-arm-knight', 'The knight who lost an arm'],
  ['mark-warning-spear-pierced-knight', 'The knight wounded by a spear'],
  ['mark-warning-broken-teeth-knight', 'The knight with broken teeth'],
  ['uwaine-lonazep-four-challengers', 'Uwaine among the four challengers'],
  ['king-northumberland-lonazep', 'The King of Northumberland at Lonazep'],
  ['palamides-third-day-second-fallen-knight', 'The second knight unhorsed by Palamides'],

  ['brian-des-isles', 'Brian des Isles'], ['nerovens-lile', 'Nerovens de Lile'],
  ['annowre', 'Annowre'], ['dinaunt-cornwall', 'Dinaunt of Cornwall'],
  ['plaine-force', 'Plaine de Force'], ['plaine-amours', 'Plaine de Amours'],
  ['tawleas-giant', 'Tawleas'], ['pellounes-persides-father', 'Pellounes'],
  ['briant-north-wales', 'Briant of North Wales'],
  ['palamides-tristram-grief-searching-maiden', 'The maiden who searches for Tristram'],
  ['morgan-ambush-warning-maiden', 'The maiden who warns of Morgan’s ambush'],
  ['hemison-aftermath-old-knight-host', 'The old knight who offers lodging'],
  ['maledisant-courier', 'Maledisant’s courier'],
  ['fergus-tristram-follower', 'Fergus, Tristram’s follower'],
  ['morgan-tristram-lure-maiden', 'The maiden who approaches Tristram for Morgan'],
  ['orgulous-first-guardian', 'The first guardian at Orgulous'],
  ['orgulous-second-guardian', 'The second guardian at Orgulous'],
  ['orgulous-escape-helping-lady', 'The lady who helps the escape from Orgulous'],
  ['adtherp-castle-grief-helping-lady', 'The lady at Adtherp Castle'],
  ['dinaunt-well-lady', 'The lady at Dinaunt’s well'],
  ['dinas-leaving-paramour', 'The lady who leaves Dinas'],
  ['dinas-paramour-rival-knight', 'Dinas’s rival'],
  ['breuse-five-day-captive-lady', 'The lady held by Breuse'],

  ["northgalis-king", "The King of Northgalis in Tristram’s adventure"],
  ["tristram-launcelot-marriage-letter-maiden", "The bearer of Launcelot’s letter to Tristram"],
  ["pendragon-first-la-cote-challenger", "The first challenger at Pendragon"],
  ["pendragon-launcelot-first-back-broken-knight", "The first knight Launcelot overthrows at Pendragon"],
  ["pendragon-launcelot-second-pierced-knight", "The second knight Launcelot overthrows at Pendragon"],
  ["nerovens-pendragon-inquiring-maiden", "The maiden who asks after Launcelot at Pendragon"],
  ["brian-des-isles-wife", "Brian des Isles’s wife"],
  ["pillounes", "Pillounes"],
  ["pellogris", "Pellogris"],
  ["pellandris", "Pellandris"],
  ["kehydius-caring-forester", "The forester who tends Kehydius"],
  ["annowre-first-attacker", "The first knight in Annowre’s ambush"],
  ["annowre-second-attacker", "The second knight in Annowre’s ambush"],
  ["mark-gingalin-summoning-squire", "The squire who summons Gingalin"],
  ["dagonet-second-fleeing-cornwall-squire", "The second fleeing Cornish squire"],
  ["andred-false-death-report-paramour", "The lady who carries Andred’s report"],
  ["tristram-sword-removing-hermit", "The hermit who removes Tristram’s sword"],
  ["tristram-recovery-garden-informing-squire", "The squire who brings news of Tristram"],
  ["two-knight-castle-priory-guide", "The guide to the priory"],
  ["tristram-dinadan-priory-good-man", "The good man who receives Tristram and Dinadan"],
  ["pellinore-priory-name-challenger", "The knight who asks Pellinore’s name"],
  ["breuse-pursued-bereaved-lady", "The bereaved lady pursued by Breuse"],
  ["pellounes-persides-return-messenger", "The messenger to Persides"],
  ["pellounes-thirteen-falls-reporting-squire", "The squire who reports the thirteen falls"],
  ["palamides-persides-challenge-squire", "The squire who carries the challenge to Persides"],
  ["launcelot-briant-challenge-squire", "The squire who carries the challenge to Briant"],
  ["hew-montaine", "Hew of the Mountain"],
  ["madok-montaine", "Madok of the Mountain"],
  ["palamides-launcelot-challenge-squire", "The squire who carries the challenge to Launcelot"],
  ["launcelot-pre-tournament-lodging-friend", "Launcelot’s friend at his lodging"],
  ["ireland-king-castle-maidens-role", "The King of Ireland at the Castle of Maidens"],
  ["black-shield-head-wounded-informant", "The wounded knight who reports the black shield"],
  ["bragwaine-palomides-investigating-squire", "The squire who investigates for Bragwaine"],
  ["persides-tournament-pavilion-squire", "The squire at Persides’s pavilion"],
  ["mordred-darras-visiting-messenger", "Mordred’s messenger to Darras"],
  ["darras-lucan-lodging-porter", "The porter at Darras’s lodging"],
  ["daname-darras-nephew", "Daname"],
  ["darras-sons-death-reporting-maiden", "The maiden who brings news of Darras’s sons"],
  ["darras-black-shield-informing-person", "The informant who identifies the black shield"],
  ["mark-uwaine-ambush-squire", "The squire in Mark’s ambush"],
  ["gaheris-morris-watching-squire", "The squire who watches with Gaheris"],
  ["darras-prison-life-assuring-maiden", "The maiden who reassures the prisoners"],
  ["darras-prison-illness-reporting-maiden", "The maiden who reports the illness"],
  ["dinadan-rescued-lady-uncle", "The rescued lady’s uncle"],
  ["hemison-return-helping-varlet", "The varlet who helps Hemison return"],
  ["scots-king-hard-rock-role", "The King of Scots at the Hard Rock"],
  ["ireland-king-hard-rock-role", "The King of Ireland at the Hard Rock"],
  ["morgan-hard-rock-warning-maiden", "The maiden who warns the party at the Hard Rock"],
  ["hervis-revel", "Hervis de Revel"],
  ["elaine-ban-wife", "Elaine, wife of King Ban"],
  ["denmark-invading-king", "The King of Denmark"],
  ["ireland-denmark-brother-king", "The King of Ireland allied with Denmark"],
  ["vale-invading-king", "The King of the Vale"],
  ["soleise-invading-king", "The King of Soleise"],
  ["longtains-invading-king", "The King of Longtains"],
  ["five-kings-unnamed-royal-brother-adviser", "The royal brother who advises the five kings"],
  ["humber-wounded-warning-knight", "The wounded knight who brings warning at the Humber"],
  ["five-kings-gawaine-victim", "The king Gawaine meets in battle"],
  ["pellinore-approach-messenger", "The messenger who reports Pellinore’s approach"],
  ["unqualified-north-wales-king-news", "The King of North Wales in the report"],
  ["king-of-lake", "The King of the Lake"],
  ["galagars", "Galagars"],
  ["bagdemagus-squire", "Bagdemagus’s squire at court"],
  ["morgan-damas-prison-agent", "Morgan’s agent at Damas’s prison"],
  ["morgan-excalibur-delivery-dwarf", "The dwarf who brings the sword"],
  ["accolon-manor-inviting-knight", "The knight who invites Accolon to the manor"],
  ["accolon-manor-inviting-lady", "The lady who invites Accolon to the manor"],
  ["ontzlake-duel-readiness-squire", "The squire who asks if Ontzlake is ready"],
  ["morgan-counterfeit-sword-maiden", "The maiden who brings the substitute sword"],
  ["morgan-uriens-warning-maiden", "The maiden who warns of danger to Uriens"],
  ["morgan-pursuit-informing-cowherd", "The cowherd who gives news in the pursuit"],
  ["manassen-captor", "The captor at the fountain"],
  ["morgan-mantle-delivery-maiden", "The maiden who brings Morgan’s mantle"],
  ["arroy-guide-sixty", "The eldest guide of Arroy"],
  ["arroy-guide-thirty", "The thirty-year-old guide of Arroy"],
  ["arroy-guide-fifteen", "The youngest guide of Arroy"],
  ["gawaine-arroy-old-host", "Gawaine’s old host in Arroy"],
  ["arroy-lady-choice-knight", "The knight who presents the choice in Arroy"],
  ["arroy-lady-choice-dwarf", "The dwarf at the choice in Arroy"],
  ["arroy-lady-choice-woman", "The lady at the choice in Arroy"],
  ["carados-gawaine-host", "Carados, Gawaine’s host"],
  ["gawaine-guide-new-escort", "The knight who escorts Gawaine’s guide"],
  ["pelleas-sorrowful-foot-retainer", "The sorrowful man on foot in Pelleas’s company"],
  ["south-marches-guiding-householder", "The householder who guides the party in the South Marches"],
  ["south-marches-castle-porter", "The porter at the South Marches castle"],
  ["fergus-giant-guiding-man", "The man who guides Fergus"],
  ["taulurd", "Taulurd"],
  ["osanna", "Osanna"],
  ["felot-listinoise", "Felot of Listinoise"],
  ["arthur-cousins-return-search-messenger", "The messenger in the search for Arthur’s cousins"],
  ['turquine-ford-directing-forester', 'The forester who directs Launcelot to the ford'],
  ['northgalis-queen', 'The Queen of Northgalis in Launcelot’s captivity'],
  ['eastland-queen', 'The Queen of Eastland'], ['out-isles-queen', 'The Queen of the Out Isles'],
  ['chariot-supper-helping-maiden', 'The maiden who brings supper to Launcelot'],
  ['belleus', 'Belleus'], ['belleus-lady', 'Belleus’s lady'],
  ['turquine-key-keeping-porter', 'The keeper of Turquine’s keys'],
  ['turquine-venison-delivering-forester', 'The forester who delivers venison'],
  ['peris-forest-savage', 'The knight on the highway'], ['peris-page', 'The highway knight’s page'],
  ['tintagil-chief-bridge-porter', 'The porter at Tintagil’s bridge'],
  ['tintagil-second-giant', 'The second giant at Tintagil'],
  ['tintagil-first-giant', 'The first giant at Tintagil'],
  ['launcelot-kay-old-gentlewoman-host', 'The gentlewoman who lodges Launcelot and Kay'],
  ['gaunter', 'Gaunter'], ['gilmere', 'Gilmere'],
  ['uwaine-sixth-book-oak-knight', 'Uwaine at the oak'],
  ['gilbert-wife', 'Gilbert’s wife'], ['meliot-sister', 'Meliot’s sister'],
  ['hellawes', 'Hellawes'], ['phelot-wife', 'Phelot’s wife'],
  ['phelot', 'Phelot'], ['pedivere-wife', 'The woman pursued in the valley'],

  ["carados-dolorous-tower", "Carados of the Dolorous Tower"],
  ["elizabeth-tristram-mother", "Elizabeth"],
  ["meliodas-capturing-enchantress", "The enchantress who captures Meliodas"],
  ["elizabeth-birth-helping-gentlewoman", "The gentlewoman who helps Elizabeth"],
  ["mark-marhaus-challenge-messenger", "The bearer of Marhaus’s challenge"],
  ["tristram-wise-healing-adviser", "The adviser on Tristram’s wound"],
  ["gumret-petit", "Gumret le Petit"],
  ["scots-king-irish-tournament", "The King of Scots at the Irish tournament"],
  ["launcelot-seeking-irish-tournament-maiden", "The maiden seeking Launcelot"],
  ["segwarides-wife-dwarf-messenger", "The dwarf who brings word from Segwarides’s wife"],
  ["segwarides-house-return-warning-messenger", "The messenger who warns of the return"],
  ["segwarides-wife-rebuking-court-lady", "The court lady who rebukes Segwarides’s wife"],
  ["segwarides-defeat-reporting-squire", "The squire who reports Segwarides’s defeat"],
  ["morganor", "Morganor"],
  ["scots-king-anguish-trial", "The King of Scots at Anguish’s trial"],
  ["launcelot-child-bearing-messenger-lady", "The lady who brings the child to Launcelot"],
  ["launcelot-entrusted-child", "The child entrusted to Launcelot"],
  ["pluere-prison-visiting-knight", "The knight who visits the prison at Pluere"],
  ["pluere-prison-visiting-lady", "The lady who visits the prison at Pluere"],
  ["breunor-pluere", "Breunor of Pluere"],
  ["breunor-pluere-wife", "Breunor of Pluere’s wife"],
  ["pluere-parents-death-reporting-knight", "The knight who reports the parents’ deaths"],
  ["carados-rescue-duel-squire", "The squire at the duel with Carados"],
  ["adtherp", "Adtherp"],
  ["lambegus-caring-forester", "The forester who tends Lambegus"],
  ["tristram-forest-withdrawal-man-role", "The man who meets Tristram in the forest"],
  ["tristram-mark-forest-second-brother", "The second brother in the forest"],
  ["morgan-fidelity-horn-bearer", "The bearer of Morgan’s horn"],
  ["sentraille-lushon", "Sentraille of Lushon"],
  ["bragwaine-cousin-healing-message-lady", "The lady with news of the healing"],
  ["grip", "Grip"],
  ["suppinabiles", "Suppinabiles"],
  ["sagwarides-servage-well-maiden", "The maiden at the well in Servage"],
  ["servage-cornish-hostess", "The Cornish hostess in Servage"],
  ["nabon-noire", "Nabon le Noire"],
  ["servage-lamorak-hermit", "The hermit who tends Lamorak"],
  ["gawaine-frol-lady-squire", "The squire with Frol’s lady"],
  ["belliance-orgulus", "Belliance of Orgulus"],
  ['salisbury-adder-bitten-knight', 'The knight bitten by an adder'],
  ['arthur-barge-waste-lands-queen', 'The Queen of the Waste Lands'],
  ['brasias', 'Brasias'], ['king-scots', 'The King of Scots in the later tournaments'],
  ['winchester-launcelot-rich-burgess-host', 'The burgess who lodges Launcelot at Winchester'],
  ['baudwin-hermitage-child', 'The child at Baudwin’s hermitage'],
  ['gawaine-winchester-search-squire', 'The squire who searches with Gawaine'],
  ['elaine-astolat-confessor', 'Elaine of Astolat’s confessor'],
  ['westminster-royal-barge-watcher', 'The watcher sent to the barge'],
  ['elaine-letter-reading-clerk', 'The clerk who reads Elaine’s letter'],
  ['candlemas-wounded-welsh-shield-lender', 'The Welsh knight who lends his shield'],

  ["morganore", "Morganore"],
  ["clegis", "Clegis"],
  ["helin-blank-bors-son", "Helin le Blank"],
  ["guenever-chamber-ring-messenger-child", "The child who carries Guenever’s ring"],
  ["meliagrance-first-wood-carter", "The first wood carter"],
  ["meliagrance-surviving-wood-carter", "The carter who takes Launcelot aboard"],
  ["urre-family-horse-keeping-page", "The page who keeps the horses"],
  ["king-carados-scotland", "King Carados of Scotland"],
  ["earl-aristause", "Earl Aristause"],
  ["cardok", "Cardok"],
  ["gromere-grummor-son", "Gromere"],
  ["crosselm", "Crosselm"],
  ["servause-le-breuse", "Servause le Breuse"],
  ["cloddrus", "Cloddrus"],
  ["hectimere", "Hectimere"],
  ["edward-carnarvon", "Edward of Carnarvon"],
  ["brian-listinoise", "Brian of Listinoise"],
  ["guyart-petite", "Guyart le Petite"],
  ["bellangere-orgulous", "Bellangere of Orgulous"],
  ["arrok-grevaunt", "Arrok de Grevaunt"],
  ["degrane-saunce-velany", "Degrane Saunce Velany"],
  ["lamiel-cardiff", "Lamiel of Cardiff"],
  ["bohart-cure-hardy", "Bohart le Cure Hardy"],
  ["hervise-forest-savage", "Hervise of the Forest Savage"],
  ['sadok-urre-unqualified-roster', 'Sadok in Urre’s roster'],
  ['dinas-urre-unqualified-roster', 'The second Dinas in Urre’s roster'],
  ['hebes-urre-unqualified-roster', 'Hebes in Urre’s final roster'],

  ['clegis-of-sadok-roster-role', 'Clegis in Launcelot’s company'],
  ['dinas-final-party-unqualified', 'Dinas in Launcelot’s company'],
  ['guenever-execution-confessor', 'The priest who hears Guenever’s confession'],
  ['launcelot-queen-execution-spy', 'The watcher who brings news to Launcelot'],
  ['gawaine-brothers-death-report-messenger', 'The messenger who tells Gawaine about his brothers'],
  ['pope-joyous-gard-peace-command', 'The Pope'],
  ['sadok-final-exile-role', 'Sadok in Launcelot’s exile company'],
  ['benwick-peace-envoy-maiden', 'The maiden who carries the offer of peace'],
  ['benwick-peace-envoy-dwarf', 'The dwarf who accompanies the peace envoy'],

  ["galahad-conception-prophesying-hermit", "The hermit who speaks of the vacant seat"],
  ["corbin-scalding-tower-rescued-lady", "The lady rescued from the tower at Corbin"],
  ["pelles-golden-vessel-bearer", "The maiden who bears the vessel"],
  ["brisen-false-guenever-ring-messenger", "The bearer of the ring from Brisen"],
  ["bors-corbin-confessor", "Bors’s confessor at Corbin"],
  ["corbin-bors-resting-door-knight", "The knight at the door at Corbin"],
  ["pedivere-straight-marches", "Pedivere of the Straight Marches"],
  ["guenever-genuine-night-summons-woman", "The woman who brings Guenever’s summons"],
  ["melion-tartare", "Melion le Tartare"],
  ["uwaine-eleventh-book-search-role", "Uwaine in the search for Launcelot"],
  ["pellinore-wife-percivale-mother", "Percivale’s mother"],
  ["pellinore-widow-spending-squire", "The squire of Pellinore’s widow"],
  ["squire-murder-reporting-good-man", "The good man who reports the squire’s death"],
  ["goodewin-porter", "Goodewin’s porter"],
  ["aglavale-cardican-secret-departure-squire", "Aglavale’s squire at Cardican"],
  ["persides", "Persides in the Corbin adventures"],
  ["persides-captor-bridge-guardian", "The guardian of the stone bridge"],
  ["persides-coercive-castle-lady", "The lady of the castle by the stone bridge"],
  ["forest-grail-healing-maiden", "The maiden who brings healing in the forest"],
  ["bliant-pavilion-dwarf", "The dwarf at the woodland pavilion"],
  ["bliant-pavilion-lady", "The lady at the woodland pavilion"],
  ["selivant", "Selivant"],
  ["castle-blank-tethered-horse-hunter", "The hunter with the tethered horse"],
  ["boar-wound-treating-hermit", "The hermit who tends the boar wound"],
  ["launcelot-boar-cart-helping-knight", "The knight who helps with the cart"],
  ["elaine-launcelot-garden-finding-maiden", "The maiden who finds Launcelot in the garden"],
  ["corbin-grail-uncovering-holy-man", "The holy man who uncovers the vessel"],
  ["joyous-isle-challenge-dwarf", "The dwarf at the Joyous Isle challenge"],
  ["joyous-isle-sparrowhawk-lady", "The lady with the sparrowhawk"],
  ["joyous-isle-joust-gate-porter", "The porter at the Joyous Isle lists"],
  ["brandegore-bors-child-maternal-king", "King Brandegore"],
  ["palamides-unarmoured-encounter-wounded-knight", "The wounded knight in Palamides’s encounter"],
  ["suffragan-carlisle-palamides-baptizer", "The suffragan who baptizes Palamides"],
  ["pelles-galahad-knighting-messenger", "The messenger who asks for Galahad’s knighting"],
  ["launcelot-galahad-knighting-departure-squire", "The squire who leaves with Launcelot"],
  ["galahad-abbey-gate-opening-squire", "The squire who opens the abbey gate"],
  ["floating-sword-stone-reporting-squire", "The squire who reports the floating stone"],
  ["galahad-white-clad-old-guide", "The old guide in white"],
  ["nacien-grail-message-lady", "The lady on the white palfrey"],
  ["guenever-galahad-lineage-questioning-lady", "The lady who asks about Galahad’s lineage"],
  ["nacien-religiously-clad-old-knight-messenger", "The old knight in religious clothing"],
  ["vagon-castle-lord", "The lord of Vagon"],
  ["uwaine-white-abbey-role", "Uwaine at the White Abbey"],
  ["white-abbey-red-cross-shield-monk", "The monk who tells of the shield"],
  ["white-abbey-noisy-tomb-guiding-monk", "The monk who guides Galahad to the tomb"],
  ["white-abbey-tomb-explaining-good-man", "The good man who explains the tomb"],
  ["melias-crown-claiming-knight", "The knight who claims the crown"],
  ["melias-second-leaf-ambusher", "The second knight who ambushes Melias"],
  ["melias-communion-minister", "The minister who brings Melias communion"],
  ["melias-old-knight-monk-healer", "The old knight who tends Melias"],
  ["grail-castle-maidens-road-old-man", "The old man on the road to the Castle of Maidens"],
  ["grail-castle-defenders-message-squire", "The squire who speaks for the castle defenders"],
  ["grail-castle-first-fallen-brother", "The first brother to fall at the Castle of Maidens"],
  ["grail-castle-religious-key-bearer", "The religious man who brings the keys"],
  ["grail-castle-custom-restoration-advising-woman", "The woman who advises Galahad about the castle’s custom"],
  ["grail-castle-lianour-history-priest", "The priest who recounts Lianour’s history"],
  ["lianour-surviving-younger-daughter", "Lianour’s younger daughter"],
  ["grail-castle-seven-brothers-death-messenger", "The messenger who reports the brothers’ deaths"],
  ["melias-abbey-gawaine-rebuking-monk", "The monk who rebukes Gawaine"],
  ["uwaine-les-avoutres-grail-return-role", "Uwaine les Avoutres"],
  ["gawaine-postmaidens-confession-hermit", "The hermit who hears Gawaine’s confession"],
  ["grail-cross-sick-litter-knight", "The sick knight at the cross"],
  ["grail-cross-healed-knight-squire", "The healed knight’s squire"],
  ['evelake-monastery-mass-priest', 'The priest at the fortified monastery'],
  ['evelake', 'Evelake'], ['evelake-history-explaining-brother', 'The brother at the fortified monastery'],
  ['percivale-black-steed-yeoman', 'The yeoman at the encounter with the black horse'],
  ['percivale-black-steed-owner-or-taker-role', 'The knight who takes the black horse'],
  ['percivale-midnight-horse-offering-woman', 'The woman who offers Percivale a horse'],
  ['percivale-white-ship-priestlike-visitor', 'The visitor from the white ship'],
  ['percivale-black-ship-disinherited-lady', 'The lady from the black ship'],
  ['percivale-temptation-pavilion-gentlewoman', 'The gentlewoman at Percivale’s pavilion'],
  ['dead-hermit-chapel-living-good-man', 'The good man at the chapel'],
  ['launcelot-further-revelation-white-palfrey-woman', 'The woman on the white palfrey'],
  ['launcelot-ancestral-vision-explaining-hermit', 'The hermit who explains Launcelot’s vision'],
  ['launcelot-tournament-explaining-recluse', 'The recluse who explains the tournament'],
  ['launcelot-black-river-rider', 'The rider at the river'],

  ["nacien-direction-hackney-squire", "The squire who gives directions to Nacien"],
  ["gawaine-ector-forester-host", "The forester who lodges Gawaine and Ector"],
  ["bors-grail-confession-hermit", "The hermit who hears Bors’s confession"],
  ["bors-tower-water-serving-squire", "The squire who brings water at the tower"],
  ["bors-tower-challenge-announcing-squire", "The squire who announces the tower challenge"],
  ["bors-known-second-hostess", "Bors’s second hostess"],
  ["bors-maiden-abductor-cousin", "The cousin who carries off the maiden"],
  ["bors-dream-explaining-abbey-guide", "The guide at the abbey"],
  ["bors-old-lady-overnight-hostess", "The old lady who lodges Bors"],
  ["bors-lionel-tournament-yeoman", "The yeoman who brings word of the tournament"],
  ["bors-lionel-intervening-old-hermit", "The old hermit who intervenes between the brothers"],
  ["gawaine-tournament-head-wound-leech", "The healer who treats Gawaine"],
  ["ulfin-galahad-hermit", "Ulfin"],
  ["percivale-sister-waterside-castle-lady", "The lady at the waterside castle"],
  ["carteloise-hostile-squire", "The hostile squire at Carteloise"],
  ["carteloise-warning-gentlewoman", "The gentlewoman who gives warning at Carteloise"],
  ["carteloise-hernox-priest", "The priest who tells Hernox’s story"],
  ["earl-hernox", "Earl Hernox"],
  ["blood-dish-castle-first-armed-knight", "The first armed knight at the castle"],
  ["blood-dish-castle-truce-knight", "The knight who negotiates the truce"],
  ["blood-dish-castle-sick-lady", "The sick lady at the castle"],
  ["blood-dish-castle-bloodletter", "The attendant who draws the blood"],
  ["blood-dish-storm-wounded-fugitive", "The wounded fugitive in the storm"],
  ["blood-dish-storm-pursuing-knight", "The knight in pursuit in the storm"],
  ["blood-dish-storm-pursuing-dwarf", "The dwarf in pursuit in the storm"],
  ["galahad-white-horse-delivery-knight", "The knight who brings the white horse"],
  ["launcelot-grail-postern-dwarf", "The dwarf at the postern"],
  ["carbonek-launcelot-life-assuring-old-man", "The old man who says Launcelot is alive"],
  ["carbonek-launcelot-linen-shirt-gentlewoman", "The gentlewoman who brings Launcelot a shirt"],
  ["claudine-claudas-son", "Claudine"],
  ["sarras-healed-table-helper", "The man who helps carry the table at Sarras"],
  ["estorause", "King Estorause"],
  ['nero', 'King Nero'], ['rience-invasion-eyewitness-knight', 'The knight who reports Rience’s invasion'],
  ['balin-squire', 'Balin’s squire'], ['camelot-lanceor-mourning-dwarf', 'The dwarf who mourns Lanceor'],
  ['lot-nero-defeat-messenger', 'The messenger who brings Lot news of Nero'],
  ['lot-fresh-attack-adviser', 'Lot’s adviser before the next attack'],
  ['perin-mountbeliard', 'Perin of Mountbeliard'], ['perin-burying-hermit', 'The hermit who buries Perin'],
  ['balin-garlon-victim-host', 'Balin’s host'],
  ['balin-host-wounded-son', 'The host’s wounded son'],
  ['pellam-feast-garlon-identifying-knight', 'The knight who points out Garlon'],
  ['hermel-daughter', 'Hermel’s daughter'], ['hermel-daughter-garden-lover', 'The man in the garden'],
  ['balin-island-warning-old-man', 'The old man who warns Balin'],
  ['balin-island-chief-lady', 'The chief lady on the island'],
  ['balin-island-shield-lender', 'The knight who lends Balin a shield'],
  ['balin-island-warning-maiden', 'The maiden who warns Balin on the island'],
  ['balin-balan-last-rites-priest', 'The priest who attends Balin and Balan'],
  ['balin-sword-testing-knight', 'The knight who tries Balin’s sword'],

  ['canterbury-table-blessing-bishop', 'The bishop who blesses the seats'],
  ['tor-mother', 'Tor’s mother'], ['wedding-brachet-taking-knight', 'The knight who takes the brachet'],
  ['wedding-lady-abductor', 'The knight who carries off the lady'],
  ['brian-forest', 'Brian of the Forest'], ['allardin-isles', 'Allardin of the Isles'],
  ['gawaine-castle-arm-wounding-archer', 'The archer who wounds Gawaine'],
  ['gawaine-interceding-lady-spokeswoman', 'The lady who intercedes for Gawaine'],
  ['tor-first-pavilion-knight', 'The first knight at Tor’s pavilion'],
  ['tor-second-pavilion-knight', 'The second knight at Tor’s pavilion'],
  ['felot-langduk', 'Felot of Langduk'], ['tor-priory-brachet-keeping-lady', 'The lady who keeps the brachet'],
  ['tor-priory-road-hermit', 'The hermit on Tor’s road'], ['abelleus-vengeance-lady', 'The lady who seeks vengeance on Abelleus'],
  ['abelleus-vengeance-lady-husband', 'The husband of the lady who seeks vengeance'],
  ['pellinore-well-maiden', 'The maiden at Pellinore’s well'],
  ['pellinore-well-wounded-knight', 'The wounded knight at Pellinore’s well'],
  ['pellinore-valley-labourer', 'The labourer in the valley'], ['hontzlake', 'Hontzlake'],
  ['pellinore-rescued-lady-cousin', 'The rescued lady’s cousin'],
  ['arthur-court-spy-northbound', 'The spy riding north from Arthur’s court'],
  ['arthur-poison-plot-courier', 'The courier in the plot against Arthur'],
  ['pellinore-well-burying-hermit', 'The hermit who buries the pair at the well'],

  ["lucius-embassy-appointed-lodging-escort", "The escort appointed for Lucius’s embassy"],
  ["anguish-scotland", "Anguish of Scotland"],
  ["little-britain-roman-war-king", "The King of Little Britain"],
  ["lord-west-wales-roman-war", "The lord of West Wales"],
  ["uwaine-roman-war-pledger", "Uwaine in the Roman campaign"],
  ["ider-roman-war-pledger", "Ider"],
  ["arthur-roman-embassy-treasurer", "Arthur’s treasurer"],
  ["lucius-envoy-warning-senator", "The senator who warns the envoy"],
  ["arthur-ship-dream-philosopher", "The philosopher who interprets Arthur’s dream"],
  ["saint-michael-giant-reporting-husbandman", "The husbandman who reports the giant"],
  ["saint-michael-duchess-mourning-widow", "The widow who mourns the duchess"],
  ["saint-michael-giant", "The giant at Saint Michael’s Mount"],
  ["france-marshal-roman-war-messenger", "The marshal of France"],
  ["france-marshal-companion-messenger", "The marshal’s companion"],
  ["gainus", "Gainus"],
  ["galapas", "Galapas"],
  ["feldenak", "Feldenak"],
  ["berel", "Berel"],
  ["idrus-roman-rescuer", "Idrus"],
  ["bors-unnamed-roman-captor", "The Roman knight who takes Bors"],
  ["gawaine-succour-messenger", "The messenger who calls for aid"],
  ["roman-convoy-battle-surviving-senator", "The surviving Roman senator"],
  ["leomie", "Leomie"],
  ["marrok", "Marrok"],
  ["rome-potestate", "The Potestate of Rome"],
  ["florence-roman-forager", "Florence in the Roman campaign"],
  ["wisshard", "Wisshard"],
  ["cleremond", "Cleremond"],
  ["cardiff-foraging-captain", "The captain from Cardiff"],
  ["priamus-page", "Priamus’s page"],
  ["floridas", "Floridas"],
  ["ferant-spain", "Ferant of Spain"],
  ["ethelwold", "Ethelwold"],
  ["duke-dutchmen", "The Duke of the Dutchmen"],
  ["jubance", "Jubance"],
  ["gherard-wales", "Gherard of Wales"],
  ["marquis-moises-land", "The Marquis of Moises Land"],
  ["chestelaine-gawaine-ward", "Chestelaine"],
  ["unnamed-tuscan-city-duchess", "The duchess of the Tuscan city"],
  ["clarisin-countess", "Countess Clarisin"],
  ["unnamed-tuscan-duke-eldest-son", "The Tuscan duke’s eldest son"],
  ["unnamed-tuscan-city-duke", "The duke of the Tuscan city"],
  ["floris-roman-outrider", "Floris"],
  ["urbino-appointed-british-captain", "The captain appointed at Urbino"],
  ["arthur-coronating-pope", "The Pope who crowns Arthur"],
  ["agwisance-ireland", "King Agwisance of Ireland"],
  ["gareth-feast-adventure-announcing-squire", "The squire who announces the adventure"],
  ["gareth-equipment-arrival-informant", "The man who tells Gareth his equipment has arrived"],
  ["gareth-thieves-victim-servant", "The servant who reports the thieves"],
  ["gareth-six-thieves-rescued-host", "The host rescued from six thieves"],
  ["percard", "Percard"],
  ["persant-challenge-messenger", "The bearer of Persant’s challenge"],
  ["persant-daughter", "Persant’s daughter"],
  ["red-laundes-helm-arming-earl", "The earl who arms the Red Knight"],
  ["gareth-siege-duel-page-role", "The page who attends Gareth"],
  ["red-laundes-siege-duel-page", "The Red Knight’s page"],
  ["gareth-poor-night-host", "The poor man who lodges Gareth"],
  ["gringamore-informing-countryman", "The countryman who names Gringamore"],
  ["gringamore-wife", "Gringamore’s wife"],
  ["linet-restored-night-knight", "The armed intruder at Gringamore’s castle"],
  ["persant-praising-brother-role", "Persant’s brother who praises Gareth"],
  ["arthur-liones-summoning-messenger", "The bearer of Arthur’s summons to Liones"],
  ["malegrine", "Malegrine"],
  ["grummore-grummursum", "Grummore Grummursum"],
  ["arnold-cornwall", "Arnold of Cornwall"],
  ["gauter-cornwall", "Gauter of Cornwall"],
  ["galahault", "Galahault"],
  ["godelake", "Godelake"],
  ["persant-secrecy-brother-role", "Persant’s brother at the private exchange"],
  ["persant-supporting-brother-role", "Persant’s brother who offers support"],
  ["gareth-identifying-herald", "The herald who reads Gareth’s name"],
  ["rowse-castle-porter", "The porter at Rowse Castle"],
  ["duchess-de-la-rowse", "The Duchess de la Rowse"],
  ["bendelaine", "Bendelaine"],
  ["brown-knight-widows-page", "The page with the widows"],
  ["duke-de-la-rowse", "The Duke de la Rowse"],
  ["canterbury-gareth-wedding-bishop", "The bishop at Gareth’s wedding"],
  ["laurel", "Laurel"],
  ["elaine-garlot", "Elaine of Garlot"],
  ["arthur-christening-holy-man", "The holy man who christens Arthur"],
  ["ector-foster-wife", "Ector’s wife"],
  ["arthur-knighting-best-man", "The knight chosen to knight Arthur"],
  ["lionses", "Lionses"],
  ["ladinas-france", "Ladinas of France"],
  ["pinel-early", "Pinel in the early campaign"],
  ["melot-roche", "Melot de la Roche"],
  ["gwiniart-bloi", "Gwiniart de Bloi"],
  ["clariance-forest", "Clariance of the Forest"],
  ["lardans", "Lardans"],
  ["bloias-flandres", "Bloias of Flandres"],
  ["gwinas", "Gwinas"],
  ["briant-early", "Briant in the early campaign"],
  ["bellias-flanders", "Bellias of Flanders"],
  ["mariet-roche", "Mariet de la Roche"],
  ["guinas-bloi", "Guinas de Bloi"],
  ["briant-forest", "Briant of the Forest"],
  ["bellaus", "Bellaus"],
  ["morians-castle-maidens", "Morians of the Castle of Maidens"],
  ["flannedrius-castle-ladies", "Flannedrius of the Castle of Ladies"],
  ["annecians", "Annecians"],
  ["ladinas-rouse", "Ladinas de la Rouse"],
  ["emerause", "Emerause"],
  ["caulas", "Caulas"],
  ["graciens-castlein", "Graciens Castelain"],
  ["blois-case", "Blois de la Case"],
  ["colgrevaunce-gore", "Colgrevaunce of Gore"],
  ["bleise", "Bleise"],
  ["lionors", "Lionors"],
  ["antemes", "Antemes"],
  ["gratian", "Gratian"],
  ["sorhaute-wandesborow-messenger", "The messenger from Wandesborow"],
  ["arthur-second-hunt-horse-carrier", "The man who fetches Arthur’s second horse"],
  ["miles-squire", "Miles’s squire"],
  ["arthur-private-chamberlain", "Arthur’s chamberlain"],
  ["pellinore-pavilion-squire", "The squire at Pellinore’s pavilion"],
  ["arthur-first-healing-hermit", "The hermit who first tends Arthur"],
  ["rience-beard-demand-messenger", "Rience’s messenger"],
  ["naram", "Naram"],
  ["mordred-shore-fosterer", "The man who finds Mordred on the shore"],
])
world.characters = [...principalCast].map(([key, name]) => ({
  ...stamp, id: characterId(key), name, aliases: [], nameChanges: [], aliasesFrom: [],
  description: '', portraitImageId: null, tags: [], isAlive: true, color: '#75623e', birthDate: null,
}))

const gareth = world.characters.find(character => character.id === characterId('gareth'))
gareth.nameChanges = [
  {eventId: 'morte-book-7-chapter-1-source-2', name: 'The young petitioner'},
  {eventId: 'morte-book-7-chapter-1-source-5', name: 'Beaumains'},
  {eventId: 'morte-book-7-chapter-5-source-2', name: 'Gareth'},
]

const hebes = world.characters.find(character => character.id === characterId('hebes-renoumes'))
hebes.nameChanges = [
  {eventId: 'morte-book-8-chapter-5-source-3', name: 'The messenger from Faramon’s daughter'},
  {eventId: 'morte-book-8-chapter-9-source-8', name: 'Hebes le Renoumes'},
]

const aries = world.characters.find(character => character.id === characterId('aries'))
aries.nameChanges = [
  {eventId: 'morte-book-3-chapter-3-source', name: 'The petitioner'},
  {eventId: 'morte-book-3-chapter-3-source-3', name: 'Aries the cowherd'},
]

const tor = world.characters.find(character => character.id === characterId('tor'))
tor.nameChanges = [
  {eventId: 'morte-book-3-chapter-3-source', name: 'The young rider'},
  {eventId: 'morte-book-3-chapter-3-source-5', name: 'Tor'},
]

const ablamar = world.characters.find(character => character.id === characterId('ablamar'))
ablamar.nameChanges = [
  {eventId: 'morte-book-3-chapter-7-source-3', name: 'The knight of the hart'},
  {eventId: 'morte-book-3-chapter-7-source-14', name: 'Ablamar of the Marsh'},
]

const bliant = world.characters.find(character => character.id === characterId('bliant'))
bliant.nameChanges = [
  {eventId: 'morte-book-12-chapter-1-source-5', name: 'The knight of the woodland pavilion'},
  {eventId: 'morte-book-12-chapter-1-source-11', name: 'Bliant'},
]

const corbinPersides = world.characters.find(character => character.id === characterId('persides'))
corbinPersides.nameChanges = [
  {eventId: 'morte-book-11-chapter-12-source-3', name: 'The chained knight at the bridge'},
  {eventId: 'morte-book-11-chapter-12-source-4', name: 'Persides'},
]

const belleus = world.characters.find(character => character.id === characterId('belleus'))
belleus.nameChanges = [
  {eventId: 'morte-book-6-chapter-5-source', name: 'The knight of the red pavilion'},
  {eventId: 'morte-book-6-chapter-5-source-6', name: 'Belleus'},
]

const evelake = world.characters.find(character => character.id === characterId('evelake'))
const evelakeNamedByBrother = 'morte-book-14-chapter-3-source-6'
const mordrainsNamedAtAbbey = 'morte-book-17-chapter-18-source'
evelake.nameChanges = [
  {eventId: 'morte-book-14-chapter-3-source-3', name: 'The figure in the enclosed bed'},
  {eventId: 'morte-book-14-chapter-3-source-4', name: 'The wounded king at the monastery'},
  {eventId: evelakeNamedByBrother, name: 'Evelake'},
  {eventId: mordrainsNamedAtAbbey, name: 'Mordrains'},
]

const persantNamesBrothers = 'morte-book-7-chapter-12-source-5'
const persantBrotherDisclosures = [
  ['percard', 'morte-book-7-chapter-7-source', 'The Black Knight', 'Percard', 'his name was Sir Percard'],
  ['green-knight-gareth', 'morte-book-7-chapter-8-source', 'The Green Knight', 'Pertolepe', 'his name was Sir Pertolepe'],
  ['red-white-tower-knight', 'morte-book-7-chapter-10-source', 'The Red Knight of the White Tower', 'Perimones',
    'my brother the red knight, Sir Perimones'],
]
for (const [identity, firstEvent, title, name] of persantBrotherDisclosures) {
  const character = world.characters.find(row => row.id === characterId(identity))
  character.nameChanges = [
    {eventId: firstEvent, name: title},
    {eventId: persantNamesBrothers, name},
  ]
}

const morganore = world.characters.find(character => character.id === characterId('morganore'))
morganore.nameChanges = [
  {eventId: 'morte-book-1-chapter-14-source-24', name: 'Morganore'},
  {eventId: 'morte-book-1-chapter-16-source-3', name: 'King Morganore'},
  {eventId: 'morte-book-19-chapter-11-source-9', name: 'Morganore'},
]

for (const [identity, entryEvent, entryName, revealEvent, revealedName] of [
  ['arthur-barge-waste-lands-queen', 'morte-book-21-chapter-5-source-9', 'A queen aboard the barge',
    'morte-book-21-chapter-6-source-6', 'The Queen of the Waste Lands'],
  ['garnish', 'morte-book-2-chapter-16-source-7', 'The knight by the tower',
    'morte-book-2-chapter-16-source-10', 'Garnish of the Mount'],
  ['garlon', 'morte-book-2-chapter-12-source-7', 'The unseen attacker',
    'morte-book-2-chapter-13-source-3', 'Garlon'],
  ['perin-mountbeliard', 'morte-book-2-chapter-13-source', 'The hunter in the forest',
    'morte-book-2-chapter-13-source-3', 'Perin of Mountbeliard'],
  ['allardin-isles', 'morte-book-3-chapter-6-source-8', 'The knight on the far bank',
    'morte-book-3-chapter-6-source-12', 'Allardin of the Isles'],
  ['sorlouse-forest', 'morte-book-3-chapter-6-source-2', 'The elder knight of the forest',
    'morte-book-3-chapter-6-source-5', 'Sorlouse of the Forest'],
  ['brian-forest', 'morte-book-3-chapter-6-source-2', 'The younger knight of the forest',
    'morte-book-3-chapter-6-source-5', 'Brian of the Forest'],
  ['manassen', 'morte-book-4-chapter-15-source-2', 'The captive at the fountain',
    'morte-book-4-chapter-15-source-5', 'Manassen'],
  ['pedivere-straight-marches', 'morte-book-11-chapter-5-source', 'The knight at the chamber door',
    'morte-book-11-chapter-5-source-2', 'Pedivere of the Straight Marches'],
  ['percivale-sister', 'morte-book-17-chapter-1-source-11', 'The gentlewoman who summons Galahad',
    'morte-book-17-chapter-2-source-12', 'Percivale’s sister'],
  ['uwaine-les-avoutres-grail-return-role', 'morte-book-16-chapter-2-source-8', 'The knight in the valley',
    'morte-book-16-chapter-2-source-12', 'Uwaine les Avoutres'],
  ['andred-tristram-cousin', 'morte-book-8-chapter-15-source-8', 'Andret',
    'morte-book-8-chapter-32-source-2', 'Andred'],
  ['ulfin-galahad-hermit', 'morte-book-17-chapter-1-source-10', 'The hermit near Carboneck',
    'morte-book-17-chapter-1-source-11', 'Ulfin'],
  ['constantine-cador-son', 'morte-book-5-chapter-3-source-3', 'Constantine',
    'morte-book-21-chapter-13-source-5', 'King Constantine'],
]) {
  const character = world.characters.find(row => row.id === characterId(identity))
  character.nameChanges = [
    {eventId: entryEvent, name: entryName},
    {eventId: revealEvent, name: revealedName},
  ]
}

const laterKnightAliases = [
  ['uwaine-morgan-son', 'Uwaine le Blanchemains', 'morte-book-7-chapter-27-source'],
  ['colgrevaunce-gore', 'Colgrevance of Gore', 'morte-book-20-chapter-4-source-3', 'his name was Colgrevance of Gore'],
  ['gaunter', 'Gautere', 'morte-book-19-chapter-11-source-7'],
  ['raynold', 'Reynold', 'morte-book-19-chapter-11-source-7'],
  ['gilmere', 'Gillemere', 'morte-book-19-chapter-11-source-7'],
  ['gaunter', 'Gauter', 'morte-book-20-chapter-8-source-6'],
  ['raynold', 'Reynolds', 'morte-book-20-chapter-8-source-6'],
  ['gilmere', 'Gillimer', 'morte-book-20-chapter-8-source-6'],
  ['green-knight-gareth', 'Pertilope', 'morte-book-19-chapter-11-source-9'],
  ['baudwin-britain', 'Bawdwin of Britain', 'morte-book-5-chapter-3-source-3'],
  ['menaduke', 'Menadeuke', 'morte-book-20-chapter-5-source-5'],
  ['nerovens-lile', 'Nerounes', 'morte-book-20-chapter-5-source-5'],
  ['nerovens-lile', 'Neroneus', 'morte-book-20-chapter-18-source-7'],
]
for (const [identity, alias, eventId] of laterKnightAliases) {
  const character = world.characters.find(row => row.id === characterId(identity))
  character.aliases.push(alias)
  character.aliasesFrom.push({alias, eventId})
}

const launcelot = world.characters.find(character => character.id === characterId('launcelot'))
const malFetIntroduced = 'morte-book-12-chapter-6-source-2'
launcelot.nameChanges = [
  {eventId: malFetIntroduced, name: 'Le Chevaler Mal Fet'},
  {eventId: 'morte-book-12-chapter-8-source-2', name: 'Launcelot'},
]
launcelot.aliases = ['Le Chevaler Mal Fet']
launcelot.aliasesFrom = [{alias: 'Le Chevaler Mal Fet', eventId: malFetIntroduced}]

const ironside = world.characters.find(character => character.id === characterId('red-laundes-knight'))
ironside.nameChanges = [{eventId: 'morte-book-7-chapter-23-source-7', name: 'Ironside'}]

const breunor = world.characters.find(character => character.id === characterId('la-cote-male-taile'))
breunor.nameChanges = [
  {eventId: 'morte-book-9-chapter-1-source', name: 'Breunor le Noire'},
  {eventId: 'morte-book-9-chapter-1-source-8', name: 'La Cote Male Taile'},
]
const maledisant = world.characters.find(character => character.id === characterId('maledisant'))
maledisant.nameChanges = [
  {eventId: 'morte-book-9-chapter-2-source', name: 'The maiden with the shield'},
  {eventId: 'morte-book-9-chapter-3-source-4', name: 'Maledisant'},
  {eventId: 'morte-book-9-chapter-7-source-5', name: 'Bienpensant'},
  {eventId: 'morte-book-9-chapter-9-source-5', name: 'Beauvivante'},
]

const gilbertWife = world.characters.find(character => character.id === characterId('gilbert-wife'))
gilbertWife.nameChanges = [
  {eventId: 'morte-book-6-chapter-14-source-4', name: 'The grieving lady'},
  {eventId: 'morte-book-6-chapter-14-source-5', name: 'Gilbert’s wife'},
]

const meliotSister = world.characters.find(character => character.id === characterId('meliot-sister'))
meliotSister.nameChanges = [
  {eventId: 'morte-book-6-chapter-14-source-6', name: 'The maiden on the highway'},
  {eventId: 'morte-book-6-chapter-14-source-7', name: 'Meliot’s sister'},
]

const hellawes = world.characters.find(character => character.id === characterId('hellawes'))
const hellawesNarratorReport = 'morte-book-6-chapter-15-source-12'
hellawes.nameChanges = [
  {eventId: 'morte-book-6-chapter-15-source-8', name: 'The maiden outside the churchyard'},
  {eventId: hellawesNarratorReport, name: 'Hellawes'},
]

const nerovens = world.characters.find(character => character.id === characterId('nerovens-lile'))
const nerovensRecognition = 'morte-book-9-chapter-5-source-10'
nerovens.nameChanges = [
  {eventId: 'morte-book-9-chapter-5-source-8', name: 'The knight at the bridge'},
  {eventId: nerovensRecognition, name: 'Nerovens de Lile'},
]

const priamus = world.characters.find(character => character.id === characterId('priamus'))
priamus.nameChanges = [
  {eventId: 'morte-book-5-chapter-9-source-6', name: 'The knight by the wood'},
  {eventId: 'morte-book-5-chapter-10-source-6', name: 'Priamus'},
]
const priamusBaptism = 'morte-book-5-chapter-12-source-2'

for (const [identity, eventId, name] of [
  ['pedivere', 'morte-book-6-chapter-17-source-10', 'Pedivere'],
  ['pedivere-wife', 'morte-book-6-chapter-17-source-2', 'The knight’s wife'],
  ['nacien-grail-message-lady', 'morte-book-13-chapter-5-source-8', 'Nacien’s messenger'],
]) {
  world.characters.find(character => character.id === characterId(identity)).nameChanges = [{eventId, name}]
}

const questingBeast = world.characters.find(character => character.id === characterId('questing-beast'))
questingBeast.tags = ['animal']
world.characters.find(character => character.id === characterId('arthur-quest-remount')).tags = ['animal']
questingBeast.nameChanges = [
  {eventId: 'morte-book-9-chapter-12-source', name: 'The Questing Beast'},
  {eventId: 'morte-book-9-chapter-12-source-2', name: 'Galtisant, the Questing Beast'},
]

const portraits = [
  ['kainus-strange', 'kainus-strange.webp'],
  ['hectimere', 'hectimere.webp'],
  ['uwaine-lonazep-four-challengers', 'uwaine-lonazep-four-challengers.webp'],
  ['gerin-surluse-fifth-day', 'gerin-surluse-fifth-day.webp'],
  ['king-carados-scotland', 'king-carados-scotland.webp'],
  ['uwaine-roman-war-pledger', 'uwaine-roman-war-pledger-solo.webp'],
  ['pinel-early', 'pinel-early.webp'],
  ['uwaine-eleventh-book-search-role', 'uwaine-eleventh-book-search-role.webp'],
  ['guinas-bloi', 'guinas-bloi.webp'],
  ['graciens-castlein', 'graciens-castlein.webp'],
  ['marrok', 'marrok.webp'],
  ['ladinas-rouse', 'ladinas-rouse.webp'],
  ['mariet-roche', 'mariet-roche.webp'],
  ['morians-castle-maidens', 'morians-castle-maidens.webp'],
  ['leomie', 'leomie.webp'],
  ['jubance', 'jubance.webp'],
  ['gwiniart-bloi', 'gwiniart-bloi.webp'],
  ['lardans', 'lardans.webp'],
  ['gratian', 'gratian.webp'],
  ['melot-roche', 'melot-roche.webp'],
  ['marquis-moises-land', 'marquis-moises-land.webp'],
  ['gherard-wales', 'gherard-wales.webp'],
  ['chestelaine-gawaine-ward', 'chestelaine-gawaine-ward.webp'],
  ['godelake', 'godelake.webp'],
  ['laurel', 'laurel.webp'],
  ['guyart-petite', 'guyart-petite.webp'],
  ['grip', 'grip.webp'],
  ['gromere-grummor-son', 'gromere-grummor-son.webp'],
  ['ider-roman-war-pledger', 'ider-roman-war-pledger.webp'],
  ['gumret-petit', 'gumret-petit.webp'],
  ['harvis-marches', 'harvis-marches.webp'],
  ['goneries', 'goneries.webp'],
  ['hew-montaine', 'hew-montaine.webp'],
  ['osanna', 'osanna.webp'],
  ['madok-montaine', 'madok-montaine.webp'],
  ['naram', 'naram.webp'],
  ['colgrevaunce-gore', 'colgrevaunce-gore.webp'],
  ['galahalt-mountain-castle-host', 'galahalt-mountain-castle-host.webp'],
  ['hervise-forest-savage', 'hervise-forest-savage.webp'],
  ['lamiel-cardiff', 'lamiel-cardiff.webp'],
  ['vains', 'vains.webp'],
  ['gerine-le-grose', 'gerine-le-grose.webp'],
  ['kay-de-stranges', 'kay-de-stranges.webp'],
  ['breunor-pluere-wife', 'breunor-pluere-wife.webp'],
  ['rience-beard-demand-messenger', 'rience-beard-demand-messenger.webp'],
  ['manassen-captor', 'manassen-captor.webp'],
  ['morgan-ambush-warning-maiden', 'morgan-ambush-warning-maiden.webp'],
  ['pedivere-wife', 'pedivere-wife.webp'],
  ['fergus-tristram-follower', 'fergus-tristram-follower.webp'],
  ['nacien-grail-message-lady', 'nacien-grail-message-lady.webp'],
  ['questing-beast', 'questing-beast.webp'],
  ['gainus', 'gainus.webp'],
  ['flannedrius-castle-ladies', 'flannedrius-castle-ladies.webp'],
  ['ferant-spain', 'ferant-spain.webp'],
  ['galapas', 'galapas.webp'],
  ['galagars', 'galagars.webp'],
  ['elis-noire', 'elis-noire.webp'],
  ['feldenak', 'feldenak.webp'],
  ['emerause', 'emerause.webp'],
  ['ethelwold', 'ethelwold.webp'],
  ['estorause', 'estorause.webp'],
  ['felot-listinoise', 'felot-listinoise.webp'],
  ['crosselm', 'crosselm.webp'],
  ['elaine-garlot', 'elaine-garlot.webp'],
  ['edward-carnarvon', 'edward-carnarvon.webp'],
  ['earl-aristause', 'earl-aristause.webp'],
  ['degrane-saunce-velany', 'degrane-saunce-velany.webp'],
  ['blois-case', 'blois-case.webp'],
  ['bohart-cure-hardy', 'bohart-cure-hardy.webp'],
  ['bloias-flandres', 'bloias-flandres.webp'],
  ['breuse-pomitain-tournament-role', 'breuse-pomitain-tournament-role.webp'],
  ['brian-listinoise', 'brian-listinoise.webp'],
  ['briant-early', 'briant-early.webp'],
  ['briant-forest', 'briant-forest.webp'],
  ['caulas', 'caulas.webp'],
  ['cloddrus', 'cloddrus.webp'],
  ['cardok', 'cardok.webp'],
  ['clariance-forest', 'clariance-forest.webp'],
  ['claudine-claudas-son', 'claudine-claudas-son.webp'],
  ['anguish-scotland', 'anguish-scotland.webp'],
  ['annecians', 'annecians.webp'],
  ['argius-mark-kinsman', 'argius-mark-kinsman.webp'],
  ['antemes', 'antemes.webp'],
  ['aristance', 'aristance.webp'],
  ['ulfin-galahad-hermit', 'ulfin-galahad-hermit.webp'],
  ['arrok-grevaunt', 'arrok-grevaunt.webp'],
  ['arrouse-earl', 'arrouse-earl.webp'],
  ['bendelaine', 'bendelaine.webp'],
  ['bellangere-orgulous', 'bellangere-orgulous.webp'],
  ['bellias-flanders', 'bellias-flanders.webp'],
  ['bellaus', 'bellaus.webp'],
  ['malegrine', 'malegrine.webp'],
  ['sauseise', 'sauseise.webp'],
  ['queen-northgalis', 'queen-northgalis.webp'],
  ['lambaile-earl', 'lambaile-earl.webp'],
  ['lionors', 'lionors.webp'],
  ['pedivere-straight-marches', 'pedivere-straight-marches.webp'],
  ['ladinas-france', 'ladinas-france.webp'],
  ['melion-tartare', 'melion-tartare.webp'],
  ['morganore', 'morganore.webp'],
  ['ossaise-surluse', 'ossaise-surluse.webp'],
  ['selivant', 'selivant.webp'],
  ['garaunt-camiliard', 'garaunt-camiliard.webp'],
  ['hewgon', 'hewgon.webp'],
  ['floris-roman-outrider', 'floris-roman-outrider.webp'],
  ['gauter-cornwall', 'gauter-cornwall.webp'],
  ['gwinas', 'gwinas.webp'],
  ['hervis-revel', 'hervis-revel.webp'],
  ['felot-langduk', 'felot-langduk.webp'],
  ['galahault', 'galahault.webp'],
  ['elias-gomeret', 'elias-gomeret.webp'],
  ['guy-camiliard', 'guy-camiliard.webp'],
  ['grummore-grummursum', 'grummore-grummursum.webp'],
  ['idrus-roman-rescuer', 'idrus-roman-rescuer.webp'],
  ['brandegore-bors-child-maternal-king', 'brandegore-bors-child-maternal-king.webp'],
  ['earl-pase', 'earl-pase.webp'],
  ['berel', 'berel.webp'],
  ['bleise', 'bleise.webp'],
  ['arnold-cornwall', 'arnold-cornwall.webp'],
  ['briant-north-wales', 'briant-north-wales.webp'],
  ['cambines-duke', 'cambines-duke.webp'],
  ['elaine-ban-wife', 'elaine-ban-wife.webp'],
  ['daname-darras-nephew', 'daname-darras-nephew.webp'],
  ['cleremond', 'cleremond.webp'],
  ['cari-gomeret', 'cari-gomeret.webp'],
  ['uwaine-white-abbey-role', 'uwaine-white-abbey-role.webp'],
  ['patrise', 'patrise.webp'],
  ['morganor', 'morganor.webp'],
  ['nero', 'nero.webp'],
  ['plaine-amours', 'plaine-amours.webp'],
  ['perin-mountbeliard', 'perin-mountbeliard.webp'],
  ['pellounes-persides-father', 'pellounes-persides-father.webp'],
  ['sadok-orkney-edward-brother', 'sadok-orkney-edward-brother.webp'],
  ['tawleas-giant', 'tawleas-giant.webp'],
  ['trian-bridge-guardian', 'trian-bridge-guardian.webp'],
  ['wisshard', 'wisshard.webp'],
  ['ulbawes-earl', 'ulbawes-earl.webp'],
  ['floridas', 'floridas.webp'],
  ['pellogris', 'pellogris.webp'],
  ['harsouse-berbuse', 'harsouse-berbuse.webp'],
  ['pellandris', 'pellandris.webp'],
  ['helior-preuse', 'helior-preuse.webp'],
  ['marsil-pomitain', 'marsil-pomitain.webp'],
  ['pillounes', 'pillounes.webp'],
  ['servause-le-breuse', 'servause-le-breuse.webp'],
  ['perin-montaine', 'perin-montaine.webp'],
  ['semound-valiant', 'semound-valiant.webp'],
  ['earl-hernox', 'earl-hernox.webp'],
  ['evelake', 'evelake.webp'],
  ['phelot', 'phelot.webp'],
  ['helin-blank-bors-son', 'helin-blank-bors-son.webp'],
  ['gwenbaus', 'gwenbaus.webp'],
  ['plaine-force', 'plaine-force.webp'],
  ['uwaine-sixth-book-oak-knight', 'uwaine-sixth-book-oak-knight.webp'],
  ['percard', 'percard.webp'],
  ['archade', 'archade.webp'],
  ['taulurd', 'taulurd.webp'],
  ['boudwin-mark-brother', 'boudwin-mark-brother.webp'],
  ['dornar', 'dornar.webp'],
  ['dinaunt-cornwall', 'dinaunt-cornwall.webp'],
  ['bersules', 'bersules.webp'],
  ['edward-orkney', 'edward-orkney.webp'],
  ['suppinabiles', 'suppinabiles.webp'],
  ['constantine-cador-son', 'constantine-cador-son.webp'],
  ['pridam-le-noire', 'pridam-le-noire.webp'],
  ['clegis', 'clegis.webp'],
  ['garlon', 'garlon.webp'],
  ['marhalt-ireland-father-of-marhaus-role', 'marhalt-ireland-father-of-marhaus-role.webp'],
  ['allardin-isles', 'allardin-isles.webp'],
  ['phariance', 'phariance.webp'],
  ['sorlouse-forest', 'sorlouse-forest.webp'],
  ['hermind', 'hermind.webp'],
  ['lionses', 'lionses.webp'],
  ['launcelot-kay-old-gentlewoman-host', 'launcelot-kay-old-gentlewoman-host.webp'],
  ['lanceor', 'lanceor.webp'],
  ['gracian', 'gracian.webp'],
  ['goodewin', 'goodewin.webp'],
  ['hemison-aftermath-old-knight-host', 'hemison-aftermath-old-knight-host.webp'],
  ['guenever-chamber-ring-messenger-child', 'guenever-chamber-ring-messenger-child.webp'],
  ['bors-grail-confession-hermit', 'bors-grail-confession-hermit.webp'],
  ['gawaine-postmaidens-confession-hermit', 'gawaine-postmaidens-confession-hermit.webp'],
  ['elizabeth-tristram-mother', 'elizabeth-tristram-mother.webp'],
  ['belleus-lady', 'belleus-lady.webp'],
  ['bertelot-breuse-brother', 'bertelot-breuse-brother.webp'],
  ['benwick-peace-envoy-maiden', 'benwick-peace-envoy-maiden.webp'],
  ['bliant-pavilion-dwarf', 'bliant-pavilion-dwarf.webp'],
  ['brian-forest', 'brian-forest.webp'],
  ['bromel-pleche', 'bromel-pleche.webp'],
  ['elizabeth-birth-helping-gentlewoman', 'elizabeth-birth-helping-gentlewoman.webp'],
  ['corsabrin', 'corsabrin.webp'],
  ['gareth-six-thieves-rescued-host', 'gareth-six-thieves-rescued-host.webp'],
  ['sentraille-lushon', 'sentraille-lushon.webp'],
  ['saint-michael-giant', 'saint-michael-giant.webp'],
  ['balin-island-chief-lady', 'balin-island-chief-lady.webp'],
  ['annowre', 'annowre.webp'],
  ['placidas', 'placidas.webp'],
  ['tristram-correspondence-maiden', 'tristram-correspondence-maiden.webp'],
  ['malgrin', 'malgrin.webp'],
  ['palamides-tristram-grief-searching-maiden', 'palamides-tristram-grief-searching-maiden.webp'],
  ['white-hart-hermit-priest', 'white-hart-hermit-priest.webp'],
  ['windsor-bow-huntress', 'windsor-bow-huntress.webp'],
  ['baudwin-britain', 'baudwin-britain.webp'],
  ['adtherp', 'adtherp.webp'],
  ['fergus', 'fergus.webp'],
  ['bors-elder-tower-claimant', 'bors-elder-tower-claimant.webp'],
  ['berluse', 'berluse.webp'],
  ['duke-de-la-rowse', 'duke-de-la-rowse.webp'],
  ['cador-cornwall', 'cador-cornwall.webp'],
  ['bors-maiden-abductor-cousin', 'bors-maiden-abductor-cousin.webp'],
  ['carteloise-hernox-priest', 'carteloise-hernox-priest.webp'],
  ['duke-tintagil', 'duke-tintagil.webp'],
  ['elaine-astolat-funeral-boatman', 'elaine-astolat-funeral-boatman.webp'],
  ['king-scots', 'king-scots.webp'],
  ['helake', 'helake.webp'],
  ['hontzlake', 'hontzlake.webp'],
  ['lady-of-rock', 'lady-of-rock.webp'],
  ['launcelot-tournament-explaining-recluse', 'launcelot-tournament-explaining-recluse.webp'],
  ['launcelot-ancestral-vision-explaining-hermit', 'launcelot-ancestral-vision-explaining-hermit.webp'],
  ['out-isles-queen', 'out-isles-queen.webp'],
  ['northgalis-queen', 'northgalis-queen.webp'],
  ['nabon-noire', 'nabon-noire.webp'],
  ['phelot-wife', 'phelot-wife.webp'],
  ['tristram-brother-grievance-castle-host', 'tristram-brother-grievance-castle-host.webp'],
  ['sword-lady-of-lake', 'sword-lady-of-lake.webp'],
  ['bellangere-arundel-constable', 'bellangere-arundel-constable.webp'],
  ['abelleus-vengeance-lady', 'abelleus-vengeance-lady.webp'],
  ['white-shield-guarding-white-knight', 'white-shield-guarding-white-knight.webp'],
  ['tirre-astolat', 'tirre-astolat.webp'],
  ['king-wales-lonazep-role', 'king-wales-lonazep-role.webp'],
  ['pellam', 'pellam.webp'],
  ['pellinore-rescued-lady-cousin', 'pellinore-rescued-lady-cousin.webp'],
  ['balin-garlon-victim-host', 'balin-garlon-victim-host.webp'],
  ['scots-king-anguish-trial', 'scots-king-anguish-trial.webp'],
  ['abelleus', 'abelleus.webp'],
  ['carados-gawaine-host', 'carados-gawaine-host.webp'],
  ['eastland-queen', 'eastland-queen.webp'],
  ['dalan', 'dalan.webp'],
  ['king-scots-early', 'king-scots-early.webp'],
  ['herlews', 'herlews.webp'],
  ['carados-dolorous-tower', 'carados-dolorous-tower.webp'],
  ['galahad-white-clad-old-guide', 'galahad-white-clad-old-guide.webp'],
  ['isoud-white-hands', 'isoud-white-hands.webp'],
  ['belleus', 'belleus.webp'],
  ['belliance-orgulus', 'belliance-orgulus.webp'],
  ['breunor-pluere', 'breunor-pluere.webp'],
  ['bishop-rochester-peace-envoy', 'bishop-rochester-peace-envoy.webp'],
  ['chaleins-clarance', 'chaleins-clarance.webp'],
  ['dead-hermit-chapel-living-good-man', 'dead-hermit-chapel-living-good-man.webp'],
  ['northgalis-king', 'northgalis-king.webp'],
  ['manassen', 'manassen.webp'],
  ['meliagrance-prison-keeper-lady', 'meliagrance-prison-keeper-lady.webp'],
  ['goneries-dispossessed-maiden', 'goneries-dispossessed-maiden.webp'],
  ['tristram-stepmother', 'tristram-stepmother.webp'],
  ['howell-brittany', 'howell-brittany.webp'],
  ['uwaine-les-avoutres-grail-return-role', 'uwaine-les-avoutres-grail-return-role.webp'],
  ['gilmere', 'gilmere.webp'],
  ['grail-cross-sick-litter-knight', 'grail-cross-sick-litter-knight.webp'],
  ['rience', 'rience.webp'],
  ['eliazar-pelles-son', 'eliazar-pelles-son.webp'],
  ['king-scots-lonazep', 'king-scots-lonazep.webp'],
  ['florence-roman-forager', 'florence-roman-forager.webp'],
  ['garnish', 'garnish.webp'],
  ['gaunter', 'gaunter.webp'],
  ['aries', 'aries.webp'],
  ['baudwin-brittany', 'baudwin-brittany.webp'],
  ['colgrevance', 'colgrevance.webp'],
  ['helius', 'helius.webp'],
  ['bors-dream-explaining-abbot', 'bors-dream-explaining-abbot.webp'],
  ['driant', 'driant.webp'],
  ['bors-rescued-virgin-maiden', 'bors-rescued-virgin-maiden.webp'],
  ['epinegris-beloved-earl-daughter', 'epinegris-beloved-earl-daughter.webp'],
  ['hemison', 'hemison.webp'],
  ['lambegus', 'lambegus.webp'],
  ['alice-beale-pilgrim', 'alice-beale-pilgrim.webp'],
  ['archbishop-canterbury-early', 'archbishop-canterbury-early.webp'],
  ['alisander-malgrin-castle-maiden', 'alisander-malgrin-castle-maiden.webp'],
  ['lile-sword-messenger', 'lile-sword-messenger.webp'],
  ['persides', 'persides.webp'],
  ['percivale-white-ship-priestlike-visitor', 'percivale-white-ship-priestlike-visitor.webp'],
  ['raynold', 'raynold.webp'],
  ['tor-pavilion-dwarf', 'tor-pavilion-dwarf.webp'],
  ['uwaine-aventurous', 'uwaine-aventurous.webp'],
  ['frol-out-isles', 'frol-out-isles.webp'],
  ['lamorak-grieving-well-squire', 'lamorak-grieving-well-squire.webp'],
  ['la-beale-regard-heiress', 'la-beale-regard-heiress.webp'],
  ['launcelot-cross-confession-hermit', 'launcelot-cross-confession-hermit.webp'],
  ['pedivere', 'pedivere.webp'],
  ['forest-galahad-knowing-recluse', 'forest-galahad-knowing-recluse.webp'],
  ['ablamar', 'ablamar.webp'],
  ['ebel', 'ebel.webp'],
  ['launcelot-turquine-distressed-maiden', 'launcelot-turquine-distressed-maiden.webp'],
  ['clegis-of-sadok-roster-role', 'clegis-of-sadok-roster-role.webp'],
  ['curselaine', 'curselaine.webp'],
  ['dinas-final-party-unqualified', 'dinas-final-party-unqualified.webp'],
  ['gromore-somir-joure', 'gromore-somir-joure.webp'],
  ['amant', 'amant.webp'],
  ['bliant', 'bliant.webp'],
  ['duke-south-marches', 'duke-south-marches.webp'],
  ['frol-well-lady', 'frol-well-lady.webp'],
  ['bagdemagus-white-shield-message-squire', 'bagdemagus-white-shield-message-squire.webp'],
  ['anguish-queen', 'anguish-queen.webp'],
  ['bleoberis-abduction-squire', 'bleoberis-abduction-squire.webp'],
  ['arroy-guide-sixty', 'arroy-guide-sixty.webp'],
  ['arroy-guide-thirty', 'arroy-guide-thirty.webp'],
  ['arroy-guide-fifteen', 'arroy-guide-fifteen.webp'],
  ['edward-red-castle', 'edward-red-castle.webp'],
  ['florence-gawaine-son', 'florence-gawaine-son.webp'],
  ['lovel-gawaine-son', 'lovel-gawaine-son.webp'],
  ['red-white-tower-knight', 'red-white-tower-knight.webp'],
  ['wedding-brachet-claiming-lady', 'wedding-brachet-claiming-lady.webp'],
  ['westminster-queen-trial-constable', 'westminster-queen-trial-constable.webp'],
  ['nerovens-lile', 'nerovens-lile.webp'],
  ['brian-des-isles', 'brian-des-isles.webp'],
  ['brisen', 'brisen.webp'],
  ['igraine', 'igraine.webp'],
  ['dodinas-savage', 'dodinas-savage.webp'],
  ['nacien-grail-hermit', 'nacien-grail-hermit.webp'],
  ['persides-bloise', 'persides-bloise.webp'],
  ['petipase-winchelsea', 'petipase-winchelsea.webp'],
  ['anglides', 'anglides.webp'],
  ['carbonek-crowned-maimed-king', 'carbonek-crowned-maimed-king.webp'],
  ['herlews-guide-maiden', 'herlews-guide-maiden.webp'],
  ['aliduk', 'aliduk.webp'],
  ['bors-younger-tower-lady', 'bors-younger-tower-lady.webp'],
  ['bellangere-beuse', 'bellangere-beuse.webp'],
  ['green-knight-gareth', 'green-knight-gareth.webp'],
  ['segwarides-wife', 'segwarides-wife.webp'],
  ['urre-hungary-mother', 'urre-hungary-mother.webp'],
  ['gareth-dwarf', 'gareth-dwarf.webp'],
  ['brandegoris-stranggore', 'brandegoris-stranggore.webp'],
  ['margawse', 'margawse.webp'],
  ['carbonek-pelles-niece', 'carbonek-pelles-niece.webp'],
  ['dagonet', 'dagonet.webp'],
  ['andred-tristram-cousin', 'andred-tristram-cousin.webp'],
  ['bernard-astolat', 'bernard-astolat.webp'],
  ['clariance-northumberland', 'clariance-northumberland.webp'],
  ['cradelmas', 'cradelmas.webp'],
  ['felelolie', 'felelolie.webp'],
  ['gringamore', 'gringamore.webp'],
  ['idres-cornwall', 'idres-cornwall.webp'],
  ['meliot-logres', 'meliot-logres.webp'],
  ['hellawes', 'hellawes.webp'],
  ['meliot-sister', 'meliot-sister.webp'],
  ['gilbert-wife', 'gilbert-wife.webp'],
  ['priamus', 'priamus.webp'],
  ['unnamed-tuscan-city-duchess', 'unnamed-tuscan-city-duchess.webp'],
  ['clarisin-countess', 'clarisin-countess.webp'],
  ['ector-foster', 'ector-foster.webp'],
  ['turquine', 'turquine.webp'],
  ['agwisance-ireland', 'agwisance-ireland.webp'],
  ['galleron-galway', 'galleron-galway.webp'],
  ['hebes-renoumes', 'hebes-renoumes.webp'],
  ['ladinas-forest-savage', 'ladinas-forest-savage.webp'],
  ['duke-cambenet', 'duke-cambenet.webp'],
  ['epinegris', 'epinegris.webp'],
  ['segwarides', 'segwarides.webp'],
  ['nentres', 'nentres.webp'],
  ['astamore', 'astamore.webp'],
  ['harry-fise-lake', 'harry-fise-lake.webp'],
  ['dinas-seneschal', 'dinas-seneschal.webp'],
  ['king-northgalis', 'king-northgalis.webp'],
  ['aglavale', 'aglavale.webp'],
  ['plenorius', 'plenorius.webp'],
  ['uther', 'uther.webp'],
  ['brastias', 'brastias.webp'],
  ['clarrus-cleremont', 'clarrus-cleremont.webp'],
  ['nimue', 'nimue.webp'],
  ['villiars-valiant', 'villiars-valiant.webp'],
  ['balan', 'balan.webp'],
  ['gahalantine', 'gahalantine.webp'],
  ['bragwaine', 'bragwaine.webp'],
  ['bishop-canterbury-refuge-hermit', 'bishop-canterbury-refuge-hermit.webp'],
  ['ulfius', 'ulfius.webp'],
  ['breuse-saunce-pite', 'breuse-saunce-pite.webp'],
  ['kehydius', 'kehydius.webp'],
  ['maledisant', 'maledisant.webp'],
  ['orgulous-escape-helping-lady', 'orgulous-escape-helping-lady.webp'],
  ['maledisant-courier', 'maledisant-courier.webp'],
  ['lucan', 'lucan.webp'],
  ['ozana-cure-hardy', 'ozana-cure-hardy.webp'],
  ['elaine-astolat', 'elaine-astolat.webp'],
  ['melias-lile', 'melias-lile.webp'],
  ['bagdemagus', 'bagdemagus.webp'],
  ['chariot-supper-helping-maiden', 'chariot-supper-helping-maiden.webp'],
  ['liones', 'liones.webp'],
  ['bors-king', 'bors-king.webp'],
  ['urre-hungary', 'urre-hungary.webp'],
  ['king-carados', 'king-carados.webp'],
  ['accolon', 'accolon.webp'],
  ['elias-sessoin', 'elias-sessoin.webp'],
  ['gingalin', 'gingalin.webp'],
  ['lot', 'lot.webp'],
  ['anguish-ireland', 'anguish-ireland.webp'],
  ['mador-de-la-porte', 'mador-de-la-porte.webp'],
  ['uriens', 'uriens.webp'],
  ['eliot-harper', 'eliot-harper.webp'],
  ['damas', 'damas.webp'],
  ['ontzlake', 'ontzlake.webp'],
  ['leodegrance', 'leodegrance.webp'],
  ['pelles', 'pelles.webp'],
  ['brasias', 'brasias.webp'],
  ['castor-pelles-nephew', 'castor.webp'],
  ['ban', 'ban.webp'],
  ['elaine-pelles-daughter', 'elaine-pelles-daughter.webp'],
  ['galihud', 'galihud.webp'],
  ['griflet', 'griflet.webp'],
  ['meliagaunce', 'meliagaunce.webp'],
  ['tor', 'tor.webp'],
  ['galihodin', 'galihodin.webp'],
  ['pelleas', 'pelleas.webp'],
  ['alisander-orphelin', 'alisander-orphelin.webp'],
  ['sagramore', 'sagramore.webp'],
  ['bedevere', 'bedevere.webp'],
  ['percivale-sister', 'percivale-sister.webp'],
  ['safere', 'safere.webp'],
  ['brandiles', 'brandiles.webp'],
  ['galahad-haut-prince', 'galahad-haut-prince.webp'],
  ['blamore', 'blamore.webp'],
  ['persant-inde', 'persant-inde.webp'],
  ['linet', 'linet.webp'],
  ['pellinore', 'pellinore.webp'],
  ['red-laundes-knight', 'red-laundes-knight.webp'],
  ['morgan', 'morgan.webp'],
  ['uwaine-morgan-son', 'uwaine-morgan-son.webp'],
  ['marhaus', 'marhaus.webp'],
  ['la-cote-male-taile', 'la-cote-male-taile.webp'],
  ['hundred-knights-king', 'hundred-knights-king.webp'],
  ['king-northumberland', 'king-northumberland.webp'],
  ['darras', 'darras.webp'],
  ['ettard', 'ettard.webp'],
  ['percivale-black-ship-disinherited-lady', 'percivale-black-ship-disinherited-lady.webp'],
  ['pinel-le-savage', 'pinel-le-savage.webp'],
  ['sadok', 'sadok.webp'],
  ['lucius', 'lucius.webp'],
  ['meliodas', 'meliodas.webp'],
  ['hue-red-castle', 'hue-red-castle.webp'],
  ['melion-mountain', 'melion-mountain.webp'],
  ['menaduke', 'menaduke.webp'],
  ['selises-dolorous-tower', 'selises-dolorous-tower.webp'],
  ['selises', 'selises-lonazep.webp'],
  ['uwaine-fifth-day-arthur-kin', 'uwaine-surluse-fifth-day.webp'],
  ['sadok-urre-unqualified-roster', 'sadok-urre-roster.webp'],
  ['dinas-urre-unqualified-roster', 'dinas-urre-roster.webp'],
  ['duchess-de-la-rowse', 'duchess-de-la-rowse.webp'],
  ['arthur-barge-waste-lands-queen', 'queen-of-the-waste-lands.webp'],
  ['hebes-urre-unqualified-roster', 'hebes-urre-roster.webp'],
  ['sadok-final-exile-role', 'sadok-benwick.webp'],
  ['arthur', 'arthur.webp'],
  ['launcelot', 'launcelot.webp'],
  ['guenever', 'guenever.webp'],
  ['tristram', 'tristram.webp'],
  ['palamides', 'palamides.webp'],
  ['gawaine', 'gawaine.webp'],
  ['galahad', 'galahad.webp'],
  ['gareth', 'gareth.webp'],
  ['dinadan', 'dinadan.webp'],
  ['percivale', 'percivale.webp'],
  ['mark', 'mark.webp'],
  ['ector-de-maris', 'ector-de-maris.webp'],
  ['isoud-fair', 'isoud-fair.webp'],
  ['kay', 'kay.webp'],
  ['lamorak', 'lamorak.webp'],
  ['merlin', 'merlin.webp'],
  ['balin', 'balin.webp'],
  ['bleoberis', 'bleoberis.webp'],
  ['lionel', 'lionel.webp'],
  ['gaheris', 'gaheris.webp'],
  ['mordred', 'mordred.webp'],
  ['bors', 'bors.webp'],
  ['lavaine', 'lavaine.webp'],
  ['agravaine', 'agravaine.webp'],
  ['gouvernail', 'gouvernail.webp'],
  ['colombe', 'colombe.webp'],
  ['linet-restored-night-knight', 'linet-restored-night-knight.webp'],
  ['pellinore-wife-percivale-mother', 'pellinore-wife-percivale-mother.webp'],
]
for (const [identity, filename] of portraits) {
  const character = world.characters.find(row => row.id === characterId(identity))
  assert.ok(character, identity)
  const imageId = `morte-image-portrait-${identity}`
  world.blobs.push({...stamp, id: imageId, mimeType: 'image/webp',
    dataBase64: fs.readFileSync(read(`./art/${filename}`)).toString('base64')})
  character.portraitImageId = imageId
}

const markerByEndpoint = new Map()
function addRelief(key, name, description, markers, parentMapId = null, dimensions = [1672, 941]) {
  const mapId = `morte-map-${key}`
  const imageId = `morte-image-${key}-relief`
  const [mapWidth, mapHeight] = dimensions
  assert.ok(dimensions.length === 2 && dimensions.every(value => Number.isInteger(value) && value > 0),
    `Invalid map dimensions: ${key}`)
  world.blobs.push({...stamp, id: imageId, mimeType: 'image/webp',
    dataBase64: fs.readFileSync(read(`./maps/${key}-relief.webp`)).toString('base64')})
  world.mapLayers.push({
    ...stamp, id: mapId, parentMapId, name,
    description,
    imageId, imageWidth: mapWidth, imageHeight: mapHeight,
    scalePixelsPerUnit: null, scaleUnit: null, levelGroupId: null, levelIndex: 0, levelLabel: '',
  })
  for (const [place, name, description, x, y, endpoints, linkedMapLayerId = null] of markers) {
    assert.ok(x > 0 && x < mapWidth && y > 0 && y < mapHeight, `Invalid position: ${key}/${place}`)
    const id = `morte-place-${key}-${place}`
    world.locationMarkers.push({...stamp, id, name, description, mapLayerId: mapId,
      linkedMapLayerId, x, y: mapHeight - y, imageId: null, iconType: 'landmark', tags: [], factionId: null})
    for (const endpoint of endpoints) {
      assert.ok(sceneStateReview.endpoints.some(entry => entry.id === endpoint), endpoint)
      assert.ok(!markerByEndpoint.has(endpoint), endpoint)
      markerByEndpoint.set(endpoint, {id, mapId})
    }
  }
}

addRelief('kynke-kenadonne', 'Kynke Kenadonne by the sands',
  'An interpreted topographic relief of the seaside royal precinct, lodgings and riding ground in Book VII.', [
    ['arrival', 'Approach road', 'The riding track climbs from the surrounding country to the royal precinct.', 331, 575,
      ['kynke-kenadonne-arrival', 'kink-kenadon-approach-road']],
    ['precinct', 'Royal precinct', 'The hall and surrounding court form the royal gathering place.', 623, 362,
      ['kynke-kenadonne-wedding-court', 'kynke-kenadonne-wedding-ceremony']],
    ['lodgings', 'Royal lodgings', 'The lodging buildings adjoin the hall within the enclosure.', 841, 267,
      ['kynke-kenadonne-wedding-lodgings']],
    ['field', 'Riding meadow', 'Broad open grass lies outside the precinct walls.', 1152, 590,
      ['kynke-kenadonne-wedding-jousts']],
    ['hall-access', 'Hall entrance', 'The great hall opens onto the court.', 635, 294,
      [], 'morte-map-kynke-kenadonne-hall'],
  ])

addRelief('kynke-kenadonne-hall', 'Hall at Kynke Kenadonne',
  'An interpreted architectural relief of the feasting hall, entrance and raised high dais.', [
    ['dais', 'High dais', 'Steps rise to the high table at the end of the hall.', 244, 326,
      ['kynke-kenadonne-high-dais']],
    ['hall', 'Feasting hall', 'Long tables flank the open central floor of the hall.', 819, 428,
      ['kynke-kenadonne-pentecost-court', 'kynke-kenadonne-wedding-feast']],
    ['door', 'Hall doorway', 'The broad doorway leads from the entrance court into the hall.', 1314, 755,
      ['kynke-kenadonne-hall-door']],
  ], 'morte-map-kynke-kenadonne')

addRelief('lady-of-rock', 'Castle of the Lady of the Rock',
  'An interpreted topographic relief of the castle, tower parley and plain outside the gates in Book IV.', [
    ['plain', 'The plain', 'Broad grassy ground spreads below the castle gates.', 751, 585,
      ['lady-of-rock-battle-plain']],
    ['outside', 'Ground outside the castle', 'A level shelf lies before the gate below the tower.', 1138, 341,
      ['lady-of-rock-castle-outside']],
    ['gate', 'Castle gate', 'The arched gateway leads into the castle enclosure.', 1130, 263,
      ['lady-of-rock-castle-entry']],
    ['household', 'Castle enclosure', 'The hall stands within the stone walls above the approach.', 1223, 137,
      ['lady-of-rock-household']],
    ['tower', 'The tower', 'The high tower overlooks the ground outside the castle.', 1438, 59,
      ['lady-of-rock-tower']],
    ['outlook', 'Castle outlook', 'The elevated wall walk affords a view over the plain.', 1550, 153,
      ['lady-of-rock-castle-observation']],
  ])

addRelief('winchester-tournament', 'Tournament grounds at Winchester',
  'An interpreted topographic relief of the tournament meadow, viewing scaffold and little wood in Book XVIII.', [
    ['field', 'Tournament field', 'A broad grassy meadow offers open ground for the mounted companies.', 850, 570,
      ['winchester-tournament-field', 'winchester-launcelot-entry-melee',
        'winchester-launcelot-kin-melee', 'winchester-tournament-final-press',
        'camelot-winchester-tournament', 'winchester-hallowmass-tournament']],
    ['town', 'Winchester', 'The walled town stands uphill from the tournament field.',
      1538, 93, ['camelot-return-arrival', 'camelot-winchester', 'winchester-royal-court',
        'winchester-post-tournament-feast', 'winchester-bors-search-meeting',
        'winchester-mordred-forced-wedding-preparation']],
    ['lodging', 'Burgess’s lodging', 'The lodging stands among the houses within Winchester’s walls.',
      1346, 72, ['winchester-rich-burgess-house']],
    ['road', 'Road outside Winchester', 'The illustrated road links the town gate to the meadow and the surrounding country.',
      1376, 233, ['gawaine-winchester-victor-search-route', 'winchester-elaine-lavaine-meeting-road',
        'winchester-hallowmass-departure-route']],
    ['wood', 'The little wood', 'Leafy trees shelter a clearing beside the tournament ground.', 162, 454,
      ['winchester-tournament-leaved-wood']],
    ['outer-wood', 'Ground beyond sight of the field', 'The wood stands between the tournament field and a quieter stretch of the country road.',
      96, 219, ['launcelot-lavaine-post-tournament-wood-edge']],
    ['scaffold', 'Viewing scaffold', 'A raised timber stand overlooks the open field.', 1262, 357,
      ['winchester-tournament-royal-scaffold']],
  ])

addRelief('launcelot-kay-lodging', 'The gated lodging in Book VI',
  'An interpreted relief and architectural cutaway of the lodging, garret above the gate and road outside.', [
    ['road', 'Road outside the gate', 'Open ground runs along the outside of the gatehouse.', 603, 781,
      ['launcelot-kay-gate-outside']],
    ['lodging', 'The lodging', 'The hall and enclosed yard stand behind the gate.', 1033, 453,
      ['launcelot-kay-gatehouse-lodging']],
    ['garret', 'Garret above the gate', 'A bed and chest occupy the upper room directly above the gateway.', 592, 433,
      ['launcelot-kay-garret']],
  ], null, [1602, 981])

addRelief('meliagrance-cave', 'Cave beneath the castle in Book XIX',
  'An interpreted cutaway of the passage and the cave beneath it.', [
    ['cave', 'Cave floor', 'Straw lies below the opening from the passage above.', 696, 793,
      ['meliagrance-straw-cave-prison']],
  ], null, [1536, 1024])

addRelief('meliagrance-woodland-road', 'Woodland road toward Meliagaunce’s castle',
  'An interpreted relief of the hedged lane and the wood-cart road in Book XIX.', [
    ['lane', 'Hedged lane', 'Ditches and hedges border the narrow track.',
      257, 716, ['meliagrance-rescue-route-archer-ambush']],
    ['slope', 'Open track', 'The track climbs out of the hollow toward the wood.',
      823, 431, ['launcelot-meliagrance-foot-rescue-road']],
    ['cart-road', 'Wood-cart road', 'The wider road follows the edge of the trees.',
      1314, 216, ['meliagrance-wood-cart-road']],
  ])

addRelief('meliagrance-castle', 'Castle of Meliagaunce',
  'An interpreted relief of the castle, its chambers and garden.', [
    ['approach', 'Castle approach', 'The road outside the gate.', 705, 864,
      ['meliagrance-cart-castle-approach', 'meliagrance-castle-escape-route']],
    ['gate', 'Castle gate', 'The entrance through the wall.', 704, 744,
      ['meliagrance-castle-gate', 'meliagrance-westminster-castle-captive-arrival']],
    ['court', 'Inner court', 'The open court inside the walls.', 678, 515,
      ['meliagrance-inner-court', 'meliagrance-westminster-castle']],
    ['passage', 'Covered passage', 'A covered passage runs along the inner court.',
      664, 413, ['meliagrance-castle-tour-route']],
    ['armour', 'Armour alcove',
      'An alcove off the inner court has space to store armour and tack.',
      458, 423, ['meliagrance-prison-release-armour-place']],
    ['stables', 'Castle stables', 'The stalls adjoining the inner court.', 273, 463,
      ['meliagrance-castle-stables']],
    ['bedchamber', 'Queen’s bedchamber', 'The chamber allotted to the queen.', 1296, 235,
      ['meliagrance-queen-bedchamber']],
    ['guest-chamber', 'Guest chamber', 'The chamber allotted to Launcelot.', 990, 434,
      ['meliagrance-launcelot-guest-chamber']],
    ['knights-rooms', 'Wounded knights’ rooms', 'The wounded knights are tended in these rooms.', 774, 294,
      ['meliagrance-wounded-knights-bedrooms']],
    ['captive-chamber', 'Queen’s reception chamber', 'The queen keeps her companions within sight here.', 1132, 299,
      ['meliagrance-queen-captive-chamber', 'meliagrance-secret-window-arrangement']],
    ['bay-window', 'Bay window', 'A window overlooking the approach.', 1081, 228,
      ['meliagrance-queen-bay-window']],
    ['garden', 'Garden by the window', 'The ground outside the chamber window.', 1440, 363,
      ['meliagrance-garden-barred-window']],
  ])

addRelief('morgan-challenge-castle', 'Challenge castle',
  'An interpreted relief of the castle and the ground where challengers ride.', [
    ['castle', 'Inside the castle', 'The buildings and grounds within the walls.', 548, 179,
      ['morgan-lamorak-twelve-challenges-castle-inside']],
    ['ground', 'Outside the castle', 'Knights meet on the ground outside the castle.', 795, 563,
      ['morgan-lamorak-twelve-challenges-castle-outside']],
    ['field', 'Challenge field', 'The open ground where the knights ride against each other.', 690, 667,
      ['morgan-lamorak-twelve-challenges-field']],
    ['field-edge', 'Edge of the challenge field', 'A grassy verge runs between the way to the castle and the open ground.',
      1092, 611, ['morgan-lamorak-twelve-challenges-field-edge']],
    ['approach', 'Castle approach', 'The road leading toward the castle.', 1450, 804,
      ['palamides-dinadan-strong-castle-approach']],
  ])

addRelief('baudwin-hermitage', 'Hermitage of Baudwin',
  'An interpreted relief of the hermitage and the adjoining woods.', [
    ['gate', 'Hermitage gate', 'The entrance to the hermitage.', 810, 768,
      ['baudwin-brittany-hermitage-gate', 'baudwin-hermitage-patient-inspection']],
    ['approach', 'Hermitage approach', 'A wooded path approaches the gate.', 820, 867,
      ['baudwin-brittany-hermitage-approach']],
    ['dwelling', 'Hermitage', 'Baudwin lives and tends patients at the hermitage.', 650, 285,
      ['baudwin-brittany-hermitage']],
    ['bedchamber', 'Sickroom', 'The hermitage has a small bedchamber where Baudwin can tend a wounded guest.', 430, 276,
      ['baudwin-hermitage-patient-bedchamber']],
    ['test-ground', 'Ground for testing armour', 'The knights test their readiness on this ground.', 1100, 480,
      ['baudwin-hermitage-armour-test-ground']],
    ['woods', 'Herb-gathering woods', 'Baudwin searches the woods for herbs.', 1490, 303,
      ['baudwin-hermitage-herb-woods']],
  ])

addRelief('beale-regard-castle', 'Castle of La Beale Regard',
  'An interpreted relief of La Beale Regard while the castle stands.', [
    ['castle', 'Castle of La Beale Regard', 'The castle occupies the rise above the road.', 448, 310,
      ['la-beale-regard', 'la-beale-regard-burning-castle']],
    ['garden', 'Castle garden', 'The castle has an enclosed garden.', 614, 414,
      ['la-beale-regard-garden']],
    ['postern', 'Garden postern', 'The postern gives access through the garden wall.', 683, 456,
      ['la-beale-regard-garden-postern']],
  ])

addRelief('beale-regard-ruins', 'Ruins of La Beale Regard',
  'An interpreted relief of the former castle site and the adjoining ground.', [
    ['ruins', 'Ground at the ruins', 'Alisander undertakes to defend the former castle site.', 638, 476,
      ['la-beale-regard-ruins']],
    ['pavilion', 'Pavilion site', 'Alice sets up her pavilion beside the defended ground.', 742, 557,
      ['la-beale-regard-ruins-pavilion']],
    ['forest', 'Forest by the ruins', 'The woods border the open ground.', 879, 400,
      ['la-beale-regard-ruins-forest']],
  ])

addRelief('lamorak-woodland-chapel', 'Woodland chapel and road in Book IX',
  'An interpreted topographic relief of the chapel where Lamorak overhears Meliagaunce and the wood where he meets two knights the next morning. The building and relative positions are editorial.', [
    ['chapel', 'Chapel', 'The chapel stands inside a low enclosure at the forest edge.',
      488, 485, ['lamorak-meliagaunce-chapel']],
    ['listener', 'Ground beside the chapel', 'Grass lies beside the chapel wall. The text gives no exact listening position.',
      698, 588, ['lamorak-meliagaunce-chapel-listening-place']],
    ['wood', 'Woodland bend', 'The track bends past dense trees on the way through the forest.',
      1398, 634, ['lamorak-launcelot-ambushers-wood']],
  ], null, [1774, 887])

addRelief('lamorak-meliagaunce-road', 'Valley road in Book IX',
  'An interpreted relief of the road where Lamorak meets Meliagaunce.', [
    ['road', 'Valley road', 'The track curves below the rocky slope toward open ground.', 649, 525,
      ['lamorak-meliagaunce-beauty-duel-road']],
    ['onward-road', 'Track beyond the valley bend', 'The road continues beyond the chapel through another stretch of woodland.',
      1035, 218, ['arthur-lamorak-unrecognized-joust-road']],
  ])

addRelief('joyous-gard-outing-well', 'Well in the woods near Joyous Gard',
  'An interpreted topographic relief of the well visited by Tristram and Palamides.', [
    ['well', 'Woodland well', 'A pool gathers below the rocks at the end of a woodland track.', 945, 468,
      ['joyous-gard-forest-outing-well']],
  ], null, [1536, 1024])

addRelief('joyous-gard-reflection-well', 'Woodland well near Joyous Gard',
  'An interpreted relief of the well and the approach through the woods.', [
    ['well', 'Woodland well', 'The well stands in a clearing where the wooded ground opens out.', 1144, 448,
      ['palamides-joyous-gard-reflection-well']],
    ['approach', 'Woodland approach', 'A track leads through the trees to the clearing by the well.', 373, 753,
      ['palamides-joyous-gard-reflection-well-approach']],
  ])

addRelief('dalan-pursuit-road', 'Road in Book X',
  'An interpreted relief of the road where Dalan meets the travelling knights.', [
    ['road', 'Roadside hollow', 'Open grass beside the road at the foot of a low crag.', 1017, 568,
      ['dalan-breuse-pursuit-road']],
  ])

addRelief('bedegraine-castle', 'Castle of Bedegraine',
  'An interpreted relief of the castle above its wooded approach.', [
    ['castle', 'Castle enclosure', 'The enclosed court inside the castle walls.', 1148, 211,
      ['bedegraine-castle']],
    ['outside-walls', 'Slope outside the castle', 'The open slope lies below the wall and gate.',
      1008, 423, ['bedegraine-castle-siege-lines']],
  ])

addRelief('champayne-camp', 'Valley camp in Champayne',
  'An interpreted relief of the valley where Arthur pitches his tents.', [
    ['camp', 'Valley encampment', 'Canvas tents on the sheltered valley floor.', 1062, 497,
      ['arthur-champayne-valley-camp']],
  ])

addRelief('galahad-knighting-abbey', 'Galahad’s knighting abbey',
  'An interpreted topographic relief of the abbey of nuns in the forest valley. The plan and the position of the abbess’s room are editorial. The text places the knighting at the abbey without specifying a room.', [
    ['abbey', 'Abbey enclosure', 'The abbey gate opens onto grounds around the church and cloister.',
      816, 523, ['galahad-knighting-nuns-abbey']],
    ['abbess', 'Abbess’s chamber', 'The abbess’s chamber lies in the range overlooking the cloister.',
      1167, 363, ['galahad-abbey-abbess-chamber']],
  ], null, [1774, 887])

addRelief('arthur-nuns-abbey', 'Nuns’ abbey in Book IV',
  'An interpreted relief of the abbey and its rooms for the wounded guests.', [
    ['abbey', 'Abbey infirmary', 'A room for the wounded guests within the abbey.', 1340, 528,
      ['arthur-accolon-nuns-abbey']],
    ['bed', 'Arthur’s bedchamber', 'The sleeping place assigned to Arthur.', 1290, 533,
      ['arthur-nuns-abbey-bedchamber']],
  ])

addRelief('morgan-tristram-hall', 'Castle hall in Book IX',
  'An interpreted cutaway of the hall where Morgan receives Tristram.', [
    ['table', 'Hall table', 'Benches flank the long table below the hearth.', 660, 593,
      ['morgan-tristram-shield-castle-table']],
    ['castle', 'Castle of Morgan', 'The fortified hall opens onto a passage within the castle walls.', 1177, 454,
      ['morgan-tristram-shield-castle']],
  ], null, [1536, 1024])

addRelief('white-shield-valley', 'Valley hermitage in Book XIII',
  'An interpreted relief of the hermitage and the nearby riding ground.', [
    ['ground', 'Ground by the hermitage', 'Open grass beside the hermitage approach.', 944, 447,
      ['white-shield-hermitage-valley']],
  ])

addRelief('westminster-maying', 'May meadows outside Westminster',
  'An interpreted relief of the woods and meadows visited in May.', [
    ['meadow', 'Woods and meadows', 'Flowering hedges and grass beside a grove.', 931, 564,
      ['westminster-maying-woods-meadows']],
    ['route', 'Meadow riding route', 'The riding path through the spring meadows.', 251, 410,
      ['westminster-maying-ambush', 'westminster-maying-captive-transfer']],
    ['far-track', 'Track beyond the meadow', 'The riding path bends uphill past the hedgerow.',
      626, 205, ['queen-ring-messenger-escape-road']],
  ])

addRelief('book-twelve-encounter-ground', 'Encounter ground in Book XII',
  'An interpreted relief of the open riding ground and nearby tree.', [
    ['ground', 'Open encounter ground', 'Grass beside the track with a tree at its edge.', 841, 478,
      ['tristram-palamides-final-duel-ground']],
  ])

addRelief('rience-woodland-road', 'Road and wood in Book II',
  'An interpreted relief of the highway, roadside wood and narrow place in the encounter with Rience.', [
    ['road', 'Open road', 'The road climbs from the valley toward a wood.',
      603, 553, ['balin-rience-road']],
    ['wood', 'Roadside wood', 'A clearing opens among the trees beside the road.',
      1225, 533, ['balin-rience-roadside-wood']],
    ['approach', 'Road below the ridge', 'The rising road curves toward a gap.',
      1232, 244, ['rience-narrow-road-approach']],
    ['gap', 'Narrow passage', 'The track passes between the sides of the ridge.',
      1370, 170, ['rience-narrow-road-ambush']],
  ])

addRelief('terrabil-field', 'Terrabil and the field',
  'An interpreted relief of the castle and the open field before it.', [
    ['castle', 'Terrabil castle', 'The castle above the open plain.', 1039, 102, ['terrabil']],
    ['field', 'Field before Terrabil', 'Broad open grass between low ridges.', 814, 446, ['terrabil-battlefield']],
    ['siege', 'Ground below the castle', 'The ground outside the castle walls.',
      1042, 177, ['terrabil-siege', 'uther-pavilion']],
    ['postern-side', 'Slope outside the castle wall', 'The postern opens onto the side of the ridge below Terrabil.',
      1166, 135, ['terrabil-postern-sortie']],
    ['outer-track', 'Outer approach to Terrabil', 'A track descends between the ridges toward the field.',
      401, 380, ['lot-delayed-terrabil-approach']],
  ])

addRelief('south-marches-castle', 'Castle in the South Marches',
  'An interpreted relief of the duke’s castle and its court.', [
    ['court', 'Castle court', 'The broad grass court inside the walls.', 950, 353,
      ['south-marches-duke-castle-court']],
    ['gate', 'Castle gate', 'The gate at the head of the approach.', 821, 575,
      ['south-marches-duke-castle-gate', 'south-marches-duke-castle-entry']],
    ['interior', 'Way into the castle rooms', 'Access to the hall and guest lodging.', 1019, 215,
      [], 'morte-map-south-marches-interior'],
  ])

addRelief('south-marches-interior', 'Rooms of the South Marches castle',
  'An interpreted cutaway of the hall, separate guest chambers and stable.', [
    ['hall', 'Duke’s hall', 'The audience and dining hall.', 441, 476, ['south-marches-duke-castle-hall']],
    ['marhaus-room', 'Knight’s guest chamber', 'A separate chamber for the visiting knight.', 984, 279, ['south-marches-marhaus-guest-chamber']],
    ['guide-room', 'Guide’s guest chamber', 'The guide’s separate lodging.', 979, 542, ['south-marches-guide-guest-chamber']],
    ['stable', 'Castle stable', 'Stalls in the stable wing.', 1452, 389, ['south-marches-duke-castle-stable']],
  ], 'morte-map-south-marches-castle')

addRelief('rowse-castle', 'Rowse Castle',
  'An interpreted topographic relief of the approach, barbican, drawbridge and tower over the gate. The castle’s layout is editorial.', [
    ['approach', 'Track below Rowse Castle', 'The track climbs the hillside toward the defenses.',
      815, 764, ['rowse-castle-outside']],
    ['barbican', 'Barbican', 'The outer work guards the approach to the drawbridge.',
      1016, 583, ['rowse-castle-barbican']],
    ['tower', 'Tower over the gate', 'The tower rises at the inner end of the bridge.',
      900, 227, ['rowse-castle-gate-tower']],
    ['hall-access', 'Way to the hall', 'The hall stands in the enclosure beyond the gate.',
      1157, 228, [], 'morte-map-rowse-castle-hall'],
  ], null, [1774, 887])

addRelief('rowse-castle-hall', 'Hall at Rowse Castle',
  'An interpreted cutaway of the hall where Gareth is lodged. The text leaves the position of the morning farewell unspecified.', [
    ['hall', 'Great hall', 'Long tables face the hearth inside the stone hall.',
      884, 416, ['rowse-castle-hall']],
    ['farewell', 'Hall doorway', 'The hall opens onto a paved threshold.',
      913, 710, ['rowse-castle-farewell']],
  ], 'morte-map-rowse-castle', [1774, 887])

addRelief('rowse-mountain', 'Mountain route in Book VII',
  'An interpreted relief of the mountain ground where Gareth meets the duke.', [
    ['shelf', 'Open mountain ground', 'A broad grassy shelf beside the riding track.', 1014, 465,
      ['rowse-duke-mountain-encounter']],
  ])

addRelief('phelot-elm', 'Elm in Book VI',
  'An interpreted relief of the elm and the ground below it.', [
    ['tree', 'Tall elm', 'The elm beside the castle approach.', 1057, 608, ['phelot-high-elm']],
    ['bough', 'Elm bough', 'A bough above the clearing.', 1154, 405, ['phelot-high-elm-bough']],
    ['ground', 'Ground below the elm', 'Open grass below the tree.', 1129, 692, ['phelot-high-elm-ground']],
  ])

addRelief('book-fourteen-gravel-pavilion', 'Pavilion on the gravel',
  'An interpreted relief of the gravel shore and canvas shelter.', [
    ['pavilion', 'Shore pavilion', 'A canvas shelter on the gravel above the water.', 966, 469,
      ['percivale-temptation-gravel-pavilion']],
  ])

addRelief('evelake-monastery', 'Fortified monastery in Book XIV',
  'An interpreted topographic relief of the religious house with walls and deep ditches. The chancel cutaway shows the relative positions of the altar and the enclosed bed.', [
    ['monastery', 'Monastery enclosure', 'A gate crosses the ditch into the walled grounds beside the cloister.',
      569, 558, ['evelake-fortified-monastery', 'mordrains-long-vigil-abbey']],
    ['altar', 'Altar', 'A stone altar stands at the end of the church.',
      1377, 298, ['evelake-monastery-altar']],
    ['bed', 'Iron-enclosed bed', 'An iron grille surrounds the bed beside the altar.',
      1286, 365, ['evelake-monastery-iron-enclosed-bed']],
  ], null, [1774, 887])

addRelief('percivale-rescue-valley', 'Valley and forest of Percivale’s rescue',
  'An interpreted topographic relief of the valley and the thick forest reached during the pursuit. The road and encounter positions are editorial.', [
    ['valley', 'Open valley ground', 'A track crosses the grass between the ridges.',
      812, 541, ['percivale-twenty-men-bier-valley']],
    ['forest', 'Track into the forest', 'The track bends into dense woodland at the edge of the valley.',
      1437, 620, ['percivale-galahad-rescue-forest']],
  ], null, [1774, 887])

addRelief('percivale-yeoman-road', 'The yeoman’s road in Book XIV',
  'An interpreted topographic relief of the road, the tree where Percivale sits and the ground where he rests after the pursuit. The positions and distances are editorial.', [
    ['road', 'Riding track below the tree', 'The track climbs out of the woods beside open grass.',
      213, 628, ['percivale-yeoman-black-steed-road']],
    ['tree', 'Roadside tree', 'A tree shades the verge above the lower bend.',
      453, 574, ['percivale-under-tree-after-yeoman']],
    ['pursuit', 'Upper stretch of track', 'The track rises across the open slope before bending toward the woods.',
      1314, 311, ['percivale-black-steed-thief-pursuit']],
    ['rest', 'Open ground beside the upper bend', 'A patch of open ground lies between the track and the trees.',
      1546, 207, ['percivale-despair-resting-place']],
  ], null, [1774, 887])

addRelief('percivale-wild-valley', 'Wild valley in Book XIV',
  'An interpreted relief of the valley below the rocky approach.', [
    ['floor', 'Valley floor', 'Open ground enclosed by rocky slopes.', 760, 501,
      ['percivale-lion-serpent-valley']],
  ])

addRelief('pedivere-valley', 'Valley road in Book VI',
  'An interpreted relief of the valley road travelled by Launcelot and Pedivere.', [
    ['pursuit', 'Bend in the valley road',
      'The valley road bends between the rising slopes.',
      948, 671, ['pedivere-wife-pursuit-valley']],
    ['road', 'Valley road', 'A winding riding track between the valley slopes.', 912, 579,
      ['pedivere-guarded-valley-road']],
  ])

addRelief('four-fellows-riding-ground', 'Riding ground in Book VI',
  'An interpreted relief of the ground where Launcelot meets the four knights.', [
    ['track', 'Open riding ground', 'A track crosses open ground between low hills.', 825, 451,
      ['launcelot-four-fellows-joust']],
    ['oak', 'Oak beside the riding ground', 'The trees stand above the open track at the foot of the slope.', 100, 599,
      ['launcelot-four-fellows-oak']],
  ])

addRelief('launcelot-black-rider-river', 'Mortoise river valley',
  'An interpreted topographic relief of the mountain valley, difficult river crossing and far bank. Book XVII names the water as Mortoise. The shape of the valley, crossing line and boarding point are editorial.', [
    ['valley', 'Valley approach', 'The valley opens onto grassy ground beside the river.',
      433, 640, ['launcelot-black-rider-river-valley']],
    ['crossing', 'Rocky river crossing', 'Swift water runs among exposed stones.',
      860, 524, ['launcelot-black-rider-river-crossing']],
    ['far-bank', 'Far bank', 'A track climbs past rock outcrops above the water.',
      1351, 352, ['launcelot-black-rider-far-bank']],
    ['resting-bank', 'Grass above the far bank', 'Grassy ground lies between the descending track and the rocks along the river.',
      1187, 332, ['launcelot-mortoise-bank']],
    ['boarding-bank', 'Waterside below the track', 'The track meets a low stretch of stony bank.',
      1256, 426, ['percivale-sister-barge-boarding-shore']],
  ], null, [1774, 887])

addRelief('book-fifteen-apple-tree-valley', 'Apple-tree valley in Book XV',
  'An interpreted topographic relief of the valley where Launcelot rests after the tournament. The slopes and riding track are editorial.', [
    ['tree', 'Apple tree in the valley', 'An apple tree shades the grass on the valley floor.',
      786, 580, ['launcelot-apple-tree-valley']],
  ], null, [1774, 887])

addRelief('book-fifteen-vision-cross', 'Forest road and wayside cross in Book XV',
  'An interpreted topographic relief of the forest meeting, the cross and the following day’s ride. The road and distances are editorial.', [
    ['forest', 'Track through the forest', 'The track descends between trees toward open grass.',
      245, 473, ['launcelot-further-revelation-forest-road']],
    ['cross', 'Wayside cross', 'A stone cross stands on a grassy verge beside the road.',
      887, 593, ['launcelot-further-vision-night-cross']],
    ['onward', 'Open road beyond the cross', 'The track curves across the slope before continuing down the valley.',
      1534, 553, ['launcelot-recovered-horse-road']],
  ], null, [1774, 887])

addRelief('book-fifteen-tournament', 'Castle tournament and forest in Book XV',
  'An interpreted topographic relief of the castle tournament and the forest where Launcelot is taken afterward. The layout, pavilions and route are editorial.', [
    ['field', 'Castle tournament field', 'An open riding field lies below the castle.',
      807, 456, ['launcelot-black-white-tournament']],
    ['forest', 'Forest clearing beyond the field', 'A track leaves the field and bends into a small clearing among the trees.',
      1570, 384, ['launcelot-tournament-capture-forest']],
  ], null, [1774, 887])

addRelief('book-fifteen-recluse', 'Chapel of the recluse in Book XV',
  'An interpreted topographic relief of the chapel and the track beside it.', [
    ['window', 'Chapel window', 'A low window faces the track as it bends around the chapel.', 799, 519,
      ['launcelot-tournament-recluse-chapel']],
  ], null, [1536, 1024])

addRelief('tramtrist-bath', 'Bath chamber in Book VIII',
  'An interpreted cutaway of the bath chamber at the Irish court.', [
    ['bath', 'Bath chamber', 'A wooden tub stands inside the chamber beside the hearth.', 385, 490,
      ['tramtrist-bath-chamber']],
  ], null, [1536, 1024])

addRelief('tristram-birth-forest', 'Forest of Tristram’s birth',
  'An interpreted topographic relief of Elizabeth’s search and the tree where her attendant lays her after the birth. The route and positions are editorial.', [
    ['search', 'Forest track', 'The track climbs through the trees into a hollow.',
      774, 735, ['tristram-birth-forest-search']],
    ['tree', 'Tree in the hollow', 'A broad tree shades the grass beside the track.',
      1203, 466, ['tristram-birth-forest-tree']],
  ], null, [1774, 887])

addRelief('meliodas-enchantress-old-castle', 'Old castle in Book VIII',
  'An interpreted topographic relief of the unnamed old castle where Meliodas is held. The site and building plan are editorial.', [
    ['castle', 'Old castle', 'Weathered walls enclose buildings above the valley track.',
      1112, 424, ['meliodas-enchantress-old-castle']],
  ], null, [1774, 887])

addRelief('liones-royal-household', 'Royal household in Liones',
  'An imagined relief of the royal hall and enclosure in Book VIII. The placement of the hall encounter and the pardon is editorial.', [
    ['hall', 'Royal household', 'The great hall stands within a stone enclosure above the riding track.', 781, 397,
      ['liones-meliodas-royal-household', 'liones-second-poison-encounter']],
    ['quarters', 'Household quarters', 'The side building represents the children’s chamber. The text gives no floor plan.', 1138, 388,
      ['liones-children-chamber']],
    ['open-ground', 'Open ground beside the enclosure', 'Open grass adjoins the entrance to the enclosure.',
      952, 663, ['liones-stepmother-execution-fire']],
  ], null, [1536, 1024])

addRelief('book-fifteen-chapel', 'Wayside chapel in Book XV',
  'An interpreted topographic relief and cutaway of the chapel. The burial site and departure route are editorial.', [
    ['chapel', 'Wayside chapel', 'A track climbs to the stone chapel above the fields.', 810, 421,
      ['launcelot-dead-hermit-chapel']],
    ['burial', 'Grass beside the chapel', 'A grassy shelf lies alongside the chapel wall.',
      956, 576, ['dead-hermit-burial-place']],
    ['departure', 'Downhill track', 'The track curves away from the chapel into the fields.',
      521, 749, ['launcelot-dead-hermit-chapel-departure']],
  ], null, [1536, 1024])

addRelief('book-fifteen-hermitage', 'Hermitage in Book XV',
  'An interpreted relief of the hermitage where Launcelot lodges.', [
    ['dwelling', 'Hermitage dwelling', 'A stone dwelling set back from the approach path.', 989, 359,
      ['launcelot-ancestral-vision-hermitage']],
  ])

addRelief('grail-white-abbey', 'White Abbey in Book XIII',
  'An interpreted relief of the abbey enclosure, chapel and churchyard.', [
    ['lodging', 'Abbey guest hall', 'The lodging within the abbey enclosure.', 1310, 345,
      ['grail-white-abbey', 'galahad-white-shield-abbey']],
    ['altar', 'Behind the altar', 'The space at the far end of the chapel.', 668, 140, ['grail-white-abbey-altar']],
    ['gate', 'Abbey gate', 'The gateway onto the path outside.', 779, 700, ['grail-white-abbey-departure']],
    ['yard', 'Churchyard', 'The open ground beside the chapel.', 398, 532, ['white-abbey-noisy-tomb-churchyard']],
    ['tomb', 'Stone tomb', 'A stone tomb within the churchyard.', 496, 570, ['white-abbey-noisy-tomb']],
  ])

addRelief('carteloise', 'Carteloise',
  'An interpreted relief of the port and fortress in the Scottish marches.', [
    ['port', 'Port below Carteloise', 'A sheltered landing below the fortress.', 423, 731,
      ['carteloise-scottish-marches-port']],
    ['hall', 'Fortress hall', 'The broad hall inside the fortress walls.', 1240, 263,
      ['carteloise-fortress-hall']],
    ['burial', 'Ground within the fortress walls', 'A patch of open ground lies beside the hall inside the fortress walls.',
      1023, 367, ['carteloise-hernox-burial']],
  ])

addRelief('gawaine-ector-forester-house', 'Forester’s lodging in Book XVI',
  'An interpreted topographic relief of the forester’s house where Gawaine and Ector lodge. The layout and terrain are editorial.', [
    ['house', 'Forester’s house', 'A house stands in a fenced clearing beside a woodland track.',
      581, 480, ['gawaine-ector-forester-house']],
  ], null, [1774, 887])

addRelief('bors-second-hostess', 'Bors’s overnight lodging in Book XVI',
  'An interpreted topographic relief of the lodging where a lady who knows Bors receives him. The source leaves the terrain and buildings unspecified.', [
    ['lodging', 'Roadside lodging', 'A timber hall stands beside an enclosed yard above the road.',
      532, 475, ['bors-second-hostess-lodging']],
  ], null, [1774, 887])

addRelief('bors-old-lady-lodging', 'Lodging and valley road in Book XVI',
  'An interpreted topographic relief of the old lady’s lodging and the valley road Bors reaches afterward. The terrain, building and distance are editorial.', [
    ['lodging', 'The old lady’s lodging', 'A stone house stands behind a walled garden beside the road.',
      371, 474, ['bors-old-lady-overnight-lodging']],
    ['valley', 'Bend in the valley road', 'The road curves across the pasture below wooded slopes.',
      1073, 446, ['bors-lionel-tournament-valley-road']],
  ], null, [1774, 887])

addRelief('bors-coastal-abbey', 'Coastal abbey in Book XVI',
  'An interpreted topographic relief of the abbey and the route through the broken wall toward the shore. The layout and coastline are editorial.', [
    ['abbey', 'Abbey enclosure', 'A cloister and church stand within a low wall above the shore.',
      674, 285, ['bors-coastal-abbey']],
    ['road', 'Track through the broken wall', 'The track emerges from a breach and descends toward the beach.',
      816, 377, ['bors-coastal-abbey-shore-road']],
  ], null, [1774, 887])

addRelief('bors-dry-tree', 'Dry tree in Book XVI',
  'An interpreted topographic relief of the place where Bors sees the great bird. The track and terrain are editorial.', [
    ['tree', 'Dry tree beside the track', 'The bare tree stands on a grassy shelf above the riding track.',
      1124, 440, ['bors-great-bird-dry-tree']],
  ], null, [1774, 887])

addRelief('bors-confession-hermitage', 'Bors’s confession hermitage',
  'An interpreted topographic relief of the hermitage and the road where Bors meets its hermit. The distance between them and the terrain are editorial.', [
    ['chapel', 'Hermitage chapel', 'The chapel stands beside a small dwelling above the woods.',
      327, 194, ['bors-grail-confession-hermitage']],
    ['road', 'Riding road below the hermitage', 'A hillside path meets the road as it crosses open grass.',
      940, 769, ['bors-confession-hermit-road']],
  ], null, [1774, 887])

addRelief('bors-two-roads', 'The two roads in Book XVI',
  'An interpreted topographic relief of the parting of the ways and the surrounding roads. The branches, distances and encounter positions are editorial.', [
    ['fork', 'Parting of the ways', 'The riding road divides beside the forest.',
      837, 618, ['bors-lionel-maiden-crossroads']],
    ['woodland-approach', 'Branch toward the trees', 'One track bends into a wooded hollow.',
      640, 510, ['bors-maiden-abduction-side-road']],
    ['clearing', 'Forest clearing', 'A recess opens beside the woodland track.',
      442, 224, ['bors-maiden-rescue-combat']],
    ['return', 'Road beside the clearing', 'The track turns around the clearing and continues beyond it.',
      307, 277, ['bors-maiden-return-road']],
    ['outlying', 'Track across the open slope', 'The other branch climbs to an outlying bend.',
      1312, 319, ['bors-lionel-tracking-road']],
  ], null, [1774, 887])

addRelief('bors-pridam-field', 'Field of the land dispute in Book XVI',
  'An interpreted relief of the field where the two claimants and their champions meet.', [
    ['field', 'Open field', 'Open grass spreads between wooded slopes and two approach tracks.', 760, 510,
      ['bors-pridam-combat-field']],
    ['approach', 'Track into the field', 'A track descends from the edge of the woods into open grass.',
      178, 340, ['bors-pridam-combat-approach']],
  ], null, [1536, 1024])

addRelief('bors-woodland-hillside', 'Rocky hillside in Book XVI',
  'An interpreted relief of the ground Bors sees after the tower and chapel vanish.', [
    ['track', 'Track below the hillside', 'The path bends around a rocky slope.', 1133, 773,
      ['bors-deceptive-tower-site']],
    ['onward', 'Path beyond the slope', 'The narrow hillside path curves around a shelf above the valley.',
      268, 506, ['bors-post-deception-road']],
  ], null, [1536, 1024])

addRelief('bors-woodland-tower', 'Tower and chapel in Book XVI',
  'An interpreted relief and cutaway of the tower and nearby chapel. The approach and the position of the roadside bush are editorial.', [
    ['approach', 'Road below the ridge', 'A track curves around the foot of the rocky ridge.',
      981, 925, ['bors-false-lionel-report-road']],
    ['verge', 'Bushes near the hillside track', 'Low shrubs grow below the chapel shelf.',
      299, 553, ['bors-false-lionel-bush']],
    ['chapel', 'Chapel', 'A small stone chapel stands along the hillside path.', 249, 410,
      ['bors-deceptive-tower-chapel']],
    ['path', 'Path from the chapel toward the tower', 'A hillside track winds between the chapel and the tower.',
      395, 535, ['bors-deceptive-chapel-to-tower']],
    ['hall', 'Tower hall', 'A hearth and long table furnish the hall within the tower.', 905, 537,
      ['bors-deceptive-tower-hall']],
    ['battlements', 'Battlements', 'A parapet surrounds the open roof above the hall.', 865, 157,
      ['bors-deceptive-tower-battlement']],
    ['foot', 'Ground below the tower', 'The track bends across open ground below the entrance.', 1133, 773,
      ['bors-deceptive-tower-foot']],
  ], null, [1536, 1024])

addRelief('bors-high-tower', 'High tower in Book XVI',
  'An interpreted cutaway of the high tower reached by Bors.', [
    ['lodging', 'Upper tower lodging', 'A supper table and sleeping alcove on the upper floor.', 1104, 216,
      ['bors-high-tower-lodging']],
    ['chapel-entry', 'Chapel access', 'Access to the chapel visited from the tower.', 1055, 488,
      [], 'morte-map-bors-tower-chapel'],
  ])

addRelief('bors-tower-chapel', 'Chapel at the high tower',
  'An interpreted cutaway of the chapel where Bors attends service.', [
    ['chapel', 'Chapel interior', 'Benches face the stone altar.', 820, 600,
      ['bors-high-tower-chapel']],
  ], 'morte-map-bors-high-tower')

addRelief('book-ten-passing-road', 'Riding road in Book X',
  'An interpreted relief of the unnamed road where the two parties meet.', [
    ['road', 'Passing place', 'Open ground beside the track between low ridges.', 846, 475,
      ['berrant-segwarides-road']],
  ])

addRelief('surluse-arthur-castle', 'Castle beside Surluse',
  'An interpreted relief of the castle and open ground beside it.', [
    ['ground', 'Ground beside the castle', 'Open grass below the castle gate.', 1015, 658,
      ['arthur-castle-beside-surluse']],
    ['road', 'Road below the castle', 'The track descends from the gate along the wooded river slope.', 574, 551,
      ['arthur-castle-beside-surluse-departure']],
  ])

addRelief('anguish-tournament', 'King Anguish’s tournament in Book VIII',
  'An interpreted relief of the Irish tournament ground and the approaches from the royal castle.', [
    ['field', 'Tournament field', 'Open level ground lies below the castle.', 770, 640,
      ['anguish-laundes-tournament-field']],
    ['postern', 'Private postern', 'A small gate opens onto a track to the field.', 694, 326,
      ['anguish-castle-privy-postern']],
    ['bank', 'Ground overlooking the field', 'Higher ground offers a view of the field. The text leaves the exact viewing place unspecified.', 179, 493,
      ['anguish-laundes-tournament-viewing-place']],
    ['outlying-track', 'Track away from the field', 'A track leads beyond the riding ground toward wooded slopes.', 1351, 458,
      ['irish-tournament-palamides-pursuit']],
    ['return-track', 'Track toward the castle', 'The track leads back from Anguish’s tournament field.',
      711, 409, ['tramtrist-return-maiden-meeting']],
    ['royal-castle', 'Irish royal castle', 'The hall and guest lodging lie within the curtain wall.', 519, 161,
      [], 'morte-map-anguish-irish-castle'],
  ], null, [1536, 1024]);

addRelief('anguish-irish-castle', 'Irish royal castle in Book VIII',
  'An interpreted relief of the royal castle with cutaways of the hall and guest chamber.', [
    ['court', 'Castle court', 'The open enclosure between the royal hall and guest lodging.', 859, 539,
      ['anguish-tramtrist-hosting-castle']],
    ['hall', 'Royal hall', 'The audience hall inside the castle.', 754, 290,
      ['anguish-tramtrist-royal-audience', 'anguish-ireland-royal-court', 'anguish-irish-farewell-court']],
    ['guest', 'Guest chamber', 'The castle’s guest chamber has space for a bed and for attendants to work.',
      1278, 543, ['isoud-tramtrist-healing-chamber', 'tramtrist-departure-chamber']],
    ['farewell', 'Quiet place in the royal enclosure', 'A sheltered part of the castle stands beside the guest lodging.',
      1129, 552, ['isoud-tristram-farewell']],
    ['return-court', 'Anguish’s court on Tristram’s return',
      'The royal hall provides space to receive guests and hold an audience.',
      748, 343, ['anguish-tristram-return-court']],
    ['departure-preparations', 'Preparations for Isoud’s departure',
      'The grounds inside the castle walls leave room to gather provisions before a journey.',
      994, 487, ['anguish-isoud-embarkation-preparation']],
  ], 'morte-map-anguish-tournament')

addRelief('tristram-isoud-forest-manor', 'Forest manor in Book VIII',
  'An interpreted topographic relief of the forest refuge and the ground where Tristram is wounded. The text gives no distances or exact position for the encounter.', [
    ['manor', 'Forest manor', 'The manor stands on a rise above the wooded path.',
      451, 266, ['tristram-isoud-forest-manor']],
    ['clearing', 'Open ground in the forest', 'A spreading tree shades the clearing.',
      1323, 566, ['tristram-poison-arrow-forest']],
  ], null, [1774, 887])

addRelief('bragwaine-forest-nunnery', 'Forest tree and nunnery in Book VIII',
  'An interpreted topographic relief of the forest and the nunnery to which Palamides takes Bragwaine. Their spacing and the route are editorial.', [
    ['tree', 'Tree beside the forest path', 'An oak stands on open ground by the woodland trail.',
      308, 718, ['bragwaine-forest-captivity-tree']],
    ['nunnery', 'Nunnery enclosure', 'The approach climbs to the enclosed buildings.',
      1371, 185, ['bragwaine-recovery-nunnery']],
  ], null, [1774, 887])

addRelief('camelot-embassy-storm-landing', 'Landing near Camelot in Book VIII',
  'An interpreted relief of the unnamed shore where the embassy lands after the storm. The coastline and landing point are editorial.', [
    ['shore', 'Embassy landing', 'The beach lies at the foot of a track leading inland.',
      992, 611, ['camelot-embassy-storm-landing']],
  ], null, [1774, 887])

addRelief('isoud-cornwall-marriage-landing', 'Isoud’s landing in Cornwall',
  'An interpreted relief of the unnamed Cornish shore where the barons meet Isoud and Tristram. The coastline and landing point are editorial.', [
    ['shore', 'Cornish landing', 'A path crosses the stony strand below the headland.',
      1045, 631, ['isoud-cornwall-marriage-landing']],
  ], null, [1774, 887])

addRelief('tristram-andret-pursuit-road', 'Road where Tristram meets Andret',
  'An interpreted topographic relief of the unnamed road where Andret reports his encounter. The route and terrain are editorial.', [
    ['road', 'Track across the saddle', 'The track climbs between low rocky outcrops.',
      836, 501, ['tristram-andret-pursuit-road']],
  ], null, [1774, 887])

addRelief('tristram-isoud-removal-hunting-forest', 'Tristram’s hunting forest in Book VIII',
  'An interpreted topographic relief of the unnamed forest where Tristram is hunting while Mark looks for him. The terrain and position are editorial.', [
    ['glade', 'Hunting trail', 'The trail bends past a small glade between wooded ridges.',
      1290, 691, ['tristram-isoud-removal-hunting-forest']],
  ], null, [1774, 887])

addRelief('tintagil-segwarides-road', 'Riding roads near Tintagil in Book VIII',
  'An interpreted topographic relief of the night encounter and the later pursuit toward Tintagil. The text gives no exact routes or sites. The relief places the encounters on separate stretches of track.', [
    ['ambush', 'Wooded bend', 'A riding track bends below the trees.',
      365, 383, ['mark-tristram-night-ambush-road']],
    ['pursuit', 'Road toward Tintagil', 'The track curves across open ground toward the headland.',
      1142, 397, ['segwarides-tristram-tintagil-pursuit-road']],
  ], null, [1774, 887])

addRelief('segwarides-house', 'House of Segwarides',
  'An interpreted topographic relief and cutaway of the household in Book VIII. The postern is named in the text. The building plan and placement of the recovery room are editorial.', [
    ['postern', 'Postern', 'A narrow doorway opens onto the track along the wall.',
      1368, 450, ['segwarides-house-postern']],
    ['bedchamber', 'Bedchamber', 'The cutaway shows a bed in the chamber above the enclosure wall.',
      1171, 358, ['segwarides-house-bedchamber']],
    ['recovery', 'Household recovery room', 'A private chamber lies within Segwarides’s household.',
      1353, 311, ['segwarides-house-recovery-chamber']],
  ], null, [1774, 887])

addRelief('segwarides-wounded-abbey', 'Abbey where Segwarides is tended',
  'An interpreted relief of the unnamed abbey where Segwarides receives his wife while wounded. Its site and architecture are editorial.', [
    ['abbey', 'Abbey precinct', 'The abbey stands on a terrace above the fields.',
      1162, 395, ['segwarides-wounded-abbey']],
  ], null, [1774, 887])

addRelief('tristram-white-hands-wedding-bedchamber', 'Wedding chamber in Brittany',
  'An interpreted cutaway of the chamber Tristram shares with Isoud of the White Hands after their wedding. The building and furnishings are editorial.', [
    ['chamber', 'Wedding chamber', 'A curtained bed stands at the far side of the stone chamber.',
      470, 452, ['tristram-white-hands-wedding-bedchamber']],
  ], null, [1774, 887])

addRelief('tristram-mark-quarrel-forest', 'Forest after the quarrel with Mark',
  'An interpreted topographic relief of the unnamed forest into which Tristram rides after the quarrel. The terrain and route are editorial.', [
    ['clearing', 'Woodland clearing', 'The track skirts open grass between wooded slopes.',
      1036, 560, ['tristram-mark-quarrel-forest']],
  ], null, [1774, 887])

addRelief('lamorak-morgan-horn-road', 'Road of Morgan’s messenger',
  'An interpreted topographic relief of the unnamed road where Lamorak and Driant meet Morgan’s messenger. The route and terrain are editorial.', [
    ['ridge', 'Track along the ridge', 'The track curves up from the hollow to the crest.',
      901, 544, ['lamorak-morgan-horn-road']],
  ], null, [1774, 887])

addRelief('howell-brittany-town', 'Howell’s town and the siege in Brittany',
  'An interpreted topographic relief of the town Howell defends against Earl Grip. The town plan and the placement of the court and wedding scenes are editorial.', [
    ['town', 'Inside the town', 'The lower streets lead from the outer gate toward the royal enclosure.',
      377, 283, ['howell-grip-besieged-town']],
    ['lines', 'Siege ground outside the walls', 'The siege tents stand across the open ground from the town.',
      1570, 282, ['howell-grip-siege-outside']],
    ['field', 'Field beyond the town gate', 'Open grass lies below the walls along the road.',
      821, 588, ['howell-grip-battlefield']],
    ['reception', 'Court of the royal hall', 'The hall faces an open enclosure above the town.',
      479, 165, ['howell-brittany-victory-reception']],
    ['healing', 'Royal lodging', 'A sheltered building stands within Howel’s town precinct.',
      372, 115, ['howell-brittany-healing-court']],
    ['wedding', 'Chapel precinct', 'The chapel stands within the walls of Howel’s town.',
      741, 157, ['howell-brittany-tristram-wedding']],
  ], null, [1774, 887])

addRelief('tristram-sea-rock-chapel', 'Chapel above the sea crags',
  'An interpreted topographic cutaway of the chapel, cliff and crags in Book VIII. The text supplies the relative heights. The terrain and exact marker positions are editorial.', [
    ['approach', 'Track to the chapel', 'The track crosses open grass toward the chapel.',
      576, 257, ['tristram-sea-rock-chapel-approach']],
    ['outside', 'Ground outside the chapel', 'A narrow apron of ground lies before the door.',
      880, 424, ['tristram-sea-rock-chapel-outside']],
    ['inside', 'Chapel interior', 'The cutaway shows the chamber and its window over the cliff.',
      1274, 282, ['tristram-sea-rock-chapel-interior']],
    ['crags', 'Crags below the chapel', 'Rock ledges jut out above the water below the cliff.',
      1425, 580, ['tristram-sea-crags-below-chapel']],
    ['search', 'Ground along the cliff', 'Open grass borders the broken slopes near the chapel.',
      678, 444, ['tristram-sea-crags-search']],
    ['top', 'Clifftop above the crags', 'The higher ground overlooks the rocks below.',
      1107, 425, ['tristram-sea-crags-rescue-top']],
  ], null, [1774, 887])

addRelief('marhaus-island', 'Island in Book VIII',
  'An interpreted relief of the island and its two shores.', [
    ['landing', 'Near landing', 'A beach on the edge of the island, open to the sea.', 760, 693, ['tristram-marhaus-duel-island-arrival']],
    ['shore', 'Far shore', 'The shore below the anchored ships.', 960, 193, ['tristram-marhaus-duel-island-far-shore']],
    ['inland', 'Open ground inland', 'Grass between the rocky ridges.', 823, 390, ['tristram-marhaus-duel-island']],
    ['hill', 'Small hill on the island', 'The rise overlooks the open ground on the island.',
      694, 453, ['tristram-marhaus-duel-island-hill']],
    ['ships', 'Ships beyond the far shore', 'Ships lie in the water beyond the far shore of the island.',
      985, 109, ['marhaus-escape-ships']],
  ])

addRelief('tor-pavilions-road', 'Road between the pavilions in Book III',
  'An interpreted relief of the road and the two pavilions seen by Tor.', [
    ['road', 'Road by the two pavilions', 'A riding track between two pavilions with shields.', 841, 476,
      ['tor-first-pavilions-road']],
  ])

addRelief('tor-priory-pavilions', 'Pavilions beside the priory in Book III',
  'An interpreted relief of the second pair of pavilions in Tor’s Book III quest.', [
    ['glade', 'Glade beside the priory', 'A forest path opens into the grass between two shielded pavilions.',
      828, 556, ['tor-priory-pavilions']],
    ['white', 'White pavilion', 'The white pavilion at the edge of the clearing.',
      418, 430, ['tor-priory-white-pavilion']],
    ['other', 'Pavilion with the red shield', 'A pavilion with a red shield stands across the clearing from the white tent.',
      1410, 433, ['tor-priory-other-pavilion']],
  ])

addRelief('delectable-isle', 'The Delectable Isle',
  'An interpreted topographic relief of the isle where Palamides lands. The terrain and exact landing place are editorial.', [
    ['shore', 'Landing on the Delectable Isle', 'A strip of sand lies below the track leading inland.',
      1078, 547, ['delectable-isle']],
  ], null, [1774, 887])

addRelief('hermance-killers-castle', 'Castle of Helius and Helake',
  'An interpreted topographic relief of the unnamed castle where the brothers receive the challenge. The building and terrain are editorial.', [
    ['court', 'Castle court', 'Buildings surround the court inside the walls.',
      1135, 290, ['hermance-killers-castle']],
  ], null, [1774, 887])

addRelief('cornwall-saracen-landing', 'Cornish landing in Book X',
  'An interpreted topographic relief of the unnamed coast defended by Boudwin. The coastline, landing point and positions of the vessels are editorial.', [
    ['shore', 'Cornish shore', 'The strand curves around the bay below the coastal track.',
      1330, 572, ['cornwall-saracen-landing']],
  ], null, [1774, 887])

addRelief('red-city-lists', 'Red City and the lists',
  'An interpreted relief of Red City and the enclosed riding ground.', [
    ['city', 'Red City', 'The streets within the city walls.', 1017, 285, ['red-city']],
    ['lodging', 'Lodging within the walls', 'A house near the Red City’s square offers lodging within the walls.',
      1040, 254, ['red-city-palamides-lodging']],
    ['lists', 'The lists', 'An enclosed stretch of grass for mounted contests.', 360, 607, ['red-city-lists']],
    ['approach', 'Approach to Red City', 'Open ground on the road approaching the city.', 657, 532, ['delectable-isle-red-city-approach']],
  ])

addRelief('book-fourteen-silk-ship', 'Black-silk ship in Book XIV',
  'An interpreted relief of the covered vessel below the rocky shore.', [
    ['ship', 'Covered vessel', 'A vessel draped in black silk near the foot of the rock.', 441, 634,
      ['percivale-black-silk-ship']],
  ])

addRelief('pellinore-valley-well', 'Well in Pellinore’s valley',
  'An interpreted topographic relief of the well beside Pellinore’s riding track in Book III.', [
    ['well', 'Valley well', 'A low stone well stands beside the track on the grassy valley floor.', 1007, 523,
      ['pellinore-valley-well']],
  ])

addRelief('pellinore-well-burial-hermitage', 'Hermitage on Pellinore’s return',
  'An interpreted relief of the unnamed hermitage that Pellinore visits after returning to the valley well. Its position and buildings are editorial.', [
    ['chapel', 'Hermitage door', 'A small stone chapel stands above the valley track.',
      965, 471, ['pellinore-well-burial-hermitage']],
  ], null, [1774, 887])

addRelief('tor-priory-road-hermitage', 'Hermitage on Tor’s road',
  'An interpreted relief of the unnamed hermitage where Tor and the dwarf stay overnight and hear mass. Its position and buildings are editorial.', [
    ['chapel', 'Hermitage door', 'The chapel and dwelling stand within a low enclosure.',
      986, 487, ['tor-priory-road-hermitage']],
  ], null, [1774, 887])

addRelief('meliot-valley-lodging', 'Lodging in Pellinore’s valley',
  'An interpreted relief of the unnamed lodging in the valley. Its position and buildings are editorial.', [
    ['house', 'Valley lodging', 'The house stands by a branch of the valley track.',
      637, 577, ['meliot-valley-lodging']],
  ], null, [1774, 887])

addRelief('pellinore-rescue-valley', 'Valley in Book III',
  'An interpreted relief of the valley where Pellinore finds the two knights. The position of the roadside meeting is editorial.', [
    ['approach', 'Valley approach', 'The riding track descends between the slopes to the open valley floor.',
      274, 474, ['pellinore-valley-road']],
    ['floor', 'Valley floor', 'Open grass below the enclosing slopes.', 832, 531,
      ['pellinore-rescue-valley-duel']],
    ['pavilions', 'The pavilions', 'Two cloth pavilions stand beside the riding track near the trees.', 1258, 497,
      ['pellinore-rescue-valley-pavilions']],
  ])

addRelief('book-ten-neighbour-castle', 'Castle and riding ground in Book X',
  'An interpreted relief of the castle where Alisander encounters Malgrin.', [
    ['ground', 'Castle forecourt', 'Open riding ground before the castle gate.', 930, 494,
      ['malgrin-neighbour-castle']],
    ['interior-access', 'Castle entrance', 'An arched gate leads into the castle.', 997, 371,
      [], 'morte-map-malgrin-castle-interior'],
  ])

addRelief('malgrin-castle-interior', 'Castle interior in Book X',
  'An interpreted architectural cutaway of the castle beyond the riding ground.', [
    ['room', 'Castle interior', 'A stone passage connects the chamber to the other rooms.', 868, 394,
      ['malgrin-neighbour-castle-interior']],
  ], 'morte-map-book-ten-neighbour-castle', [1536, 1024])

addRelief('magouns', 'Castle of Magouns',
  'An interpreted relief of the castle Malory identifies with the later Arundel.', [
    ['castle', 'Castle enclosure', 'The enclosed castle grounds above the approach road.', 844, 415,
      ['magouns-arundel']],
    ['chapel-access', 'Way to the place of mass', 'The way to the chapel leads through the enclosed grounds.',
      1057, 437, [], 'morte-map-magouns-knighting-chapel'],
  ])

addRelief('magouns-knighting-chapel', 'Place of mass at Magouns',
  'An interpreted cutaway of the chapel used for Alisander’s knighting mass. The text describes the mass and the ceremony but gives no building plan.', [
    ['altar', 'Space before the altar', 'The nave opens toward a stone altar at its far end.',
      750, 373, ['arundel-knighting-mass']],
  ], 'morte-map-magouns', [1774, 887])

addRelief('anglides-sadok-flight-road', 'Road of Anglides’s flight',
  'An interpreted topographic relief of the unnamed road where Sadok overtakes Anglides. The text gives a distance but leaves the terrain and precise site unspecified.', [
    ['bend', 'Open bend in the road', 'The track widens across open ground between the hills.',
      1095, 425, ['anglides-sadok-flight-road']],
  ], null, [1774, 887])

addRelief('mark-boudwin-dinner-hall', 'Mark’s dinner with Boudwin',
  'An interpreted cutaway of the unnamed hall where Mark receives Boudwin and Anglides. The features and room plan are editorial.', [
    ['table', 'Dining hall', 'The long table stands between the hearth and the window.',
      890, 491, ['mark-boudwin-murder-dinner']],
  ], null, [1774, 887])

addRelief('book-ten-leafy-road', 'Hermitage and leafy road in Book X',
  'An interpreted relief of the hermitage and the road beneath the trees.', [
    ['hermitage', 'Woodland hermitage', 'A dwelling set back from the road.', 455, 226,
      ['epinegris-hermitage']],
    ['road', 'Shaded stretch of road', 'The road under the leafy trees outside the hermitage.', 1348, 625,
      ['epinegris-hermitage-leafy-road']],
  ])

addRelief('squire-burial-priory', 'Priory burial ground in Book XI',
  'An interpreted topographic relief of the unnamed burial priory. The terrain, buildings and grave positions are editorial.', [
    ['burial-ground', 'Priory burial ground', 'Low stone walls enclose grass beside the priory church.',
      1538, 408, ['squire-burial-priory']],
  ], null, [1774, 887])

addRelief('persides-own-castle', 'Persides’s own castle',
  'An interpreted topographic relief of Persides’s home, where he lodges Percivale. The location, buildings and approach are editorial.', [
    ['lodging', 'Lodging at Persides’s castle', 'A hall and chapel stand within the walled compound.',
      1218, 362, ['persides-own-castle']],
  ], null, [1774, 887])

addRelief('persides-bridge', 'Stone bridge and castle in Book XI',
  'An interpreted topographic relief of the bridge, the vessel beneath it and the castle reached from the crossing. The valley and relative distances are editorial.', [
    ['bridge', 'Bridge and stone pillar', 'A stone pillar rises above the bridge parapet.',
      1008, 437, ['persides-stone-bridge']],
    ['vessel', 'Vessel below the bridge', 'A small boat floats beneath the stone arch.',
      951, 723, ['persides-bridge-vessel']],
    ['castle', 'Castle above the crossing', 'A tower overlooks the road from the bridge.',
      1463, 163, ['persides-captor-castle']],
  ], null, [1774, 887])

addRelief('goodewin-castle-churchyard', 'Goodewin’s castle and churchyard',
  'An interpreted topographic relief of Goodewin’s castle, court and gate, and the churchyard visited before the brothers return to the castle. The route and layout are editorial.', [
    ['castle', 'Castle hall', 'The hall stands against the upper wall of the castle.',
      547, 135, ['goodewin-castle']],
    ['court', 'Castle court', 'An open yard lies between the hall and the gatehouse.',
      389, 193, ['goodewin-castle-court']],
    ['gate', 'Castle gate', 'The vaulted entrance opens onto the downhill road.',
      543, 342, ['goodewin-castle-gate']],
    ['outside', 'Ground outside the castle', 'A grassy verge lies beside the road below the gatehouse.',
      705, 396, ['goodewin-castle-outside']],
    ['churchyard', 'Churchyard', 'A fenced burial ground surrounds the church below the road.',
      1341, 635, ['goodewin-nearby-churchyard']],
  ], null, [1774, 887])

addRelief('elaine-camelot-departure-forest', 'Forest road from Camelot in Book XI',
  'An interpreted topographic relief of the forest through which Arthur escorts Elaine. The road and terrain are editorial.', [
    ['road', 'Forest road', 'A broad track runs between wooded slopes above a stream.',
      921, 452, ['elaine-camelot-departure-forest']],
  ], null, [1774, 887])

addRelief('pellinore-widow-court', 'Court of Pellinore’s widow',
  'An interpreted topographic relief of the widowed queen’s court and the road her sons take on leaving. The source gives no distance for the squire’s ride, and the layout is editorial.', [
    ['court', 'The widowed queen’s court', 'The hall fronts a paved court beside a walled garden.',
      443, 535, ['pellinore-widow-court']],
    ['road', 'Road beyond the court', 'The lane climbs through open grass toward the trees.',
      1444, 457, ['aglavale-percivale-maternal-courier-road']],
  ], null, [1774, 887])

addRelief('cardican-castle', 'Castle Cardican',
  'An interpreted topographic relief of Cardican, where the brothers lodge in Book XI. The grounds and architecture are editorial.', [
    ['lodging', 'Lodging at Cardican', 'A lodging range opens onto the paved yard within the walls.',
      854, 332, ['cardican-castle']],
  ], null, [1774, 887])

addRelief('case-castle', 'Castle Case',
  'An interpreted topographic relief of the castle named in Book XI. Its terrain and building plan are editorial.', [
    ['castle', 'Castle Case', 'The riding road climbs to the walled castle and its reception court.',
      1074, 398, ['case-castle']],
    ['lodging-access', 'Way to the guest chamber', 'A shuttered range stands along the side of the court.',
      1364, 388, [], 'morte-map-book-eleven-manor'],
  ], null, [1774, 887])

addRelief('book-eleven-manor', 'Guest chamber at Castle Case',
  'An interpreted cutaway of the guest chamber at Castle Case.', [
    ['chamber', 'Guest chamber', 'A bed and a shuttered window within the guest chamber.', 689, 446,
      ['case-deception-bedchamber']],
  ], 'morte-map-case-castle')

addRelief('bors-walled-abbey', 'Walled abbey in Book XVI',
  'An interpreted relief of the abbey where Bors hears the bell and asks for counsel.', [
    ['lodging', 'Abbey lodging', 'The guest chamber within the walled abbey.', 938, 650,
      ['bors-dream-explaining-abbey']],
    ['chapel', 'Abbey chapel', 'The chapel within the abbey enclosure.', 1301, 282,
      ['bors-dream-explaining-abbey-chapel']],
  ])

addRelief('book-seventeen-chapel', 'Castle chapel in Book XVII',
  'An interpreted cutaway of the castle chapel, enclosure and approach.', [
    ['chapel', 'Castle chapel', 'The chapel inside the castle walls.', 940, 378,
      ['blood-dish-castle-chapel']],
  ], 'morte-map-book-seventeen-coastal-castle')

addRelief('belleus-pavilion', 'Red pavilion in Book VI',
  'An interpreted relief of the red pavilion and its surroundings.', [
    ['interior', 'Pavilion interior', 'A bed sheltered by the red canvas.', 1270, 420,
      ['belleus-red-pavilion']],
    ['outside', 'Ground outside the pavilion', 'The grassy ground where a horse can be tethered.', 1115, 513,
      ['belleus-red-pavilion-outside']],
    ['forest', 'Wooded approach',
      'The forest track comes out of the trees within sight of the red pavilion.',
      1323, 104, ['launcelot-red-pavilion-forest']],
    ['hollow', 'Hollow beside the pavilion',
      'A shallow hollow lies on the lower ground outside the pavilion.',
      1108, 609, ['belleus-pavilion-hollow']],
  ])

addRelief('northgalis-tournament', 'Northgalis tournament field',
  'An interpreted relief of the open ground where the two tournament companies assemble.', [
    ['field', 'Tournament ground', 'Open riding ground with approaches from opposite sides.', 843, 470,
      ['bagdemagus-northgalis-tournament-field']],
    ['hidden-wood', 'Little wood beside the tournament',
      'The little wood screens its edge from riders on the tournament field.',
      223, 103, ['bagdemagus-tournament-hidden-wood']],
    ['arthurian-trio', 'Position of the three Arthurian knights',
      'The edge of the open ground gives a view across the tournament field.',
      1358, 495, ['bagdemagus-arthurian-trio-position']],
  ])

addRelief('gilbert-old-manor', 'Old manor across the marsh',
  'An interpreted relief of the forest approach, weak bridge and manor hall in Book VI.', [
    ['forest', 'Forest track', 'The track leads from the woods into the marsh.', 450, 785,
      ['gilbert-blood-trail-forest']],
    ['bridge', 'Old bridge', 'The narrow wooden bridge carries the manor track over the stream.', 920, 529,
      ['gilbert-old-manor-entry']],
    ['hall', 'Manor great hall', 'The stone-paved hall lies within the manor enclosure.', 1419, 241,
      ['gilbert-old-manor-hall']],
  ])

addRelief('meliot-forest-highway', 'Forest highway in Book VI',
  'An interpreted relief of the highway on which Launcelot meets the waiting maiden.', [
    ['meeting', 'Meeting on the highway', 'The track widens on a saddle between the wooded slopes.', 782, 481,
      ['meliot-sister-forest-meeting']],
  ])

addRelief('chapel-perilous', 'Chapel Perilous',
  'An interpreted relief of the little gate, walled churchyard and chapel cutaway in Book VI.', [
    ['gate', 'Little gate', 'A wooden gate breaks the churchyard wall.', 412, 686,
      ['chapel-perilous-little-gate']],
    ['yard', 'Churchyard', 'A footpath crosses the enclosed grass toward the chapel.', 615, 570,
      ['chapel-perilous-churchyard']],
    ['entry', 'Chapel doorway', 'The arched door faces the churchyard path.', 888, 479,
      ['chapel-perilous-chapel-entry']],
    ['interior', 'Chapel interior', 'A stone-paved nave lies within the chapel.', 1040, 403,
      ['chapel-perilous-interior']],
    ['outside', 'Outside the churchyard', 'The road skirts the wall below the little gate.', 283, 749,
      ['chapel-perilous-outside-yard']],
  ])

addRelief('meliot-castle', 'Castle of Sir Meliot',
  'An interpreted relief of the castle reached from the highway in Book VI, with a cutaway showing the sickroom.', [
    ['castle', 'Castle household', 'A paved hall overlooks the courtyard inside the castle walls.', 679, 321,
      ['meliot-logres-castle']],
    ['sickroom', 'Sickroom', 'The smaller chamber adjoins the main hall.', 1007, 283,
      ['meliot-logres-castle-sickroom']],
  ])

addRelief('book-six-pentecost', 'Pentecost court in Book VI',
  'An interpreted cutaway of the unnamed royal court where Launcelot returns before Pentecost.', [
    ['hall', 'Royal audience hall', 'The open hall before the raised royal seat.', 835, 423,
      ['arthur-launcelot-pentecost-court']],
  ])

addRelief('westminster-candlemas', 'Candlemas tournament at Westminster',
  'An interpreted relief of the Westminster tournament field and the viewing scaffolds.', [
    ['field', 'Tournament field', 'Open ground for the mounted companies.', 518, 421,
      ['westminster-candlemas-tournament-field', 'westminster-candlemas-royal-attack-group', 'westminster-candlemas-three-against-royal-melee',
        'westminster-candlemas-royal-counsel', 'westminster-candlemas-three-champions',
        'westminster-candlemas-allied-lords-reception']],
    ['lodging', 'Arthur’s lodging', 'The illustration places the royal lodging among the buildings beyond the field.',
      157, 71, ['westminster-candlemas-royal-feast']],
    ['scaffolds', 'Judges’ scaffolds', 'Raised wooden seating beside the field.', 1402, 288,
      ['westminster-candlemas-judges-scaffolds']],
    ['right', 'Right-hand field', 'The open riding ground on the right side of the field.', 1220, 561,
      ['westminster-candlemas-right-hand-field']],
    ['approach', 'Track toward the tournament field', 'A low track follows the edge of the meadow. It represents the final approach to the field.',
      372, 791, ['candlemas-disguised-knights-approach']],
    ['verge', 'Sheltered verge beside the field', 'Trees shelter a narrow verge along the field’s edge.',
      163, 344, ['westminster-candlemas-resting-welsh-knight']],
  ])

addRelief('book-twelve-road', 'Road in Book XII',
  'An interpreted relief of the unnamed road where Tristram meets Palamides.', [
    ['encounter', 'Roadside verge', 'Open grass alongside the riding track.', 833, 648,
      ['tristram-palamides-unarmoured-road']],
    ['bank', 'Grassy bank beside the road', 'The grassy bank rises above the near bend in the track.',
      537, 575, ['galleron-wounded-road-bank']],
  ])

addRelief('persant-meadow', 'Pavilion of Inde and the meadow',
  'An interpreted relief of the meadow outside the city and a cutaway of the indigo pavilion.', [
    ['meadow', 'Meadow below the city', 'Open grass outside the city on the road to the pavilion.', 510, 377,
      ['persant-city-tournament-meadow']],
    ['surroundings', 'Pavilion grounds', 'The grass around the indigo pavilions.', 1389, 393,
      ['persant-inde-pavilion-surroundings']],
    ['course', 'Open course', 'Level riding ground in the meadow.', 681, 594,
      ['persant-gareth-duel-field']],
    ['pavilion', 'Pavilion hall', 'The main room within the indigo pavilion.', 1330, 666,
      ['persant-inde-pavilion', 'persant-daughter-instruction-place']],
    ['bedchamber', 'Pavilion bedchamber', 'The sheltered sleeping area within the pavilion.', 1047, 612,
      ['persant-gareth-bedchamber']],
  ])

addRelief('book-seventeen-haven', 'Haven in Book XVII',
  'An interpreted relief of the unnamed haven from which the barge is sent out.', [
    ['shore', 'Shingle landing', 'A track descends to the sheltered beach.',
      816, 646, ['blood-dish-castle-next-haven'], 'morte-map-book-seventeen-barge'],
  ])

addRelief('book-seventeen-reunion-shore', 'Shore of the barge reunion',
  'An interpreted topographic relief of the bank where Galahad reaches the barge. The text leaves the site and approach unspecified.', [
    ['shore', 'Shingle shore beside the barge', 'A track descends to a shingle landing between rocky slopes.',
      705, 585, ['percivale-sister-barge-reunion-shore']],
  ], null, [1774, 887])

addRelief('book-seventeen-forest-cross-shore', 'Forest-edge cross in Book XVII',
  'An interpreted topographic relief of the cross near the shore and Galahad’s onward ride into the forest. The coastline and paths are editorial.', [
    ['cross', 'Cross above the shore', 'A stone cross stands where the shore path meets the forest track.',
      1020, 352, ['percivale-sister-barge-forest-cross-shore']],
    ['forest', 'Track into the forest', 'The riding track bends into thick woodland above the shore.',
      1423, 240, ['galahad-post-father-quest-forest']],
  ], null, [1774, 887])

addRelief('book-seventeen-barge', 'Barge in Book XVII',
  'An interpreted cutaway of the barge on the water.', [
    ['aboard', 'Barge deck', 'A deck with an open stretch and a sheltered berth.', 797, 485,
      ['percivale-sister-funeral-barge']],
  ], 'morte-map-book-seventeen-haven')

addRelief('morgan-pursuit-cross', 'Wayside cross in Book IV',
  'An interpreted topographic relief of the cross where Arthur and Ontzlake ask the cowherd about Morgan’s route.', [
    ['cross', 'Wayside cross', 'A cross stands beside the junction on the road between open pastures.',
      875, 530, ['morgan-pursuit-road-cross']],
  ])

addRelief('morgan-lake-pursuit', 'Forest, lake and valley in Book IV',
  'An interpreted topographic relief of Morgan’s flight through the forest to the plain, the unnamed lake and the valley of large stones.', [
    ['forest', 'Forest track', 'A track winds between the trees near the lake.',
      243, 480, ['morgan-pursuit-forest']],
    ['plain', 'Plain near the lake', 'The road emerges onto open ground.',
      669, 723, ['morgan-scabbard-escape-plain']],
    ['shore', 'Shore of the unnamed lake', 'The road meets the water’s edge.',
      1090, 602, ['morgan-scabbard-sinking-lake-shore']],
    ['valley', 'Valley of large stones', 'A track winds between pale boulders beyond the lake.',
      1340, 156, ['morgan-marble-disguise-valley']],
  ])

addRelief('arroy-guides-fountain', 'Fountain in the forest of Arroy',
  'An interpreted topographic relief of the fountain and surrounding woodland in Book IV. The spring basin and paths are editorial.', [
    ['approach', 'Forest approach', 'A woodland track leads into Arroy and toward the fountain.',
      368, 746, ['arroy-country-forest']],
    ['fountain', 'Fountain of the three guides', 'The knights meet their guides here and return to the fountain a year later.',
      820, 498, ['arroy-three-guides-fountain']],
  ])

addRelief('lady-de-vawse-tournament', 'Lady de Vawse’s tournament',
  'An interpreted relief of the tournament announced by Lady de Vawse. The text leaves the site and layout unspecified.', [
    ['field', 'Tournament field', 'A fenced field occupies the terrace between the hillside and the water.',
      821, 441, ['lady-de-vawse-tournament']],
  ], null, [1774, 887])

addRelief('uwaine-welsh-march-tournament', 'Tournament near the Welsh March',
  'An interpreted relief of the field where Uwaine competes near the Welsh March. The exact site and terrain are editorial.', [
    ['field', 'Tournament field', 'Open grass fills the valley below the wooded slopes.',
      943, 503, ['uwaine-welsh-march-tournament']],
  ], null, [1774, 887])

addRelief('fergus-earl-household', 'Earl Fergus’s household',
  'An interpreted relief of the place where Earl Fergus hosts Marhaus. Its buildings and terrain are editorial.', [
    ['hall', 'Earl Fergus’s hall', 'The hall stands on a terrace above the fields.',
      909, 317, ['fergus-earl-household']],
  ], null, [1774, 887])

addRelief('gawaine-uwaine-monks-abbey', 'The monks’ abbey in Book IV',
  'An interpreted relief of the monks’ abbey visited by Gawaine and Uwaine and the road into the forest. The site and route are editorial.', [
    ['abbey', 'Abbey entrance', 'The abbey stands above the wooded valley.',
      970, 364, ['gawaine-uwaine-monks-abbey']],
    ['road', 'Track from the abbey', 'The track winds downhill into the forest.',
      1011, 730, ['gawaine-uwaine-forest-road']],
  ], null, [1774, 887])

addRelief('marhaus-little-priory', 'Marhaus’s priory lodging',
  'An interpreted relief of the little priory where the three wounded knights receive care. The grounds and buildings are editorial.', [
    ['priory', 'Little priory', 'The chapel and dwelling share an enclosure beside the stream.',
      974, 467, ['marhaus-little-priory']],
  ], null, [1774, 887])

addRelief('taulurd-valley', 'Holly tree, deep water and castle in Book IV',
  'An interpreted topographic relief of the places Marhaus visits in the encounter with Taulurd. Their relative positions, terrain and distances are editorial.', [
    ['approach', 'Woodland approach', 'A track winds uphill toward the holly tree.',
      199, 698, ['fergus-giant-approach']],
    ['holly', 'Holly tree', 'Open ground lies beneath the holly beside the track.',
      400, 439, ['taulurd-holly-place']],
    ['bank', 'Water bank', 'Stones line the edge of the pool below the track.',
      650, 763, ['taulurd-water-bank']],
    ['water', 'Deep water', 'The pool deepens away from the stony bank.',
      1180, 616, ['taulurd-deep-water']],
    ['castle', 'Taulurd’s castle', 'The stone enclosure stands on the ridge beyond the water.',
      1620, 128, ['taulurd-castle']],
  ], null, [1774, 887])

addRelief('bagdemagus-forest-cross', 'Forest cross in Book IV',
  'An interpreted relief of the unnamed place where Bagdemagus and his squire stop at a cross. The paths and terrain are editorial.', [
    ['cross', 'Cross beside the track', 'A stone cross stands where tracks meet.',
      885, 511, ['bagdemagus-forest-cross']],
  ], null, [1774, 887])

addRelief('gawaine-arroy-old-host-manor', 'The old knight’s manor in Arroy',
  'An interpreted relief of the unnamed manor where Gawaine meets the old knight. The buildings and terrain are editorial.', [
    ['manor', 'Manor hall', 'The hall overlooks the sloping enclosure.',
      1227, 320, ['gawaine-arroy-old-host-manor']],
  ], null, [1774, 887])

addRelief('south-marches-courtelage', 'Forest track and courtyard on Marhaus’s journey',
  'An interpreted relief of the deep forest and the courtyard where Marhaus and his guide ask to lodge. The route and buildings are editorial.', [
    ['road', 'Track through the deep forest', 'The track climbs among the trees toward the enclosure.',
      656, 673, ['marhaus-southern-forest-road']],
    ['courtyard', 'Courtyard entrance', 'The track reaches a small enclosure between wooded slopes.',
      1154, 377, ['south-marches-refusing-courtelage']],
  ], null, [1774, 887])

addRelief('marhaus-four-court-knights-road', 'Road in Book IV',
  'An interpreted relief of the unnamed ground where Marhaus encounters four knights of Arthur’s court. The route and terrain are editorial.', [
    ['road', 'Open stretch of track', 'The track climbs across open slopes.',
      908, 476, ['marhaus-four-court-knights-road']],
  ], null, [1774, 887])

addRelief('arroy-return-forest-road', 'Forest road after the reunion',
  'An interpreted relief of the forest where the returning companions meet Arthur’s messenger. The stopping point and route are editorial.', [
    ['road', 'Track through the forest', 'The track curves through open ground below a wooded ridge.',
      1047, 620, ['arroy-return-forest-road']],
  ], null, [1774, 887])

addRelief('arroy-crossroads', 'Three ways in the forest of Arroy',
  'An interpreted topographic relief with north at the top. The three departures follow the north, south and west roads named in the text. The east arm represents the approach from the fountain. Its direction and the surrounding terrain are editorial.', [
    ['junction', 'Meeting of the ways', 'Three departure roads meet the approach from the fountain.',
      883, 427, ['arroy-three-highways']],
    ['north', 'Northward track', 'The track runs north between two wooded slopes.',
      886, 151, ['arroy-north-road']],
    ['south', 'Southward track', 'The track runs down toward the southern edge of the clearing.',
      878, 745, ['arroy-south-road']],
    ['west', 'Westward track', 'The track bends west along the edge of open ground.',
      403, 454, ['arroy-west-road']],
  ], null, [1774, 887])

addRelief('arroy-clearing-cross', 'Cross in the Forest of Adventures',
  'An interpreted relief of the woodland clearing in Book IV.', [
    ['cross', 'Cross in the clearing', 'A stone cross stands in the open grass beside the forest track.', 1145, 537,
      ['pelleas-arroy-launde-cross']],
    ['clearing', 'Open side of the clearing',
      'Open grass extends from the stone cross to the woodland edge on the other side of the clearing.',
      761, 540, ['pelleas-arroy-launde', 'arroy-lady-choice-launde']],
  ])

addRelief('carados-gawaine-lodging', 'Carados’s lodging in Book IV',
  'An interpreted relief of the road and lodging where Carados hosts Gawaine. The route and buildings are editorial.', [
    ['approach', 'Road toward the lodging', 'A hillside track winds uphill toward the enclosure.',
      1071, 785, ['carados-gawaine-lodging-road']],
    ['house', 'Carados’s lodging', 'The main building faces an enclosed court.',
      986, 296, ['carados-gawaine-lodging']],
  ], null, [1774, 887])

addRelief('frol-first-road', 'Road of Lamorak and Frol',
  'An interpreted topographic relief of Lamorak’s rescue of Frol and the later roadside encounters. The route and distances are editorial.', [
    ['encounter', 'Lower bend in the road', 'The track bends below open slopes.',
      199, 593, ['lamorak-frol-four-attacker-road', 'lamorak-frol-rescue-road']],
    ['white-knight', 'Upper reach of the road', 'The track crosses open ground between bends.',
      1106, 318, ['lamorak-frol-white-knight-road']],
    ['private', 'Road beyond the rise', 'The track passes beyond the higher slope and away from the open ground.',
      1540, 113, ['lamorak-launcelot-private-road']],
  ], null, [1774, 887])

addRelief('frol-lady-well', 'Wayside well in Book VIII',
  'An interpreted topographic relief of the well and the road followed after the encounter there. The route and the locations of the exchanges on it are editorial.', [
    ['well', 'Wayside well', 'A well stands beside the track at the edge of the clearing.',
      1176, 582, ['frol-lady-gawaine-well']],
    ['pursuit', 'Bend beyond the well', 'A bend carries the track across the open ground.',
      972, 685, ['gawaine-frol-lady-removal-road']],
    ['recovery', 'Open stretch of the road', 'The road runs along the lower edge of the clearing.',
      584, 719, ['frol-gawaine-lady-recovery-road']],
    ['course', 'Track beyond the clearing', 'The track descends between grassy slopes.',
      245, 758, ['frol-lamorak-fatal-joust-road']],
  ], null, [1774, 887])

addRelief('servage-coast', 'Coast and wooded valley of Servage',
  'An interpreted topographic relief of the shores, forest well and hermitage. The positions of the two landings and the shape of the island are editorial.', [
    ['rescue', 'Shore on Servage', 'A narrow beach lies below the headland.',
      252, 420, ['servage-lamorak-rescue-shore']],
    ['coast', 'Waters off Servage', 'The sea lies open below the rocky coast.',
      159, 719, ['servage-tristram-barge-coast']],
    ['forest', 'Woodland above the shore', 'A track rises from the beach into dense woodland.',
      536, 551, ['servage-tristram-wreck-forest']],
    ['well', 'Forest well', 'A well stands where woodland tracks meet.',
      850, 435, ['servage-sagwarides-well']],
    ['hermitage', 'Hermitage in the valley', 'A small dwelling stands on open ground below the ridge.',
      1512, 448, ['servage-lamorak-hermitage']],
    ['valley', 'Valley of Servage', 'The marker represents the valley during Sagwarides’s rule. The passage gives no single location for the changes.',
      1441, 567, ['servage-new-government']],
  ], null, [1774, 887])

addRelief('servage-household', 'The Cornish household on Servage',
  'An imagined relief of the house where the Cornish lady receives the travellers in Book VIII.', [
    ['house', 'House on Servage', 'A stone house and garden stand on a terrace reached by a winding track.', 917, 347,
      ['servage-cornish-lady-household']],
  ], null, [1536, 1024])

addRelief('servage-tournament', 'Tournament field on the Isle of Servage',
  'An interpreted relief of the open tournament ground on the Isle of Servage.', [
    ['field', 'Tournament ground', 'Open tournament ground on the coast of Servage.', 850, 479,
      ['nabon-servage-tournament-field']],
    ['equipment', 'Equipment pavilion', 'A pavilion at the edge of the lists shelters the equipment.',
      1274, 744, ['nabon-tournament-equipment-pavilion']],
  ])

addRelief('marhaus-turret', 'Shield tree and turret in Book IV',
  'An interpreted relief of the turret, shield tree and nearby jousting ground.', [
    ['tree', 'Shield tree', 'A tree beside the turret where a shield hangs.', 425, 325,
      ['marhaus-shield-turret']],
    ['interior', 'Turret interior', 'Shelter within the stone turret.', 230, 187,
      ['marhaus-turret-interior']],
    ['verge', 'Track verge', 'A spot beside the track a little way from the tree.', 162, 560,
      ['marhaus-turret-cousins-position']],
    ['field', 'Jousting ground', 'Open grass with room for a mounted course.', 1030, 460,
      ['marhaus-cousins-joust-field']],
  ])

addRelief('lamorak-fountain', 'Lamorak’s resting fountain',
  'An interpreted relief of the spring and the open ground beside it.', [
    ['bank', 'Ground beside the fountain', 'Open grass beside the spring where riders can dismount.', 628, 516,
      ['lamorak-palamides-revenge-fountain']],
  ])

addRelief('three-pavilions', 'Bridge of the three pavilions',
  'An interpreted relief of the long bridge and the ground beyond it.', [
    ['bridge', 'Pavilions on the bridge', 'Three pavilions stand on the bridge, each with a white shield.', 402, 435,
      ['gaunter-brothers-long-bridge']],
    ['road', 'Road beyond the bridge', 'The riding ground beyond the pavilions.', 1185, 520,
      ['gaunter-launcelot-road-encounter']],
  ])

addRelief('epinegris-well', 'Forest well in Book X',
  'An interpreted relief of the woodland clearing where Palamides meets Epinegris.', [
    ['bank', 'Bank by the well', 'A grassy bank beside the well, with a tree nearby.', 1150, 522,
      ['epinegris-pal-grief-well']],
  ])

addRelief('brandegore-court', 'Court of King Brandegore',
  'An interpreted topographic relief of the court where Bors and Lionel are received in Book XII. The source leaves the site and layout unspecified.', [
    ['court', 'Brandegore’s court', 'The hall faces a paved yard on a walled terrace above fields.',
      1085, 351, ['brandegore-court']],
  ], null, [1774, 887])

addRelief('castle-blank', 'Castle Blank and its grounds',
  'An interpreted topographic relief of Castle Blank, its postern, and the adjacent riding and hunting ground. The building plan, routes and distances are editorial.', [
    ['lodging', 'Castle Blank', 'Residential buildings stand inside the castle walls.',
      369, 211, ['castle-blank']],
    ['window', 'Window overlooking the slope', 'A high window looks down on open ground outside the wall.',
      681, 216, ['castle-blank-window']],
    ['slope', 'Ground below the window', 'Grass slopes away from the foot of the tower.',
      698, 411, ['castle-blank-beneath-window']],
    ['postern', 'Ground outside the postern', 'A small opening in the wall leads onto a grassy verge.',
      538, 435, ['castle-blank-postern-fight']],
    ['departure', 'Track across the saddle', 'The track curves away from the castle through the low saddle.',
      1007, 543, ['bliant-castle-blank-adventure-road', 'castle-blank-attackers-flight-road']],
    ['forest', 'Outer woodland', 'The trees beyond Castle Blank enclose a stretch of the riding ground.',
      1397, 259, ['bliant-two-brothers-forest-fight']],
    ['woodland', 'Hunting ground near the woods', 'An oak stands beside the track at the woodland edge.',
      1597, 443, ['castle-blank-nearby-boar-hunt']],
  ], null, [1774, 887])

addRelief('bliant-meadow', 'Woodland pavilion in Book XII',
  'An interpreted relief of the meadow with the pavilion and the nearby tree.', [
    ['tree', 'Weapons tree', 'The meadow tree where a shield and weapons hang.', 565, 432,
      ['bliant-meadow-pavilion-weapons-tree']],
    ['pavilion', 'Pavilion clearing', 'Open ground by the canvas pavilion.', 1045, 556,
      ['bliant-meadow-pavilion']],
    ['bed', 'Pavilion bed', 'A feather bed within the pavilion.', 1142, 379,
      ['bliant-pavilion-bed']],
  ])

addRelief('roman-embassy-hall', 'Arthur’s feast hall in Book V',
  'An interpreted cutaway of the unnamed royal hall where Arthur receives the Roman embassy.', [
    ['court', 'Royal dais', 'The raised royal seats overlook the tables and open floor of the feast hall.', 836, 205,
      ['arthur-roman-demand-feast-court']],
  ])

addRelief('bleoberis-valley', 'Valley in Book VIII',
  'An interpreted relief of the valley where Tristram sights the riders ahead.', [
    ['valley', 'Valley riding ground', 'The open valley floor leaves a long view along the riding ground.', 927, 542,
      ['tristram-bleoberis-valley']],
  ])

addRelief('abelleus-vengeance-lady-house', 'The lady’s house on Tor’s journey',
  'An interpreted relief of the unnamed household where the lady and her husband lodge Tor. The building and terrain are editorial.', [
    ['house', 'The lady’s house', 'The house and stable face a small yard off the track.',
      858, 401, ['abelleus-vengeance-lady-house']],
  ], null, [1774, 887])

addRelief('book-three-road', 'Road in Book III',
  'An interpreted relief of the road where a knight overtakes Tor.', [
    ['meeting', 'Roadside meeting', 'A pursuing knight calls out to Tor.', 1280, 250,
      ['tor-abelleus-road-encounter']],
  ])

addRelief('pluere-field', 'Field at Castle Pluere',
  'An interpreted relief of the field adjoining Castle Pluere.', [
    ['field', 'Castle field', 'The knights are brought out to the field.', 1060, 500,
      ['pluere-castle-combat-field', 'pluere-castle-prince-challenge']],
    ['castle', 'Gate of Castle Pluere',
      'The illustrated track leads from the field to the castle gate. Open the prison cutaway from here.',
      646, 303,
      [], 'morte-map-pluere-prison'],
  ])

addRelief('pluere-prison', 'Prison at Castle Pluere',
  'An interpreted cutaway of the prison within the castle.', [
    ['prison', 'Castle prison', 'A prison chamber lies within Pluere’s castle walls.', 835, 454,
      ['pluere-castle-prison']],
  ], 'morte-map-pluere-field')

addRelief('forest-encounter', 'Forest encounter in Book XI',
  'An interpreted topographic relief of the forest encounter and the start of the onward ride. The source leaves the direction of departure unspecified.', [
    ['ground', 'Forest meeting place', 'Tracks meet in open ground between wooded slopes.', 780, 544,
      ['percivale-ector-forest-duel']],
    ['departure', 'Track beyond the meeting place', 'The track follows the slope before passing into the trees.',
      1212, 382, ['percivale-ector-resumed-search-road']],
  ])

addRelief('priory-joust', 'Priory riding ground in Book X',
  'An interpreted relief of the priory and the adjoining meadow.', [
    ['field', 'Riding meadow', 'Open grass lies across the track from the priory enclosure.', 1190, 454,
      ['priory-red-shield-joust']],
    ['forest-side', 'Trees beyond the lists', 'A stand of trees borders the priory’s riding ground.',
      1431, 197, ['priory-joust-forest-side']],
  ])

addRelief('pelleas-gawaine-meeting', 'Pelleas and Gawaine’s forest meeting',
  'An interpreted topographic relief of the unnamed woodland where the knights meet. The track and terrain are editorial.', [
    ['meeting', 'Forest meeting place', 'The trees give way to a small clearing alongside the track.',
      753, 527, ['pelleas-gawaine-forest-meeting']],
  ])

addRelief('pelleas-pavilions', 'Pavilions beside the priory in Book IV',
  'An interpreted relief of Pelleas’s camp beside the priory and the wooded ground along its approach.', [
    ['pavilions', 'Pelleas’s pavilions', 'Pelleas and his knights stay in pavilions beside the priory.', 557, 571,
      ['pelleas-priory-pavilions']],
    ['forest-meeting', 'Nimue meets Pelleas’s retainer',
      'The woodland track approaches the priory through the trees.',
      505, 839, ['pelleas-nimue-forest-meeting']],
  ])

addRelief('book-seventeen-coastal-castle', 'Castle and chapel in Book XVII',
  'An interpreted relief of the unnamed castle, its approach and chapel.', [
    ['road', 'Road below the gate', 'The road bends along the slope outside the wall.',
      477, 435, ['blood-dish-castle-approach']],
    ['field', 'Open ground outside the castle', 'A broad field lies below the gate.',
      841, 598, ['blood-dish-castle-battle-field']],
    ['chapel', 'Chapel', 'A nave and altar stand within the chapel enclosure.',
      1376, 398, [], 'morte-map-book-seventeen-chapel'],
    ['court', 'Castle enclosure', 'Open ground lies between the hall and keep.',
      959, 242, ['blood-dish-castle']],
  ])

addRelief('book-seventeen-white-monks-house', 'House of white monks in Book XVII',
  'An interpreted topographic relief of the house of white monks. The text leaves the location and building plan unspecified.', [
    ['house', 'Monastic enclosure', 'A cloister and church enclose a small court above the meadow.',
      856, 479, ['healed-maimed-king-white-monks-house']],
  ], null, [1774, 887])

addRelief('galahad-boiling-well', 'Wayside well in Book XVII',
  'An interpreted topographic relief of the well visited by Galahad. The stonework, track and terrain are editorial.', [
    ['well', 'Wayside well', 'A low stone rim surrounds the water beside the track.',
      1235, 477, ['galahad-boiling-well']],
  ], null, [1774, 887])

addRelief('book-seventeen-castle-aftermath', 'Castle after the storm in Book XVII',
  'An interpreted view of the partially fallen castle and the churchyard that remains intact.', [
    ['approach', 'Approach to the castle', 'The wet road climbs toward the remaining gate.',
      566, 420, ['blood-dish-castle-storm-site']],
    ['departing-road', 'Road away from the castle', 'The wet road bends downhill and out of sight. The knights’ exact parting place is unspecified.',
      118, 602, ['bors-storm-fugitive-rescue-road', 'galahad-percivale-separation-forest']],
    ['ruins', 'Ruined castle enclosure', 'Fallen masonry covers part of the enclosure.',
      799, 202, ['blood-dish-castle-storm-aftermath']],
    ['vigil', 'Chapel by the castle', 'A chapel sits in the enclosed ground beside the castle.',
      1376, 398, ['blood-dish-castle-overnight-chapel']],
    ['churchyard', 'Churchyard', 'Graves lie on the grass beside the chapel.',
      1479, 444, ['blood-dish-castle-maidens-churchyard']],
  ])

addRelief('balin-gate-and-ditch', 'Castle gate and ditch in Book II',
  'An interpreted relief of the unnamed castle in Balin’s encounter.', [
    ['gate', 'Castle gate', 'The road reaches the portcullis through the gatehouse arch.',
      947, 517, ['maiden-blood-custom-castle-gate']],
    ['inside', 'Inside the gate', 'The passage opens into the enclosed court.',
      953, 291, ['maiden-blood-custom-castle-gate-inside']],
    ['outside', 'Ground outside the gate', 'The riding road opens onto grass in front of the walls.',
      1012, 580, ['maiden-blood-custom-castle-gate-outside']],
    ['ditch', 'Ditch below the wall', 'A dry ditch follows the foot of the curtain wall.',
      591, 495, ['maiden-blood-custom-castle-ditch']],
    ['court', 'Castle enclosure', 'The walls surround an open court and a hall.',
      1150, 278, ['maiden-blood-custom-castle']],
  ])

addRelief('pellam-castle', 'Castle of King Pellam',
  'An interpreted relief of King Pellam’s castle and chambers.', [
    ['hall', 'Feast hall', 'King Pellam receives his guests in the hall.', 816, 417,
      ['pellam-feast-hall']],
    ['guest-chamber', 'Guest chamber', 'Balin is lodged in a chamber.', 350, 419,
      ['pellam-feast-guest-chamber']],
    ['bedchamber', 'Bedchamber', 'A richly appointed chamber within the castle.', 1330, 405,
      ['pellam-sacred-bedchamber']],
    ['chamber-route', 'Passage between chambers', 'The rooms are connected by interior passages.', 1155, 387,
      ['pellam-castle-chamber-route']],
    ['entry', 'Castle entrance', 'The entrance into the castle.', 790, 705,
      ['pellam-feast-castle-entry']],
    ['outside', 'Outside the castle', 'The approach outside the entrance.', 661, 852,
      ['pellam-feast-castle-outside', 'pellam-feast-castle']],
  ])

addRelief('pellam-ruins', 'Ruins of Pellam’s castle',
  'An interpreted relief of the castle after its roof and walls collapse.', [
    ['ruins', 'Fallen castle', 'Balin and Pellam lie under the fallen masonry.', 1185, 410,
      ['pellam-castle-ruins']],
  ])

addRelief('tuscan-foragers-meadow', 'Foragers’ meadow',
  'An interpreted relief of the meadow reached after crossing unnamed water.', [
    ['meadow', 'Foragers’ meadow', 'The Tuscan meadow has open ground where the foraging company can regroup.', 583, 565,
      ['tuscan-foragers-meadow']],
    ['herd-field', 'Ground near the wood edge', 'The illustrated glade meets the woods on the river slope.', 1408, 499,
      ['tuscan-foragers-herd-field']],
    ['reserve', 'Waiting ground above the meadow', 'A grassy rise overlooks the river and the lower ground.', 314, 407,
      ['gawaine-tuscan-reserve-position']],
    ['battle', 'Open ground of the engagement', 'A wide reach of open meadow represents the field as the encounter spreads.', 856, 591,
      ['tuscan-foragers-expanded-battle']],
    ['lodging', 'Ground used for lodging', 'Low rises shelter this part of the meadow.', 455, 771,
      ['tuscan-foragers-secured-camp']],
  ])

addRelief('priamus-woodside', 'Woodside in the Roman campaign',
  'An interpreted relief of the ground at the edge of the wood.', [
    ['woodside', 'Edge of the wood', 'The ride skirts the edge of the wood beside the open Tuscan ground.', 635, 466,
      ['gawaine-priamus-woodside']],
  ])

addRelief('darras-manor', 'Manor of Darras',
  'An interpreted relief of the manor and its rooms.', [
    ['manor', 'Manor', 'The old knight receives visitors at his manor.', 790, 504,
      ['darras-old-knight-manor']],
    ['hall', 'Manor hall', 'Visitors and messages are received inside the manor.', 800, 355,
      ['darras-manor-audience', 'darras-old-knight-manor-audience', 'darras-manor-interior']],
    ['gate', 'Manor gate', 'Visitors approach through the gate.', 794, 753,
      ['darras-manor-gate']],
    ['joust-place', 'Ground at the manor', 'Dinadan rides against Lucan at the manor.', 693, 571,
      ['darras-lucan-dinadan-joust-place']],
    ['guest-chamber', 'Guest chamber', 'A guest chamber lies within Darras’s manor, sheltered from the yard.', 505, 321,
      ['darras-tristram-guest-chamber']],
    ['prison', 'Manor prison', 'The manor has a strong prison.', 1153, 330,
      ['darras-strong-prison']],
  ])

addRelief('castle-chariot', 'Castle Chariot',
  'An interpreted relief of Castle Chariot with a cutaway of the cold chamber.', [
    ['chamber', 'Cold chamber', 'The cold chamber is a secluded room within Castle Chariot.', 345, 329,
      ['castle-chariot-cold-chamber']],
    ['armour-place', 'Armour storage', 'A sheltered space inside Castle Chariot holds the armour.', 558, 324,
      ['castle-chariot-armour-place']],
    ['horse-place', 'Horse yard', 'There is room to saddle a horse inside Castle Chariot’s precinct.', 1342, 756,
      ['castle-chariot-horse-place']],
  ])

addRelief('isoud-woodland-well', 'Woodland well in Book VIII',
  'An interpreted relief of the wooded well where Isoud waits for news of Bragwaine.', [
    ['well', 'Well in the wooded dell', 'A low stone rim surrounds the well beside the trail.', 1026, 711,
      ['isoud-bragwaine-mourning-well']],
  ], null, [1536, 1024]);

addRelief('adtherp-castle', 'Adtherp’s castle in Book VIII',
  'An interpreted relief of the castle and the open ground outside its gate.', [
    ['gate', 'Outside the castle gate', 'The road ends at the castle’s wooden gate.', 686, 440,
      ['adtherp-castle-gate-outside']],
    ['pasture', 'Pasture outside the gate', 'Grass beside the castle approach offers grazing.', 432, 500,
      ['adtherp-castle-gate-pasture']],
    ['approach', 'Approach to the castle gate', 'The road bends around the edge of the open ground.', 1100, 541,
      ['adtherp-castle-gate-approach']],
    ['field', 'Field below the castle wall', 'Level ground lies between the wall and the road.', 733, 630,
      ['adtherp-castle-rescue-duel-field']],
    ['walls', 'Castle walls', 'The wall walk overlooks the ground outside the gate.', 484, 327,
      ['adtherp-castle-walls']],
    ['refuge', 'Adtherp’s castle', 'The keep and its outbuildings stand within the curtain wall.', 514, 196,
      ['adtherp-castle-refuge', 'adtherp-castle-lady-message-reception']],
    ['outer-road', 'Road toward Adtherp’s castle', 'The road leads uphill toward the gate. The encounter’s exact distance from the castle is unstated.', 1340, 831,
      ['adtherp-palamides-encounter-road']],
    ['near-castle', 'Ground beside the castle', 'Open ground below the curtain wall.', 918, 439,
      ['adtherp-castle-tristram-grief-nearby']],
    ['chamber', 'Room overlooking the gate', 'A window looks toward the approach.', 535, 109,
      [], 'morte-map-adtherp-castle-chamber'],
    ['forest-well', 'Toward the forest well', 'A woodland path reaches a well in a clearing.', 200, 673,
      [], 'morte-map-adtherp-forest-well'],
    ['wood', 'Toward the woodland', 'Open slopes lead away from the castle.', 1370, 361,
      [], 'morte-map-adtherp-wood'],
  ], null, [1536, 1024]);

addRelief('adtherp-forest-well', 'Forest well near Adtherp’s castle',
  'An interpreted relief of the forest clearing and its connection to the nearby castle.', [
    ['well', 'Well in the forest clearing', 'A stone well stands in a clearing below the wooded slopes.', 456, 584,
      ['isoud-suicide-intent-well']],
  ], 'morte-map-adtherp-castle', [1536, 1024]);

addRelief('adtherp-castle-chamber', 'Room overlooking Adtherp’s gate',
  'An interpreted cutaway of the room and its view of the gate.', [
    ['window', 'Window overlooking the gate', 'The gate and approaches are visible through the opening.', 748, 405,
      ['adtherp-castle-window-inside']],
  ], 'morte-map-adtherp-castle', [1536, 1024]);

addRelief('adtherp-wood', 'Woodland near Adtherp’s castle',
  'An interpreted relief of the woodland and its edge. The passage leaves the precise meeting place unspecified.', [
    ['wilderness', 'Wooded slopes', 'Thick woods cover the slopes beyond the castle.', 553, 442,
      ['adtherp-tristram-wilderness']],
    ['wood-edge', 'Woodland edge', 'The trees give way to open hillside.', 901, 718,
      ['adtherp-tristram-harp-refuge']],
  ], 'morte-map-adtherp-castle', [1536, 1024]);

addRelief('joyous-isle', 'Crossing to the Joyous Isle',
  'An interpreted relief of the mainland bank, ferry crossing and island castle.', [
    ['near-bank', 'Shore opposite Castle Bliant', 'A grassy bank overlooks the channel.', 1075, 500,
      ['joyous-isle-near-bank']],
    ['vessel-landing', 'Ferry landing opposite Castle Bliant', 'The track reaches the water at a sandy landing.', 737, 468,
      ['joyous-isle-vessel-landing']],
    ['castle-crossing', 'Castle Bliant across the water', 'The castle stands inside an iron enclosure on the island.', 1291, 111,
      [], 'morte-map-castle-bliant'],
  ], null, [1536, 1024]);

addRelief('castle-bliant', 'Castle of Bliant',
  'An interpreted relief of the island castle, surrounded by deep water and an iron enclosure.', [
    ['castle', 'Island castle', 'King Pelles and his household ride to the castle.', 995, 239,
      ['castle-bliant-joyous-isle']],
    ['gate', 'Castle gate', 'The porter receives visitors at the gate.', 932, 299,
      ['joyous-isle-castle-gate']],
    ['island-bank', 'Island bank', 'A lady answers the knights from across the water.', 1080, 781,
      ['joyous-isle-far-bank']],
    ['joust-court', 'Common jousting ground', 'The porter directs challengers to this ground.', 759, 358,
      ['joyous-isle-joust-court']],
  ], 'morte-map-joyous-isle')

addRelief('melias-warning-cross', 'Cross at the two roads in Book XIII',
  'An interpreted relief of the fork where Galahad and Melias choose separate roads.', [
    ['cross', 'Cross between the roads', 'A stone cross stands above the point where the road divides.',
      782, 402, ['galahad-melias-warning-cross']],
  ])

addRelief('melias-forest-lodge', 'Forest lodge and roads in Book XIII',
  'An interpreted relief of the branch lodge and surrounding forest paths.', [
    ['lodge', 'Branch lodge', 'A shelter made of branches stands beside the road.',
      170, 472, ['melias-golden-crown-forest-lodge']],
    ['road', 'Road from the lodge', 'The track winds away from the shelter through the trees.',
      452, 636, ['melias-golden-crown-departure-road']],
    ['clearing', 'Forest clearing', 'Open grass lies between the woodland tracks.',
      1210, 516, ['melias-crown-combat-ground']],
    ['far-road', 'Track into the trees', 'A narrow track leaves the clearing at the far edge.',
      1417, 270, ['melias-second-attacker-flight-road']],
  ])

addRelief('melias-abbey', 'Abbey where Melias is tended',
  'An interpreted relief of the abbey and the chamber where Melias receives care.', [
    ['chamber', 'Abbey chamber', 'The wounded knight is brought to the abbey for care.', 520, 492,
      ['melias-treatment-abbey']],
    ['departure', 'Road outside the abbey gate', 'The road bends downhill below the gate.',
      1142, 712, ['melias-treatment-abbey-departure']],
  ])

addRelief('confession-hermitage', 'Hermitage on the hill',
  'An interpreted relief of the hermitage Launcelot reaches on foot.', [
    ['hermitage', 'Hill hermitage', 'The hermitage stands on the hill beside a small place for worship.', 1082, 220,
      ['launcelot-cross-confession-hermitage']],
  ])

addRelief('stony-cross', 'The stony cross',
  'An interpreted relief of the woodland clearing Launcelot reaches after dark.', [
    ['cross', 'Stony cross', 'A stone cross stands beside a dark marble block.', 710, 585,
      ['launcelot-dark-stony-cross', 'launcelot-cross-holy-place-withdrawal']],
    ['chapel-access', 'Ground toward the broken chapel', 'A path leads from the clearing by the cross toward the broken chapel.',
      1170, 546, [], 'morte-map-stony-cross-broken-chapel'],
  ])

addRelief('stony-cross-broken-chapel', 'Broken chapel by the stony cross',
  'An interpreted topographic relief of the chapel and its grounds. The ruined masonry and the overlook are editorial.', [
    ['outside', 'Outside the broken chapel', 'The altar is visible through the damaged wall from the grass outside.',
      452, 508, ['launcelot-cross-broken-chapel']],
  ], 'morte-map-stony-cross', [1774, 887])

addRelief('forest-recluse', 'Dwelling of the forest recluse',
  'An interpreted relief of the recluse’s enclosure and the road that passes it. The directions of the pursuit and return are editorial.', [
    ['dwelling', 'Recluse’s dwelling', 'The recluse speaks to passing knights and receives Percivale.', 966, 465,
      ['galahad-recluse-hermitage']],
    ['road', 'Road past the enclosure', 'The riders pass within earshot of the recluse.', 1177, 616,
      ['galahad-road-past-recluse']],
    ['encounter', 'Lower bend in the forest road', 'The road crosses an open strip below the enclosure.',
      846, 746, ['galahad-two-companions-waste-forest']],
    ['pursuit', 'Climbing track beyond the enclosure', 'The track winds uphill between trees and rock.',
      1461, 309, ['galahad-pursuit-escape-road']],
    ['return', 'Track beside the enclosure gate', 'The bend below the gate leads back toward the dwelling.',
      1021, 669, ['galahad-pursuit-return-road']],
  ])

addRelief('three-knights-road', 'Road of the three knights',
  'An interpreted topographic relief of the approach, encounter and escape along the road. The direction and length of each pursuit are editorial.', [
    ['approach', 'Lower approach', 'The track climbs between wooded banks toward an open stretch.', 343, 644,
      ['breuse-bleoberis-pursuit-road']],
    ['meeting', 'Open stretch of road', 'The track broadens where the wooded banks give way to grass.', 840, 482,
      ['breuse-three-protectors-road']],
    ['onward', 'Upper bend', 'The track turns uphill past the woods and continues out of sight.', 1375, 227,
      ['breuse-escape-pursuit-road']],
  ])

addRelief('north-wales-castle-perilous-landing', 'North Wales landing near Castle Perilous',
  'An interpreted topographic relief of the North Wales landing near Castle Perilous. The location of the cove and castle plan are editorial.', [
    ['landing', 'Welsh landing', 'The shore slopes up toward a track below the castle.',
      1144, 763, ['north-wales-castle-perilous-landing']],
  ], null, [1774, 887])

addRelief('kehydius-forester-lodge', 'Forester’s lodge in North Wales',
  'An interpreted relief of the unnamed lodge where Kehydius is tended and the ground Tristram rides past. The precise route and building are editorial.', [
    ['lodge', 'Forester’s lodge', 'A small house stands above a branch in the track.',
      1554, 492, ['kehydius-wounded-forester-lodge']],
    ['road', 'Track below the lodge', 'The main track passes below the wooded slope.',
      1315, 809, ['kehydius-forester-lodge-nearby']],
  ], null, [1774, 887])

addRelief('north-wales-well', 'Woodland well in North Wales',
  'An interpreted relief of the well beside the forest ride.', [
    ['well', 'Woodland well', 'The well stands by a stretch of open ground in the North Wales woods.', 845, 500,
      ['north-wales-lamorak-grieving-well']],
    ['pursuit', 'Woodland route', 'The track passes the well and continues through the forest.',
      1009, 326, ['north-wales-questing-beast-route']],
  ])

addRelief('hermance-coast', 'Castle on the coast',
  'An interpreted relief of the coastal castle where Palomides hears of Hermance.', [
    ['hall', 'Castle hall', 'The hall of Ebel’s coastal castle offers shelter above the landing.', 723, 296,
      ['hermance-coastal-castle-hall']],
    ['landing', 'Coastal landing', 'The coastal landing lies below Ebel’s castle.', 815, 773,
      ['hermance-coastal-castle-landing']],
    ['walls', 'Castle walls', 'The knights welcome Palomides from the walls.', 477, 302,
      ['hermance-coastal-castle-walls']],
    ['castle', 'Coastal castle precinct', 'The enclosed ground beside the hall represents the castle household as a whole.', 373, 245,
      ['hermance-coastal-castle']],
  ])

addRelief('apple-tree-plain', 'Plain by the apple tree',
  'An interpreted relief of the riding ground visible from the apple tree.', [
    ['tree', 'Apple tree', 'An apple tree provides shade beside the hedge.', 243, 521,
      ['launcelot-apple-tree-rest']],
    ['plain', 'Open plain', 'Lionel watches the riders from the shade of the tree.', 1050, 532,
      ['turquine-capture-plain', 'launcelot-lionel-adventure-plain']],
    ['forest-return', 'Return to the forest',
      'The outer edge of the woods opens onto the road.',
      610, 200, ['launcelot-apple-tree-forest']],
  ])

addRelief('turquine-ford', 'Shield-tree ford',
  'An interpreted relief of the ford and surrounding ground.', [
    ['ford', 'Ford and shield tree', 'Knights find the shields hanging by the ford.', 570, 550,
      ['turquine-shield-tree-ford']],
    ['woodland-way', 'Woodland way', 'A forester gives Ector directions to the ford.', 227, 774,
      ['ector-turquine-forest-directions']],
    ['highway', 'Highway near the ford', 'A damsel offers to lead Launcelot to a nearby adventure.', 104, 863,
      ['launcelot-turquine-guide-highway']],
    ['duel', 'Duel ground', 'The knights meet on this ground.', 1137, 525,
      ['turquine-duel-place']],
    ['approach', 'Manor approach', 'The road leading up to the manor.', 1351, 274,
      ['turquine-manor-approach']],
    ['gate', 'Manor gate', 'The entrance to the manor.', 1415, 185,
      ['turquine-manor-gates', 'turquine-manor-porter-place']],
    ['prison', 'Prison below the manor', 'Turquine confines knights in a deep prison.', 1465, 143,
      ['turquine-deep-prison']],
    ['assembly', 'Manor courtyard', 'The released knights hear Gaheris’s account.', 1380, 130,
      ['turquine-manor-release-assembly']],
    ['armour-house', 'Armour house', 'The knights recover their equipment.', 1504, 142,
      ['turquine-manor-armour-house']],
    ['supper', 'Manor supper', 'The knights remain to eat supper.', 1460, 98,
      ['turquine-manor-supper-place', 'turquine-castle-hall']],
    ['castle', 'Fortified manor', 'Turquine takes his prisoners to his castle.', 1305, 144,
      ['turquine-castle']],
  ])

addRelief('gringamore-castle', 'Castle of Gringamore',
  'An interpreted relief of Gringamore’s castle on the Isle of Avilion.', [
    ['hall', 'Castle hall', 'Gringamore’s hall has room to receive visitors and lay out a couch.', 886, 377,
      ['gringamore-castle-hall', 'gringamore-castle-dinner-hall']],
    ['gate', 'Castle gate', 'The entrance to the castle grounds.', 790, 618,
      ['gringamore-castle-gate']],
    ['way', 'Green way', 'The way followed during the pursuit.', 685, 790,
      ['gringamore-pursuit-green-way']],
    ['window', 'Castle window', 'Gringamore calls down from a window.', 1067, 201,
      ['gringamore-castle-window']],
    ['horse-place', 'Horse yard', 'The yard has room to hold horses just inside the castle.', 777, 498,
      ['gringamore-castle-horse-place']],
    ['questioning', 'Questioning chamber', 'The sisters question Gareth’s attendant.', 625, 312,
      ['gringamore-castle-questioning-chamber']],
    ['guest-rooms', 'Guest quarters', 'The castle offers lodging to its guest.', 1051, 383,
      ['gringamore-castle-guest-setting']],
    ['council', 'Council inside the castle', 'The island household discusses the summons.', 976, 267,
      ['gringamore-castle-council']],
    ['private-chamber', 'Private chamber', 'Gringamore speaks privately with his sister.', 694, 286,
      ['gringamore-siblings-private-chamber']],
    ['meeting', 'Meeting place inside the castle', 'A space inside the castle offers more privacy than the yard.', 752, 333,
      ['gringamore-lovers-meeting']],
    ['castle-interior', 'Castle interior', 'Linet tends Gareth inside the castle.', 1018, 315,
      ['gringamore-castle-healing-setting']],
    ['linet-chamber', 'Linet’s chamber', 'Linet has a chamber within the castle.', 1095, 339,
      ['gringamore-linet-chamber']],
  ])

addRelief('guenever-book-five-chamber', 'Guenever’s chamber in Book V',
  'An interpreted cutaway of Guenever’s unnamed quarters before Arthur’s departure for the campaign.', [
    ['chamber', 'Royal chamber', 'The upper chamber is reached from the adjoining passage and stair.', 1103, 550,
      ['guenever-roman-departure-chamber']],
  ])

addRelief('york-parliament', 'Parliament at York in Book V',
  'An interpreted topographic cutaway of the York assembly. The text does not identify its building.', [
    ['hall', 'Assembly hall', 'Long benches face a raised seat in the timber-roofed hall.', 547, 468,
      ['york-roman-war-parliament']],
  ])

addRelief('sandwich-book-five', 'Sandwich in Book V',
  'An interpreted topographic relief of the port named at both ends of Arthur’s campaign crossing.', [
    ['landing', 'Landing at Sandwich', 'Timber quays face the tidal channel where it passes the town.', 756, 585,
      ['sandwich-homecoming']],
  ])

addRelief('arthur-roman-fleet', 'Fleet at sea in Book V',
  'An interpreted view of the fleet during the crossing from Sandwich, with the royal ship shown in cutaway.', [
    ['fleet', 'Aboard the fleet', 'The open deck represents the fleet at sea during the crossing.', 1044, 601,
      ['arthur-roman-campaign-fleet']],
    ['cabin', 'Royal cabin', 'The aft chamber has a berth and opens onto the deck.', 246, 345,
      ['arthur-roman-fleet-cabin']],
  ])

addRelief('barflete-landing', 'Barflete landing and camp',
  'An interpreted relief of the place where Arthur lands at Barflete in Book V. The text names Barflete in Flanders without supplying a coastal plan.', [
    ['landing', 'Landing at Barflete', 'The sheltered beach meets the track leading inland.', 1109, 629,
      ['barflete-landing']],
    ['camp', 'Campaign camp', 'Tents occupy open ground above the shore.', 1234, 249,
      ['arthur-barflete-campaign-camp']],
    ['royal-tent', 'Royal tent', 'The largest tent stands amid the camp.', 1419, 207,
      ['arthur-barflete-royal-tent']],
  ])

addRelief('saint-michael-mount', 'Saint Michael’s Mount in Book V',
  'An interpreted relief of the coastal mount with separate levels for the shore, grave and upper ground.', [
    ['foot', 'Foot of the mount', 'The path starts at the sandy ground below the rocky slope.', 553, 784,
      ['saint-michael-mount-foot']],
    ['grave', 'Grave beside the climbing path', 'A low mound stands on a ledge halfway up the path.', 943, 391,
      ['saint-michael-duchess-grave']],
    ['upper-fire', 'Upper hearth', 'A ring of stones marks the upper fire on open ground above the climb.', 757, 79,
      ['saint-michael-giant-supper-fire']],
    ['shore', 'Sea mark below the slope', 'The rock gives way to the tidal shore below the steep descent.', 728, 826,
      ['saint-michael-mount-sea-mark']],
  ])

addRelief('book-five-envoys-pursuit', 'Wood and fields of the envoys’ return',
  'An interpreted relief of the successive encounters after the embassy in Book V. The terrain and distances are schematic.', [
    ['wood-track', 'Track within the wood', 'The track bends between wooded slopes.', 553, 233,
      ['arthur-envoys-pursuit-wood']],
    ['waiting', 'Covered ground by the track', 'Thick woodland screens the side of the road.', 704, 420,
      ['arthur-envoys-wood-ambush']],
    ['field', 'Opening at the forest edge', 'A clearing lies where the track leaves the trees.', 545, 585,
      ['arthur-envoys-pursuit-battle']],
    ['renewed', 'Ground of the renewed encounter', 'A broader opening beyond the first clearing represents the renewed fight.', 1065, 454,
      ['roman-renewed-capture-battle']],
    ['fellows', 'Clearing beside the fork', 'The road fork opens onto a small clearing beneath the trees.', 953, 594,
      ['arthur-envoy-rescued-fellows']],
    ['rescue-field', 'Lower field', 'The road descends past the open ground where the encounter continues.', 864, 718,
      ['arthur-envoys-rescue-battle']],
  ])

addRelief('lucius-riverside-camp', 'Roman riverside camp in Book V',
  'An interpreted relief of the camp seen from the woods during Gawaine’s embassy.', [
    ['approach', 'Approach to the riverside camp', 'The road reaches the camp below a wooded bank.', 1445, 666,
      ['lucius-riverside-camp-approach']],
    ['pavilion', 'Imperial pavilion', 'The large pavilion stands on open ground within the encampment.', 799, 423,
      ['lucius-central-pavilion']],
    ['tents', 'Outer tents', 'Rows of smaller tents extend to the outer road.', 1266, 548,
      ['lucius-riverside-camp']],
  ])

addRelief('cologne-castle', 'Unnamed castle near Cologne',
  'An interpreted topographic relief of the castle in Book V. The castle is unnamed and the terrain is editorial.', [
    ['castle', 'Castle near Cologne', 'The enclosure stands above the river, apart from the walled town.', 618, 425,
      ['cologne-roman-captured-castle']],
  ])

addRelief('burgoyne-headquarters', 'Imperial headquarters in Burgoyne',
  'An interpreted relief showing the headquarters in Book V as an encampment. The text supplies no exact town or building.', [
    ['headquarters', 'Imperial headquarters', 'The largest pavilion in the Roman encampment at Burgoyne.', 848, 366,
      ['lucius-burgoyne-campaign-headquarters']],
  ])

addRelief('sessoine-valley', 'Enclosed vale at Sessoine',
  'An interpreted relief of the enclosed Book V valley. The exact route and positions are schematic.', [
    ['array', 'Ground of Arthur’s host', 'A broad shelf overlooks the open valley floor.', 757, 304,
      ['sessoine-arthur-battle-array']],
    ['rearguard', 'Ground of the rear guard', 'A separate terrace overlooks the lower reach of the valley.', 904, 677,
      ['sessoine-arthur-rearguard']],
    ['valley-entry', 'Road into the vale', 'The road winds between the steep hills at the valley entrance.', 258, 804,
      ['sessoine-roman-enclosed-valley']],
    ['field', 'Valley floor', 'An open stretch of the vale represents the general field of the encounter.', 752, 491,
      ['sessoine-main-battle']],
    ['encounter', 'Ground within the valley', 'An open reach of the battlefield within the enclosed vale.', 982, 408,
      ['sessoine-arthur-lucius-encounter']],
    ['rout', 'Road out of the enclosed vale', 'The valley road narrows toward a pass.', 1452, 192,
      ['sessoine-roman-rout']],
    ['fallen-leaders', 'Ground of the fallen leaders', 'A grassy part of the battlefield beside the road out of the vale.', 1089, 373,
      ['sessoine-roman-royal-bodies']],
    ['aftermath', 'Ground beside the valley road', 'A broad verge connects the field of Sessoine to the road out of the valley.', 540, 623,
      ['sessoine-aftermath']],
  ])

addRelief('urbino-book-five', 'Urbino in Book V',
  'An interpreted relief of the town, bridge and castle in the romance. The exact positions are schematic.', [
    ['grove', 'Covered ground outside town', 'A grove below the walls provides a sheltered position apart from the road.', 796, 745,
      ['urbino-outrider-ambush']],
    ['approach', 'Road below the gate', 'The road climbs from the bridge and turns toward the gate.', 1111, 503,
      ['urbino-town-approach']],
    ['town', 'Bridge and walled town', 'The stone bridge and its rising approach lead to the enclosed town.', 1274, 633,
      ['urbino-captured-town']],
    ['walls', 'Town walls', 'The south-facing wall overlooks the hillside and river.', 752, 506, []],
    ['hill', 'Hill overlooking Urbino', 'An open hillside overlooks the town walls.', 327, 788,
      ['urbino-approach-hill']],
    ['castle', 'Castle at Urbino', 'The upper fortress overlooks the lower town.', 1279, 135,
      ['urbino-castle']],
  ])

addRelief('vale-of-vicecount', 'Vale of Vicecount',
  'An interpreted relief of the vine-covered valley where Arthur sends word to Rome in Book V.', [
    ['vale', 'Road among the vineyards', 'The road passes an open meadow between the vineyard slopes.', 610, 594,
      ['vale-of-vicecount']],
  ])

addRelief('milan-book-five', 'Milan in Book V',
  'An interpreted topographic relief of Milan as it appears in the Roman campaign.', [
    ['city', 'Milan', 'Milan in Lombardy, shown at city scale.', 889, 453,
      ['milan-city']],
  ])

addRelief('tuscany-campaign', 'Campaign route into Tuscany',
  'A schematic topographic relief of the march into Tuscany in Book V.', [
    ['route', 'Route into Tuscany', 'A road descends from the distant mountains into the Tuscan campaign country.', 747, 528,
      ['tuscany-campaign-region']],
  ])

addRelief('lucius-imperial-court', 'Imperial court of Lucius',
  'An interpreted cutaway of the imperial court where the returning embassy reports Arthur’s answer. The passage leaves the court’s precise site unstated.', [
    ['hall', 'Imperial audience hall', 'A raised seat overlooks the audience floor within the walled residence.', 493, 437,
      ['lucius-imperial-court']],
  ])

addRelief('rome-book-five', 'Rome in Book V',
  'An imagined topographic relief of Rome in the romance. The buildings represent the civic and ceremonial settings without identifying historical venues.', [
    ['muster', 'Ground about Rome', 'Open hills outside the walls of Rome.', 1389, 731,
      ['rome-coalition-muster']],
    ['council', 'Civic precinct', 'A pillared hall for Rome’s council.', 501, 369,
      ['rome-potestate-senate']],
    ['approach', 'Approach to Rome', 'The approach road below the city walls.', 1002, 802,
      ['arthur-rome-peace-approach-court']],
    ['preparations', 'City precinct', 'An open civic square inside the walls of Rome.', 646, 476,
      ['rome-coronation-preparations']],
    ['coronation', 'Coronation precinct', 'A basilica within the walls, with space for a formal ceremony.', 1214, 404,
      ['rome-imperial-coronation']],
    ['court', 'Imperial court', 'The court enclosure above the other buildings in the city plan.', 927, 215,
      ['rome-imperial-court']],
  ])

addRelief('paris-book-five', 'Paris in Book V',
  'An imagined topographic relief of Paris in the Roman campaign. The text does not locate the prisoner custody within the city.', [
    ['city', 'Paris', 'The town stands within walls beside the river crossings.', 916, 435,
      ['paris-roman-prisoner-custody']],
  ])

addRelief('paris-convoy', 'Wood and road of the prisoner convoy',
  'An interpreted topographic relief of the woodland encounter on the road to Paris in Book V.', [
    ['approach', 'Road approaching the wood', 'The road climbs through open hills before reaching the trees.', 867, 552,
      ['paris-convoy-ambush-approach']],
    ['wood', 'Inside the wood', 'The narrow track disappears beneath the trees.', 423, 308,
      ['paris-convoy-ambush-wood']],
    ['field', 'Open ground beside the wood', 'An open meadow along the road used by the convoy.', 1260, 392,
      ['paris-convoy-ambush-battle']],
  ])

addRelief('tuscan-siege', 'Walled city in Tuscany',
  'An imagined topographic relief of the unnamed Tuscan city in Book V.', [
    ['camp', 'Camp below the city', 'Canvas tents stand below the walls near the road up the hill.', 258, 762,
      ['arthur-unnamed-tuscan-siege']],
    ['walls', 'City walls', 'Stone walls and towers enclose the upper town.', 1251, 331,
      ['unnamed-tuscan-city-walls']],
    ['inside-walls', 'Inside the city walls', 'The upper streets lie within the line of walls and towers.', 896, 304,
      ['unnamed-tuscan-city-inside']],
    ['surrender', 'Ground below the city gate', 'The road opens onto a slope outside the gate.', 989, 423,
      ['unnamed-tuscan-city-surrender']],
    ['town', 'Walled town', 'The walled town, shown as a whole within the surrounding countryside.', 1113, 236,
      ['unnamed-tuscan-city-settlement']],
  ])

addRelief('bagdemagus-castle', 'Bagdemagus’s castle in Book VI',
  'An interpreted topographic relief of the castle where Bagdemagus receives Launcelot after the tournament. The terrain and castle plan are editorial.', [
    ['court', 'Castle enclosure',
      'The enclosure around the hall has room to receive a visiting company.',
      892, 290, ['bagdemagus-castle']],
  ])

addRelief('bagdemagus-wound-care-abbey', 'Abbey where Bagdemagus is tended',
  'An interpreted topographic relief of the unnamed abbey in Book XIII. Its location, grounds and the placement of the care room are editorial.', [
    ['care', 'Abbey lodging', 'A stone range opens toward the garden beside the cloister.',
      1170, 326, ['bagdemagus-wound-care-abbey']],
  ], null, [1774, 887])

addRelief('bagdemagus-abbey', 'Abbey of the white monks in Book VI',
  'An interpreted relief and cutaway of the abbey where Launcelot meets Bagdemagus.', [
    ['abbey', 'Abbey enclosure', 'A gateway leads into the enclosure around the abbey.', 616, 653,
      ['bagdemagus-white-monks-abbey', 'bagdemagus-white-monks-abbey-yard']],
    ['window', 'Upper window', 'An arched window overlooks the enclosure.', 823, 284,
      ['bagdemagus-abbey-window']],
    ['stable', 'Abbey stable', 'Open stalls stand under a low roof.', 292, 467,
      ['bagdemagus-abbey-stable']],
    ['chamber', 'Guest chamber', 'A bed stands in the room beside the cloister.', 1437, 579,
      ['bagdemagus-abbey-guest-chamber']],
  ])

addRelief('arthur-meadow-pavilion', 'Meadow pavilion in Book II',
  'An interpreted topographic relief of the meadow where Arthur rests.', [
    ['pavilion', 'Meadow pavilion', 'A cloth pavilion stands on the grass beside the road.', 1161, 405,
      ['arthur-meadow-pavilion']],
    ['forest-meeting', 'Forest meeting with the knight and maiden',
      'Wooded ground borders the approach to the open meadow.',
      126, 782, ['herlews-forest-meeting']],
  ])

addRelief('white-hart-hermitage', 'Hermitage in the White Hart adventure',
  'An interpreted relief of the hermitage reached by the travellers in Book XVII.', [
    ['chapel', 'Hermitage chapel', 'A stone chapel stands beside a small dwelling in a wooded enclosure.', 940, 366,
      ['white-hart-four-lions-hermitage']],
    ['departure', 'Track below the hermitage', 'The track winds downhill from the enclosure.',
      623, 636, ['white-hart-hermitage-departure-road']],
  ])

addRelief('white-hart-castle', 'Castle of the white hart adventure',
  'An interpreted relief of the woodland castle that the hart enters.', [
    ['court', 'Chief place of the castle', 'The hart is pursued into the chief place of the castle.', 836, 323,
      ['ablamar-castle-chief-place']],
    ['approach', 'Woodland approach', 'The riders follow the hart toward the castle.', 793, 795,
      ['ablamar-castle-approach']],
    ['outside', 'Outside the walls', 'The ground beyond the castle entrance.', 890, 592,
      ['ablamar-castle-outside']],
    ['lodging', 'Castle lodging', 'The brothers prepare to stay here.', 520, 251,
      ['ablamar-castle-lodging']],
    ['prisoner-lodging', 'Prisoners’ lodging', 'Lodging inside the castle for prisoners and their keepers.', 1173, 271,
      ['ablamar-castle-prisoner-lodging']],
    ['meeting', 'Castle meeting place', 'The lady speaks to the four captors here.', 950, 193,
      ['ablamar-castle-captors-meeting']],
    ['departure', 'Castle departure', 'The way out of the castle leads back to the road toward Arthur’s court.', 877, 522,
      ['ablamar-castle-release']],
  ])

addRelief('cameliard', 'Cameliard',
  'An interpreted relief of Leodegrance’s country and court. The text leaves the exact relief battlefield unnamed.', [
    ['country', 'Cameliard countryside', 'A road winds through open country toward the royal enclosure.', 868, 805,
      ['cameliard-country']],
    ['field', 'Open ground in Cameliard', 'A broad field lies among the wooded slopes.', 1153, 422,
      ['cameliard-relief-battlefield']],
    ['court', 'Leodegrance’s court', 'The royal enclosure contains the hall.', 390, 126,
      ['cameliard-royal-court']],
  ], null, [1536, 1024]);

addRelief('marsh-meadow-tower', 'Tower beside the marsh and meadow',
  'An interpreted relief of the tower, the marsh and the surrounding open ground in Book X.', [
    ['track', 'Approach to the tower meadow', 'The track runs between the grass and the marsh.', 864, 613,
      ['breuse-marsh-meadow-tower-approach']],
    ['meadow', 'Open meadow', 'Open grass lies below the tower.', 584, 476,
      ['breuse-marsh-meadow-tower-battlefield']],
    ['wood-edge', 'Field at the woodland edge', 'The meadow meets the woods behind the slope.', 582, 237,
      ['breuse-marsh-meadow-tower-surroundings']],
    ['tree', 'Tree beside the meadow', 'A tree stands on the open ground below the tower.', 154, 861,
      ['breuse-tower-palamides-wounded-tree']],
    ['gate', 'Outside the tower gate', 'The track ends at the tower’s wooden gate.', 1135, 295,
      ['breuse-marsh-meadow-tower-gate-outside'], 'morte-map-marsh-meadow-tower-room'],
  ], null, [1536, 1024]);

addRelief('marsh-meadow-tower-room', 'Inside the tower by the marsh',
  'An interpreted cutaway of the tower entrance in Book X.', [
    ['entry', 'Inside the tower gate', 'The gate opens onto a stone-floored entrance.', 1019, 480,
      ['breuse-marsh-meadow-tower-inside']],
  ], 'morte-map-marsh-meadow-tower', [1536, 1024]);

addRelief('brasias-windsor', 'Brasias’s hermitage in Windsor forest',
  'An interpreted relief of the hermitage and the spring that bubbles nearby.', [
    ['hermitage', 'Brasias’s hermitage', 'A stone dwelling stands on the wooded rise above the water.', 334, 344,
      ['brasias-windsor-hermitage'], 'morte-map-brasias-windsor-room'],
    ['spring', 'Spring by the hermitage', 'Water bubbles among the rocks and gathers in a shallow pool.', 1244, 670,
      ['brasias-windsor-hermitage-well']],
    ['path', 'Path from the spring', 'A short path climbs from the pool to the dwelling.', 483, 489,
      ['brasias-windsor-hermitage-return-path']],
    ['forest', 'Windsor forest', 'Wooded slopes surround the spring. The marker represents the hunting country.',
      1042, 363, ['windsor-huntress-forest']],
    ['departure', 'Woodland edge beyond the spring', 'Trees shelter the outer bank. The huntress’s exact route is unspecified.',
      1395, 561, ['windsor-huntress-departure-route']],
  ], null, [1536, 1024]);

addRelief('brasias-windsor-room', 'Room in Brasias’s hermitage',
  'An interpreted cutaway of the room where the hermit receives Launcelot after his return from the spring.', [
    ['room', 'Hermitage room', 'A cot and table stand inside the stone dwelling.', 476, 669,
      ['brasias-windsor-hermitage-patient-room']],
  ], 'morte-map-brasias-windsor', [1536, 1024]);

addRelief('boar-woodland-hermitage', 'Woodland hermitage in Book XII',
  'An interpreted relief of the hermitage, the tree beside it and the surrounding woodland.', [
    ['tree', 'Tree beside the hermitage', 'The tree stands beside the dwelling at the edge of the forest.', 578, 567,
      ['boar-hermitage-tree']],
    ['road', 'Road through the woodland', 'A track curves into the trees. The text gives no exact location for the meeting on the road.', 1224, 557,
      ['boar-hermitage-help-road']],
    ['hermitage', 'Hermitage dwelling', 'A small dwelling opens onto the clearing.', 449, 585,
      ['boar-wound-hermitage']],
  ], null, [1536, 1024]);

addRelief('corbin', 'Corbin',
  'An interpreted relief of Corbin and the castle of King Pelles.', [
    ['bridge', 'Bridge', 'The bridge on the approach to the town.', 194, 713,
      ['corbin-bridge']],
    ['town', 'Town by the tower', 'The town adjoining the tower.', 460, 476,
      ['corbin-bridge-tower-town', 'corbin-town']],
    ['castle-road', 'Road from town to the castle', 'The road climbs from the town toward the castle gate.', 1114, 488,
      ['corbin-town-to-castle']],
    ['tower', 'Tower', 'The separate tower in the town.', 395, 362,
      ['corbin-enchanted-tower']],
    ['tower-chamber', 'Tower chamber', 'A chamber behind the tower’s iron doors.', 402, 311,
      ['corbin-enchanted-tower-chamber']],
    ['chapel-path', 'Way to the chapel', 'The way from the town’s tower to the chapel.', 620, 704,
      ['corbin-tower-to-chapel']],
    ['chapel', 'Chapel', 'A chapel in the town below Corbin Castle.', 782, 678,
      ['corbin-chapel']],
    ['tomb-access', 'Way from the chapel to the tomb', 'The passage leaves the tomb’s distance from the chapel unspecified.', 861, 720,
      [], 'morte-map-corbin-tomb'],
    ['castle', 'Castle of Pelles', 'The fortified compound of King Pelles above the town.', 1195, 255,
      ['pelles-corbin-castle', 'elaine-corbin-bromel-suit', 'pelles-brisen-deception-council',
        'pelles-elaine-private-recovery-council', 'pelles-elaine-refuge-grant']],
    ['hall', 'Castle hall', 'The principal hall of King Pelles’s castle.', 1399, 181,
      ['pelles-corbin-castle-hall']],
    ['lodging-access', 'Way to the guest chamber', 'Access to the guest lodging within the castle.', 1278, 286,
      [], 'morte-map-corbin-guest-chamber'],
    ['shelter-access', 'Way to the little house', 'The precise position of the shelter within the castle grounds is unstated.', 1114, 203,
      [], 'morte-map-corbin-shelter'],
    ['garden-access', 'Way to the castle garden', 'The garden adjoins the castle grounds.', 1457, 237,
      [], 'morte-map-corbin-garden'],
  ])

addRelief('gawaine-forest-brothers-meeting', 'Forest track in Book III',
  'An interpreted relief of the meeting place on Gawaine’s pursuit of the hart. The track layout is editorial.', [
    ['clearing', 'Track through the clearing', 'Riding tracks meet on open ground between wooded slopes.',
      815, 690, ['gawaine-forest-brothers-meeting']],
  ], null, [1774, 887])

addRelief('gawaine-hart-river', 'River crossing in Book III',
  'An interpreted topographic relief of the two banks at the crossing during Gawaine’s pursuit.', [
    ['near', 'Near bank', 'Grass slopes down to the water below the trees.', 650, 553,
      ['gawaine-hart-river-near-bank']],
    ['far', 'Far bank', 'Open grass extends from the river to the woodland.', 846, 374,
      ['gawaine-hart-river-far-bank']],
  ])

addRelief('gareth-post-tournament-forest', 'Forest beyond the tournament ground',
  'An interpreted topographic relief of the unnamed forest into which Gareth rides after the tournament. The route and terrain are editorial.', [
    ['bend', 'Wooded bend', 'A track winds around the wooded spur.',
      580, 588, ['gareth-post-tournament-forest']],
  ], null, [1774, 887])

addRelief('arthur-gareth-search-nearby-camp', 'Arthur’s stopping place during the search',
  'An interpreted topographic relief of Arthur’s stopping place, two miles from where Linet leaves the brothers. The text gives no exact route or description of the stopping place.', [
    ['stop', 'Royal party’s stopping place', 'Open grass overlooks the wooded valley.',
      1222, 308, ['arthur-gareth-search-nearby-camp']],
  ], null, [1774, 887])

addRelief('gareth-reunion-camp', 'Royal camp in Book VII',
  'An interpreted relief of the lodging Arthur orders at the reunion site.', [
    ['camp', 'Royal camp', 'Canvas lodgings stand between the woodland edge and the riding track.', 989, 459,
      ['gareth-reunion-eight-day-camp', 'gareth-gawaine-reunion-hillside']],
  ])

addRelief('gareth-launcelot-trial-place', 'Riding ground in Book VII',
  'An interpreted topographic relief of the road encounters with Kay and Launcelot. The terrain and the distances between scenes are editorial.', [
    ['kay', 'Roadside ground', 'A broad track climbs past open grass.',
      1026, 593, ['gareth-kay-roadside-encounter']],
    ['trial', 'Open ground beside the road', 'The ground slopes gently on either side of the track.',
      633, 480, ['gareth-launcelot-trial-place']],
    ['private', 'Edge of the riding ground', 'A tree shades the higher ground beside the track.',
      1419, 248, ['gareth-launcelot-private-disclosure']],
  ], null, [1774, 887])

addRelief('gareth-six-thieves-forest', 'Forest road and the rescued knight’s castle',
  'An interpreted topographic relief of the forest meeting, the captive’s location and the nearby castle. The terrain and relative positions are editorial.', [
    ['forest-road', 'Woodland riding track', 'A track runs across the wooded hillside.',
      462, 408, ['gareth-linet-forest-road']],
    ['servant', 'Bend in the forest road', 'A bend in the main track overlooks a trail to the lower ground.',
      867, 472, ['gareth-six-thieves-forest-road']],
    ['clearing', 'Clearing below the road', 'A track leaves the road and descends into open woodland.',
      761, 651, ['gareth-six-thieves-captive-place']],
    ['castle', 'Hall at the rescued knight’s castle', 'The hall stands within the walled enclosure.',
      1024, 206, ['gareth-rescued-host-castle-hall']],
  ], null, [1774, 887])

addRelief('gareth-black-knight-clearing', 'The Black Knight’s clearing',
  'An interpreted topographic relief of the clearing and onward road in Book VII. The terrain and the position of the banner are editorial.', [
    ['banner', 'Black banner', 'The banner stands near the track into the clearing.',
      366, 691, ['gareth-black-knight-clearing']],
    ['duel', 'Open ground', 'Open grass stretches between the wooded slopes.',
      875, 511, ['gareth-black-knight-duel']],
    ['road', 'Road beyond the clearing', 'A track climbs from the grass into the woods.',
      1534, 331, ['gareth-after-black-knight-road']],
  ], null, [1774, 887])

addRelief('brown-knight-widows-castle', 'Castle of the widows in Book VII',
  'An interpreted topographic relief of the unnamed castle, with a chapel cutaway showing the tombs. The buildings and terrain are editorial.', [
    ['road', 'Ground outside the castle', 'Open ground borders the road before the gate.',
      968, 734, ['brown-knight-widows-castle-outside']],
    ['hall', 'Castle lodging', 'A hall opens onto the enclosure inside the walls.',
      1067, 406, ['brown-knight-widows-castle']],
    ['tombs', 'Chapel tombs', 'Stone tombs occupy the floor of the chapel.',
      674, 414, ['brown-knight-widows-castle-tombs']],
  ], null, [1774, 887])

addRelief('bendelaine-castle', 'Bendelaine’s castle and mountain passage',
  'An interpreted topographic relief of the mountain passage, the castle, and the ground outside it. The distance and castle plan are editorial.', [
    ['passage', 'Mountain passage', 'The track traverses the saddle below the rocky ridge.',
      315, 483, ['bendelaine-mountain-passage']],
    ['outside', 'Open ground outside the castle', 'Grass borders the road below the gate.',
      1383, 627, ['bendelaine-castle-outside']],
    ['castle', 'Bendelaine’s castle', 'The castle stands on the slope above the approach road.',
      1249, 327, ['bendelaine-castle']],
  ], null, [1774, 887])

addRelief('white-tower-castle', 'White Tower and its meadow',
  'An interpreted topographic relief of the white tower, castle and tournament meadow in Book VII. The buildings, terrain and marker positions are editorial.', [
    ['pass-approach', 'Track toward the Pass Perilous', 'The track climbs toward the Pass Perilous.',
      1461, 848, ['gareth-pass-perilous-approach']],
    ['approach', 'Approach to the White Tower', 'The track winds up the slope toward the castle and meadow.',
      1108, 716, ['white-tower-gareth-approach']],
    ['window', 'Window of the White Tower', 'A tall window overlooks the ground beside the castle.',
      231, 247, ['white-tower-lord-window']],
    ['court', 'Castle courtyard', 'The court lies within the walls below the tower.',
      573, 463, ['white-tower-castle-court']],
    ['hall', 'Castle lodging', 'The hall opens onto the inner court.',
      517, 381, ['white-tower-castle']],
    ['duel', 'Open ground at the meadow', 'Grass stretches beyond the edge of the castle slope.',
      1091, 488, ['gareth-red-white-tower-duel']],
    ['meadow', 'Tournament meadow', 'Scaffolds and tents stand along the edge of the meadow.',
      1510, 326, ['white-tower-tournament-meadow']],
  ], null, [1774, 887])

addRelief('gareth-guarded-river', 'Guarded river passage in Book VII',
  'An interpreted topographic relief of the guarded crossing. The text distinguishes the banks and the fighting in the water. The exact terrain, crossing and stopping points are editorial.', [
    ['near-bank', 'Near bank', 'The approach descends to the water.',
      656, 539, ['gareth-guarded-river-near-bank']],
    ['linet', 'Waiting ground', 'A level stretch of grass lies beside the approach track.',
      417, 539, ['gareth-guarded-river-linet-position']],
    ['water', 'River passage', 'A stony stretch of water connects the two tracks.',
      906, 564, ['gareth-guarded-river-water']],
    ['far-bank', 'Far bank', 'The riding track rises from the river stones.',
      1185, 554, ['gareth-guarded-river-far-bank']],
    ['onward', 'Road beyond the river', 'The track climbs out of the river valley.',
      1504, 358, ['gareth-post-river-road']],
  ], null, [1774, 887])

addRelief('green-knight-gareth-manor', 'Manor of the Green Knight in Book VII',
  'An interpreted topographic relief of the Green Knight’s manor, its hall and the route into the forest. The terrain and layout are editorial.', [
    ['manor', 'Manor enclosure', 'A gate opens into the enclosed yard.',
      735, 591, ['green-knight-gareth-manor']],
    ['hall', 'Manor hall', 'The hall opens onto the yard inside the enclosure.',
      603, 414, ['green-knight-gareth-manor-hall']],
    ['escort', 'Riding track into the forest', 'The track bends along the field before it enters woodland.',
      1433, 443, ['green-knight-gareth-forest-escort']],
  ], null, [1774, 887])

addRelief('gareth-broad-water-lodge', 'Lodge beside the broad water',
  'An interpreted topographic relief of the broad water and nearby lodge in Book VII. The text leaves the exact resting place and the layout of the lodge unspecified.', [
    ['bank', 'Bank near the lodge', 'Open grass lies between the lodge and the water.',
      909, 506, ['gareth-broad-water-lodge']],
  ], null, [1774, 887])

addRelief('gareth-green-encounter', 'Ground of the Green Knight encounter',
  'An interpreted relief of the track, thorn and open ground in Book VII.', [
    ['track', 'Riding track', 'The track winds between the hillside and open ground.', 305, 626,
      ['gareth-green-knight-meeting']],
    ['thorn', 'Thorn tree', 'A thorn grows beside the bend.', 449, 446,
      ['green-knight-arming-thorn']],
    ['field', 'Open ground', 'Grass spreads below the wooded slope.', 1048, 481,
      ['gareth-green-knight-duel']],
  ])

addRelief('ettard-pavilions', 'Castle and pavilions of Ettard',
  'An interpreted relief of the three pavilions outside the castle in Book IV.', [
    ['castle', 'Castle of Ettard', 'The castle walls crown the hill above the meadow.', 1040, 134,
      ['ettard-castle']],
    ['gate', 'Approach to Ettard’s gate',
      'The rising road approaches the gate above the pavilions.',
      980, 223, ['ettard-castle-gate']],
    ['red', 'Red pavilion', 'A cloth pavilion stands west of the track.', 556, 463,
      ['ettard-lovers-pavilion']],
    ['blue', 'Blue pavilion', 'A second pavilion stands on the meadow below the castle.', 1178, 526,
      ['ettard-women-pavilion']],
    ['green', 'Green pavilion', 'A third pavilion stands farther down the meadow.', 1021, 705,
      ['ettard-knights-pavilion']],
    ['track', 'Track between the pavilions', 'A track climbs through the meadow toward the gate.', 743, 537,
      ['ettard-outside-pavilions']],
  ], null, [1536, 1024])

addRelief('corbin-tomb', 'Tomb at Corbin',
  'An interpreted relief of the stone tomb and the approach from the chapel.', [
    ['tomb', 'Stone tomb', 'A stone tomb stands beyond the path from the chapel.', 586, 515,
      ['corbin-dragon-tomb']],
  ], 'morte-map-corbin', [1536, 1024]);

addRelief('corbin-shelter', 'Little house at Corbin',
  'An interpreted cutaway of the shelter and its approach near the castle.', [
    ['house', 'Little house', 'The shelter has straw bedding laid on the floor.', 590, 553,
      ['corbin-launcelot-little-house']],
  ], 'morte-map-corbin', [1536, 1024]);

addRelief('corbin-garden', 'Castle garden at Corbin',
  'An interpreted relief of the garden, stone well and way to the tower in Book XII.', [
    ['well', 'Garden well', 'A low stone well stands beside the garden path.', 560, 648,
      ['corbin-garden-well']],
    ['tower-path', 'Garden path to the tower', 'The path runs from the well to the tower door.', 1110, 529,
      ['corbin-garden-to-tower-route']],
    ['tower-access', 'Tower entrance', 'An arched doorway opens off the garden path.', 1281, 414,
      [], 'morte-map-corbin-recovery'],
  ], 'morte-map-corbin', [1536, 1024]);

addRelief('corbin-recovery', 'Tower chamber at Corbin',
  'An interpreted cutaway of the tower chamber in Book XII. The subsequent recovery and visits at Corbin use this room for orientation where the source gives no room change.', [
    ['room', 'Tower chamber', 'A bed and a table stand in the room at the top of the stair.', 611, 545,
      ['corbin-grail-recovery-chamber', 'pelles-corbin-recovery-bed', 'pelles-corbin-recovery-residence']],
  ], 'morte-map-corbin-garden', [1536, 1024])

addRelief('corbin-guest-chamber', 'Guest chamber at Corbin',
  'An interpreted cutaway of the chamber with several doors.', [
    ['chamber', 'Guest chamber', 'A bed stands along one wall of the chamber.', 720, 438,
      ['corbin-bors-adventure-chamber']],
  ], 'morte-map-corbin')

addRelief('guenever-london', 'Guenever’s London lodging',
  'An interpretive cutaway showing the private dining room and chamber in London.', [
    ['dining-room', 'Private dining room', 'The queen invites knights to dine privately.', 610, 518,
      ['guenever-london-private-dinner']],
    ['chamber', 'Private chamber', 'The queen receives visitors in private.', 1150, 514,
      ['guenever-london-private-chamber', 'arthur-guenever-london-private-counsel']],
  ])

addRelief('guenever-london-court', 'Royal court in London',
  'An interpreted London court used for assemblies and councils in Books I and XVIII. The text leaves the buildings unnamed.', [
    ['hall', 'Court assembly hall', 'A long hall with benches along the walls and open floor before the dais.',
      // Winchester is the destination announced from the London court.
      856, 510, ['london-guenever-defense-court', 'london-post-trial-court',
        'camelot-winchester-tournament-proclamation', 'london-arthur-tournament-departure',
        'london-post-winchester-court', 'london-pre-hallowmass-court',
        'london-arthur-council', 'london-arthur-court', 'london-royal-court',
        'london-three-kings-war-council', 'london-uther-court']],
  ])

addRelief('bleise-northumberland-dwelling', 'Bleise’s dwelling in Northumberland',
  'An interpreted relief of the dwelling where Bleise records Merlin’s account. The text names Northumberland. The site and building are editorial.', [
    ['dwelling', 'Bleise’s dwelling', 'A small upland dwelling stands above the stream.',
      849, 427, ['bleise-northumberland-dwelling']],
  ], null, [1774, 887])

addRelief('morgan-school-nunnery-unnamed', 'Nunnery in Book I',
  'An interpreted relief of the unnamed nunnery where Morgan is sent to school. The grounds and buildings are editorial.', [
    ['enclosure', 'Nunnery enclosure', 'A lane leads uphill from the stream to the enclosed grounds.',
      772, 501, ['morgan-school-nunnery-unnamed']],
  ], null, [1774, 887])

addRelief('arthur-ban-bors-camp-unnamed', 'Camp of Arthur, Ban and Bors',
  'An interpreted relief of the allied camp in Book I. The position and arrangement of the camp are editorial.', [
    ['camp', 'Allied camp', 'Pavilions stand on raised ground beside the woodland track.',
      1048, 404, ['arthur-ban-bors-camp-unnamed']],
  ], null, [1774, 887])

addRelief('uther-court-unnamed', 'Uther’s court at the opening of Book I',
  'An interpreted relief of the unnamed court where Uther receives the Duke of Tintagil and Igraine. Its location, grounds and buildings are editorial.', [
    ['hall', 'Royal hall', 'The entrance to the timber hall opens onto the upper court.',
      832, 352, ['uther-court-unnamed']],
  ], null, [1774, 887])

addRelief('arthur-birth-castle-postern-unnamed', 'Postern gate in Book I',
  'An interpreted relief of the castle postern where the infant Arthur is delivered to Merlin. The handoff passage leaves the castle unnamed.', [
    ['postern', 'Postern gate', 'A narrow doorway in the lower wall opens directly onto a hillside track.',
      990, 422, ['arthur-birth-castle-postern-unnamed']],
  ], null, [1774, 887])

addRelief('ector-foster-household-unnamed', 'Sir Ector’s household',
  'An interpreted relief of the unnamed household where Arthur is fostered. Its buildings and terrain are editorial.', [
    ['house', 'The foster household', 'A timber-roofed house stands in a small enclosure beside the lane.',
      918, 520, ['ector-foster-household-unnamed']],
  ], null, [1774, 887])

addRelief('london-uther-chamber', 'Uther’s chamber in London',
  'An interpreted cutaway of the room where Uther lies ill. The text names London but leaves the building unnamed.', [
    ['bedside', 'Beside Uther’s bed', 'Open floor by the bed gives visitors room to gather.',
      668, 622, ['london-uther-sick-chamber']],
  ])

addRelief('sagramore-dodinas-road', 'Road in Book VIII',
  'An interpreted relief of the road where Tristram meets Sagramore and Dodinas.', [
    ['road', 'Riding road', 'The road crosses a low ridge and continues through open country.', 657, 282,
      ['tristram-sagramore-dodinas-road']],
  ])

addRelief('peris-highway', 'Highway in Book VI',
  'An interpreted topographic relief of the highway where Launcelot and his guide encounter a knight. The terrain and exact positions are editorial.', [
    ['wooded-bend', 'Bend by the woods',
      'The bend in the road is sheltered by trees.',
      260, 797, ['peris-forest-savage-highway']],
    ['open-road', 'Open stretch of highway',
      'An open stretch of the highway outside Peris.',
      1026, 391, ['peris-highway-exposed-position']],
  ])

addRelief('bragwaine-wayside-well', 'Well where Bragwaine finds Tristram',
  'An interpreted topographic relief of the unnamed well and tree in Book IX. The stonework, track and terrain are editorial.', [
    ['well', 'Resting place beside the well',
      'A patch of level ground beside the well gives riders room to rest and water a horse.',
      521, 604, ['tristram-bragwaine-passe-brewel-well']],
  ])

addRelief('book-ten-two-challengers-road', 'Road of Sagramore and Dodinas in Book X',
  'An interpreted relief of the road where Sagramore and Dodinas meet Tristram. The terrain and distances are editorial.', [
    ['challenge', 'First challenge on the road', 'The knights confront Tristram and insist on jousting.',
      438, 631, ['tristram-sagramore-dodinas-appointed-duel-road']],
    ['onward', 'Road beyond the first encounter', 'The riding road continues beyond the ground used for the first jousts.',
      1047, 464, ['tristram-appointed-duel-onward-road']],
    ['second-meeting', 'Second meeting on the road', 'Sagramore and Dodinas catch up and renew the challenge.',
      1349, 172, ['tristram-sagramore-dodinas-second-meeting']],
  ])

addRelief('tristram-kay-dinadan-meadow', 'Meeting meadow in Book X',
  'An interpreted topographic relief of the unnamed meadow where Tristram meets Kay and Dinadan. The terrain and track are editorial.', [
    ['meadow', 'Open meadow', 'A riding track crosses rolling grass between wooded banks.',
      798, 474, ['tristram-kay-dinadan-strong-knight-meadow']],
  ], null, [1774, 887])

addRelief('tristram-pursuit-priory', 'Priory where Tristram rests in Book X',
  'An interpreted topographic relief of the unnamed priory. The buildings, grounds and terrain are editorial.', [
    ['lodging', 'Lodging at the priory',
      'The priory can lodge riders and shelter their horses.',
      962, 471, ['tristram-strong-knight-pursuit-priory']],
    ['morning-road', 'Road of the morning departure',
      'A track leads away from the priory through the woods.',
      1315, 727, ['tristram-new-harness-morning-road']],
  ])

addRelief('galardoun-road', 'Road where Tristram finds Galardoun’s widow',
  'An interpreted topographic relief of the unnamed road in Book X. The track, rocky bank and wooded gully are editorial.', [
    ['verge', 'Resting place by the road',
      'Open ground beside the road offers a place for travellers to stop.',
      716, 437, ['galardoun-fatal-joust-road']],
  ])

addRelief('gawaine-bleoberis-lodge', 'Forest lodging in Book X',
  'An interpreted topographic cutaway of the unnamed lodging. The building, furnishings and terrain are editorial.', [
    ['lodging', 'Lodging off the road',
      'The lodging offers shelter off the road.',
      434, 346, ['gawaine-bleoberis-strong-knight-wound-lodge']],
  ])

addRelief('covered-shield-well', 'Well and sleeping knight in Book X',
  'An interpreted topographic relief of the well and the tree where Tristram and Palomides come upon a sleeping knight. The terrain and track are editorial.', [
    ['well-tree', 'Ground beside the well and tree',
      'The riders stop to drink and find an armed knight asleep under a tree.',
      735, 610, ['covered-shield-sleeper-bubbling-well']],
  ])

addRelief('tristram-bubbling-well', 'Bubbling well in Book X',
  'An interpreted relief of the well beside the track on Tristram’s hunt.', [
    ['well', 'Bubbling well', 'Water wells out beneath the rocks beside the riding track.', 631, 515,
      ['tristram-pre-may-bubbling-well']],
  ])

addRelief('two-knight-custom', 'Lodging castle in Book IX',
  'An interpreted topographic relief of the castle and its riding field. The text does not specify the exact places where the herdsmen speak or where the knights stand aside.', [
    ['herdmen-road', 'Road toward the lodging castle', 'The road curves toward the riding field below the castle.',
      1557, 822, ['tristram-dinadan-lodging-herdmen-road']],
    ['gate', 'Castle gate', 'An arched entrance opens above the rising track.',
      420, 302, ['two-knight-custom-lodging-castle-gate']],
    ['castle', 'Lodging castle', 'The castle stands above the field at the end of the approach track.', 382, 238,
      ['two-knight-custom-lodging-castle']],
    ['field', 'Riding field', 'The open field lies below the castle gate.', 906, 566,
      ['two-knight-custom-lodging-castle-field']],
    ['edge', 'Edge of the riding field', 'The edge of the open grass lies beside the track.',
      1094, 672, ['two-knight-custom-lodging-castle-field-edge']],
  ])

addRelief('tristram-dinadan-departure-coast', 'Tristram and Dinadan’s departure',
  'An interpreted topographic relief of the departure shore and the vessel that takes Tristram and Dinadan. The exact site and coastline are editorial.', [
    ['shore', 'Ground near the embarkation', 'Open grass lies above the beach and the track to the water.',
      624, 375, ['tristram-dinadan-banishment-embarkation']],
    ['vessel', 'Departure vessel', 'A vessel stands off the beach in the sheltered water.',
      1392, 492, ['tristram-dinadan-departure-vessel']],
  ], null, [1774, 887])

addRelief('tristram-dinadan-bridge-landing', 'Bridge near the next landing',
  'An interpreted topographic relief of the shore and the bridge mentioned at the next landing in Book IX. The waterway, bridge and distances are editorial.', [
    ['bridge', 'Bridge by the landing', 'The road crosses the water inland from the beach.',
      1106, 435, ['tristram-dinadan-next-landing-bridge']],
  ], null, [1774, 887])

addRelief('tristram-dinadan-two-mile-priory', 'Tristram and Dinadan’s priory lodging',
  'An interpreted topographic relief of the unnamed priory. The text places the lodging two miles away but gives no detailed route or building plan.', [
    ['priory', 'Priory enclosure', 'A path leads to the buildings among the wooded hills.',
      969, 513, ['tristram-dinadan-two-mile-priory']],
    ['pursuit-road', 'Road leading away from the priory', 'The track runs downhill from the priory enclosure.',
      654, 714, ['tristram-priory-pellinore-pursuit-road']],
  ], null, [1774, 887])

addRelief('tristram-dinadan-rescue', 'Open ground in Book IX',
  'An interpreted relief of the ground where Tristram and Dinadan meet the company of thirty. The route and positions of the warning and watching parties are editorial.', [
    ['forest-trail', 'Track through the woodland', 'A trail runs through the trees toward open ground.',
      1511, 205, ['morgan-thirty-ambush-warning-forest']],
    ['warning-pair', 'Track beside the woods', 'The track bends around the woodland edge.',
      1601, 309, ['morgan-ambush-tristram-dinadan-warning-place']],
    ['warning-four', 'Ground by the wooded slope', 'Open grass meets the wooded hillside.',
      1321, 274, ['morgan-ambush-four-watchers-warning-place']],
    ['watch', 'Overlook beside the track', 'Higher ground offers a view of the field and road.',
      1285, 345, ['morgan-ambush-four-watchers-place']],
    ['field', 'Open field', 'Uneven grassland lies beside the track below the hills.', 1221, 432,
      ['tristram-dinadan-thirty-rescue-field']],
  ], null, [1774, 887])

addRelief('tristram-preduel-hunting-ground', 'Hart hunting ground in Book X',
  'An interpreted topographic relief of the hunt shortly before the appointed duel. The source leaves the terrain and precise location unspecified.', [
    ['hunting-ground', 'Open ground in the wood', 'A narrow trail crosses a grassy hollow between wooded slopes.',
      881, 525, ['tristram-preduel-arrow-hunting-ground']],
  ], null, [1774, 887])

addRelief('tristram-hunting-road', 'Hunting road in Book X',
  'An interpreted relief of the road where Tristram and Dinadan meet during the hunt.', [
    ['road', 'Woodland track', 'The track bends across a grassy shelf between stretches of woodland.', 914, 413,
      ['tristram-dinadan-hunting-road']],
  ])

addRelief('palamides-refreshment-manor', 'Road and refreshment manor in Book X',
  'An interpreted topographic relief of the road followed by Mark and Palamides, the stopping place, and the manor visited by the messenger. The terrain and distances are editorial.', [
    ['road', 'Open road across the slope', 'The road climbs across grassy slopes above the valley.',
      700, 772, ['mark-palamides-post-seven-falls-road']],
    ['rest', 'Roadside resting ground', 'A tree shades a patch of grass beside the road.',
      628, 650, ['mark-palamides-refreshment-rest-place']],
    ['manor', 'Manor above the road', 'A side track climbs from the road to the house.',
      1240, 340, ['palamides-mother-refreshment-manor']],
  ], null, [1774, 887])

addRelief('palamides-lament-forest', 'Forest road in Book X',
  'An interpreted relief of the forest where Dinadan finds Palamides.', [
    ['clearing', 'Forest clearing', 'A grassy opening lies within a bend of the forest road.', 908, 494,
      ['palamides-isoud-lament-forest']],
    ['trees', 'Trees beside the clearing', 'Trees shelter the edge of the opening.', 835, 567,
      ['palamides-isoud-lament-forest-listening-place']],
    ['hiding', 'Cover beside the clearing', 'Trees screen the far side of the clearing.',
      1009, 536, ['palamides-isoud-lament-mark-hiding-place']],
    ['retinue', 'Farther bend in the forest road', 'The track turns between wooded slopes.',
      1239, 261, ['mark-palamides-waiting-retinue-place']],
    ['hunter', 'Lower forest track', 'The road bends between trees above the clearing.',
      486, 625, ['dinadan-palamides-deer-chaser-road']],
    ['road', 'Forest road', 'The winding track passes the clearing and climbs between wooded ridges.', 979, 437,
      ['palamides-dinadan-lament-fellowship-road']],
  ], null, [1536, 1024])

addRelief('nimue-return-valley', 'Stony valley on the road to Camelot',
  'An interpreted relief of the valley crossed by Pellinore and Nimue in Book III.', [
    ['stones', 'Stony track', 'Loose stones cover the track at the foot of the slope.', 272, 789,
      ['nimue-stony-return-valley']],
    ['tree', 'Valley tree', 'A broad tree shades the grass beside the road.', 1065, 469,
      ['nimue-return-valley-tree']],
    ['road', 'Bend in the road', 'The road bends past the tree before climbing out of the valley.', 1151, 559,
      ['nimue-return-valley-overheard-road']],
  ], null, [1536, 1024])

addRelief('arthur-first-hermitage', 'Hermitage in Book I',
  'An interpreted cutaway of the unnamed hermitage where Arthur’s wounds are tended.', [
    ['room', 'Hermitage room', 'The small stone room opens onto the valley.',
      1390, 735, ['arthur-first-healing-hermitage']],
  ])

addRelief('book-one-lake', 'Lakeshore in Book I',
  'An interpreted relief of the unnamed lake and its wooded shore.', [
    ['shore', 'Shore by the trees', 'Trees stand on the bank near the landing.',
      365, 690, ['sword-lake-shore']],
    ['barge', 'Barge', 'A small wooden barge lies on the lake.',
      557, 435, ['sword-lake-barge']],
    ['water', 'Water beside the barge', 'Open water surrounds the barge.',
      667, 458, ['sword-lake-water', 'sword-lake-underwater']],
  ])

addRelief('morris-perilous-lake', 'Perilous Lake in Book IX',
  'An interpreted relief of the lakeshore, wood and approach track.', [
    ['waiting-road', 'Outer road toward the lake',
      'The outer road runs toward the Perilous Lake.',
      181, 795, ['morris-gaheris-kay-waiting-road']],
    ['wood', 'Lakeside wood', 'Trees shelter the edge of the lake.', 458, 389,
      ['morris-perilous-lake-wood']],
    ['approach', 'Approach track', 'A track descends towards the lakeshore.', 121, 616,
      ['morris-perilous-lake-approach']],
    ['field', 'Riding ground', 'Open grass lies along the bank below the trees.', 660, 567,
      ['morris-perilous-lake-joust-field']],
  ])

addRelief('mark-riverside-hunt', 'Riverside hunting camp in Book VIII',
  'An interpreted relief of the hunting pavilions and riding ground beside the river.', [
    ['camp', 'Hunting pavilions', 'Cloth pavilions stand on a terrace beside the river.', 1076, 387,
      ['mark-riverside-hunting-camp']],
    ['field', 'Riding meadow', 'Open grass lies between the trees and the riverbank.', 530, 656,
      ['mark-riverside-hunting-jousts']],
  ], null, [1536, 1024])

addRelief('manassen-fountain-road', 'Road and fountain in Book IV',
  'An interpreted topographic relief of the roadside encounter and nearby fountain.', [
    ['road', 'Riding track', 'The road bends around a wooded hill.', 818, 501,
      ['morgan-manassen-fountain-road']],
    ['spring', 'Fountain', 'A natural spring pools in a rocky hollow beside the road.', 1173, 510,
      ['manassen-retaliation-fountain']],
  ], null, [1536, 1024])

addRelief('pelownes-road', 'Road toward Pelownes',
  'An interpreted relief of the road toward the coast and the well where Launcelot rests.', [
    ['road', 'Coastal road', 'The road winds over low hills toward the coast.', 1200, 500,
      ['palamides-pelownes-prisoner-road']],
    ['well', 'Well beneath a tree', 'A stone well stands beside the road in the shade.', 376, 679,
      ['launcelot-pelownes-route-well']],
  ])

addRelief('mark-roadside-well', 'Roadside well in Book X',
  'An interpreted relief of the well where Mark encounters Palamides.', [
    ['well', 'Roadside well', 'A low ring of stone surrounds the water beside the track.', 1003, 553,
      ['mark-palamides-dagonet-protection-well', 'mark-protector-seven-falls-aftermath']],
  ])

addRelief('mark-english-road', 'English road in Book X',
  'An interpreted topographic relief of the unnamed road travelled by Mark and his two companions. The burial site is placed editorially near the encounter.', [
    ['road', 'Riding track', 'A winding track crosses the grassy ground between wooded slopes.', 815, 455,
      ['mark-bersules-amant-english-road']],
    ['verge', 'Grassy verge near the track', 'Open grass lies between the track and the trees.', 695, 522,
      ['bersules-english-road-burial']],
  ])

addRelief('london-approach', 'Approach to London',
  'An interpreted regional relief of the countryside near London. The two approaches have unspecified routes. Distances on the map are compressed.', [
    ['approach', 'Countryside near London', 'Tracks run between fields above the river, with the town visible across the water.',
      711, 520, ['london-approach']],
    ['royal-meeting', 'Road out from London', 'The text places this stretch of road ten miles from London.',
      544, 779, ['london-ten-mile-royal-meeting']],
  ], null, [1774, 887])

addRelief('london-new-year-jousts', 'New Year jousts at London',
  'An interpreted relief of the field and the ride from London. The text leaves the exact field, lodging and route unspecified.', [
    ['field', 'Jousting field', 'The open winter meadow lies beside the road.',
      1021, 446, ['london-jousting-field']],
    ['road', 'Road toward the field', 'The road descends from the town and follows the meadow fence.',
      359, 558, ['london-joust-route']],
    ['lodging', 'Ector’s lodging', 'A timber house beside the road provides lodging.',
      183, 542, ['ector-london-lodging']],
  ])

addRelief('london-all-hallows', 'All Hallows tournament grounds',
  'An imagined relief of the feast hall and tournament ground near London in Book I.', [
    ['hall', 'Feast hall', 'A timber hall stands beside the road.', 233, 409,
      ['london-all-hallows-hall']],
    ['garden', 'Garden by the feast hall', 'A walled garden lies beside the feast hall.',
      156, 478, ['london-all-hallows-garden']],
    ['field', 'Tournament meadow', 'Open grass stretches between the road and the raised stand.', 846, 510,
      ['london-all-hallows-tournament-field']],
    ['viewing-place', 'Covered viewing place', 'Gold cloth shelters the stand overlooking the meadow.', 1380, 453,
      ['london-all-hallows-viewing-hall']],
  ])

addRelief('tower-of-london', 'Tower of London',
  'An interpreted relief of the walled refuge and the ground outside it in Book XXI.', [
    ['ward', 'Inside the Tower walls', 'The open ward lies between the keep and curtain walls.',
      849, 516, ['tower-london-guenever-refuge']],
    ['slope', 'Ground outside the Tower', 'Open grass rises above the wall on the landward side.',
      1181, 263, ['mordred-tower-london-siege-lines']],
    ['camp', 'Camp outside the Tower', 'Canvas shelters stand on the open slope. The warning scene has no exact site in the text.',
      1559, 268, ['mordred-tower-siege-episcopal-warning']],
  ])

addRelief('london-church', 'London church and churchyard',
  'An interpreted relief of the unnamed church where the Christmas assembly gathers.', [
    ['nave', 'Church interior', 'The estates gather for prayer and mass.', 420, 365,
      ['london-greatest-church-interior']],
    ['precinct', 'Church precinct', 'The approaches and grounds of the church.', 620, 760,
      ['london-greatest-church-precinct']],
    ['churchyard', 'Churchyard', 'The grounds outside the church near the high altar end.', 1399, 340,
      ['london-greatest-churchyard']],
  ])

addRelief('sorhaute-city', 'Sorhaute',
  'An interpreted relief of Sorhaute, a city in King Uriens’s country. The city plan and surrounding terrain are editorial.', [
    ['city', 'City of Sorhaute', 'Streets climb toward the upper buildings within the walls.',
      1101, 373, ['sorhaute-city']],
  ], null, [1774, 887])

addRelief('nauntes-city', 'Nauntes',
  'An interpreted relief of Nauntes in Brittany. The text describes a watch over water and land. The streets, walls and approaches are editorial.', [
    ['city', 'City of Nauntes', 'The road reaches the city beside the river and its quays.',
      762, 459, ['nauntes-city']],
  ], null, [1774, 887])

addRelief('windesan-city', 'Windesan',
  'An interpreted relief of Windesan, where King Nentres is stationed. The city plan and surrounding terrain are editorial.', [
    ['city', 'City of Windesan', 'A road climbs from the fields to the walled town.',
      991, 449, ['windesan-city']],
  ], null, [1774, 887])

addRelief('st-albans-battle', 'St. Albans in Book I',
  'An interpreted relief of the ground around St. Albans. The text names the town and leaves the exact site of the encounter unspecified.', [
    ['field', 'Ground near St. Albans', 'Tracks branch across open ground below the settlement.',
      702, 535, ['st-albans-battle']],
  ], null, [1774, 887])

addRelief('bedegraine', 'Bedegraine',
  'An interpreted relief of the open ground, wooded ridge and secluded valley described in the Bedegraine episode. The reserve’s exact position is unspecified.', [
  ['field', 'Bedegraine battle passage', 'Open ground lies between the wooded slopes.', 756, 590,
    ['bedegraine-battle-passage']],
  ['wood', 'Wood at Bedegraine', 'A wooded ridge borders the open ground.', 1298, 540,
    ['bedegraine-ambush-wood']],
  ['valley', 'Secluded valley at Bedegraine', 'A narrow valley is screened by woods on both sides.', 279, 259,
    ['bedegraine-secret-valley']],
  ['far-bank', 'Far bank of the little river', 'The illustrated river runs along the valley floor.',
    317, 278, ['bedegraine-little-river-far-bank']],
  ['northern-camp', 'Northern pavilion ground', 'The northern pavilion ground stretches across open grass beyond the passage.',
    957, 434, ['bedegraine-northern-pavilion-camp']],
  ['northern-reserve', 'Ground apart from the battle passage', 'Open grass lies apart from the passage and its steep banks.',
    1072, 587, ['bedegraine-northern-reserve']],
])

addRelief('surluse-proposal-court', 'Royal court before the Surluse tournament',
  'An interpreted relief of the unnamed court where Arthur receives the tournament proposal in Book X.', [
    ['audience', 'Royal audience hall', 'The hall opens off a paved court and looks out over a wooded valley.', 667, 385,
      ['arthur-court-surluse-proposal']],
  ])

addRelief('surluse-precinct', 'Surluse court and surrounding hills',
  'An interpreted topographic relief showing the court, lodgings, tournament grounds and the wooded approach to the nearby hermitage.', [
    ['court', 'Surluse court', 'The hall and courtyard represent the gatherings of the Haut Prince’s guests.', 510, 399,
      ['surluse-first-day-feast', 'surluse-second-day-feast', 'surluse-second-day-supper',
        'surluse-third-day-feast', 'surluse-third-day-lodging', 'surluse-fourth-day-feast',
        'surluse-final-prize-feast', 'surluse-archade-combat-arrangements', 'surluse-pennon-combat-arrangements',
        'surluse-sixth-day-dinner', 'surluse-fifth-day-hosts', 'surluse-fifth-day-religious-discussion']],
    ['lodging', 'Palomides’ lodging', 'A lodging house below the court at Surluse.', 345, 749,
      ['surluse-palamides-lodging', 'surluse-palamides-supper', 'surluse-fifth-day-supper']],
    ['hermitage-route', 'Road to the nearby hermitage', 'A wooded path climbs from the tournament meadow to the hermitage.', 1390, 435,
      ['palamides-surluse-hermitage-and-field-route']],
    ['departure', 'Road away from the court', 'The track runs out through the lower hills beyond the court gate.', 555, 711,
      ['surluse-queen-departure']],
    ['wood-edge', 'Wood beside the tournament field', 'The trees rise above the edge of the open lists.', 1055, 556,
      ['surluse-dinadan-forest-costume']],
    ['grounds', 'Surluse tournament grounds', 'The detailed relief shows the lists, combat ground and viewing scaffold.', 1269, 730,
      [], 'morte-map-surluse'],
  ], null, [1672, 941])

addRelief('surluse', 'Surluse tournament grounds',
  'An interpreted layout of the tournament field in the Haut Prince’s lands.', [
  ['tournament', 'Surluse tournament field', 'The fenced lists occupy open ground between the wooded slopes.', 840, 455,
    ['surluse-tournament', 'surluse-seventh-day-field']],
  ['combat-field', 'Ground for separately appointed bouts',
    'Open turf beside the lists represents the ground used for individual combats.', 840, 610,
    ['surluse-judicial-combat-field', 'surluse-archade-combat-field',
      'surluse-lamorak-palamides-field', 'surluse-corsabrin-combat-field']],
  ['viewing', 'Viewing scaffold', 'A raised pavilion overlooks the lists and the open field.', 855, 259,
    ['surluse-tournament-viewing', 'surluse-archade-combat-scaffold', 'surluse-private-joust-scaffold',
      'surluse-corsabrin-combat-viewing', 'surluse-seventh-day-viewing', 'surluse-seventh-day-judges']],
], 'morte-map-surluse-precinct')

addRelief('damas-castle', 'Damas’s castle in Book IV',
  'An interpreted relief of the castle, its hall, private chamber and chapel.', [
    ['castle', 'Castle enclosure', 'The gate opens into a courtyard.', 834, 538, ['damas-castle']],
    ['chamber', 'Damas’s chamber', 'A smaller room adjoins the hall.', 961, 314, ['damas-castle-lord-chamber']],
    ['hall', 'Castle hall', 'The timber-roofed hall contains benches and a long table.', 622, 365,
      ['damas-castle-audience', 'damas-castle-hall']],
    ['chapel', 'Castle chapel', 'The chapel opens onto the courtyard.', 1224, 457, ['damas-castle-chapel']],
    ['prison-access', 'Way to the prison', 'A doorway leads into the base of the round tower.', 401, 811,
      [], 'morte-map-damas-prison'],
  ], null, [1536, 1024]);

addRelief('damas-prison', 'Prison at Damas’s castle',
  'An interpreted cutaway of the dark prison in Book IV.', [
    ['prison', 'Dark prison', 'A little light falls across the stone floor near the steps.', 720, 700,
      ['damas-dark-prison']],
  ], 'morte-map-damas-castle', [1536, 1024]);

addRelief('accolon-well-manor', 'Accolon’s well and Ontzlake’s manor',
  'An interpreted topographic relief of the deep well and the manor by a priory. The buildings and route are editorial.', [
    ['well', 'Deep well', 'A low stone rim encloses the well on the manor grounds.',
      297, 779, ['accolon-deep-well']],
    ['manor', 'Ontzlake’s manor', 'The manor stands near a priory.',
      1118, 272, ['ontzlake-priory-manor']],
  ])

addRelief('damas-ontzlake', 'Damas and Ontzlake’s duel field',
  'An interpreted relief of the field where the country gathers for the brothers’ dispute.', [
  ['field', 'Damas and Ontzlake’s duel field', 'Low banks frame the open field.', 830, 456,
    ['damas-ontzlake-duel-field']],
])

addRelief('carlion', 'Carlion',
  'An interpreted relief of the city, royal precinct and strong tower beside the river.', [
  ['court', 'Royal court at Carlion', 'The royal hall overlooks an open court within the walls.', 747, 322,
    ['carlion-royal-court', 'carlion-gareth-next-pentecost-court', 'carlion-royal-quarters-unnamed']],
  ['church', 'Church at Carlion', 'A church stands beside the royal court.', 1031, 390,
    ['carlion-royal-mass']],
  ['private-reading', 'Private reading at Carlion',
    'A room beside Carlion’s royal hall offers a quieter space away from the court.',
    898, 295, ['carlion-private-letter-reading']],
  ['tower', 'Strong tower at Carlion', 'The tower rises above the outer wall.', 1232, 585,
    ['carlion-strong-tower']],
  ['tower-approach', 'Approach to the strong tower', 'The inner lane leads to the tower enclosure.', 1106, 567,
    ['carlion-tower-approach', 'carlion-parley']],
  ['city', 'Carlion town', 'Streets run from the gate through the walled town.', 638, 534,
    ['carlion-city', 'carlion-kings-quarters-unnamed', 'carlion-kings-quarters-battle', 'carlion-battle-press']],
  ['outside', 'Ground outside Carlion', 'Open ground lies beyond the city gate.', 528, 770,
    ['carlion-outside-city', 'carlion-outside-ironside-reception', 'carlion-battle-aftermath']],
  ['tower-slope', 'Ground below the strong tower', 'The hillside rises to the outer wall below the tower.',
    1240, 810, ['carlion-tower-siege-lines']],
  ['rear-street', 'Side street within the walls', 'A side street runs between the houses and the rear of the quarters.',
    442, 445, ['carlion-battle-rear']],
  ['highway', 'Road toward Carlion', 'The road runs across the grass and rises toward the town gate.',
    575, 821, ['carlion-highway']],
])

addRelief('carlion-fountain', 'Forest fountain near Carlion',
  'An interpreted relief of the forest spring and surrounding hollow.', [
  ['spring', 'Forest fountain', 'A spring rises among the rocks in a wooded hollow.', 535, 479,
    ['carlion-forest-fountain']],
  ['woodland', 'Woodland track', 'The path climbs from a wooded hollow into the hunting ground.',
    567, 758, ['carlion-hunting-forest']],
  ['approach', 'Road through the wood', 'The woodland road rises from the lower ground toward the hollow.',
    528, 875, ['carlion-forest-road']],
])

addRelief('bors-lionel-hermitage', 'Hermitage at the forest entrance',
  'An interpreted relief of the chapel and its approach at the edge of the forest.', [
  ['chapel', 'Forest hermitage', 'The chapel door opens onto the clearing at the forest entrance.', 1063, 415,
    ['bors-lionel-forest-hermitage']],
])

addRelief('castle-dangerous', 'Castle Dangerous',
  'An interpreted relief of the castle above a narrow vale and the nearby tournament ground.', [
  ['window', 'Window overlooking the vale', 'A high window looks out from the tower.', 255, 104,
    ['castle-dangerous-liones-window', 'castle-dangerous-walls-windows']],
  ['gate', 'Gate of Castle Dangerous', 'The entrance stands at the top of the climbing road.', 520, 346,
    ['castle-dangerous-gate']],
  ['gate-inside', 'Inner side of the gate', 'The gate opens into the castle enclosure.', 452, 261,
    ['castle-dangerous-gate-inside']],
  ['gate-outside', 'Outer side of the gate', 'The road bends below the gate.', 553, 382,
    ['castle-dangerous-gate-outside']],
  ['reception', 'Castle enclosure', 'A path joins the buildings within the enclosure. The exact reception rooms are unspecified.',
    398, 248, ['castle-dangerous-liones-audience', 'castle-dangerous-message-reception',
      'castle-dangerous-tournament-gathering', 'castle-dangerous-tournament-preparation',
      'castle-dangerous-post-tournament-setting']],
  ['chamber-access', 'Way to the castle chambers', 'An entrance off the inner court leads to the castle’s chambers.',
    383, 207, [], 'morte-map-castle-dangerous-liones-chamber'],
  ['siege-access', 'Way to the outer siege ground', 'The approach descends from the castle to the outer ground.',
    627, 446, [], 'morte-map-castle-dangerous-siege'],
  ['meadow-edge', 'Edge of the tournament ground', 'The meadow meets the slope near the road.', 1023, 662,
    ['castle-dangerous-tournament-field-edge']],
  ['lodgings-access', 'Way to the tournament lodgings', 'The lodgings stand beyond the edge of the tournament meadow.',
    1394, 691, [], 'morte-map-castle-dangerous-tournament-lodgings'],
  ['vale', 'Vale below Castle Dangerous', 'A narrow strip of open ground lies below the walls.', 320, 600,
    ['castle-dangerous-duel-vale']],
  ['spectator', 'Edge of the vale', 'The grass rises toward the slope at the edge of the vale.',
    237, 658, ['castle-dangerous-duel-spectator-edge']],
  ['rest', 'Ground by the molehills', 'Two molehills break the grass below the castle slope.',
    331, 685, ['castle-dangerous-duel-rest-molehills']],
  ['meadow', 'Tournament ground at Castle Dangerous', 'A broad meadow lies beyond the ridge.', 1218, 451,
    ['castle-dangerous-tournament-field']],
])

addRelief('castle-dangerous-tournament-lodgings', 'Tournament lodgings near Castle Dangerous',
  'An interpreted topographic relief of the accommodation and provisions at the tournament. The form and positions of the lodgings are editorial.', [
    ['lodgings', 'Lodgings of Arthur’s company', 'The royal lodgings stand above the road into the castle.',
      413, 446, ['castle-dangerous-arthur-tournament-lodgings']],
    ['provisions', 'Provision ground', 'Wagons are drawn up beside the road between the lodgings.',
      745, 614, ['castle-dangerous-tournament-provisions']],
  ], 'morte-map-castle-dangerous', [1774, 887])

addRelief('liones-provisioning-hermitage', 'Hermitage on the approach to Castle Dangerous',
  'An interpreted relief of the unnamed hermitage where the travellers receive the provisions Liones sends. Its setting and building are editorial.', [
    ['hermitage', 'Hermitage', 'The small dwelling stands above the coastal valley.',
      584, 462, ['liones-provisioning-hermitage']],
  ], null, [1774, 887])

addRelief('gareth-dejected-poor-man-lodging', 'Night lodging in Book VII',
  'An interpreted relief of the unnamed house where Gareth is given lodging. The building and surrounding terrain are editorial.', [
    ['house', 'Roadside house', 'A thatched house stands at a bend in the track.',
      1082, 539, ['gareth-dejected-poor-man-lodging']],
  ], null, [1774, 887])

addRelief('castle-dangerous-liones-chamber', 'Chambers of Castle Dangerous',
  'An interpreted cutaway of Liones’s private chamber and a council room. The layout and room assignments are editorial.', [
    ['private', 'Liones’s chamber', 'A small room with a hearth opens into the castle interior.',
      409, 563, ['castle-dangerous-liones-chamber', 'castle-dangerous-liones-council']],
    ['council', 'Council chamber', 'A long table stands below the window.',
      1142, 524, ['castle-dangerous-tournament-council']],
  ], 'morte-map-castle-dangerous', [1774, 887])

addRelief('castle-dangerous-siege', 'Outer siege ground at Castle Dangerous',
  'An interpreted topographic relief of the coastal approach, double dykes and tent ground. The relative positions are editorial.', [
    ['grove', 'Trees on the outer approach', 'A grove stands below the route to the dykes.',
      238, 563, ['castle-dangerous-hanged-knight-trees']],
    ['sycamore', 'Sycamore by the dykes', 'The challenge tree stands beside the track through the dykes.',
      921, 428, ['castle-dangerous-sycamore-horn']],
    ['lines', 'Outer siege lines', 'The road crosses the earthworks below the castle.',
      871, 627, ['castle-dangerous-red-siege-lines']],
    ['arming', 'Large pavilion', 'The largest pavilion stands at the far side of the tent ground.',
      1667, 373, ['red-laundes-arming-pavilion']],
    ['tents', 'Tent ground', 'Tents stand on open grass beyond the dykes.',
      1423, 390, ['castle-dangerous-recovery-tents']],
  ], 'morte-map-castle-dangerous', [1774, 887])

addRelief('urre-search-road', 'Road during Urre’s search',
  'An imagined stretch of road representing the many countries visited during the search in Book XIX.', [
    ['road', 'Travelling road', 'A track passes the edge of a wood and climbs beyond a ford.',
      459, 672, ['urre-seven-year-healing-search-route']],
  ])

addRelief('carlisle', 'Carlisle and its surroundings',
  'An interpreted relief of the walled town, royal precinct and outlying fields.', [
  ['apartments', 'Castle apartments', 'The private rooms lie within the upper enclosure.', 290, 158,
    ['carlisle-gawaine-grief-chamber'], 'morte-map-carlisle-chambers'],
  ['arthur-chamber-access', 'Way to Arthur’s chamber', 'The chamber lies within the royal enclosure.', 246, 102,
    [], 'morte-map-carlisle-arthur-chamber'],
  ['town', 'Carlisle within the walls', 'The town occupies the lower ground below the royal enclosure.', 456, 271,
    ['carlisle-urre-celebration']],
  ['launcelot-lodging', 'Launcelot’s lodging', 'Launcelot’s lodging gives him and his companions quarters within Carlisle.', 425, 229,
    ['carlisle-launcelot-lodging', 'carlisle-launcelot-bors-night-counsel']],
  ['rescue-council', 'Gathering at Carlisle', 'There is room for a company of knights to gather near the Carlisle lodgings.', 513, 317,
    ['carlisle-launcelot-rescue-council']],
  ['court', 'Royal court at Carlisle', 'The royal hall stands inside the upper enclosure.', 367, 124,
    ['cardoile-royal-court', 'carlisle-queen-return-royal-audience', 'carlisle-urre-arrival-court', 'carlisle-papal-peace-court',
      'carlisle-queen-condemnation-court', 'carlisle-arthur-rescue-aftermath-court',
      'carlisle-urre-lavaine-tournament-preparation', 'carlisle-lavaine-felelolie-wedding',
      'carlisle-queen-execution-orders']],
  ['approach', 'Road to Carlisle', 'The road climbs toward the town gate.', 615, 488,
    ['carlisle-urre-arrival-approach', 'carlisle-queen-return-procession', 'carlisle-launcelot-departure']],
  ['meadow', 'Meadow at Carlisle', 'A broad meadow lies outside the walls.', 1223, 404,
    ['carlisle-urre-healing-meadow']],
  ['tournament', 'Tournament ground at Carlisle', 'An open stretch of the outer meadow can accommodate the lists.', 1325, 544,
    ['carlisle-urre-lavaine-tournament']],
  ['wood', 'Wood outside Carlisle', 'The wood lies beyond the last open field outside Carlisle.',
    1058, 837, ['launcelot-carlisle-rescue-wood']],
  ['field', 'Outlying field at Carlisle', 'A low ridge separates this field from the larger meadow.', 708, 799,
    ['carlisle-queen-execution-field', 'carlisle-queen-execution-rescue-melee', 'carlisle-queen-rescue-mounting']],
])

world.mapRoutes.push({
  ...stamp, id: 'morte-route-carlisle-approach',
  name: 'Carlisle approach road', routeType: 'road', mapLayerId: 'morte-map-carlisle',
  waypoints: ['morte-place-carlisle-approach', {x: 563, y: 487},
    {x: 534, y: 541}, {x: 523, y: 567}, {x: 491, y: 616},
    'morte-place-carlisle-town'],
  color: '#985940', notes: 'The illustrated road leads uphill through the town gate.',
})

addRelief('carlisle-arthur-chamber', 'Arthur’s chamber at Carlisle',
  'An interpreted cutaway of Arthur’s chamber and its entrance in Book XX.', [
    ['chamber', 'Arthur’s chamber', 'The chamber overlooks the town and opens onto a passage.', 742, 560,
      ['carlisle-arthur-chamber-brothers-discussion', 'carlisle-arthur-accusation-chamber',
        'carlisle-brothers-dissenting-departure', 'carlisle-arthur-gawaine-war-counsel']],
  ], 'morte-map-carlisle', [1536, 1024]);

addRelief('carlisle-chambers', 'Carlisle castle apartments',
  'An interpreted floor plan of the queen’s chamber and adjoining passage.', [
  ['queen', 'Queen’s private chamber', 'A doorway leads from the chamber into a passage.', 510, 413,
    ['carlisle-queen-private-chamber']],
  ['threshold', 'Inner threshold', 'The stone doorway opens inward from the passage.', 758, 536,
    ['carlisle-queen-chamber-inner-threshold']],
  ['passage', 'Passage outside the queen’s door', 'The passage runs along the outer wall of the chamber.', 820, 687,
    ['carlisle-queen-chamber-door-outside', 'carlisle-queen-chamber-door-breakout',
      'mordred-carlisle-wounded-escape-route']],
  ['antechamber', 'Adjoining chamber', 'A smaller room opens off the passage.', 1260, 747,
    ['carlisle-final-affair-ambush-chamber']],
], 'morte-map-carlisle')

addRelief('astolat-winchester-road', 'Road between Astolat and Winchester',
  'An interpreted relief of the journey in Book XVIII. The text gives the stops without an exact route.', [
    ['outbound', 'Road toward Winchester', 'The track winds across the hills between Astolat and Winchester.',
      732, 380, ['arthur-astolat-winchester-road']],
    ['return', 'London road near Astolat', 'The road passes the Astolat stop and continues toward London.',
      1281, 393, ['arthur-winchester-london-return-route']],
  ])

addRelief('astolat', 'Astolat castle and Bernard’s house',
  'An interpreted relief of the castle, its garden, and the nearby lodging.', [
  ['castle', 'Astolat castle', 'The castle stands on the ridge above the garden.', 360, 195, ['astolat-castle']],
  ['garden', 'Astolat castle garden', 'The garden beside the castle overlooks the lane toward Bernard’s house.', 642, 434,
    ['astolat-castle-garden']],
  ['house', 'Bernard’s house', 'The house stands within sight of the castle garden.', 1120, 631,
    ['bernard-astolat-house', 'bernard-astolat-house-guest-chamber']],
  ['elaine-chamber', 'Elaine’s chamber', 'A private room in Bernard’s house at Astolat.', 1220, 588,
    ['elaine-astolat-chamber']],
  ['gate', 'Courtyard gate', 'The gate at Bernard’s house opens onto the lane.', 1345, 733,
    ['bernard-astolat-house-departure']],
])

world.mapRoutes.push({
  ...stamp, id: 'morte-route-astolat-lane',
  name: 'Lane to Bernard’s house', routeType: 'road', mapLayerId: 'morte-map-astolat',
  waypoints: [{x: 790, y: 363}, {x: 856, y: 318}, {x: 934, y: 263},
    {x: 1050, y: 226}, {x: 1190, y: 213}, 'morte-place-astolat-gate'],
  color: '#985940', notes: 'The illustrated lane connects the garden approach with the courtyard gate.',
})

addRelief('salisbury', 'Salisbury Plain',
  'An interpreted relief of chalk ridges and open ground between the encampments.', [
  ['arthur-camp', 'Arthur’s camp', 'Tents stand near the track at one edge of the plain.', 132, 413,
    ['salisbury-arthur-night-council', 'salisbury-arthur-trinity-camp', 'salisbury-arthur-final-treaty-departure',
      'salisbury-arthur-night-bedchamber']],
  ['mordred-camp', 'Mordred’s camp', 'Tents stand above the track on the opposite side of the plain.', 1574, 412,
    ['salisbury-mordred-final-treaty-departure', 'mordred-final-truce-camp']],
  ['arthur-lines', 'Open ground before Arthur’s camp', 'The grass opens toward the meeting ground.',
    392, 432, ['salisbury-arthur-final-host-lines']],
  ['mordred-lines', 'Open ground before Mordred’s camp', 'The grass opens toward the plain beyond the tents.',
    1333, 441, ['salisbury-mordred-final-host-lines']],
  ['treaty', 'Meeting ground', 'Open ground lies between the two camps.', 811, 343,
    ['salisbury-final-treaty-meeting']],
  ['field', 'Open plain', 'A broad stretch of grass lies below the chalk ridges.', 774, 572,
    ['salisbury-final-battle-field', 'salisbury-mordred-among-dead',
      'salisbury-arthur-mordred-final-encounter', 'salisbury-moonlit-battlefield-looting']],
])

addRelief('final-shore', 'The chapel and waterside',
  'An interpreted relief of the slope between the chapel and the water.', [
  ['chapel', 'Chapel', 'The chapel stands above a path to the water.', 273, 203,
    ['arthur-final-seaside-chapel']],
  ['point', 'Rocky point', 'A rocky bank projects into the water below the trees.', 672, 739,
    ['excalibur-final-water-return']],
  ['trees', 'Trees below the chapel', 'A stand of trees grows above the rocky bank.', 266, 637, []],
  ['landing', 'Shingle landing', 'The path opens onto the sheltered shore.', 548, 492,
    ['arthur-final-barge-shore']],
  ['water', 'Water off the landing', 'The water deepens beyond the shingle.', 799, 534,
    ['arthur-final-queens-barge']],
])

addRelief('lanceor-mountain', 'Mountain pass', 'An interpreted relief of the high ground crossed by Balin.', [
  ['saddle', 'Open mountain saddle', 'A track crosses open ground between exposed ridges.', 780, 510,
    ['balin-lanceor-mountain']],
  ['forest-edge', 'Road at the forest edge', 'The track descends from the high ground toward the trees.',
    1216, 292, ['balin-mountain-forest-edge']],
  ['tomb', 'Roadside tomb', 'The tomb stands beside the track across the high ground.', 565, 565,
    ['lanceor-colombe-tomb']],
])

addRelief('percivale-white-ship', 'White-covered ship in Book XIV',
  'An interpreted topographic relief of the mountain and the ship beside the rocky coast. The relative positions of the crossing attempt, shore and inland ground are editorial.', [
    ['deck', 'White-covered ship', 'A white canopy shelters the deck below the cliffs.', 990, 670,
      ['percivale-white-samite-ship', 'percivale-returning-white-ship', 'percivale-white-ship-departure']],
    ['brink', 'Water’s edge below the mountain', 'Rock shelves descend to the exposed water outside the cove.',
      315, 560, ['percivale-fiend-horse-water-brink']],
    ['mountain', 'Rocky slope above the shore', 'A grassy shelf overlooks the cove below the mountain ridge.',
      553, 478, ['percivale-sea-bound-wild-mountain']],
    ['shore', 'Rocky shore', 'A stony landing lies beside the sheltered water at the foot of the cliffs.', 790, 613,
      ['percivale-temptation-rock-shore']],
  ], null, [1536, 1024])

addRelief('white-samite-ship', 'Ship covered in white samite',
  'An interpreted deck plan of the white-covered vessel Bors boards at night.', [
    ['deck', 'Aboard the ship', 'The white samite covers the ship.', 910, 541,
      ['grail-white-samite-voyaging-ship']],
  ])

addRelief('book-seventeen-boarding-shore', 'Boarding shore in Book XVII',
  'An interpreted relief of the unnamed shore reached after three days of riding.', [
    ['shore', 'Shore at the end of the ride', 'A track reaches an open stretch of sand above the water.',
      655, 579, ['sarras-quest-shore-boarding']],
  ])

addRelief('ship-of-faith', 'Ship of Faith',
  'An interpreted deck plan of the richly appointed vessel.', [
  ['deck', 'Deck of the Ship of Faith', 'The open deck surrounds a covered compartment.', 970, 575,
    ['grail-faith-solomon-ship', 'grail-sarras-final-voyage-ship']],
])

addRelief('launcelot-northgalis-twelve-ambush-well', 'Well visited by Launcelot',
  'An interpreted topographic relief of the unnamed well Launcelot visits before the tournament. The forest and track layout are editorial.', [
    ['well', 'Well beside the track', 'A stone well stands in open grass above the woodland road.',
      1216, 333, ['launcelot-northgalis-twelve-ambush-well']],
  ], null, [1774, 887])

addRelief('launcelot-bragwaine-breuse-quest-road', 'Roads of Bragwaine and Launcelot',
  'An interpreted relief representing two unnamed roadside encounters during Bragwaine’s search. The routes, spacing and terrain are editorial.', [
    ['shelter', 'Road beside the trees', 'A bend lies in the shelter of the woodland.',
      394, 358, ['launcelot-bragwaine-breuse-quest-road']],
    ['meeting', 'Open road junction', 'Several tracks converge on open ground.',
      1057, 488, ['launcelot-kay-gaheris-bragwaine-quest-meeting']],
  ], null, [1774, 887])

addRelief('palamides-second-night-fountain', 'Woodland fountain in Book IX',
  'An interpreted topographic relief of the night encounter at the fountain. The tree, bank and water are distinct in the scene. Their configuration is editorial.', [
    ['fountain', 'Ground by the fountain', 'A broad tree shades the open ground beside the pool.',
      1328, 522, ['palamides-second-night-fountain']],
    ['bank', 'Pool bank', 'The grassy bank slopes down to the edge of the water.',
      1138, 655, ['palamides-second-night-fountain-bank']],
    ['water', 'Water below the fountain', 'The pool deepens away from the bank.',
      960, 545, ['palamides-second-night-fountain-water']],
    ['forest-road', 'Woodland track near the fountain', 'A narrow track passes the trees around the fountain.',
      1567, 621, ['bragwaine-palomides-cry-forest-road']],
  ], null, [1774, 887])

addRelief('palamides-post-tournament-river', 'River after the tournament',
  'An interpreted topographic relief of the unnamed river and the bank Palamides reaches. The current, terrain and positions are editorial.', [
    ['river', 'River channel', 'The current runs below the high grassy bank.',
      956, 641, ['palamides-post-tournament-river']],
    ['bank', 'Low riverbank', 'A low shelf of land borders the river below the trees.',
      1404, 578, ['palamides-post-tournament-river-bank']],
  ], null, [1774, 887])

addRelief('hard-rock-tournament', 'Tournament at the Hard Rock',
  'An interpreted topographic relief of Roche Dure and its tournament meadow, with a cutaway of the viewing chamber. The building, terrain and exact positions are editorial.', [
    ['approach', 'Approach to the tournament', 'The track crosses a stream and curves toward the meadow and tents.',
      421, 683, ['hard-rock-roche-dure-tournament-approach']],
    ['field', 'Tournament meadow', 'Open grass spreads below the rocky slopes and pavilions.',
      1115, 489, ['hard-rock-tournament-field']],
    ['chamber', 'Royal viewing chamber', 'A row of windows faces the tournament meadow.',
      534, 266, ['hard-rock-royal-observation-chamber']],
    ['private', 'Space beside the viewing chamber', 'A smaller room opens beside the viewing chamber.',
      239, 306, ['hard-rock-guenever-ector-private-place']],
    ['encounter', 'Near side of the tournament meadow', 'Open grass stretches below the lodging beside the field.',
      648, 538, ['hard-rock-arthur-uwaine-shield-encounter', 'hard-rock-post-inquiry-joust']],
  ], null, [1774, 887])

addRelief('tor-kay-bridge-road', 'Bridge, lodging and wayside well in Book IX',
  'An interpreted topographic relief of Tristram’s journey with Kay, Tor and Brandiles. The text gives the sequence of the stops. The distances, routes and buildings are editorial.', [
    ['meeting', 'Track toward the bridge', 'The track descends the open hillside above the water.',
      249, 310, ['tristram-kay-cornish-insult-road']],
    ['bridge', 'Bridge over the stream', 'The bridge carries the track across a narrow valley.',
      645, 394, ['tor-kay-challenge-bridge']],
    ['lodging', 'Roadside lodging', 'A timber house faces the road beyond the crossing.',
      1050, 398, ['tristram-kay-tor-brandiles-supper-lodging']],
    ['jousts', 'Riding ground beside the road', 'Open grass extends from the track below the lodging.',
      1177, 495, ['tristram-two-cornish-rebuke-jousts']],
    ['inquiry-road', 'Bend on the onward road', 'The road bends toward the wayside well.',
      1458, 444, ['tristram-name-inquiry-road']],
    ['well', 'Wayside well', 'A roofed well stands beside the track.',
      1664, 483, ['tristram-kay-brandiles-name-well']],
  ], null, [1774, 887])

addRelief('breuse-gawaine-tristram-pursuit', 'Road of the pursuit in Book IX',
  'An interpreted topographic relief of the pursuit and the place from which Gawaine’s companions watch. The terrain and relative positions are editorial.', [
    ['observers', 'Shelter at the woodland edge', 'Trees shelter a position above the open road.',
      634, 406, ['breuse-gawaine-tristram-hidden-observers']],
    ['pursuit', 'Open stretch of road', 'The track climbs between grassy slopes.',
      1210, 518, ['breuse-gawaine-tristram-lady-pursuit']],
  ], null, [1774, 887])

addRelief('dinadan-breuse-rescue', 'Wayside well and refuge in Book IX',
  'An interpreted topographic relief of Dinadan’s encounter by the well and the castle where the lady finds refuge. The terrain and spacing are editorial.', [
    ['well', 'Well in the clearing', 'A roofed well stands beside the forest track.',
      384, 742, ['dinadan-breuse-captive-lady-well']],
    ['castle', 'Castle of the lady’s uncle', 'The castle stands on a grassy slope beyond the wood.',
      1484, 195, ['dinadan-rescued-lady-uncle-castle']],
  ], null, [1774, 887])

addRelief('tristram-book-nine-forest', 'Woodland search in Book IX',
  'An interpreted regional relief of the woods and roads during Tristram’s absence. The text gives the order of the encounters, while their exact positions, routes and distances are editorial.', [
    ['withdrawal', 'Track into the forest', 'The track descends into woodland below the ridge.',
      306, 181, ['tristram-kehydius-grief-forest']],
    ['fergus', 'Woodland hollow', 'Open grass lies in a hollow sheltered by trees.',
      350, 597, ['tristram-fergus-grief-forest']],
    ['messenger', 'Track junction', 'The track branches at the edge of the hollow.',
      805, 483, ['fergus-palomides-maiden-meeting-road']],
    ['search', 'Woodland tracks', 'Side tracks cross the wooded slopes.',
      1281, 638, ['tristram-kehydius-palamides-search-forest']],
    ['mark', 'Track beside open ground', 'A path curves along the edge of a clearing.',
      1536, 464, ['mark-palamides-kehydius-forest-meeting']],
    ['hunt', 'Wooded ridge', 'Hunting tracks cross the ridge above the thicker woods.',
      1515, 160, ['mark-tristram-forest-hunt']],
  ], null, [1774, 887])

addRelief('launcelot-mark-letter-bedchamber', 'Launcelot’s chamber in Book X',
  'An interpreted cutaway of the unnamed chamber where Launcelot and Dinadan read Mark’s letter. The text names the bed and window. The room layout is editorial.', [
    ['chamber', 'Launcelot’s chamber', 'A bed and a wide window occupy opposite sides of the room.',
      867, 579, ['launcelot-mark-letter-bedchamber']],
  ], null, [1774, 887])

addRelief('tor-berluse-castle-bridge', 'Tor’s castle and the road to the second bridge',
  'An interpreted regional relief of the castle where Berluse receives the riders, the road encounter three miles away, and the guarded bridge four leagues farther on. The map compresses those distances. The terrain and layout are editorial.', [
    ['castle', 'Tor’s castle', 'The fortified lodging stands above the winding track.',
      124, 191, ['tor-berluse-hospitality-castle']],
    ['challenge', 'Open road beyond the castle', 'The road crosses grass below an exposed ridge.',
      912, 456, ['berluse-mark-dinadan-three-mile-road']],
    ['bridge', 'Guarded bridge', 'A stone arch carries the road across the water.',
      1402, 517, ['tor-dinadan-second-guarded-bridge']],
    ['onward', 'Road beyond the bridge', 'The track turns uphill on the far bank.',
      1634, 349, ['mark-dinadan-post-tor-road']],
  ], null, [1774, 887])

addRelief('morgan-alisander-pavilion', 'Morgan’s roadside pavilion',
  'An interpreted topographic relief of Morgan’s pavilion where four knights report an encounter with Alisander. The site and terrain are editorial.', [
    ['pavilion', 'Morgan’s pavilion', 'A pavilion stands on a grassy shelf where tracks meet below the trees.',
      501, 440, ['morgan-alisander-pavilion']],
  ], null, [1774, 887])

addRelief('carados-tournament', 'King Carados’s tournament',
  'An interpreted topographic relief of the field reached by Alisander after riding the seaside road. The field’s distance from the coast and the terrain are editorial.', [
    ['field', 'Tournament field', 'Open grass and pavilions lie beyond the bend in the seaside track.',
      1232, 305, ['carados-alisander-tournament']],
  ], null, [1774, 887])

addRelief('beale-valet', 'Castle Beale-Valet',
  'An interpreted topographic relief of the castle Dinadan visits in Book X. The source names the castle and leaves its layout and terrain unspecified.', [
    ['castle', 'Beale-Valet', 'A hall stands within the castle walls above the wooded valley.',
      1345, 219, ['beale-valet']],
  ], null, [1774, 887])

addRelief('epinegris-castle', 'Epinogris’s castle',
  'An interpreted topographic relief of the castle reached by Epinogris and his escorts. The source leaves the route, site and architecture unspecified.', [
    ['castle', 'Castle ward', 'The riding track enters a walled ward with a hall overlooking the valley.',
      1154, 219, ['epinegris-castle']],
  ], null, [1774, 887])

addRelief('cornwall-tournament-castle', 'Cornish tournament and castle in Book X',
  'An interpreted topographic relief of the tournament field and the first castle visited afterward. The route, distance, and buildings are editorial.', [
    ['field', 'Tournament field', 'Pavilions stand around the edge of a broad grass enclosure.',
      438, 611, ['cornwall-false-launcelot-tournament']],
    ['castle', 'Castle above the road', 'A gate opens from the uphill road into a walled ward.',
      1454, 134, ['mark-tristram-first-drugging-castle']],
  ], null, [1774, 887])

addRelief('book-ten-recovery-priory', 'Priory lodging in Book X',
  'An interpreted topographic relief of the unnamed priory where Lamorak, Palamides and Dinadan spend the night. The grounds and buildings are editorial.', [
    ['lodging', 'Lodging at the priory', 'A guest range opens onto the walled yard beside the church.',
      1225, 331, ['lamorak-palamides-dinadan-recovery-priory']],
  ], null, [1774, 887])

addRelief('galahalt-mountain-castle', 'Galahalt’s mountain castle and road',
  'An interpreted topographic relief of Galahalt’s mountain castle and the road Dinadan rides after leaving. The terrain and encounter position are editorial.', [
    ['lodging', 'Mountain castle', 'Curtain walls enclose the castle on a rocky shoulder above the valley.',
      358, 132, ['galahalt-mountain-castle-lodging']],
    ['road', 'Road below the castle', 'The track crosses an open meadow beyond its descent through the woods.',
      1284, 687, ['dinadan-unknown-friendly-challenger-road']],
  ], null, [1774, 887])

addRelief('alein-trian-bridge', 'Alein and Trian’s bridge',
  'An interpreted topographic relief of the guarded bridge and its tower. The river valley and layout are editorial.', [
    ['crossing', 'Guarded bridge and tower', 'A road crosses the river on a stone arch beside a square tower.',
      1018, 405, ['alein-trian-guarded-bridge']],
  ], null, [1774, 887])

addRelief('dinadan-mark-six-knights-road', 'Lodging, road and well in Book X',
  'An interpreted topographic relief of the lodging and the three-mile pursuit to the well. The road and terrain are editorial, and the distance is compressed.', [
    ['lodging', 'Roadside lodging', 'A house stands on a terrace above the track.',
      166, 447, ['mark-dinadan-tor-informing-host-lodging']],
    ['viewing-place', 'Verge near the lodging', 'The open verge overlooks the road below the house.',
      319, 483, ['mark-dinadan-six-knights-viewing-place']],
    ['passing-plain', 'Road below the lodging', 'The track crosses open ground in sight of the lodging.',
      518, 555, ['arthur-six-knights-passing-plain']],
    ['pursuit', 'Road across the hills', 'The track curves across open grass between slopes.',
      878, 476, ['dinadan-mark-six-knights-pursuit-road']],
    ['approach', 'Bend before the well', 'The track rises toward open ground beside the well.',
      1301, 421, ['dinadan-mark-six-knights-well-approach']],
    ['well', 'Wayside well', 'A stone well stands beside the track beneath a spreading tree.',
      1557, 410, ['dinadan-mark-six-knights-well']],
  ], null, [1774, 887])

addRelief('dagonet-mark-trick', 'Castle and woodland roads in Dagonet’s adventure',
  'An interpreted topographic cutaway of the old knight’s castle and the roads used in the pursuit. The text gives the sequence of movements. The building plan, routes and distances are editorial.', [
    ['castle', 'The old knight’s castle', 'The castle stands above a stream and bridge.',
      260, 340, ['dagonet-mark-trick-old-host-castle']],
    ['chamber', 'Guest chamber', 'The cutaway shows a room within the walls.',
      132, 466, ['dagonet-mark-trick-mark-chamber']],
    ['departure', 'Road out from the castle', 'The road descends from the gate toward the bridge.',
      518, 553, ['dagonet-mark-trick-departing-fellowship']],
    ['equipment', 'Verge by the rising road', 'Open ground borders the track before it reaches the woods.',
      963, 479, ['dagonet-mark-trick-equipping-place']],
    ['watch', 'Woodland edge', 'Trees overlook the fork in the road.',
      1340, 378, ['dagonet-mark-trick-woodside-watch']],
    ['chase', 'Road into the forest', 'The main track curves from the fork into the trees.',
      1512, 272, ['dagonet-mark-forest-chase-road']],
    ['followers', 'Forest side track', 'Another branch runs along the edge of a clearing.',
      1456, 686, ['dagonet-mark-following-fellowship-forest']],
  ], null, [1774, 887])

addRelief('morgawse-neighbouring-castle', 'Morgawse’s lodging near Camelot',
  'An interpreted topographic cutaway of the unnamed castle where Morgawse lodges in Book X. The text names the postern, parlour and bedchamber. Their layout and the onward road are editorial.', [
    ['castle', 'Castle enclosure', 'The main buildings surround a walled court.',
      533, 391, ['morgawse-camelot-neighbouring-castle']],
    ['parlour', 'Parlour by the postern', 'The cutaway shows a lower room beside the small side entrance.',
      1080, 557, ['morgawse-castle-postern-parlour']],
    ['bedchamber', 'Upper bedchamber', 'A curtained bed stands in the room above the parlour.',
      1143, 328, ['morgawse-castle-bedchamber']],
    ['departure', 'Track away from the castle', 'A narrow track curves away into woodland.',
      1638, 532, ['morgawse-castle-departure-road']],
  ], null, [1774, 887])

addRelief('palamides-safere-mourning-manor', 'Manor of the grieving household',
  'An interpreted topographic cutaway of the manor visited by Palamides and Safere. The layout and the position of the prison are editorial.', [
    ['road', 'Road to the manor', 'The road climbs across open ground toward the walls.',
      440, 748, ['palamides-safere-mourning-manor-road']],
    ['gate', 'Manor gate', 'A stone arch opens at the head of the road.',
      814, 549, ['palamides-safere-mourning-manor-gate']],
    ['enclosure', 'Inside the manor', 'The household buildings surround an open court.',
      931, 381, ['palamides-safere-mourning-manor']],
    ['prison', 'Place of confinement', 'The cutaway shows a plain room in the tower.',
      1462, 253, ['mourning-manor-prison']],
  ], null, [1774, 887])

addRelief('dinas-castle-country', 'Dinas’s castle and surrounding country',
  'An interpreted topographic relief of Dinas’s castle, the hunt and the road encounter. The text gives no distances or layout for the refuge and grounds.', [
    ['castle', 'Dinas’s castle', 'The gate stands at the head of a climbing track.',
      301, 254, ['dinas-paramour-castle']],
    ['lodging', 'Dinas’s household', 'Dinas’s household offers shelter to travellers within the castle precinct.',
      358, 184, ['dinas-kay-gaheris-rest-lodging']],
    ['hunt', 'Hunting woodland', 'Trees cover the slopes above the open ground.',
      947, 360, ['dinas-paramour-hunting-grounds']],
    ['refuge', 'Shelter near the woods', 'The trees shelter a patch of ground beside the riding track.',
      1612, 551, ['dinas-paramour-rival-refuge']],
    ['road', 'Road across the open ground', 'A track crosses the grass below the castle.',
      986, 613, ['dinas-paramour-rival-joust-road']],
  ], null, [1774, 887])

addRelief('tristram-morgan-riding-road', 'Riding roads before and after Morgan’s castle',
  'An interpreted topographic relief of the road encounters on either side of the visit to Morgan’s castle. The visit itself has a separate map. The terrain, distances and connection between roads are editorial.', [
    ['course', 'Open stretch of riding road', 'The track bends across a broad grassy slope.',
      350, 514, ['tristram-sagramore-following-joust-road']],
    ['kay-course', 'Lower track', 'The road crosses open grass before the slope rises.',
      151, 443, ['tristram-kay-sagramore-pre-tournament-road']],
    ['guide', 'Bend below the rocky ridge', 'The road curves below the ridge before reaching the trees.',
      701, 323, ['tristram-morgan-lure-maiden-road']],
    ['meeting', 'Junction beside the woods', 'A branch leaves the main track at the woodland edge.',
      905, 391, ['tristram-gawaine-morgan-maiden-meeting']],
    ['companions', 'Onward track through the valley', 'The track curves into another stretch of open grass.',
      1211, 537, ['gawaine-tristram-kay-sagramore-road']],
  ], null, [1774, 887])

addRelief('morgan-thirty-knights-castle', 'Morgan’s castle in Book IX',
  'An interpreted topographic relief of the castle where Gawaine and Tristram issue their challenge. The text distinguishes those within from the two riders outside. The castle plan and terrain are editorial.', [
    ['approach', 'Track to the castle', 'The track climbs from a wooded hollow toward the castle.',
      1260, 744, ['morgan-castle-gawaine-tristram-approach']],
    ['outside', 'Ground outside the gate', 'Open grass extends below the gate and curtain wall.',
      946, 493, ['morgan-thirty-knights-castle-outside']],
    ['inside', 'Castle enclosure', 'The inner court lies between the hall and the gate.',
      756, 280, ['morgan-thirty-knights-castle-inside']],
  ], null, [1774, 887])

addRelief('annowre-forest-perilous', 'Annowre’s tower in the Forest Perilous',
  'An interpreted topographic relief of the Forest Perilous in North Wales. The tower, its grounds and the forest tracks are editorial.', [
    ['tower', 'Annowre’s tower', 'A stone tower stands on higher ground above the trees.',
      1512, 410, ['annowre-forest-perilous-tower']],
    ['rides', 'Track in the forest', 'A track runs among the wooded ridges.',
      1014, 344, ['annowre-forest-perilous-rides']],
    ['search', 'Woodland paths', 'Several paths branch through the woodland.',
      267, 695, ['annowre-forest-perilous-nimue-search']],
    ['rescue-road', 'Road toward the tower', 'A track leads through the woodland toward open ground.',
      720, 631, ['annowre-forest-perilous-rescue-road']],
    ['approach', 'Approach to the open ground', 'The track leaves the trees below the tower.',
      1173, 553, ['annowre-tower-rescue-approach']],
    ['ground', 'Open ground beneath the tower', 'Grass lies between the tower slope and the woods.',
      1489, 561, ['annowre-tower-battle-ground']],
    ['escort', 'Track leaving the tower', 'The track below the tower leads back toward the forest.',
      1004, 596, ['arthur-tristram-post-rescue-road']],
    ['ector', 'Open verge at the woodland junction', 'Open ground near the track borders the woods beneath the tower.',
      353, 719, ['arthur-tristram-ector-meeting-road']],
  ], null, [1774, 887])

addRelief('pellounes-castle', 'Castle of Pellounes',
  'An interpreted topographic cutaway of the lodging and bay window overlooking the riding country. The room layout and grounds are editorial.', [
    ['lodging', 'Castle lodging', 'The hall provides lodging inside the castle walls.',
      366, 595, ['pellounes-castle-lodging', 'tristram-castle-maidens-preparation']],
    ['room', 'Guest room', 'A room in the upper building opens toward the bay window.',
      916, 318, ['pellounes-castle-tristram-persides-room']],
    ['window', 'Bay window', 'The window overlooks the road below the castle.',
      1084, 287, ['pellounes-castle-bay-window']],
  ], null, [1774, 887])

addRelief('belliance-dwelling-abbey', 'Dwelling and abbey in Book VIII',
  'An interpreted topographic relief of Belliance’s dwelling and the abbey where he recovers. The text leaves their exact locations and the distance between them unspecified.', [
    ['house', 'Belliance’s dwelling', 'A small house stands in a hollow beside the track.',
      195, 553, ['belliance-nearby-dwelling']],
    ['abbey', 'Abbey on the terrace', 'A lane climbs toward the abbey above the valley.',
      1531, 244, ['belliance-recovery-abbey']],
  ], null, [1774, 887])

addRelief('lambegus-forester-refuge', 'Forest road and forester’s refuge',
  'An interpreted topographic relief of the roadside encounter and the forester’s refuge. The exact sites, buildings and route are editorial.', [
    ['road', 'Riding road at the woodland edge', 'The track curves across open ground below the trees.',
      1196, 692, ['palamides-lambegus-rescue-road']],
    ['refuge', 'Forester’s refuge', 'A small dwelling stands beneath the trees at the end of a side track.',
      263, 306, ['lambegus-forester-refuge']],
  ], null, [1774, 887])

addRelief('belliance-pursuit-road', 'Riding road in Book VIII',
  'An interpreted relief of the road where Belliance overtakes Lamorak and the small hill nearby. The marker positions are editorial.', [
    ['road', 'Riding track', 'The track dips between the open slopes and a wooded hillside.', 805, 628,
      ['belliance-lamorak-pursuit-road']],
    ['hill', 'Small hill by the road', 'A grassy rise stands above the bend in the track.',
      1075, 543, ['belliance-lamorak-small-hill']],
  ], null, [1536, 1024])

addRelief('humber-forest-camp', 'Forest camp beside the Humber',
  'An interpreted relief of the pavilions, rough river crossing and surrounding woodland in Book IV.', [
    ['camp', 'Forest camp', 'A group of pavilions occupies a clearing beside a track to the river.', 388, 385,
      ['arthur-humber-forest-camp']],
    ['royal-pavilion', 'Arthur’s pavilion', 'The large pavilion stands in the middle of the camp.', 528, 345,
      ['humber-royal-pavilion']],
    ['small-pavilion', 'Small pavilion beside the king’s', 'A smaller pavilion stands next to the king’s.', 657, 352,
      ['humber-three-knights-pavilion']],
    ['bank', 'Humber bank', 'The track reaches the rough water at a low bank.', 995, 794,
      ['humber-royal-escape-bank']],
    ['approach', 'Approach above the bank', 'A track runs down through the trees toward the river.', 633, 608,
      ['humber-five-kings-approach']],
    ['open-bank', 'Open ground by the bank', 'Grass and open ground lie just above the landing.', 835, 696,
      ['humber-five-kings-encounter']],
    ['barge', 'Barge at the Humber', 'A wooden barge lies close to the bank.', 1127, 789,
      ['humber-queen-barge']],
    ['woodland', 'Woodland beyond the pavilions', 'Trees stand around the camp and the higher clearing.', 863, 278,
      ['humber-surviving-royal-host']],
    ['outer-clearing', 'Clearing beyond the camp', 'Open ground lies beyond the trees.', 983, 164,
      ['humber-counterattack-field', 'la-beale-adventure-abbey-site']],
  ], null, [1536, 1024]);

addRelief('humber-host-castle', 'Road and host’s castle in Book X',
  'An interpreted topographic cutaway of the unnamed castle where the three riders dine after leaving the Humber. The routes and castle plan are editorial.', [
    ['invitation', 'Road toward the castle', 'The track winds across open ground below the castle.',
      1262, 812, ['humber-three-knights-host-road']],
    ['hall', 'Castle dining hall', 'The cutaway shows the hall and its long table.',
      375, 293, ['tristram-brother-grievance-host-castle']],
    ['departure', 'Bend below the castle', 'Open grass lies by the bend in the road out of the castle.',
      978, 536, ['host-grievance-departure-road']],
  ], null, [1774, 887])

addRelief('humber-red-vessel', 'Red-covered vessel at Humber bank',
  'An interpreted relief and deck cutaway of the vessel and its landing in Book X.', [
    ['landing', 'Humber bank', 'The path runs above the muddy landing.', 503, 399,
      ['humber-red-vessel-landing']],
    ['deck', 'Red-covered vessel', 'Red silk shelters the wooden deck and its bed.', 989, 459,
      ['humber-red-vessel', 'humber-vengeance-voyage']],
  ], null, [1774, 887])

addRelief('merlin-cornwall-stone', 'Great stone in Cornwall',
  'An interpreted topographic cutaway of the great stone and the space beneath it. The exact site and shape of the rock are unspecified. The cutaway exposes the lower space for the reader.', [
    ['outcrop', 'Beside the great stone', 'A footpath reaches the surface of the rocky outcrop.',
      675, 394, ['merlin-cornwall-stone', 'merlin-cornwall-stone-outside']],
    ['underneath', 'Space beneath the stone', 'A cavity lies directly below the massive rock.',
      1136, 575, ['merlin-cornwall-stone-underneath']],
  ], null, [1774, 887])

addRelief('enchanted-hunt-shore', 'Hunting forest and sandy landing',
  'An interpreted relief of the forest, water bank and sandy landing in Book IV. The terrain and spacing are editorial.', [
    ['forest', 'Hunting track', 'The track winds through woodland above the water.',
      291, 447, ['three-kings-enchanted-hunt-forest']],
    ['bank', 'Water bank', 'The grassy bank rises above the strand.',
      1010, 527, ['enchanted-hunt-water-bank']],
    ['landing', 'Sandy landing', 'The sands lie directly below the bank.',
      1233, 741, ['enchanted-ship-landing']],
    ['deck', 'Silk-hung deck', 'The deck of the vessel lies alongside the sands.',
      1536, 596, ['enchanted-ship-deck'], 'morte-map-enchanted-ship-interior'],
  ], null, [1774, 887])

addRelief('enchanted-ship-interior', 'Chambers of the silk-hung ship',
  'An interpreted cutaway of the supper chamber and the three separately assigned bedchambers. Their arrangement is editorial.', [
    ['supper', 'Supper chamber', 'A long table stands in the largest chamber.',
      434, 429, ['enchanted-ship-supper-chamber']],
    ['arthur', 'First bedchamber', 'A canopied bed stands above a green carpet.',
      870, 383, ['enchanted-ship-arthur-bedchamber']],
    ['uriens', 'Second bedchamber', 'A red carpet fills the floor of this chamber.',
      1147, 392, ['enchanted-ship-uriens-bedchamber']],
    ['accolon', 'Third bedchamber', 'A blue carpet lies at the foot of the bed.',
      1392, 400, ['enchanted-ship-accolon-bedchamber']],
  ], 'morte-map-enchanted-hunt-shore', [1774, 887])

addRelief('may-day-castle-coast', 'Castle coast in Book I',
  'An interpreted topographic relief of the unnamed coast. The castle, shoreline and vessel positions are editorial.', [
    ['ship', 'Ship at sea', 'A wooden vessel lies in open water off the headland.',
      177, 506, ['may-day-infants-ship']],
    ['strand', 'Strand below the castle', 'A narrow stony strand runs beneath the cliffs.',
      1160, 732, ['may-day-wreck-castle-shore']],
  ], null, [1774, 887])

addRelief('balin-rich-host-house', 'The gentleman’s house',
  'An interpreted topographic relief of the unnamed house where Balin and his companion are given supper and lodging. The terrain and buildings are editorial.', [
    ['house', 'The gentleman’s house', 'The main hall opens onto the courtyard.',
      962, 421, ['balin-rich-host-house']],
  ], null, [1774, 887])

addRelief('garnish-forest-valley-tower', 'Tower in the forest valley',
  'An interpreted topographic relief of the tower in the wooded valley. Garnish puts Hermel’s castle six miles away. The terrain and buildings are editorial.', [
    ['tree', 'Tree beside the tower', 'A tree stands on open ground beside the tower.',
      980, 551, ['garnish-forest-valley-tower']],
  ], null, [1774, 887])

addRelief('hermel-castle', 'Castle of Hermel',
  'An interpreted relief and cutaway of the castle and garden in Book II.', [
    ['gate', 'Castle entrance', 'A road climbs to the gateway in the outer wall.', 1055, 617,
      ['hermel-castle-entry']],
    ['garden', 'Castle garden', 'Paths cross the enclosed garden between the castle buildings.', 790, 421,
      ['hermel-castle-garden']],
    ['chambers', 'Castle chambers', 'Rooms open off the stair within the tower.', 1355, 357,
      ['hermel-castle-chambers']],
  ])

addRelief('perin-churchyard', 'Forest and churchyard in Book II',
  'An interpreted topographic relief of the forest meeting and the churchyard by the hermitage. The route, terrain and buildings are editorial.', [
    ['forest', 'Forest meeting place', 'Balin and his guide meet the knight who has been hunting.',
      317, 747, ['balin-perin-forest']],
    ['churchyard', 'Churchyard by the hermitage',
      'The churchyard encloses grass and graves around the church.',
      1346, 297, ['perin-churchyard-hermitage']],
  ])

addRelief('balin-balan-tomb', 'Island burial field in Book II',
  'An interpreted relief of the field and monument on the island.', [
    ['tomb', 'Stone monument', 'A low stone monument stands on the grass beside the island track.', 838, 390,
      ['balin-balan-island-tomb']],
  ])

addRelief('balin-roadside-cross-castle', 'Roadside cross and castle in Book II',
  'An interpreted relief of Balin’s road before the boat crossing. The text leaves the castle unnamed.', [
    ['cross', 'Roadside cross', 'A stone cross stands beside the track.',
      216, 607, ['balin-island-road-cross']],
    ['court', 'Castle enclosure', 'Open ground lies inside the walls before the hall.',
      1265, 430, ['balin-island-custom-castle']],
  ])

addRelief('balan-island', 'The island castle',
  'An interpreted relief of the island, its narrow bridge, and the nearby shore.', [
  ['shore', 'Shore opposite the island', 'The approach road reaches the water at the bridge.', 426, 735,
    ['balan-island-near-shore']],
  ['bridge', 'Narrow bridge', 'A single narrow bridge crosses to the island.', 575, 618,
    ['balan-island-narrow-bridge']],
  ['landing', 'Island landing', 'The crossing meets a low shelf of the island.', 731, 548,
    ['balan-island-landing']],
  ['water', 'Water around the island', 'Water separates the island from the shore.', 802, 677,
    ['balan-island-water', 'balin-island-crossing-boat']],
  ['field', 'Island field', 'An open field lies below the castle.', 1047, 410,
    ['balan-island-field']],
  ['towers', 'Island castle towers', 'The towers overlook the island field.', 1388, 83,
    ['balan-island-castle-towers']],
])

addRelief('uwaine-communion-abbey', 'Abbey in Book XVI',
  'An interpreted relief of the unnamed abbey and its burial ground.', [
    ['chapel', 'Abbey chapel', 'The aisle leads toward the altar.', 902, 548, ['uwaine-last-communion-abbey']],
    ['burial-ground', 'Abbey burial ground', 'Stone slabs lie within the adjoining enclosure.', 1140, 738,
      ['uwaine-last-communion-abbey-burial']],
  ], null, [1536, 1024]);

addRelief('nacien', 'Mountain hermitage',
  'An interpreted relief of the rough mountain and the hermitage on its slope.', [
  ['hermitage', 'Hermitage on the mountain', 'A footpath climbs the rocky slope to the hermitage.', 1218, 153,
    ['nacien-rough-mountain-hermitage']],
  ['valley', 'Valley below the mountain', 'The valley follows the stream below the rocky slopes.', 255, 326,
    ['nacien-hermitage-approach-valley']],
  ['valley-clearing', 'Open ground in the valley', 'A stretch of open ground lies between the stream and the foot of the mountain.', 132, 552,
    ['gawaine-uwaine-last-joust-valley']],
  ['footpath-start', 'Foot of the mountain path', 'The rocky path begins above the lower trees.', 211, 878,
    ['nacien-mountain-horse-tether']],
])

addRelief('vagon-castle', 'City and castle of Vagon',
  'An interpreted topographic relief of Vagon and the countryside from which the questers take separate routes. The city plan and road junction are editorial.', [
    ['castle', 'Vagon’s castle', 'A walled castle rises at the edge of the city.',
      1324, 209, ['vagon-castle']],
    ['roads', 'Roads outside Vagon', 'Roads divide below the city gate and continue across the fields.',
      875, 565, ['vagon-quest-dispersal']],
  ], null, [1774, 887])

addRelief('galahad-mountain-chapel', 'Mountain chapel in Book XIII',
  'An interpreted topographic cutaway of the deserted chapel. The architecture, slopes and approach are editorial.', [
    ['altar', 'Altar in the mountain chapel', 'A plain altar stands inside the small stone chapel above the valley.',
      394, 426, ['galahad-desolate-mountain-chapel']],
  ], null, [1774, 887])

addRelief('grail-castle-maidens', 'Castle of Maidens by the Severn',
  'An interpreted topographic relief of the Book XIII castle, valley, ditches and river. The plan and the exact positions of encounters are editorial.', [
    ['approach', 'Valley approach', 'The valley floor opens beneath wooded slopes in sight of the castle.',
      352, 654, ['grail-castle-maidens-approach']],
    ['water', 'Approach to the water crossing', 'A stone crossing leads over the water toward the walls.',
      830, 644, ['grail-castle-maidens-water-approach']],
    ['gate', 'Near gate', 'An arch opens from the crossing into the castle.',
      871, 570, ['grail-castle-maidens-challenge-gate', 'grail-castle-maidens-gates']],
    ['field', 'Open ground outside the walls', 'A broad stretch of grass lies beyond the ditch.',
      707, 753, ['grail-castle-maidens-battlefield']],
    ['street', 'Street inside the walls', 'A paved street runs past houses between the castle gates.',
      977, 388, ['grail-castle-maidens-streets']],
    ['far-gate', 'Far gate', 'The street passes through the outer wall and meets a valley road.',
      1035, 264, ['grail-castle-maidens-two-gate-route']],
    ['hall', 'Hall inside the walls', 'A large stone building stands off the street.',
      745, 366, ['grail-castle-maidens-interior', 'grail-castle-maidens-homage']],
    ['departure', 'Road beyond the castle', 'The road winds along the valley outside the walls.',
      1070, 203, ['grail-castle-maidens-departure', 'grail-castle-maidens-route-parting']],
    ['outer-road', 'Outlying bend', 'The road skirts the open valley above the river. The location of the encounter is approximate.',
      1009, 126, ['grail-three-brothers-seven-knights-road']],
  ], null, [1774, 887])

addRelief('castle-maidens-forest-edge', 'Forest beyond the Castle Maidens tournament',
  'An interpreted topographic relief of the woodland and approach used in the later tournament scenes. The exact stopping points and routes are editorial.', [
    ['night', 'Track into the woods', 'The track disappears under the trees beyond the open ground.',
      449, 324, ['tristram-castle-maidens-second-night-forest']],
    ['wound', 'Sheltered woodland edge', 'Grass lies beside the track beneath the trees.',
      308, 434, ['tristram-third-day-wound-forest-edge']],
    ['approach', 'Approach from open country', 'The track bends across the clearing toward the forest.',
      1254, 670, ['tristram-third-day-wound-forest-edge-approach']],
    ['encounter', 'Open riding ground', 'The centre of the clearing lies between wooded slopes.',
      912, 517, ['tristram-palamides-post-wound-encounter']],
  ], null, [1774, 887])

addRelief('castle-maidens', 'Tournament grounds at Castle Maidens',
  'An interpreted relief of the field, royal scaffold, and pavilions.', [
  ['court', 'Court at Castle Maidens', 'The castle buildings stand above the tournament field.', 297, 126,
    ['castle-maidens-post-tournament-royal-court', 'castle-maidens-post-tournament-feast',
      'castle-maidens-tristram-quest-council']],
  ['queen-lodging', 'Royal lodging', 'The queen has lodgings within the castle’s enclosure.',
    438, 117, ['guenever-castle-maidens-bragwaine-lodging']],
  ['field', 'Castle Maidens tournament field', 'Open ground lies below the castle road.', 815, 545,
    ['castle-maidens-preliminary-jousts', 'castle-maidens-first-day-field',
      'castle-maidens-second-day-field', 'castle-maidens-third-day-field',
      'castle-maidens-second-day-twenty-kin-stand', 'castle-maidens-second-day-wounded-knight-place']],
  ['arthur-side', 'Arthur’s side of the lists', 'An open stretch just inside the rail provides room for mounted riders to assemble.', 445, 465,
    ['castle-maidens-second-day-arthur-party']],
  ['scaffold', 'Royal scaffold', 'The raised stand overlooks the field.', 970, 332,
    ['castle-maidens-royal-scaffold', 'castle-maidens-second-day-royal-place']],
  ['observers', 'Spectators’ side of the field', 'The rail borders a grassy bank beside the lists.', 660, 752,
    ['castle-maidens-preliminary-jousts-observers', 'castle-maidens-first-day-observers', 'castle-maidens-second-day-observers',
      'castle-maidens-third-day-observers']],
  ['approach', 'Road to the tournament grounds', 'The road curves between the castle slope and the lists.', 134, 441,
    ['castle-maidens-preliminary-road']],
  ['message-road', 'Road below the castle', 'The road runs beneath the castle walls.',
    302, 327, ['castle-maidens-tournament-message-road']],
  ['pavilions', 'Tournament pavilions', 'Tents stand beyond the edge of the field.', 1415, 416,
    ['castle-maidens-tristram-pavilions', 'castle-maidens-empty-tristram-pavilion',
      'gaheris-sagramore-castle-maidens-pavilions', 'tristram-castle-maidens-pavilion', 'tristram-castle-maidens-second-day-preparation']],
  ['pavilion-approach', 'Ground leading to the pavilions', 'Open grass beyond the rail leads toward the pavilions.',
    1304, 352, ['palamides-tristram-pavilion-approach']],
  ['arthur-camp', 'Arthur’s camp', 'The camp lies beyond the tournament rail.', 1470, 718,
    ['castle-maidens-second-night-arthur-camp']],
])

addRelief('westminster', 'Westminster and the riverside meadow',
  'An interpreted relief of the Thames bank and the ground outside the royal precinct.', [
  ['meadow', 'Westminster meadow', 'Open grass slopes gently toward the Thames.', 405, 534,
    ['westminster-queen-trial-meadow', 'westminster-meliagrance-trial-field']],
  ['lists', 'Westminster lists', 'A fenced enclosure occupies the middle of the meadow.', 897, 483,
    ['westminster-queen-trial-lists', 'westminster-meliagrance-trial-lists'], 'morte-map-westminster-trial-sidelines'],
  ['trial-approach', 'Track toward the Westminster meadow', 'The illustrated track leads toward the trial field.',
    1247, 364, ['launcelot-meliagrance-escape-trial-road']],
  ['field-edge', 'Edge of the trial field', 'Open grass lies outside the enclosure.',
    1230, 479, ['westminster-meliagrance-trial-field-removal']],
  ['royal-seat', 'Royal seat by the lists', 'A place on the meadow side overlooks the enclosure.', 1158, 359,
    ['westminster-meliagrance-trial-royal-seat']],
  ['lists-end', 'End of the Westminster lists', 'The enclosure narrows toward the river side.', 585, 498,
    ['westminster-queen-trial-lists-end', 'westminster-meliagrance-trial-lists-end']],
  ['abbey', 'Church at Westminster', 'The church stands inside its own precinct.', 319, 233,
    ['westminster-church-patrise-tomb']],
  ['court', 'Royal precinct at Westminster', 'The main hall stands within the royal enclosure.', 1084, 207,
    ['westminster-royal-reception', 'westminster-meliagrance-charge-court', 'westminster-post-meliagrance-trial-court',
      'westminster-maying-preparation', 'westminster-launcelot-rescue-departure']],
  ['riverbank', 'Westminster landing', 'The meadow meets the Thames at a low bank.', 279, 614,
    ['westminster-barge-landing'], 'morte-map-westminster-black-barge'],
  ['lambeth-crossing', 'Thames crossing toward Lambeth', 'The crossing leads from the Westminster bank into the open river.',
    535, 748, [], 'morte-map-westminster-lambeth-crossing'],
  ['river-chamber-access', 'Way to the chamber overlooking the Thames', 'The chamber stands within the royal precinct.', 1160, 238,
    [], 'morte-map-westminster-river-chamber'],
  ['stake', 'Stake at Westminster', 'A post stands on a bare patch beside the lists.', 1440, 597,
    ['westminster-queen-trial-stake', 'westminster-meliagrance-trial-stake']],
])

addRelief('westminster-trial-sidelines', 'Platforms and tents at Westminster',
  'An interpreted inset of the areas beside the lists. The text gives a tent and a stairfoot, with no precise layout.', [
    ['tent', 'Mador’s tent', 'A canvas pavilion stands on the open grass beside the enclosure.',
      248, 766, ['westminster-mador-treatment-tent']],
    ['steps', 'Foot of the royal steps', 'Short steps lead from the grass to the royal seat.',
      1354, 786, ['westminster-royal-stairfoot']],
  ], 'morte-map-westminster')

addRelief('westminster-burial-chapel', 'Burial chapel near Westminster',
  'An interpreted relief of the burial in Book XVIII. The text leaves the building and its exact location unnamed.', [
    ['interior', 'Chapel interior', 'The chapel floor lies between the altar and a stone tomb.',
      1247, 551, ['elaine-astolat-westminster-burial']],
  ])

addRelief('westminster-lambeth-crossing', 'Thames between Westminster and Lambeth',
  'An interpreted relief of the river crossing in Book XIX. The two banks are shown without a surveyed route.', [
    ['water', 'Thames crossing', 'Open water lies between the Westminster bank and the low landing on the Lambeth side.',
      648, 563, ['westminster-lambeth-thames-crossing']],
  ], 'morte-map-westminster')

addRelief('westminster-black-barge', 'Black barge on the Thames',
  'An interpreted view of the barge at the Westminster landing. The deck marker also follows the vessel on the river.', [
    ['deck', 'Deck of the black barge', 'Black cloth covers the canopy and sides of the vessel.', 674, 511,
      ['elaine-astolat-thames-funeral-barget', 'elaine-astolat-thames-return-barget']],
  ], 'morte-map-westminster', [1536, 1024]);

addRelief('westminster-river-chamber', 'Royal chamber overlooking the Thames',
  'An interpreted cutaway of the royal chamber and river-facing window. The later private audiences use the same chamber here for orientation.', [
    ['window', 'Window overlooking the Thames', 'The window overlooks the water below Westminster.', 841, 421,
      ['westminster-royal-thames-window']],
    ['chamber', 'Royal chamber', 'An open floor and seats occupy the room.', 686, 641,
      ['westminster-royal-letter-reading-chamber', 'guenever-westminster-private-chamber']],
  ], 'morte-map-westminster', [1536, 1024]);

addRelief('camelot', 'Camelot and its surroundings',
  'Illustrated relief of the royal compound, river valley and tournament meadow. The terrain and layout are interpretive. Court scenes with no specified venue use the compound for orientation.', [
  ['court', 'Royal court', 'The royal buildings stand inside the walled compound.', 822, 297,
    ['camelot', 'camelot-royal-court', 'camelot-pentecost-round-table-hall', 'camelot-round-table', 'camelot-siege-perilous',
      'camelot-pentecost-eve-hall', 'camelot-pentecost-supper-hall', 'camelot-wedding-hall',
      'camelot-tristram-round-table-admission', 'camelot-tristram-round-table-reception',
      'camelot-tristram-round-table-seats', 'camelot-grail-departure-mourning-court',
      'camelot-balin-sword-court', 'camelot-wedding-court', 'camelot-launcelot-return-court',
      'camelot-dinadan-return-from-galahalt', 'camelot-tristram-welcome-court', 'camelot-elaine-feast-arrival',
      'camelot-palamides-seven-defeats-report-court', 'camelot-pentecost-palamides-baptism-news',
      'camelot-amant-mark-revelation-court', 'camelot-mark-forced-return-court',
      'camelot-mark-uneasy-accord-court', 'camelot-mark-renewed-accord', 'camelot-anguish-trial-court',
      'camelot-launcelot-arthur-accord-dispute', 'camelot-launcelot-mark-warning',
      'camelot-tristram-cornwall-departure',
      'camelot-helin-knighting', 'camelot-bors-corbin-report', 'camelot-queen-galahad-news',
      'camelot-pentecost-last-tournament-planning', 'camelot-grail-departure-assembly',
      'camelot-elaine-guenever-reception', 'arthur-whitsunday-before-galahad',
      'arthur-postclaudas-feast-planning', 'arthur-court-launcelot-search-report',
      'arthur-court-persides-percivale-report', 'camelot-grail-departure-morning',
      'camelot-guenever-galahad-conversation']],
  ['kin-counsel', 'Meeting with Launcelot’s kin',
    'The royal compound includes space apart from the main court.',
    711, 339, ['camelot-launcelot-kin-counsel']],
  ['approach', 'Road outside Camelot', 'The road descends from the gate toward the river.', 804, 650,
    ['camelot-outside-town', 'camelot-tristram-gawaine-gaheris-meeting',
      'camelot-child-abductor-pursuit-road', 'camelot-search-departure', 'galahad-guide-camelot-departure']],
  ['palace-river-route', 'Way from the palace to the river', 'The gate opens onto the descending river road. The route is interpretive.',
    815, 572, ['camelot-palace-to-sword-stone-route']],
  ['viewing-tower', 'Tower overlooking the meadow', 'A tower on the eastern wall overlooks the tournament ground.',
    1056, 270, ['camelot-prequest-viewing-tower']],
  ['cornwall-road', 'Road from Camelot toward Cornwall', 'The marker represents the start of the return journey. The text gives no itinerary.',
    823, 751, ['camelot-cornwall-return-road']],
  ['mark-retrieval', 'Outlying road from Camelot', 'The outlying road runs through the fields beyond the river crossing.',
    802, 846, ['launcelot-mark-three-mile-retrieval-road']],
  ['minster', 'Minster', 'The church and its precinct lie inside the walls.', 879, 419,
    ['camelot-pentecost-minster', 'camelot-grail-departure-minster', 'camelot-saint-stephens']],
  ['meadow', 'Tournament meadow', 'An open field with room for lists and pavilions.', 1296, 422,
    ['camelot-pentecost-joust-field', 'camelot-prequest-meadow', 'camelot-prequest-tournament-end']],
  ['judicial-ground', 'Open ground for judicial combat', 'An open meadow lies below the walls, with room for two champions to ride.', 1190, 472,
    ['camelot-mark-amant-judicial-field']],
  ['balin-lodging', 'Balin’s hostelry', 'A hostelry stands among the buildings inside the walls.',
    580, 403, ['balin-camelot-hostelry']],
  ['lanceor-lodging', 'Lanceor’s hostelry', 'The hostelry opens onto a street within the walls.',
    1014, 420, ['lanceor-camelot-hostelry']],
  ['streets', 'Streets of Camelot', 'Paved streets run between the royal buildings and the gate.', 784, 490,
    ['camelot-grail-departure-streets']],
  ['pavilions', 'Pavilions by the meadow', 'Temporary pavilions stand beside the open ground.', 1300, 348,
    ['camelot-tristram-embassy-pavilion']],
  ['child-return', 'Ground near the pavilion', 'There is open ground between the pavilion and the surrounding camp.',
    1199, 375, ['camelot-child-restoration-place']],
  ['court-preparation', 'Ground beside the lists', 'The ground beside the lists leaves space to arm and mount.',
    1396, 408, ['blamore-trial-combat-preparation']],
  ['lists', 'Lists', 'The enclosed lists occupy a marked strip within the meadow.', 1304, 447,
    ['camelot-anguish-trial-lists']],
  ['anguish-lodging', 'Anguish’s lodging', 'Lodgings stand inside the precinct. The text leaves Anguish’s lodging unnamed.', 1024, 398,
    ['camelot-anguish-trial-lodging']],
  ['anguish-judges', 'Judges’ place by the lists', 'A place set apart at the edge of the lists.', 1233, 350,
    ['camelot-anguish-trial-judges']],
  ['anguish-viewing', 'Viewing ground beside the lists', 'Open ground alongside the marked course.', 1393, 400,
    ['camelot-anguish-trial-viewing-place']],
  ['riverbank', 'Riverbank', 'A low bank below the walled precinct.', 459, 685,
    ['camelot-floating-sword-riverbank', 'camelot-riverbank-return']],
  ['peron-access', 'Way to the meadow by the river', 'An outlying meadow follows the bank below Camelot.', 654, 719,
    [], 'morte-map-camelot-peron'],
  ['uriens-room-access', 'Way to the royal guest chamber', 'Access to a chamber within the royal compound.', 770, 271,
    ['camelot-morgan-household'], 'morte-map-camelot-uriens-chamber'],
  ['uwaine-room-access', 'Way to Uwaine’s chamber', 'The approach to a separate chamber lies within the royal compound.',
    747, 304, [], 'morte-map-camelot-uwaine-bedchamber'],
  ['adjoining-chambers-access', 'Way to the adjoining chambers', 'The chambers lie beside a garden within the royal precinct.', 703, 370,
    [], 'morte-map-camelot-adjoining-chambers'],
  ['queen-room-access', 'Way to the royal apartments', 'A passage leads into the royal apartments.', 853, 259,
    [], 'morte-map-camelot-guenever-chamber'],
  ['arthur-room-access', 'Way to Arthur’s chamber', 'A passage on the palace’s eastern side leads toward Arthur’s chamber.',
    908, 273, [], 'morte-map-camelot-arthur-chamber'],
])

addRelief('camelot-arthur-chamber', 'Arthur’s chamber at Camelot',
  'An interpreted cutaway of Arthur’s chamber, where Galahad lodges in Book XIII. The architecture and furnishings are editorial.', [
    ['bed', 'Arthur’s bedchamber', 'A bed stands inside the chamber overlooking the palace compound.',
      616, 417, ['camelot-arthur-chamber']],
  ], 'morte-map-camelot', [1774, 887])

addRelief('camelot-peron', 'Meadow by the river of Camelot',
  'An interpreted relief of the riverside meadow and the tomb identified there in Book X.', [
    ['tomb', 'Tomb by the meadow', 'A stone tomb stands beside the meadow path.', 383, 670,
      ['camelot-lanceor-colombe-peron-tomb']],
    ['meadow', 'Open ground in the meadow', 'The ground lies between the tomb and the river.', 817, 491,
      ['camelot-peron-tristram-launcelot-duel']],
    ['verge', 'Verge of the meadow', 'The meadow is visible from the edge of the path.', 394, 388,
      ['camelot-peron-duel-attendant-place']],
  ], 'morte-map-camelot', [1536, 1024]);

addRelief('camelot-adjoining-chambers', 'Adjoining chambers and garden at Camelot',
  'An interpreted cutaway of the adjoining bedchambers, passage and thorn garden in Book XI.', [
    ['queen-bedchamber', 'Guenever’s bedchamber', 'This room shares a wall with the neighboring lodging.', 329, 266,
      ['camelot-guenever-bedchamber', 'camelot-guenever-launcelot-night-instructions']],
    ['guest-bedchamber', 'Elaine’s guest chamber', 'The guest chamber adjoins the queen’s room.', 747, 299,
      ['camelot-elaine-bedchamber']],
    ['guest-counsel', 'Guest lodging', 'The guest lodging stands apart from the busiest part of the hall.',
      695, 427, ['camelot-elaine-brisen-private-council']],
    ['knight-bedchamber', 'Launcelot’s chamber', 'A separate chamber opens onto the passage. The text leaves its exact position unspecified.', 1267, 304,
      ['camelot-launcelot-bedchamber']],
    ['adjoining-rooms', 'Adjoining lodgings', 'The two rooms open off the same part of the royal precinct.', 572, 519,
      ['camelot-adjoining-queens-chambers', 'camelot-postflight-women-confrontation']],
    ['floor', 'Passage beside the chambers', 'A paved passage runs alongside the chambers.', 810, 577,
      ['camelot-adjoining-chambers-floor']],
    ['garden', 'Thorn garden', 'Thorn bushes grow below the chambers.', 846, 788,
      ['camelot-thorn-garden']],
  ], 'morte-map-camelot', [1536, 1024]);

addRelief('camelot-guenever-chamber', 'Private chamber at Camelot',
  'An interpreted cutaway of a royal chamber. Guenever’s private conversations use this room for orientation where the text gives no precise setting.', [
    ['room', 'Private chamber', 'Seats stand by the hearth inside the royal chamber.', 539, 607,
      ['guenever-camelot-chamber', 'camelot-guenever-grail-farewell-chamber',
        'camelot-guenever-elaine-rebuke', 'camelot-guenever-postflight-rebuke']],
  ], 'morte-map-camelot')

addRelief('camelot-uriens-chamber', 'Royal chamber at Camelot',
  'An interpreted cutaway of the chamber in Book IV.', [
    ['chamber', 'Royal bedchamber', 'A curtained bed stands within the stone chamber.', 708, 493,
      ['camelot-uriens-morgan-bedchamber']],
  ], 'morte-map-camelot')
addRelief('camelot-uwaine-bedchamber', 'Uwaine’s chamber at Camelot',
  'An interpreted cutaway of Uwaine’s chamber. The text places him apart from his father but gives no floor plan.', [
    ['chamber', 'Uwaine’s bedchamber', 'A low bed stands beside the stone wall.',
      626, 474, ['camelot-uwaine-bedchamber']],
  ], 'morte-map-camelot', [1774, 887])

addRelief('joyous-gard', 'Joyous Gard',
  'An imagined coastal setting for the fortress and its town, with relief showing the steep slopes below the walls.', [
  ['fortress', 'Fortress', 'The keep stands above the outer enclosure.', 1106, 178,
    ['joyous-gard', 'joyous-gard-papal-peace-audience', 'joyous-gard-exile-council',
      'joyous-gard-dinadan-reception', 'joyous-gard-inner-rescue-counsel',
      'joyous-gard-lionel-wound-care', 'joyous-gard-bors-wound-care', 'joyous-gard-lonazep-preparation',
      'joyous-gard-first-battle-night', 'joyous-gard-anguish-trial-absence']],
  ['town', 'Town', 'The town lies outside the fortress walls.', 400, 444, ['joyous-gard-town']],
  ['outlying-road', 'Road outside the town', 'The track runs through open country beyond the town.', 151, 620,
    ['joyous-gard-two-killers-road']],
  ['passing-road', 'Road past the fortress', 'The road leads past the town toward the outer gate.', 527, 425,
    ['joyous-gard-prisoner-passing-road']],
  ['return-road', 'Approach to Joyous Gard', 'The track curves up toward the upper gate. The passage does not locate the encounter more precisely.', 654, 177,
    ['joyous-gard-return-rescue-road']],
  ['departure', 'Road out of Joyous Gard',
    'The road below the upper gate leads away from Joyous Gard.',
    704, 224, ['joyous-gard-departure', 'joyous-gard-pelownes-rescue-road']],
  ['escort-turn', 'Bend in the outer road',
    'The outer road bends a short distance from the castle.',
    687, 690, ['joyous-gard-tuesday-departure-road']],
  ['meadow-well-access', 'Way to the meadow below Joyous Gard', 'An outlying meadow lies below the walls.', 513, 790,
    [], 'morte-map-joyous-gard-meadow-well'],
  ['chamber-access', 'Way to the castle chamber', 'A room lies within the upper enclosure.', 1093, 230,
    [], 'morte-map-joyous-gard-bedchamber'],
  ['guest-lodging', 'Guest lodging', 'The lodging stands in the fortress enclosure below the keep.', 895, 342,
    ['joyous-gard-palamides-dinadan-lodging']],
  ['lower-court', 'Lower court', 'Open ground inside the outer wall gives mounted parties room to assemble.', 848, 470,
    ['joyous-gard-queen-return-preparation', 'joyous-gard-pelownes-welcome']],
  ['quire', 'Quire', 'The quire is within the fortress precinct.', 1004, 401,
    ['joyous-gard-funeral-quire', 'joyous-gard-launcelot-burial']],
  ['siege-lines', 'Siege ground', 'The slope outside the walls overlooks both the town and the fortress.', 558, 318,
    ['joyous-gard-siege-lines', 'joyous-gard-royal-first-battle-night', 'joyous-gard-royal-second-battle-withdrawal',
      'joyous-gard-gawaine-wound-care']],
  ['field', 'Open field', 'Open ground beyond the walls gives the host room to assemble.', 453, 233,
    ['joyous-gard-battle-field', 'joyous-gard-second-battle-field', 'joyous-gard-arthur-fallen-encounter',
      'joyous-gard-arthur-withdrawal']],
  ['first-gate', 'First sortie gate', 'A gate opens onto the upper approach.', 752, 268,
    ['joyous-gard-first-sortie-gate']],
  ['middle-gate', 'Middle sortie gate', 'A gate faces the road from the town.', 650, 420,
    ['joyous-gard-middle-sortie-gate', 'joyous-gard-three-gate-sortie']],
  ['third-gate', 'Third sortie gate', 'A gate opens onto the lower slope.', 773, 570,
    ['joyous-gard-third-sortie-gate']],
  ['wall', 'Parley wall', 'The outer wall overlooks the ground below.', 686, 475,
    ['joyous-gard-parley-wall']],
  ['parley-ground', 'Ground below the wall', 'The slope rises to the outer wall.', 619, 491,
    ['joyous-gard-parley-siege-ground']],
  ['quire-path', 'Approach to the quire', 'A path crosses the enclosure to the chapel.', 926, 402,
    ['joyous-gard-funeral-quire-approach']],
])


addRelief('joyous-gard-meadow-well', 'Meadow well below Joyous Gard',
  'An interpreted relief of the meadow and the well where Palamides waits in Book X.', [
    ['well', 'Well in the meadow', 'A stone well stands beside a path below the fortress.', 446, 695,
      ['joyous-gard-appointed-duel-well']],
    ['messenger-track', 'Track from the well toward Joyous Gard',
      'The track from the well runs toward Joyous Gard.',
      689, 380, ['joyous-gard-duel-message-road']],
  ], 'morte-map-joyous-gard', [1536, 1024]);

addRelief('joyous-gard-bedchamber', 'Castle chamber at Joyous Gard',
  'An interpreted cutaway of the room where Tristram receives a messenger in Book X.', [
    ['bed', 'Bed in the castle chamber', 'A bed stands beside the window.', 563, 548,
      ['joyous-gard-tristram-sickbed']],
  ], 'morte-map-joyous-gard', [1536, 1024]);

addRelief('glastonbury-hermitage', 'Hermitage near Glastonbury',
  'A wooded rise above wetlands, with a chapel and a dwelling reached on foot. The relief interprets the surroundings of the hermitage.', [
  ['chapel', 'Chapel', 'A small chapel in a clearing on the rise.', 790, 376,
    ['canterbury-bishop-glastonbury-refuge-chapel']],
  ['dwelling', 'Hermitage dwelling', 'The dwelling stands close to the chapel.', 983, 484,
    ['glastonbury-shared-hermitage-bedchamber']],
  ['path', 'Woodland approach', 'A path leads from the low ground toward the hermitage chapel.',
    846, 620, ['bedevere-final-dawn-hermitage-approach', 'glastonbury-almesbury-funeral-route',
      'glastonbury-joyous-gard-launcelot-funeral-route']],
])

addRelief('canterbury-barham-down', 'Canterbury and Barham Down',
  'An interpreted regional relief for Book XXI. The illustration compresses the distance between Canterbury and the down.', [
    ['town', 'Canterbury within the walls', 'Canterbury’s streets lie within the town walls.',
      421, 239, ['canterbury-mordred-usurpation']],
    ['gate', 'Canterbury approach', 'The road climbs from the valley to the city gate.',
      419, 364, ['canterbury-mordred-regrouping']],
    ['precinct', 'Cathedral precinct', 'The church stands above the surrounding streets.',
      291, 145, ['canterbury-restored-bishopric']],
    ['down', 'Barham Down', 'Open grass covers the broad chalk ridge.',
      1232, 490, ['barham-down-battle']],
    ['camp', 'Camp on the down', 'Canvas shelters stand on a rise beyond the open ground.',
      1546, 302, ['arthur-post-barham-down-camp']],
  ])

addRelief('dover', 'Dover',
  'The chalk ridge rises above the port and the Channel. The relief illustrates Malory’s setting and uses an imagined medieval layout.', [
  ['landing', 'Landing', 'The shingle landing lies below the town.', 556, 787,
    ['dover-contested-landing', 'dover-launcelot-final-landing', 'dover-landing',
      'dover-launcelot-host-return-departure', 'dover-mordred-landing-defense']],
  ['inland-road', 'Road away from Dover', 'A track leaves the harbour settlement and bends inland.',
    358, 638, ['mordred-dover-retreat']],
  ['burial-ground', 'Open ground near Dover', 'Open ground stretches up the lower slope above the landing.',
    465, 749, ['dover-royal-battle-burial']],
  ['port-council', 'Gathering place above the landing', 'Open ground by the port gives the party room to gather.',
    610, 755, ['dover-launcelot-search-departure-council']],
  ['chapel-precinct', 'Ground beside the castle chapel', 'Open ground lies beside the chapel within the walls.',
    1081, 224, ['dover-gawaine-mourning-alms']],
  ['anchorage', 'Anchorage', 'The sheltered water gives boats room to lie off the landing.', 563, 845,
    ['dover-gawaine-great-boat', 'dover-arthur-arriving-fleet']],
  ['chapel', 'Castle chapel', 'The chapel stands within the castle precinct.', 1152, 186,
    ['dover-castle-gawaine-chapel-tomb']],
])

addRelief('tintagil', 'Tintagil',
  'A headland above steep sea cliffs. A narrow approach joins the castle to the Cornish mainland. The relief interprets the setting of Malory’s Tintagil.', [
  ['castle', 'Castle and royal hall', 'The royal buildings stand above the headland’s inner court.', 379, 239,
    ['tintagil', 'tintagil-castle-hall', 'tintagil-mark-court', 'tintagil-mark-gaheris-table',
      'tintagil-mark-morris-adventure-court', 'tintagil-uwaine-royal-feast',
      'tintagil-mark-gaheris-farewell', 'tintagil-mark-tristram-fame-reception',
      'tintagil-tristram-banishment-council'], 'morte-map-tintagil-chambers'],
  ['court', 'Green court', 'Open ground lies inside the castle walls.', 453, 352,
    ['tintagil-green-court', 'tintagil-court-surrounding-openings', 'tintagil-irish-embassy-preparation']],
  ['message', 'Castle precinct', 'The castle’s inner precinct lies within the gate and walls.',
    421, 319, ['tintagil-tristram-message-reception']],
  ['chapel', 'Chapel at Tintagil',
    'The chapel lies inside Tintagil’s enclosure.',
    461, 280, ['tintagil-chapel']],
  ['bridge', 'Long bridge', 'The crossing leads from the mainland to the castle entrance.', 716, 435,
    ['tintagil-long-bridge']],
  ['gate', 'Gateway', 'The gate guards the narrow crossing.', 784, 405,
    ['tintagil-gateway', 'tintagil-castle-entry', 'tintagil-tristram-road-return',
      'tintagil-tristram-public-exit', 'tintagil-tristram-rescue-departure']],
  ['gingalin-joust', 'Road at the gate',
    'The gate road runs along the open ground just beyond the crossing.',
    859, 415, ['tintagil-gingalin-gate-joust']],
  ['gingalin-viewing', 'View of the gate road',
    'The ground beside the gate overlooks the approach road.',
    780, 372, ['tintagil-gingalin-gate-viewing-place']],
  ['inner-path', 'Path inside the walls', 'A path connects the green court to the inner buildings.', 479, 324,
    ['tintagil-castle-giant-pursuit']],
  ['arming-place', 'Lower enclosure',
    'The lower enclosure opens onto the road out of Tintagil.',
    527, 413, ['tintagil-mark-ambush-preparation']],
  ['garden-access', 'Garden path', 'A path leads from the castle court toward the garden.',
    408, 378, [], 'morte-map-tintagil-garden'],
  ['isoud-rooms', 'Isoud’s private rooms', 'Open the cutaway of the private rooms.',
    518, 340, [], 'morte-map-tintagil-isoud-rooms'],
  ['mainland-approach', 'Ground above the crossing', 'Open ground rises on the mainland side of the castle crossing.', 917, 425,
    ['tintagil-sessoin-battlefield']],
  ['siege-lines', 'Besiegers outside Tintagil',
    'Open ground beyond the mainland approach can hold the besieging host.',
    1190, 466, ['tintagil-sessoin-siege-outside']],
  ['sessoin-camp', 'Elias’s camp outside Tintagil',
    'The camp occupies open ground beyond the lines nearest the castle.',
    1453, 443, ['sessoin-siege-camp']],
  ['siege-parley', 'Parley during the siege',
    'The narrow crossing joins the mainland road to the castle defences.',
    733, 456, ['tintagil-siege-parley']],
  ['relief-approach', 'Covered approach to the castle',
    'Woods and ditches shelter an approach to the castle gates below the main road.',
    1056, 557, ['tintagil-relief-approach']],
  ['sadok-ambush', 'Road near Tintagil',
    'The outlying road bends through the mainland hills near Tintagil.',
    1230, 386, ['tintagil-sadok-ambush']],
  ['duel-field', 'Open field', 'Unenclosed grass lies beyond the road on the mainland.', 1340, 544,
    ['tintagil-tribute-duel-field']],
  ['tribute-cornish-side', 'Cornish side of the field',
    'One side of the open field lies nearer Tintagil and the crossing.',
    1202, 575, ['tintagil-tribute-cornish-side']],
  ['tribute-sessoin-side', 'Sessoin side of the field',
    'The farther side of the field lies toward the mainland slopes.',
    1470, 558, ['tintagil-tribute-sessoin-side']],
  ['uwaine-joust', 'Ground for Uwaine’s jousts',
    'Open ground beside the mainland road gives riders room to joust.',
    1110, 456, ['tintagil-uwaine-joust-field']],
  ['uwaine-viewing', 'Mark’s place beside the joust',
    'From the edge of the field there is a clear view of the jousting ground.',
    1010, 381, ['tintagil-uwaine-joust-viewing-place']],
  ['offshore', 'Waters off Tintagil',
    'Open sea lies off the cliffs at Tintagil.',
    103, 666, ['marhaus-tintagil-offshore-anchorage']],
  ['landing', 'Landing at Tintagil',
    'A stretch of shore below Tintagil offers a landing from the sea.',
    593, 679, ['tintagil-tristram-embarkation', 'tintagil-tristram-return-quay',
      'tintagil-tristram-healing-embarkation', 'tintagil-tristram-return']],
  ['sessoin-ships', 'Shore below Tintagil',
    'A stretch of shoreline lies below the landward approach to Tintagil.',
    262, 793, ['sessoin-ships-burning-shore']],
])

addRelief('tristram-forest-hermitage', 'Tristram’s hermitage refuge in Book IX',
  'An interpreted cutaway of the unnamed hermitage. The shelter, brook and path are editorial.', [
    ['shelter', 'Hermitage shelter', 'The hermitage offers a small shelter by the pasture.',
      578, 378, ['tristram-sword-removing-hermitage']],
  ])

addRelief('tristram-herdmen', 'The herdmen and wells in Book IX',
  'An interpreted relief of the wooded country where Tristram lives among the herdmen. The layout is editorial, including the depiction of the two well episodes at distinct sites.', [
    ['pasture', 'Ground of the herdmen', 'The herdmen keep their stock in pens beside the pasture.',
      255, 425, ['tristram-shepherd-forest-community']],
    ['dagonet-well', 'Well beside the road', 'The well lies on open ground near the herdmen’s pasture.',
      892, 735, ['tristram-dagonet-shepherd-well']],
    ['well-track', 'Ground near the well', 'Open ground stretches away from the well toward the pasture.',
      1175, 663, ['tristram-dagonet-shepherd-well-nearby']],
    ['dinaunt-well', 'Well by the pasture', 'The well has a patch of level ground where riders can dismount.',
      1441, 253, ['tristram-dinaunt-rescue-well']],
    ['tree', 'Tree near the well', 'Tawleas hides under a tree as the travellers approach.',
      1535, 216, ['tristram-dinaunt-well-hiding-tree']],
  ])

addRelief('liones-muster', 'Castle and country of Liones in Book X',
  'An interpreted topographic relief of the castle Sadok visits and the wider country. The relative positions of the settlements are editorial.', [
    ['castle', 'Castle called Liones', 'Sadok gathers support here before riding on to Arbray.',
      485, 350, []],
    ['country', 'Country of Liones',
      'The country around Liones contains settlements and fortified sites along the roads.',
      1116, 473, ['liones-country-muster']],
  ])

addRelief('arbray-town', 'Arbray in Book X',
  'An interpreted topographic relief of the town at Arbray, where Sadok finds Dinas. The town plan, terrain and exact meeting place are editorial.', [
    ['town', 'Arbray', 'Sadok and his companions find Dinas in the town.',
      816, 463, ['arbray-town']],
  ])

addRelief('dinas-secret-reception', 'Cornish landing and reception by Dinas',
  'An interpreted topographic relief for the company’s arrival in Book IX. The landing site, route, distance and building are editorial.', [
    ['landing', 'Unnamed landing in Cornwall', 'The reunited company sails to Cornwall.',
      543, 720, ['tristram-kehydius-cornwall-return-landing']],
    ['reception', 'Reception at Dinas’s household',
      'Dinas’s household has space to receive visitors arriving from the shore.',
      1338, 277, ['dinas-tristram-secret-reception']],
  ])

addRelief('dinas-cornwall-castle', 'Dinas’s castle in Cornwall',
  'An interpreted topographic relief of Dinas’s unnamed castle in Book X. The coastal position, terrain and buildings are editorial.', [
    ['lodging', 'Lodging at Dinas’s castle', 'The wounded Tristram rests at the castle of Dinas the Seneschal.',
      1005, 285, ['dinas-cornwall-castle']],
  ])

addRelief('uwaine-road-and-abbey', 'Road gap and Abbey of the Black Cross',
  'An interpreted topographic relief of two locations in Book IX. Malory leaves the distance, route and terrain unspecified.', [
    ['gap', 'Gap in the road', 'A gap opens through the field wall beside the approach to the abbey.',
      540, 580, ['mark-uwaine-ambush-road-gap']],
    ['abbey', 'Abbey of the Black Cross', 'Uwaine is brought to the abbey and healed there.',
      1428, 237, ['abbey-black-cross-uwaine-care']],
  ])

addRelief('tintagil-chambers', 'Chambers at Tintagil',
  'An interpreted cutaway of the castle chambers. The rooms and their relative placement are editorial.', [
    ['sick-chamber', 'Sick chamber', 'A bed stands against the chamber wall.',
      527, 495, ['tintagil-tristram-sick-chamber', 'tintagil-tristram-secret-sick-lodging']],
    ['recovery-room', 'Treatment at Tintagil',
      'A sheltered room lies within the castle chambers.',
      637, 520, ['tintagil-tristram-unrecognized-recovery']],
    ['conversation-window', 'Narrow window at Tintagil',
      'A narrow window opens in the castle wall.',
      682, 408, ['tintagil-lovers-window']],
    ['turret', 'Turret lodging',
      'A turret rises above the other chambers and affords private lodging.',
      638, 153, ['tintagil-tristram-hidden-turret']],
    ['watched-tower', 'Smaller tower at Tintagil',
      'The smaller tower rises above the private chambers at Tintagil.',
      214, 229, ['tintagil-isoud-watched-tower', 'tintagil-isoud-strict-confinement']],
    ['upper-chamber', 'Chamber with a bay window', 'A projecting window opens above the lower level.',
      1197, 391, ['tintagil-kehydius-letter-discovery-chamber']],
    ['private-interview', 'Private space in the castle', 'An interior space offers privacy away from the main hall.',
      1061, 502, ['tintagil-mark-secret-interview']],
    ['lower-level', 'Place below the window', 'The lower level lies beneath the projecting window.',
      1157, 651, ['tintagil-mark-chess-place-below']],
  ], 'morte-map-tintagil')

addRelief('tintagil-isoud-rooms', 'Isoud’s private rooms at Tintagil',
  'An interpreted cutaway for scenes in Isoud’s private rooms in Books VIII and IX. The layout and furnishings are editorial.', [
    ['news', 'Reception room near Isoud’s apartments',
      'A reception room offers space for visitors near Isoud’s apartments.',
      412, 525, ['tintagil-isoud-tristram-news', 'tintagil-isoud-tristram-fame-reception']],
    ['chamber', 'Chamber chosen by Isoud',
      'Isoud assigns a chamber for the private meeting.',
      1185, 489, ['tintagil-isoud-secret-reunion-chamber']],
    ['private-rooms', 'Private apartments', 'The queen’s apartments are set apart from the public parts of the castle.',
      913, 481, ['tintagil-isoud-private-setting', 'tintagil-isoud-false-death-grief-setting']],
    ['bedchamber', 'Isoud’s bedchamber',
      'The cutaway uses the canopied bed to mark scenes set at Isoud’s bedside.',
      1035, 396, ['tintagil-isoud-bedchamber', 'tintagil-isoud-grief-bedchamber']],
    ['correspondence', 'Place for Isoud’s correspondence',
      'A writing table stands beside the window in the private chamber.',
      1353, 452, ['tintagil-isoud-letter-writing', 'tintagil-isoud-invitation-writing']],
    ['watch-passage', 'Passage outside the rooms',
      'A stone passage runs outside the private rooms.',
      757, 566, ['tintagil-isoud-watch-position']],
  ], 'morte-map-tintagil')

addRelief('cornwall-sessoin-feast', 'Cornish feast hall in Book X',
  'An interpreted cutaway of the hall where Mark holds his feast. The text leaves the building unnamed.', [
    ['hall', 'Feast hall', 'Long tables flank the open floor beneath the rafters.', 843, 604,
      ['cornwall-sessoin-victory-feast']],
  ], null, [1536, 1024]);

addRelief('tintagil-garden', 'Garden at Tintagil',
  'An imagined relief of the enclosed garden in Book IX.', [
    ['lawn', 'Garden lawn', 'Open grass lies inside the garden wall alongside planted beds.', 862, 411,
      ['tintagil-tristram-recognition-garden']],
    ['plum-tree', 'Plum tree', 'A plum tree grows by the garden wall.',
      1105, 264, ['tintagil-isoud-garden-plum-tree']],
    ['approach', 'Approach to the garden',
      'The approach passes through the castle enclosure to the garden.',
      1228, 694, ['tintagil-tristram-recovery-inquiry']],
  ], 'morte-map-tintagil')

addRelief('palomides-baptism-church', 'Church in Book XII',
  'An interpreted cutaway of the unnamed church where Palomides is christened. The church, landscape and shape of the vessel are editorial.', [
    ['approach', 'Road to the suffragan',
      'The road leads to the nearby suffragan’s lodging.',
      392, 861, ['suffragan-carlisle-baptism-route']],
    ['vessel', 'Place of baptism', 'A large vessel for baptism stands within the church.',
      765, 538, ['palamides-suffragan-baptism-place']],
  ])

addRelief('logris-arrival-tournament', 'Unnamed tournament in Logris',
  'An interpreted topographic relief of the tournament that follows the arrival in Logris in Book X. The terrain, pavilions and lists are editorial.', [
    ['field', 'Tournament field', 'A broad riding field accommodates the tournament and those watching it.',
      857, 534, ['logris-tristram-isoud-arrival-tournament']],
    ['reunion', 'Track away from the lists',
      'A track leaves the lists and heads into open country.',
      230, 756, ['logris-tristram-launcelot-reunion']],
  ])

addRelief('joyous-gard-lonazep-road', 'Road from Joyous Gard to Lonazep',
  'An interpreted relief of the road travelled toward the tournament.', [
    ['road', 'Road to Lonazep', 'The road from Joyous Gard leads into the country toward Lonazep.', 724, 472,
      ['joyous-gard-lonazep-road', 'joyous-gard-lonazep-party-road']],
    ['first-challenge', 'Middle stretch of the road', 'The road curves around a grassy rise.', 865, 507,
      ['galihodin-lonazep-challenge-road', 'tristram-isoud-lonazep-party']],
    ['second-challenge', 'Lower bend in the road', 'The track bends above the wooded slope.', 1251, 725,
      ['lonazep-gawaine-four-challenge-road', 'lonazep-defeated-parties-meeting']],
  ])

addRelief('lonazep', 'Lonazep',
  'An interpreted tournament landscape with a broad field, wooded approach, castle, priory and pavilions by a well.', [
  ['field', 'Tournament field', 'Open grassland lies between the wooded rise and the priory.', 821, 439,
    ['lonazep-preliminary-field', 'lonazep-main-field', 'lonazep-third-day-field',
      'lonazep-first-day-award', 'lonazep-second-day-award', 'lonazep-third-day-award']],
  ['viewing', 'Arthur’s viewing position', 'The edge of the field gives a view across the open ground.', 919, 328,
    ['lonazep-arthur-viewing', 'lonazep-arthur-field-conversation']],
  ['royal-side', 'Royal side of the tournament field', 'Open ground at the edge of the field gives riders room to gather.', 1057, 420,
    ['lonazep-arthur-opening-party', 'lonazep-arthur-party']],
  ['field-edge', 'Edge of the tournament field', 'The open ground meets the approach road.', 796, 660,
    ['lonazep-main-field-edge', 'lonazep-field-edge', 'lonazep-duel-nearby-supporters']],
  ['castle', 'Castle', 'The castle stands on the rise above the field.', 200, 147, ['lonazep-castle', 'lonazep-opposing-kings-council']],
  ['priory', 'Priory window', 'The bay window looks out over the tournament field.', 1369, 377,
    ['lonazep-isoud-bay-window', 'lonazep-isoud-priory-viewing']],
  ['well', 'Well and two pavilions', 'Two pavilions stand near the well below the field.', 264, 708,
    ['lonazep-well-two-pavilions', 'lonazep-pavilion-supper']],
  ['pavilion-port', 'Pavilion entrance', 'The pavilion opens onto the ground beside the well.', 374, 724,
    ['lonazep-pavilion-port', 'lonazep-pavilion-outside']],
  ['pavilion-path', 'Path to the pavilions', 'A track leads from the field down toward the well and tents.', 515, 685,
    ['lonazep-pavilion-return-route', 'lonazep-camp-field-route', 'lonazep-campward-route']],
  ['forest', 'Woodland', 'Trees cover the rising ground beyond the field.', 850, 163,
    ['lonazep-morning-forest']],
  ['forest-approach', 'Approach to the woodland', 'Open ground gives way to trees above the field.', 1104, 226,
    ['lonazep-royal-forest-approach']],
  ['castle-road', 'Way toward the castle', 'The slope rises from the field toward the castle entry.', 269, 268,
    ['lonazep-castle-news-ride']],
  ['road', 'Approach road', 'The road enters the field from the low ground.', 739, 799, ['lonazep-approach', 'lonazep-arthur-council-approach', 'lonazep-griflet-recall-road', 'lonazep-humber-road']],
  ['council', 'Arthur’s gathering at Lonazep', 'Open ground lies beside the wooded rise. The text leaves the gathering’s exact place unstated.', 1024, 274,
    ['lonazep-arthur-council']],
  ['private-talk', 'Ground apart from Arthur’s gathering', 'The edge of the field lies apart from the open gathering place.', 1109, 188,
    ['lonazep-arthur-private-audience']],
])

addRelief('lonazep-royal-lodging', 'Arthur’s lodgings at Lonazep',
  'An interpreted cutaway of the royal lodgings and the window from which Arthur sees Isoud ride past.', [
    ['room', 'Royal lodging', 'A table and benches stand within the hall.', 629, 682,
      ['lonazep-arthur-first-day-lodging', 'lonazep-royal-lodging-return', 'lonazep-arthur-round-table-seats']],
    ['window', 'Window overlooking the open ground', 'The window looks out toward the tournament grounds.', 838, 560,
      ['lonazep-royal-window']],
  ], null, [1536, 1024]);

addRelief('lonazep-knights-lodging', 'Lodgings of Tristram’s company at Lonazep',
  'An interpreted cutaway of the lodgings. The placement of the rooms is conjectural.', [
    ['door', 'Entrance to the lodgings', 'A path enters the passage at the front of the building.', 786, 762,
      ['lonazep-first-day-lodging']],
    ['common-room', 'Common room', 'Benches stand beside the table and hearth.', 469, 470,
      ['lonazep-tristram-first-day-lodging', 'lonazep-first-day-lodgings-discussion']],
    ['dinadan-room', 'Dinadan’s room', 'A bed stands below the window in the inner room.', 822, 425,
      ['lonazep-dinadan-bed']],
    ['palamides-room', 'Palamides’s room', 'A bed stands in the room at the far end of the passage.', 1178, 463,
      ['lonazep-palamides-chamber']],
  ], null, [1536, 1024]);

addRelief('lonazep-field-well', 'Well away from the Lonazep field',
  'An interpreted relief of the well mentioned away from the tournament field in Book X.', [
    ['well', 'Well beyond the tournament field', 'A stone rim surrounds the well beside the track.', 485, 702,
      ['lonazep-wounded-knight-well']],
  ], null, [1536, 1024]);

addRelief('lonazep-outlying-well', 'Wayside well beyond the Lonazep field',
  'An interpreted relief of the unnamed well reached by Palamides after the tournament.', [
    ['well', 'Wayside well', 'A low stone rim surrounds the water beside the track.', 516, 540,
      ['palamides-postlonazep-grief-well']],
  ], null, [1536, 1024]);

addRelief('guenever-seaside-castle', 'Seaside castle in Book X',
  'An interpreted relief of the unnamed coastal castle where Guenever lodges.', [
    ['castle', 'Royal lodging by the sea', 'Lodgings stand inside the castle enclosure above the shore.', 1018, 385,
      ['guenever-seaside-castle']],
  ], null, [1536, 1024]);

addRelief('cardiff-harbour', 'Cardiff harbour',
  'An interpreted relief of the place of embarkation in Book XX. The text names Cardiff and leaves its harbour layout unspecified.', [
    ['yard', 'Yard on the harbour road', 'An open yard lies between the town gate and the landing.',
      691, 403, ['launcelot-cardiff-exile-departure']],
    ['landing', 'Harbour landing', 'A timber landing reaches the tidal channel below the town.',
      1210, 668, ['arthur-cardiff-overseas-war-departure']],
  ])

addRelief('benwick-siege-camp', 'Siege camp outside Benwick',
  'An interpreted relief of the encampment and approaches outside Benwick.', [
    ['royal-pavilion', 'Arthur’s pavilion', 'The royal pavilion stands beside the open camp approach.', 578, 473,
      ['arthur-benwick-war-pavilion', 'arthur-benwick-gawaine-treatment-pavilion']],
    ['palfrey', 'Pavilion approach', 'The last stretch of open ground before the pavilion.', 686, 577,
      ['benwick-peace-envoy-road', 'arthur-benwick-war-pavilion-exit', 'benwick-siege-departure']],
  ], 'morte-map-benwick', [1536, 1024]);
addRelief('benwick', 'Benwick',
  'An interpreted relief of the walled city and the approaches in Malory’s account.', [
  ['gate', 'Chief gate of Benwick', 'The main entrance through the city wall.', 820, 395,
    ['benwick-city-gate', 'benwick-tower-gate', 'benwick-peace-envoy-departure']],
  ['inner-gate', 'Inside the chief gate', 'The roadway opens into the city just inside the gate.',
    822, 311, ['benwick-inner-gate-council', 'benwick-chief-gate-to-care-route']],
  ['town', 'Benwick within the walls', 'Houses line the streets inside the walled city.',
    687, 267, ['benwick', 'benwick-envoy-reception', 'benwick-exile-arrival', 'benwick-bors-renewed-wound-care', 'benwick-lionel-renewed-wound-care']],
  ['joust-ground', 'Ground before the chief gate', 'Open ground immediately beyond the gate.', 811, 525,
    ['benwick-chief-gate-joust-ground', 'benwick-duel-field', 'benwick-second-duel-field']],
  ['field-edge', 'Edge of the riding field', 'Ground beside the field where the companies can stand apart.', 1030, 571,
    ['benwick-duel-field-edge', 'benwick-second-duel-field-edge']],
  ['walls', 'City walls', 'Towers strengthen the curtain wall above the slopes.', 1065, 357,
    ['benwick-besieged-city-walls']],
  ['royal-precinct', 'Royal precinct', 'The principal hall stands within the city.', 902, 132,
    ['benwick-royal-precinct', 'benwick-royal-audience', 'benwick-elaine-court', 'benwick-defense-council',
      'benwick-invasion-defense-council', 'benwick-enfeoffment-parliament',
      'benwick-launcelot-english-news-council']],
  ['approach', 'Approach between the slopes', 'A road runs up through narrow ground toward the city.', 785, 824,
    ['benwick-approach-first-narrow-passage']],
  ['next-passage', 'Next passage toward Benwick',
    'The road climbs toward Benwick between the wooded slopes.',
    784, 673, ['benwick-approach-next-passage']],
  ['outer-slope', 'Slope below the city walls', 'Open ground separates the walls from the outer hills.',
    496, 403, ['benwick-siege-lines']],
  ['siege-camp', 'Toward Arthur’s siege camp', 'Follow the road out beyond the city approaches.', 768, 901,
    [], 'morte-map-benwick-siege-camp'],
])

addRelief('tristram-prison-castle', 'Unnamed castle prison in Book X',
  'An interpreted cutaway of the castle prison. The text leaves the castle unnamed.', [
    ['prison', 'Castle prison', 'A bare stone chamber lies inside the fortified enclosure.',
      971, 698, ['mark-tristram-secret-prison-castle']],
  ])

addRelief('mark-lamorak-fountain', 'Wayside fountain in Book X',
  'An interpreted relief of the unnamed fountain where Mark meets Lamorak and the onward road. The terrain and placement of the encounters are editorial.', [
    ['fountain', 'Fountain beside the road', 'Water collects below the rocks beside the riding track.', 534, 782,
      ['mark-lamorak-orkney-lament-fountain']],
    ['joust', 'Open ground above the spring', 'The slope opens into a grassy space beside the riding track.',
      819, 586, ['mark-lamorak-dinadan-fountain-joust']],
    ['following', 'Road below the slope', 'The road curves downhill from the spring.',
      1157, 635, ['mark-lamorak-dinadan-following-road']],
    ['rematch', 'Far bend in the road', 'The track bends near the trees farther down the valley.',
      1329, 561, ['mark-lamorak-sword-rematch-road']],
  ], null, [1536, 1024]);

addRelief('carados-rescue-road', 'Road toward Carados’s castle',
  'An interpreted relief of the road where Launcelot meets Carados in Book VIII. The text leaves the encounter’s exact location unstated.', [
    ['road', 'Road toward the tower', 'An open stretch of road crosses the grassy saddle.', 841, 528,
      ['launcelot-carados-gawaine-rescue-road']],
  ], null, [1536, 1024]);

addRelief('hemison-pursuit-tomb', 'Hemison’s road and tomb',
  'An interpreted topographic relief of the road where Hemison catches Tristram and the castle to which he returns. The relief places the tomb in an annex. The text leaves its exact site unspecified.', [
    ['road', 'Road below the castle', 'A riding track crosses the slope below the walls.',
      891, 767, ['hemison-tristram-pursuit-road']],
    ['tomb', 'Hemison’s tomb', 'The cutaway shows a stone tomb within the enclosure.',
      1496, 274, ['hemison-morgan-castle-tomb']],
  ], null, [1774, 887])

addRelief('ganis-lucan-abbey-road', 'Road and abbey of Ganis',
  'An interpreted topographic relief of the road encounter and the abbey where Lucan receives care. The text gives no exact location for the encounter relative to the abbey.', [
    ['road', 'Road through the valley', 'The track curves across open grass below the slopes.',
      541, 717, ['tristram-lucan-avenging-joust-road']],
    ['abbey', 'Abbey of Ganis', 'The abbey stands within an enclosure above the valley.',
      1253, 282, ['ganis-lucan-care-abbey']],
  ], null, [1774, 887])

addRelief('hemison-aftermath-manor', 'Old knight’s manor in Book IX',
  'An interpreted relief of the unnamed manor where Tristram lodges.', [
    ['manor', 'Manor lodging', 'The hall stands inside a small enclosure at the head of a lane.', 1184, 436,
      ['hemison-aftermath-old-knight-manor']],
  ], null, [1536, 1024]);

addRelief('gore-white-abbey', 'White abbey in Gore',
  'An interpreted relief of the abbey church, cloister and the approach to the vault beneath the minster.', [
    ['church', 'Abbey church', 'The nave runs past a stone tomb toward the high altar.', 842, 368,
      ['gore-bagdemagus-simeon-abbey']],
    ['altar', 'Ground before the high altar', 'The aisle ends below the steps of the high altar.', 1041, 320,
      ['gore-bagdemagus-simeon-abbey-high-altar-burial']],
    ['cave-access', 'Way to the vault under the minster', 'A path reaches the cave entrance below the abbey.', 1351, 837,
      [], 'morte-map-gore-abbey-crypt'],
  ], null, [1536, 1024]);

addRelief('gore-abbey-crypt', 'Vault under the minster in Gore',
  'An interpreted cutaway of the cave and its tomb beneath the abbey.', [
    ['tomb', 'Tomb in the cave', 'A stone tomb stands on a ledge within the cave.', 1140, 643,
      ['gore-simeon-burning-tomb-crypt']],
  ], 'morte-map-gore-white-abbey', [1536, 1024]);

addRelief('collibe-coast', 'Collibe coast in Book XVII',
  'An interpreted relief of the coast and the valley castle enclosed by running water.', [
    ['approach', 'Road through the valley', 'The road follows the valley toward the coast.', 652, 576,
      ['collibe-approach-road']],
    ['castle', 'Castle in the valley', 'High walls and running water enclose the castle.', 302, 303,
      ['percivale-sister-lady-waterside-castle']],
    ['exit', 'Way out of the castle', 'A crossing leads out of the castle toward the seaside.', 419, 410,
      ['percivale-sister-lady-waterside-castle-departure']],
    ['shore', 'Shore at Collibe', 'Sand lies between the valley and the open sea.', 978, 786,
      ['collibe-white-ship-shore']],
  ], null, [1536, 1024]);

addRelief('galahad-seaward-tournament', 'Castle tournament on the road to the sea',
  'An interpreted relief of the unnamed castle and its tournament ground in Book XVII.', [
    ['field', 'Tournament ground outside the castle', 'Open grass lies below the castle entrance.', 761, 593,
      ['galahad-gawaine-castle-tournament']],
    ['edge', 'Edge of the tournament ground', 'The open field gives way to grass and trees at the edge.', 1134, 812,
      ['galahad-gawaine-tournament-edge']],
  ], null, [1536, 1024]);

addRelief('gawaine-care-castle', 'Castle chamber in Book XVII',
  'An interpreted cutaway of the chamber where Gawaine rests. The text leaves the castle unnamed.', [
    ['bed', 'Bed in the castle chamber', 'A bed stands beside a tall window.', 428, 603,
      ['gawaine-head-wound-care-castle']],
  ], null, [1536, 1024]);

addRelief('gawaine-ector-ruined-chapel', 'Ruined chapel in Book XVI',
  'An interpreted relief of the disused chapel and the land around it.', [
    ['chapel', 'Inside the ruined chapel', 'An open stone floor lies beyond the surviving doorway.', 803, 458,
      ['gawaine-ector-ruined-chapel']],
  ], null, [1536, 1024]);

addRelief('gawaine-postmaidens-hermitage', 'Woodland hermitage in Book XIII',
  'An interpreted cutaway of the hermitage where Gawaine stops at evensong.', [
    ['hermitage', 'Hermit’s dwelling', 'A small prayer room adjoins the dwelling’s hearth.', 476, 538,
      ['gawaine-postmaidens-hermitage']],
  ], null, [1536, 1024]);

addRelief('ulfin-hermitage', 'Hermitage near Carboneck',
  'An interpreted relief of the hermitage and its approach after nightfall in Book XVII.', [
    ['hermitage', 'Woodland hermitage', 'The path climbs to the door of the stone hermitage.', 617, 432,
      ['ulfin-carboneck-hermitage']],
    ['departure', 'Track beyond the hermitage gate', 'The path curves down the wooded slope.',
      925, 657, ['ulfin-hermitage-departure-road']],
  ], null, [1536, 1024]);

addRelief('carbonek', 'Carbonek',
  'An interpreted castle layout showing the main buildings, court and seaward approach. Exact departure routes are editorial.', [
  ['court', 'Castle court', 'Paths cross the enclosed court between the main gate and the hall.',
    727, 318, ['carbonek', 'carbonek-ector-departure-court']],
  ['hall', 'Chief hall at Carbonek', 'The principal hall stands on the far side of the court.', 878, 152,
    ['carbonek-chief-hall', 'carbonek-grail-hall-withdrawal']],
  ['gate', 'Castle gate', 'The main gate opens onto the inland approach.',
    739, 476, ['carbonek-other-questers-departure']],
  ['inner-chamber', 'Inner chamber at Carbonek', 'A chamber lies apart from the chief hall.', 650, 204,
    ['carbonek-grail-inner-chamber', 'launcelot-grail-castle-closed-chamber-threshold']],
  ['bedchamber', 'Bedchamber at Carbonek', 'The residential wing has rooms for the household and its guests.', 963, 384,
    ['carbonek-launcelot-recovery-bedchamber']],
  ['chief-door', 'Chief door', 'The main hall opens onto the courtyard.', 844, 256,
    ['carbonek-chief-door-exterior', 'launcelot-grail-castle-chief-fortress']],
  ['window', 'Hall window', 'A window in the end of the hall overlooks the court.', 1064, 212,
    ['carbonek-chief-door-window']],
  ['postern', 'Seaward postern', 'A small gate opens onto the path down to the shore.', 1128, 506,
    ['launcelot-grail-castle-seaward-postern']],
  ['return-road', 'Road below the inland gate', 'The track leaves the walls of Carbonek and runs toward the woods.',
    712, 557, ['launcelot-logris-return-route']],
])

addRelief('sarras', 'Sarras',
  'An interpreted relief of the waterfront, hill town, royal palace and sacred precinct.', [
  ['waterfront', 'Sarras waterfront', 'The landing lies below the city walls.', 494, 767,
    ['sarras-waterfront']],
  ['outbound-water', 'Water off Sarras', 'Open water lies beyond the breakwater at Sarras.',
    387, 858, ['bors-sarras-logris-return-ship']],
  ['gate-approach', 'Approach to the city gate', 'The road climbs from the landing to the gate.', 632, 620,
    ['sarras-city-gate-approach']],
  ['gate', 'City gate of Sarras', 'The entrance to the city from its approaches.', 635, 487,
    ['sarras-city-gate']],
  ['palace', 'Palace of Sarras', 'The royal palace overlooks the town.', 410, 122,
    ['sarras-palace', 'sarras-estorause-deathchamber']],
  ['square', 'Public square at Sarras', 'An open square lies between the city streets.', 756, 370,
    ['sarras-royal-succession']],
  ['hermitage-access', 'Slopes outside Sarras', 'The land falls away outside the city walls.',
    1276, 526, [], 'morte-map-sarras-hermitage'],
  ['prison-access', 'Prison entrance', 'The illustrated entrance leads down into the rock.', 291, 215,
    [], 'morte-map-sarras-prison'],
  ['grail-palace', 'Grail palace at Sarras', 'The sacred building stands on a separate terrace.', 1352, 178,
    ['sarras-grail-palace']],
  ['burial-place', 'Burial ground', 'The burial ground adjoins the sacred precinct.', 1340, 362,
    ['sarras-spiritual-burial-place']],
])

addRelief('sarras-hermitage', 'Hermitage outside Sarras',
  'An interpreted relief of the unnamed hermitage beyond the city.', [
    ['dwelling', 'Hermitage', 'A small stone dwelling and garden stand beside a path.',
      755, 538, ['sarras-percivale-hermitage']],
  ], 'morte-map-sarras')

addRelief('sarras-prison', 'Sarras prison',
  'An interpreted cutaway of the deep prison. The source gives no plan or entrance location.', [
  ['chamber', 'Deep prison', 'A chamber cut into the rock below the city.', 1000, 464,
    ['sarras-deep-prison']],
], 'morte-map-sarras')

addRelief('almesbury', 'Almesbury convent',
  'An interpreted relief of the convent precinct in a chalk river valley.', [
  ['convent', 'Almesbury convent', 'The walled religious house is reached through a stone gatehouse.', 665, 782,
    ['almesbury-convent', 'almesbury-guenever-arrival']],
  ['cloister', 'Almesbury cloister', 'Covered walks enclose the convent courtyard.', 671, 637,
    ['almesbury-convent-cloister']],
  ['audience', 'Meeting place at the cloister', 'A place by the covered walk where visitors can be received.', 814, 637,
    ['almesbury-guenever-launcelot-audience']],
  ['residential-wing', 'Convent residential wing', 'Private rooms lie beyond the cloister.', 822, 306,
    ['almesbury-guenever-private-chamber', 'almesbury-guenever-deathchamber']],
  ['church', 'Convent church', 'The church adjoins the eastern walk of the cloister.', 1266, 429,
    ['almesbury-guenever-funeral-service']],
])

addRelief('prewedding-court', 'Arthur’s court before the wedding',
  'An interpreted cutaway of the royal court. The text leaves the town unnamed in these scenes.', [
    ['hall', 'Royal hall', 'An open floor and benches face the raised royal seats.',
      930, 543, ['arthur-guenever-prewedding-court']],
  ])

addRelief('surluse-third-bridge', 'Bridge of the other three brothers',
  'An interpreted relief of the separate crossing reached from the tower in Book IX.', [
    ['bridge-ground', 'Ground by the bridge', 'The road curves through a riverside meadow beyond the stone arches.', 1174, 536,
      ['surluse-other-three-brothers-bridge']],
  ])

addRelief('plenorius-tower', 'Second bridge and tower in Book IX',
  'An interpreted topographic relief of the second crossing and the nearby tower, with the rooms shown in cutaway.', [
    ['bridge', 'Riding ground by the second bridge', 'The far end of the bridge opens onto level ground.', 693, 479,
      ['surluse-plenorius-second-bridge']],
    ['overlook', 'View toward the bridge', 'The ledge above the river looks toward the bridge and riding ground.', 260, 742,
      ['surluse-second-bridge-observation-place']],
    ['gate', 'Tower gate', 'The rising lane reaches the gate of the fortified tower.', 1059, 479,
      ['plenorius-tower-gate-duel']],
    ['chamber', 'Tower chamber', 'The upper room in the cutaway represents the quarters used for treatment and lodging.', 1449, 331,
      ['plenorius-tower-treatment-place', 'plenorius-recovery-lodging']],
    ['prison', 'Tower prison', 'The chamber below the court opens through a barred gate.', 1313, 737,
      ['plenorius-prison-release']],
    ['court', 'Tower court', 'The court inside the tower enclosure looks down toward the crossing.', 1375, 531,
      ['plenorius-post-release-court']],
  ])

addRelief('surluse-border-bridge', 'First fortified bridge on the Surluse border',
  'An interpreted topographic relief of the bridge, outer checkpoint and enclosed riding ground in Book IX.', [
    ['checkpoint', 'Outside the fortified bridge', 'The road reaches the checkpoint on the near bank before passing through the gate.', 667, 659,
      ['surluse-first-fortified-bridge-outside']],
    ['ward', 'Inside the fortress', 'An enclosed riding ground lies beyond the crossing.', 1171, 268,
      ['surluse-first-fortified-bridge-inside']],
  ])

addRelief('pendragon-castle', 'Castle Pendragon',
  'An interpreted relief of the stronghold, the approach road and the prison in Book IX.', [
    ['approach', 'Castle approach', 'The road climbs toward the gate between two towers.', 562, 690,
      ['pendragon-castle-approach', 'pendragon-launcelot-rescue-approach']],
    ['interior', 'Inside the castle', 'The gate leads to the open space within the walls.', 694, 418,
      ['pendragon-castle-interior']],
    ['riding-ground', 'Ground inside the walls', 'Open riding ground beside the castle hall.', 568, 328,
      ['pendragon-brian-duel-place']],
    ['prison', 'Castle prison', 'The cutaway shows a barred chamber within the tower base.', 1326, 475,
      ['pendragon-prison']],
    ['prison-approach', 'Ground by the prison tower', 'A passage links the prison tower and the courtyard.', 1116, 453,
      ['pendragon-prison-release']],
    ['castle', 'Pendragon stronghold', 'The full castle compound within its walled enclosure.', 935, 326,
      ['pendragon-lordship-transfer']],
    ['road', 'Road away from Pendragon', 'The road continues into the countryside below the stronghold.', 132, 791,
      ['pendragon-launcelot-rejoining-road']],
  ])

addRelief('nerovens-bridge', 'Bridge on the road in Book IX',
  'An interpreted relief of the unnamed crossing where Launcelot encounters a knight.', [
    ['crossing', 'Ground beside the bridge', 'The riding track opens onto level ground beside the stone crossing.', 1194, 439,
      ['launcelot-nerovens-bridge']],
  ])

addRelief('castle-orgulous', 'Castle Orgulous',
  'An interpreted relief of the castle approach, enclosure, chamber and postern in Book IX.', [
    ['approach', 'Ground before the castle', 'Open riding ground borders the main approach road.', 317, 627,
      ['castle-orgulous-approach']],
    ['waiting', 'Roadside below the castle', 'The road skirts the lower edge of the open field.', 430, 820,
      ['castle-orgulous-outside-waiting-companions']],
    ['gate', 'Outside the main gate', 'The track broadens directly below the gateway.', 635, 628,
      ['castle-orgulous-gate-outside']],
    ['interior', 'Castle enclosure', 'The main gateway opens into the fortified enclosure.', 849, 433,
      ['castle-orgulous-interior']],
    ['wall', 'Ground at the chamber wall', 'The slope below the cutaway shows the foot of the chamber wall.', 1277, 587,
      ['castle-orgulous-chamber-wall-outside']],
    ['chamber', 'Private chamber', 'An upper chamber is visible in cutaway.', 1240, 445,
      ['castle-orgulous-helping-lady-chamber']],
    ['window', 'Chamber window', 'The tall window overlooks the ground below the room.', 1345, 389,
      ['castle-orgulous-helping-lady-window']],
    ['postern-approach', 'Way to the postern', 'A narrow strip runs beside the side wall.', 1404, 513,
      ['castle-orgulous-postern-approach']],
    ['postern', 'Postern gate', 'A small side gate opens onto the wooded track.', 1466, 438,
      ['castle-orgulous-helping-lady-postern']],
    ['castle', 'Castle Orgulous precinct', 'The grounds and buildings of Castle Orgulous, shown at castle scale.', 964, 307,
      ['castle-orgulous-investigation-place']],
  ])

addRelief('la-cote-onward-road', 'Roads beyond Castle Orgulous',
  'An interpreted topographic relief of three stages in the company’s journey after Castle Orgulous. The text gives their order. The terrain, distances and stopping points are editorial.', [
    ['after-orgulous', 'Road over the saddle', 'The track crosses between rocky slopes.',
      267, 454, ['la-cote-post-orgulous-road']],
    ['shared', 'Open road through the valley', 'The track runs across open grass between the wooded hills.',
      954, 493, ['la-cote-launcelot-shared-road']],
    ['parting', 'Fork at the woodland edge', 'The track branches where the open valley meets the trees.',
      1492, 532, ['la-cote-launcelot-parting-road']],
  ], null, [1774, 887])

addRelief('la-cote-first-ride', 'First roads of the shield quest',
  'An interpreted relief showing the ordered road encounters before Castle Orgulous in Book IX. Distances are schematic.', [
    ['lower-road', 'Road from court', 'The lower track leads through open grass below the wood.', 435, 784,
      ['la-cote-first-adventure-road']],
    ['wood-bend', 'Bend below the wood', 'The track turns uphill around a wooded slope.', 987, 646,
      ['la-cote-bleoberis-road']],
    ['upper-road', 'Higher stretch of road', 'The track crosses open ground between two groves.', 1054, 317,
      ['la-cote-palomides-road']],
    ['saddle', 'Road over the saddle', 'The track climbs toward the saddle between the hills.', 1374, 153,
      ['la-cote-mordred-shared-road']],
  ])

addRelief('arthur-book-nine-hunt', 'Hunting ground in Book IX',
  'An interpreted relief of the unnamed ground where Arthur and his company hunt the hart.', [
    ['hunt', 'Woodland hunting ground', 'Riding tracks cross the open saddle between wooded hills.', 829, 359,
      ['arthur-la-cote-hunting-grounds']],
  ])

addRelief('la-cote-court', 'Arthur’s court in Book IX',
  'An interpreted cutaway of the court where Arthur receives La Cote Male Taile. The text leaves the town unnamed.', [
    ['hall', 'Audience hall', 'Stone paving stretches before the royal seats.',
      559, 483, ['arthur-la-cote-arrival-court', 'arthur-la-cote-return-court',
        'arthur-la-cote-pentecost-court']],
    ['household', 'Ground of the royal household', 'The open court below the tower, within the castle walls.', 871, 607,
      ['arthur-la-cote-queen-household']],
    ['refuge', 'Guenever away from the courtyard', 'A sheltered side wing away from the castle’s open court.', 1195, 422,
      ['guenever-lion-flight-refuge']],
  ])

const reviews = new Map(sceneStateReview.scenes.map(scene => [scene.eventId, scene]))
addRelief('cornwall-ship', 'Ship to Cornwall',
  'An interpreted deck plan of the vessel carrying Isoud from Ireland to Cornwall.', [
    ['cabin', 'Cabin aboard the ship to Cornwall', 'An enclosed room off the open deck.',
      1260, 480, ['isoud-tristram-voyage-cabin']],
  ])
const represented = new Set()
const witnessedDeaths = new Set(sceneStateReview.fateReveals.filter(reveal => reveal.mode === 'witnessed')
  .map(reveal => JSON.stringify([reveal.eventId, reveal.identity])))
const lanceorBurial = world.sceneTexts.find(scene => scene.text.includes('the king let put them both in the earth'))
assert.ok(lanceorBurial, 'Lanceor and Colombe burial passage')
const perisNamed = 'morte-book-6-chapter-10-source-6'
const perisIdentityFactId = 'morte-fact-highway-knight-peris'
world.knowledgeFacts.push({
  ...stamp, id: perisIdentityFactId, title: 'The highway knight is Peris',
  description: 'Launcelot’s guide names the slain knight as Sir Peris of the Forest Savage.',
  tags: [], originEventId: perisNamed, readerLearnsAtEventId: perisNamed,
})
world.characters.find(character => character.id === characterId('colombe')).nameChanges = [
  {eventId: lanceorBurial.eventId, name: 'Colombe'},
]
for (const event of world.events) {
  const review = reviews.get(event.id)
  // The dreams in Book XVI occur while the dreamers sleep in the chapel.
  // Keep that physical setting without creating cast snapshots for the visions.
  if (review?.scope === 'vision' && review.cast.some(row =>
    row.kind === 'person' && row.endpoint === 'gawaine-ector-ruined-chapel')) {
    event.locationMarkerId = markerByEndpoint.get('gawaine-ector-ruined-chapel').id
  }
  if (!review || !['direct', 'summary'].includes(review.scope)) continue
  const markers = new Set(review.cast.map(row => markerByEndpoint.get(row.endpoint)?.id).filter(Boolean))
  // A scene may place people at different markers. The event can use one
  // marker only when the reviewed positions agree.
  if (markers.size === 1 && review.cast.every(row => row.endpoint === null || markerByEndpoint.has(row.endpoint))) {
    event.locationMarkerId = [...markers][0]
  }
  if (event.id === 'morte-book-10-chapter-50-source-13') {
    // The scene ends with a region-wide muster. Sadok and Dinas stay at
    // Arbray in their individual snapshots.
    assert.ok(review.cast.some(row => row.endpoint === 'liones-country-muster'), event.id)
    event.locationMarkerId = markerByEndpoint.get('liones-country-muster').id
  }
  const present = new Map()
  for (const row of review.cast) {
    const identity = canonicalIdentity(row.identity)
    if (!principalCast.has(identity)) continue
    const buriedHere = event.id === lanceorBurial.eventId && row.endpoint === 'lanceor-colombe-tomb'
    if (row.kind === 'person' || row.kind === 'animal' ||
        (row.kind === 'body' && (buriedHere || witnessedDeaths.has(JSON.stringify([event.id, row.identity]))))) {
      assert.ok(!present.has(identity), `Duplicate canonical presence: ${event.id} / ${identity}`)
      present.set(identity, row)
    }
  }
  for (const [key, row] of present) {
    const id = characterId(key)
    const marker = markerByEndpoint.get(row.endpoint) ?? null
    represented.add(key)
    event.involvedCharacterIds.push(id)
    world.characterSnapshots.push({
      ...stamp, id: `${event.id}-${id}`, characterId: id, eventId: event.id,
      sortKey: event.sortOrder, isAlive: row.kind !== 'body',
      currentLocationMarkerId: marker?.id ?? null, currentMapLayerId: marker?.mapId ?? null, inventoryItemIds: [],
      inventoryNotes: '', statusNotes: row.status, travelModeId: null,
    })
  }
}
assert.deepEqual([...represented].sort(), [...principalCast.keys()].sort(), 'Every modeled character needs a scene')
const descriptions = {
  lionel: 'Lionel is killed near London while searching for Launcelot.',
  guenever: 'Launcelot reaches Almesbury after Guenever has died.',
  launcelot: 'Bors and his companions find Launcelot dead at the hermitage.',
}
for (const reveal of sceneStateReview.fateReveals.filter(row => row.mode !== 'witnessed')) {
  const name = principalCast.get(reveal.identity)
  world.knowledgeFacts.push({
    ...stamp, id: `morte-fact-death-${reveal.identity}`, title: `The death of ${name}`,
    description: descriptions[reveal.identity], tags: [`offstage-death:${characterId(reveal.identity)}`],
    readerLearnsAtEventId: reveal.eventId, originEventId: reveal.eventId,
  })
}

world.loreCategories.push({
  worldId, id: 'morte-lore-edition', name: 'The edition', color: '#75623e', sortOrder: 0,
})
world.lorePages.push({
  ...stamp, id: 'morte-lore-colophon', categoryId: 'morte-lore-edition',
  title: 'Text and edition',
  body: [
    'Thomas Malory’s Le Morte d’Arthur follows the two-volume Everyman’s Library edition, nos. 45 and 46, first published in 1906 by J. M. Dent and E. P. Dutton.',
    'The text uses the edition’s modernized spelling. The source witnesses are the 1935 reprint of volume I and the 1934 reprint of volume II. The historical text and its retained commentary are in the public domain in the United States.',
    'Source: https://en.wikisource.org/wiki/Le_Morte_d%27Arthur',
    'The cover, relief maps, portraits, location views, and item illustrations were generated for this reading edition with OpenAI image generation. Character portraits depict a representative age, which can differ from the age described in a particular scene. Location views depict interpretive architecture at ground level.',
    'Terrain, architecture, and marker positions interpret Malory’s settings for navigation. The maps have no measured scale.',
    'The timeline follows the order of the printed text, including passages that look back, look ahead, or return to another knight’s adventures. Day numbers are editorial reading positions. Durations and feast days stated by Malory remain in the prose.',
  ].join('\n\n'),
  tags: [], coverImageId: null, linkedEntityIds: [], visibleFromEventId: world.events[0].id,
})

const turquineReturn = 'morte-book-7-chapter-26-source-10'
assert.ok(world.characterSnapshots.some(snapshot => snapshot.eventId === turquineReturn &&
  snapshot.characterId === characterId('turquine') && snapshot.isAlive))
world.lorePages.push({
  ...stamp, id: 'morte-lore-turquine', categoryId: 'morte-lore-edition',
  title: 'Turquine at the tournament',
  body: 'Turquine appears with Carados at the tournament in Book VII, although Book VI records his death in the duel with Launcelot. The Everyman text gives both accounts and offers no explanation for the return.',
  tags: [], coverImageId: null, linkedEntityIds: [characterId('turquine')], visibleFromEventId: turquineReturn,
})

world.lorePages.push({
  ...stamp, id: 'morte-lore-first-quester', categoryId: 'morte-lore-edition',
  title: 'The knight who follows the beast',
  body: 'The narrator identifies the knight who approaches Arthur at the fountain as Pellinore. Pellinore claims that the pursuit belongs to him or his next of kin.',
  tags: [], coverImageId: null,
  linkedEntityIds: [characterId('pellinore'), characterId('questing-beast')],
  visibleFromEventId: 'morte-book-1-chapter-20-source',
})

for (const [subject, learner, eventId, note] of [
  ['guenever', 'launcelot', 'morte-book-21-chapter-11-source-3', 'Launcelot reaches Almesbury after Guenever’s death.'],
  ['launcelot', 'bors', 'morte-book-21-chapter-12-source-6', 'Bors and his companions find Launcelot dead.'],
  ['launcelot', 'ector-de-maris', 'morte-book-21-chapter-13-source', 'Bors tells Ector that his brother is dead.'],
]) {
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-death-${subject}-${learner}`,
    factId: `morte-fact-death-${subject}`, characterId: characterId(learner), eventId, note,
  })
}

for (const [key, title, description, origin, quote, listeners] of [
  ['rience-demand', 'Rience demands Arthur’s beard',
    'Rience’s messenger demands Arthur’s beard for his king’s mantle and threatens invasion if Arthur refuses.',
    'morte-book-1-chapter-26-source-2', /came for King Arthur.s beard/i, [
      ['arthur', 'morte-book-1-chapter-26-source-2', 'Hears the demand from Rience’s messenger.'],
    ]],
  ['arthur-answer-rience', 'Arthur refuses Rience’s demand',
    'Arthur refuses to send his beard and tells Rience to yield homage to him instead.',
    'morte-book-1-chapter-26-source-3', /tell thou thy king this/i, [
      ['rience-beard-demand-messenger', 'morte-book-1-chapter-26-source-3', 'Receives Arthur’s answer.'],
      ['rience', 'morte-book-1-chapter-27-source-7', 'Hears the answer when his messenger returns.'],
    ]],
]) {
  assert.match(world.sceneTexts.find(scene => scene.eventId === origin)?.text ?? '', quote)
  const factId = `morte-fact-${key}`
  world.knowledgeFacts.push({
    ...stamp, id: factId, title, description, tags: [],
    originEventId: origin, readerLearnsAtEventId: origin,
  })
  for (const [identity, eventId, note] of listeners) {
    world.knowledgeReveals.push({
      ...stamp, id: `morte-reveal-${key}-${identity}`, factId,
      characterId: characterId(identity), eventId, note,
    })
  }
}

const nacienMessageEvent = 'morte-book-13-chapter-5-source-8'
const nacienMessageFact = 'morte-fact-nacien-grail-message'
assert.match(world.sceneTexts.find(scene => scene.eventId === nacienMessageEvent)?.text ?? '',
  /Nacien, the hermit, sendeth thee word/)
world.knowledgeFacts.push({
  ...stamp, id: nacienMessageFact, title: 'Nacien’s message about the Grail',
  description: 'Nacien’s messenger tells Arthur that God will honour his house and that the Holy Grail will feed the fellowship at the Round Table.',
  tags: [], originEventId: nacienMessageEvent, readerLearnsAtEventId: nacienMessageEvent,
})
for (const identity of ['arthur', 'launcelot', 'guenever', 'galahad']) {
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-nacien-grail-message-${identity}`, factId: nacienMessageFact,
    characterId: characterId(identity), eventId: nacienMessageEvent, note: 'Hears the messenger at the riverbank.',
  })
}

const galtisantNaming = 'morte-book-9-chapter-12-source-2'
assert.match(world.sceneTexts.find(scene => scene.eventId === galtisantNaming)?.text ?? '', /Galtisant/)
world.lorePages.push({
  ...stamp, id: 'morte-lore-galtisant', categoryId: 'morte-lore-edition',
  title: 'Galtisant, the Questing Beast',
  body: 'The beast has a serpent’s head, a leopard’s body, a lion’s hindquarters and a hart’s feet. It sounds like a pack of hounds. Palomides pursues it as his quest.',
  tags: [], coverImageId: null,
  linkedEntityIds: [characterId('palamides'), characterId('questing-beast')],
  visibleFromEventId: galtisantNaming,
})

const lamorakDeathReport = 'morte-book-10-chapter-54-source-3'
const lamorakFact = 'morte-fact-death-lamorak'
world.knowledgeFacts.push({
  ...stamp, id: lamorakFact, title: 'Palamides reports Lamorak’s death',
  description: 'Palamides tells his companions that Gawaine and his brothers killed Lamorak after a tournament.',
  tags: [`offstage-death:${characterId('lamorak')}`],
  originEventId: lamorakDeathReport, readerLearnsAtEventId: lamorakDeathReport,
})
for (const identity of ['ector-de-maris', 'bleoberis', 'percivale', 'harry-fise-lake']) {
  const id = characterId(identity)
  assert.ok(world.events.find(event => event.id === lamorakDeathReport)?.involvedCharacterIds.includes(id))
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-lamorak-death-${identity}`, factId: lamorakFact,
    characterId: id, eventId: lamorakDeathReport, note: 'Hears Palamides’s account.',
  })
}

const bagdemagusTomb = 'morte-book-17-chapter-17-source-4'
const bagdemagusDeathFact = 'morte-fact-death-bagdemagus'
assert.ok(reviews.get(bagdemagusTomb)?.cast.some(row =>
  row.identity === 'bagdemagus' && row.kind === 'body'))
world.knowledgeFacts.push({
  ...stamp, id: bagdemagusDeathFact, title: 'Bagdemagus’s burial',
  description: 'Launcelot reads Bagdemagus’s tomb inscription, which names Gawaine as his killer.',
  tags: [`offstage-death:${characterId('bagdemagus')}`],
  originEventId: bagdemagusTomb, readerLearnsAtEventId: bagdemagusTomb,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-bagdemagus-death-launcelot', factId: bagdemagusDeathFact,
  characterId: characterId('launcelot'), eventId: bagdemagusTomb,
  note: 'Reads the inscription on the newly made tomb.',
})

for (const [identity, eventId, listener, source, description, evidence] of [
  ['kehydius', 'morte-book-10-chapter-86-source-13', 'tristram', 'Palomides',
    'Palomides recalls Kehydius’s death while telling Tristram of his own unrequited love.',
    /Kehidius, that died for the love/],
  ['elaine-pelles-daughter', 'morte-book-17-chapter-16-source-8', 'launcelot', 'Pelles',
    'Pelles tells Launcelot that his daughter Elaine, Galahad’s mother, has died.',
    /his fair daughter was dead/],
]) {
  assert.match(world.sceneTexts.find(scene => scene.eventId === eventId)?.text ?? '', evidence)
  const factId = `morte-fact-death-${identity}`
  world.knowledgeFacts.push({
    ...stamp, id: factId, title: `The death of ${principalCast.get(identity)}`, description,
    tags: [`offstage-death:${characterId(identity)}`],
    originEventId: eventId, readerLearnsAtEventId: eventId,
  })
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-death-${identity}-${listener}`, factId,
    characterId: characterId(listener), eventId, note: `Hears the account from ${source}.`,
  })
}

const borsBurialReport = 'morte-book-17-chapter-23-source-7'
assert.match(world.sceneTexts.find(scene => scene.eventId === borsBurialReport)?.text ?? '',
  /I buried them with mine own hands/i)
for (const [identity, eventId, witnesses, description] of [
  ['galahad', 'morte-book-17-chapter-22-source-9', ['bors', 'percivale'],
    'Galahad dies kneeling before the table in Sarras.'],
  ['percivale', 'morte-book-17-chapter-23-source-3', ['bors'],
    'Percivale dies after living as a hermit and is buried beside his sister and Galahad.'],
]) {
  assert.ok(reviews.get(eventId)?.cast.some(row => row.identity === identity && row.kind === 'body'))
  const factId = `morte-fact-death-${identity}`
  world.knowledgeFacts.push({
    ...stamp, id: factId, title: `The death of ${principalCast.get(identity)}`, description,
    tags: [], originEventId: eventId, readerLearnsAtEventId: eventId,
  })
  for (const [listeners, learnedAt, note] of [
    [witnesses, eventId, 'Is present at the death in Sarras.'],
    [['arthur', 'launcelot'], borsBurialReport, 'Hears Bors recount the burial at Camelot.'],
  ]) {
    for (const listener of listeners) {
      world.knowledgeReveals.push({
        ...stamp, id: `morte-reveal-death-${identity}-${listener}`, factId,
        characterId: characterId(listener), eventId: learnedAt, note,
      })
    }
  }
}

const motherDeathReport = 'morte-book-14-chapter-1-source-5'
const motherDeathFact = 'morte-fact-death-percivale-mother'
assert.match(world.sceneTexts.find(scene => scene.eventId === motherDeathReport)?.text ?? '',
  /your mother is dead/)
world.knowledgeFacts.push({
  ...stamp, id: motherDeathFact, title: 'The death of Percivale’s mother',
  description: 'The recluse tells Percivale that his mother died after confessing.',
  tags: [`offstage-death:${characterId('pellinore-wife-percivale-mother')}`],
  originEventId: motherDeathReport, readerLearnsAtEventId: motherDeathReport,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-percivale-mother-death', factId: motherDeathFact,
  characterId: characterId('percivale'), eventId: motherDeathReport,
  note: 'Hears the news from his aunt and prays for his mother.',
})

const brothersDeathEvent = 'morte-book-20-chapter-8-source-7'
const brothersDeathFact = 'morte-fact-deaths-gareth-and-gaheris'
assert.ok(['gareth', 'gaheris'].every(identity => reviews.get(brothersDeathEvent)?.cast.some(row =>
  row.identity === identity && row.kind === 'body')))
world.knowledgeFacts.push({
  ...stamp, id: brothersDeathFact, title: 'The deaths of Gareth and Gaheris',
  description: 'Gareth and Gaheris are killed during the rescue of Guenever.',
  tags: [], originEventId: brothersDeathEvent, readerLearnsAtEventId: brothersDeathEvent,
})
for (const [identity, eventId, quote, note] of [
  ['arthur', 'morte-book-20-chapter-9-source', /the king swooned/i, 'Hears the news after the rescue.'],
  ['gawaine', 'morte-book-20-chapter-9-source-6', /Gaheris be slain/i, 'Learns from the messenger that both brothers are dead.'],
]) {
  assert.match(world.sceneTexts.find(scene => scene.eventId === eventId)?.text ?? '', quote)
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-brothers-deaths-${identity}`, factId: brothersDeathFact,
    characterId: characterId(identity), eventId, note,
  })
}

world.knowledgeFacts.push({
  ...stamp, id: 'morte-fact-andred-claims-tristram-dead', title: 'Andred claims Tristram is dead',
  description: 'Andred spreads a false report of Tristram’s death.',
  tags: [], originEventId: 'morte-book-9-chapter-19-source',
  readerLearnsAtEventId: 'morte-book-9-chapter-19-source',
})
const tristramDeathReport = 'morte-book-19-chapter-11-source-8'
for (const [identity, title, description] of [
  ['tristram', 'The death of Tristram', 'The narrator says Mark killed Tristram while he was harping.'],
  ['isoud-fair', 'The death of Isoud', 'The narrator says Isoud died upon Tristram’s body.'],
]) {
  world.knowledgeFacts.push({
    ...stamp, id: `morte-fact-death-${identity}`, title, description,
    tags: [`offstage-death:${characterId(identity)}`],
    originEventId: tristramDeathReport, readerLearnsAtEventId: tristramDeathReport,
  })
}

world.knowledgeFacts.push({
  ...stamp, id: 'morte-fact-hellawes-narrator-report', title: 'The narrator names Hellawes',
  description: 'The narrator identifies the maiden as Hellawes, Lady of Castle Nigramous, and says she dies within a fortnight of Launcelot’s departure.',
  tags: [], originEventId: hellawesNarratorReport, readerLearnsAtEventId: hellawesNarratorReport,
})

const nerovensWarning = 'morte-book-9-chapter-5-source-11'
world.knowledgeFacts.push({
  ...stamp, id: 'morte-fact-nerovens-pendragon-warning', title: 'Nerovens warns of a prisoner at Pendragon',
  description: 'Nerovens has heard that Pendragon took a knight prisoner and that the knight was riding with a maiden.',
  tags: [], originEventId: nerovensWarning, readerLearnsAtEventId: nerovensWarning,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-nerovens-warning-launcelot', factId: 'morte-fact-nerovens-pendragon-warning',
  characterId: characterId('launcelot'), eventId: nerovensWarning,
})

const surlusePermission = 'morte-book-10-chapter-40-source-4'
const surluseCommission = 'morte-book-10-chapter-40-source-5'
world.knowledgeFacts.push({
  ...stamp, id: 'morte-fact-surluse-permission', title: 'Arthur gives leave for the Surluse tournament',
  description: 'Arthur gives Galahalt leave to hold the jousts and allows Guenever to attend under the prince’s charge. Arthur says he cannot attend.',
  tags: [], originEventId: surlusePermission, readerLearnsAtEventId: surlusePermission,
}, {
  ...stamp, id: 'morte-fact-surluse-commission', title: 'Guenever asks Launcelot to prepare her party',
  description: 'Guenever tells Launcelot to ready himself and choose suitable knights to accompany her.',
  tags: [], originEventId: surluseCommission, readerLearnsAtEventId: surluseCommission,
})
for (const identity of ['galahad-haut-prince', 'guenever']) {
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-surluse-permission-${identity}`, factId: 'morte-fact-surluse-permission',
    characterId: characterId(identity), eventId: surlusePermission,
  })
}
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-surluse-commission-launcelot', factId: 'morte-fact-surluse-commission',
  characterId: characterId('launcelot'), eventId: surluseCommission,
})

const lamorakRecognition = 'morte-book-10-chapter-44-source-12'
const lamorakRecognitionFact = 'morte-fact-surluse-lamorak-recognized'
world.knowledgeFacts.push({
  ...stamp, id: lamorakRecognitionFact, title: 'The challenger at Surluse is recognized',
  description: 'When the knights have taken off their armour, Launcelot and Guenever recognize the challenger as Lamorak.',
  tags: [], originEventId: lamorakRecognition, readerLearnsAtEventId: lamorakRecognition,
})
for (const identity of ['launcelot', 'guenever']) {
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-surluse-lamorak-${identity}`, factId: lamorakRecognitionFact,
    characterId: characterId(identity), eventId: lamorakRecognition,
  })
}

const surluseDisguise = 'morte-book-10-chapter-49-source-5'
const surluseDisguiseFact = 'morte-fact-surluse-launcelot-disguise'
world.knowledgeFacts.push({
  ...stamp, id: surluseDisguiseFact, title: 'Launcelot rides disguised at Surluse',
  description: 'Launcelot puts a maiden’s garment over his armour and has Galihodin lead him through the lists.',
  tags: [], originEventId: surluseDisguise, readerLearnsAtEventId: surluseDisguise,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-surluse-disguise-dinadan', factId: surluseDisguiseFact,
  characterId: characterId('dinadan'), eventId: 'morte-book-10-chapter-49-source-8',
  note: 'Dinadan reproaches Launcelot before the company after suspecting the trick in the lists.',
})

for (const [key, eventId, title, description] of [
  ['arthur-dream-interpreted', 'morte-book-5-chapter-4-source-3', 'The philosopher interprets Arthur’s dream',
    'The philosopher says the dragon stands for Arthur and the boar for a tyrant or giant.'],
  ['barflete-husbandman-appeal', 'morte-book-5-chapter-5-source', 'The husbandman appeals to Arthur',
    'The husbandman reports the giant’s depredations and the abduction of the Duchess of Brittany.'],
  ['duchess-death-widow-report', 'morte-book-5-chapter-5-source-5', 'The widow tells Arthur of the duchess’s death',
    'The widow at the grave tells Arthur that the Duchess of Brittany is dead and lies buried there.'],
]) {
  const factId = `morte-fact-${key}`
  world.knowledgeFacts.push({
    ...stamp, id: factId, title, description, tags: [], originEventId: eventId, readerLearnsAtEventId: eventId,
  })
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-${key}-arthur`, factId, characterId: characterId('arthur'), eventId,
  })
}

const luciusHearsSurvivor = 'morte-book-5-chapter-8-source-2'
const luciusSurvivorFact = 'morte-fact-convoy-survivor-advises-lucius'
world.knowledgeFacts.push({
  ...stamp, id: luciusSurvivorFact, title: 'A survivor urges Lucius to withdraw',
  description: 'A senator who escaped the convoy battle tells Lucius what happened and advises him to withdraw. Lucius rejects the advice.',
  tags: [], originEventId: luciusHearsSurvivor, readerLearnsAtEventId: luciusHearsSurvivor,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-convoy-survivor-lucius', factId: luciusSurvivorFact,
  characterId: characterId('lucius'), eventId: luciusHearsSurvivor,
})

const romeReceivesNews = 'morte-book-5-chapter-8-source-18'
const luciusDeathFact = 'morte-fact-lucius-death'
world.knowledgeFacts.push({
  ...stamp, id: luciusDeathFact, title: 'Lucius falls at Sessoine',
  description: 'Arthur defeats Lucius at Sessoine. The surviving senators later report the defeat to Rome.',
  tags: [], originEventId: 'morte-book-5-chapter-8-source-12', readerLearnsAtEventId: 'morte-book-5-chapter-8-source-12',
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-lucius-death-potestate', factId: luciusDeathFact,
  characterId: characterId('rome-potestate'), eventId: romeReceivesNews,
})

const evelakeIdentityFactId = 'morte-fact-evelake-named'
world.knowledgeFacts.push({
  ...stamp, id: evelakeIdentityFactId, title: 'The brother identifies King Evelake',
  description: 'A brother of the monastery tells Percivale that the wounded king is Evelake, whom Joseph converted in Sarras.',
  tags: [], originEventId: evelakeNamedByBrother, readerLearnsAtEventId: evelakeNamedByBrother,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-percivale-evelake-named', factId: evelakeIdentityFactId,
  characterId: characterId('percivale'), eventId: evelakeNamedByBrother,
})

const carlisleAmbush = 'morte-book-20-chapter-2-source-4'
const carlisleAmbushAccount = 'morte-book-20-chapter-5-source-2'
const carlisleAmbushFactId = 'morte-fact-carlisle-ambush'
world.knowledgeFacts.push({
  ...stamp, id: carlisleAmbushFactId, title: 'Agravaine and Mordred assemble an ambush',
  description: 'Agravaine, Mordred, and their followers gather at Carlisle to catch Launcelot with Guenever.',
  tags: [], originEventId: carlisleAmbush, readerLearnsAtEventId: carlisleAmbush,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-carlisle-ambush-bors', factId: carlisleAmbushFactId,
  characterId: characterId('bors'), eventId: carlisleAmbushAccount,
})

const windsorAccident = 'morte-book-18-chapter-21-source-8'
const windsorShooterSeen = 'morte-book-18-chapter-21-source-9'
const windsorApology = 'morte-book-18-chapter-22-source'
const windsorAccidentFactId = 'morte-fact-windsor-accident'
world.knowledgeFacts.push({
  ...stamp, id: windsorAccidentFactId, title: 'A hunting arrow strikes Launcelot',
  description: 'The Windsor huntress shoots at a hind and accidentally strikes the sleeping Launcelot.',
  tags: [], originEventId: windsorAccident, readerLearnsAtEventId: windsorAccident,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-windsor-accident-launcelot', factId: windsorAccidentFactId,
  characterId: characterId('launcelot'), eventId: windsorApology,
})

const borsHearsLionelReport = 'morte-book-16-chapter-10-source-7'
const borsHearsLionelCorrection = 'morte-book-16-chapter-13-source-5'
for (const [key, eventId, title, description] of [
  ['lionel-death-claim', borsHearsLionelReport, 'A traveller reports Lionel’s death',
    'The traveller tells Bors that Lionel died. Bors has only the traveller’s account at this point.'],
  ['lionel-survival-correction', borsHearsLionelCorrection, 'The abbot says Lionel is alive',
    'The abbot tells Bors that Lionel is alive and that the death report and body were a deception.'],
]) {
  const factId = `morte-fact-${key}`
  world.knowledgeFacts.push({
    ...stamp, id: factId, title, description, tags: [],
    originEventId: eventId, readerLearnsAtEventId: eventId,
  })
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-${key}-bors`, factId,
    characterId: characterId('bors'), eventId,
  })
}

const boudwinMurder = 'morte-book-10-chapter-32-source-6'
const anglidesAccount = 'morte-book-10-chapter-34-source-7'
const boudwinMurderFactId = 'morte-fact-boudwin-murder'
world.knowledgeFacts.push({
  ...stamp, id: boudwinMurderFactId, title: 'Mark kills Boudwin',
  description: 'Mark kills his brother Boudwin at dinner in Anglides’s presence.',
  tags: [], originEventId: boudwinMurder, readerLearnsAtEventId: boudwinMurder,
})
for (const [identity, eventId] of [
  ['mark', boudwinMurder], ['anglides', boudwinMurder], ['alisander-orphelin', anglidesAccount],
]) {
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-boudwin-murder-${identity}`, factId: boudwinMurderFactId,
    characterId: characterId(identity), eventId,
  })
}

const arthurImperialCoronation = 'morte-book-5-chapter-12-source-18'
const urbinoCaptured = 'morte-book-5-chapter-12-source-10'
const urbinoCapturedFactId = 'morte-fact-urbino-captured'
world.knowledgeFacts.push({
  ...stamp, id: urbinoCapturedFactId, title: 'Arthur’s force takes Urbino',
  description: 'The advance force takes the bridge and town and raises Arthur’s banner on the wall.',
  tags: [], originEventId: urbinoCaptured, readerLearnsAtEventId: urbinoCaptured,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-urbino-captured-arthur', factId: urbinoCapturedFactId,
  characterId: characterId('arthur'), eventId: 'morte-book-5-chapter-12-source-11',
})

world.knowledgeFacts.push({
  ...stamp, id: 'morte-fact-arthur-imperial-coronation', title: 'Arthur is crowned emperor at Rome',
  description: 'Arthur enters Rome at the appointed time and is crowned emperor by the pope.',
  tags: [], originEventId: arthurImperialCoronation, readerLearnsAtEventId: arthurImperialCoronation,
})

const tuscanProtection = 'morte-book-5-chapter-12-source-5'
world.knowledgeFacts.push({
  ...stamp, id: 'morte-fact-tuscan-protection', title: 'Arthur promises protection to the duchess',
  description: 'Arthur promises that his subjects will spare the duchess, her maidens, and those who belong to her household. He reserves judgment over the duke.',
  tags: [], originEventId: tuscanProtection, readerLearnsAtEventId: tuscanProtection,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-tuscan-protection-duchess', factId: 'morte-fact-tuscan-protection',
  characterId: characterId('unnamed-tuscan-city-duchess'), eventId: tuscanProtection,
})

const priamusAppealToArthur = 'morte-book-5-chapter-12-source'
const priamusAppealFact = 'morte-fact-priamus-baptism-request'
world.knowledgeFacts.push({
  ...stamp, id: priamusAppealFact, title: 'Priamus asks for baptism',
  description: 'Priamus asks Gawaine for help so that he can be christened. Gawaine agrees to help.',
  tags: [], originEventId: 'morte-book-5-chapter-10-source-5', readerLearnsAtEventId: 'morte-book-5-chapter-10-source-5',
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-priamus-appeal-gawaine', factId: priamusAppealFact,
  characterId: characterId('gawaine'), eventId: 'morte-book-5-chapter-10-source-5',
}, {
  ...stamp, id: 'morte-reveal-priamus-appeal-arthur', factId: priamusAppealFact,
  characterId: characterId('arthur'), eventId: priamusAppealToArthur,
})

const orgulousInquiry = 'morte-book-9-chapter-4-source-9'
const orgulousReport = 'morte-book-9-chapter-4-source-10'
const orgulousReportFact = 'morte-fact-orgulous-survivors-account'
world.knowledgeFacts.push({
  ...stamp, id: orgulousReportFact, title: 'The survivors describe the encounter at Castle Orgulous',
  description: 'The castle knights tell the courier that the knight escaped after killing twelve of their best knights.',
  tags: [], originEventId: orgulousInquiry, readerLearnsAtEventId: orgulousInquiry,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-orgulous-account-courier', factId: orgulousReportFact,
  characterId: characterId('maledisant-courier'), eventId: orgulousInquiry,
}, {
  ...stamp, id: 'morte-reveal-orgulous-account-maledisant', factId: orgulousReportFact,
  characterId: characterId('maledisant'), eventId: orgulousReport,
})

const pendragonNameDisclosure = 'morte-book-9-chapter-6-source-10'
const pendragonNameFact = 'morte-fact-pendragon-rescuer-named'
const disclosureSource = 'morte-book-9-chapter-7-source-2'
world.knowledgeFacts.push({
  ...stamp, id: pendragonNameFact, title: 'The rescuer named at Pendragon',
  description: 'The maiden sent by Nerovens tells the castle company that the knight who freed the prisoners was Launcelot.',
  tags: [], originEventId: pendragonNameDisclosure, readerLearnsAtEventId: pendragonNameDisclosure,
}, {
  ...stamp, id: 'morte-fact-pendragon-disclosure-source', title: 'Launcelot learns who named him',
  description: 'Maledisant tells Launcelot that the name came from a maiden sent by the knight at the bridge.',
  tags: [], originEventId: disclosureSource, readerLearnsAtEventId: disclosureSource,
})
for (const [identity, eventId] of [
  ['brian-des-isles', pendragonNameDisclosure], ['brian-des-isles-wife', pendragonNameDisclosure],
  ['maledisant', 'morte-book-9-chapter-6-source-11'], ['la-cote-male-taile', 'morte-book-9-chapter-6-source-11'],
]) {
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-pendragon-rescuer-${identity}`, factId: pendragonNameFact,
    characterId: characterId(identity), eventId,
  })
}
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-pendragon-disclosure-source-launcelot', factId: 'morte-fact-pendragon-disclosure-source',
  characterId: characterId('launcelot'), eventId: disclosureSource,
})

const breunorLionReport = 'morte-book-9-chapter-1-source-6'
const breunorLionFact = 'morte-fact-breunor-lion'
world.knowledgeFacts.push({
  ...stamp, id: breunorLionFact, title: 'The escaped lion is slain',
  description: 'The youth kills the lion that escaped its tower. The queen hears what happened after she has fled.',
  tags: [], originEventId: breunorLionReport, readerLearnsAtEventId: breunorLionReport,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-breunor-lion-guenever', factId: breunorLionFact,
  characterId: characterId('guenever'), eventId: breunorLionReport,
}, {
  ...stamp, id: 'morte-reveal-breunor-lion-arthur', factId: breunorLionFact,
  characterId: characterId('arthur'), eventId: 'morte-book-9-chapter-1-source-7',
})

const meliotTestimony = 'morte-book-6-chapter-18-source-7'
world.knowledgeFacts.push({
  ...stamp, id: 'morte-fact-meliot-testifies', title: 'Meliot recounts his rescue',
  description: 'Meliot tells Arthur how Launcelot saved his life.',
  tags: [], originEventId: meliotTestimony, readerLearnsAtEventId: meliotTestimony,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-meliot-testifies-arthur', factId: 'morte-fact-meliot-testifies',
  characterId: characterId('arthur'), eventId: meliotTestimony,
})
const mordredForgery = 'morte-book-21-chapter-1-source'
const arthurReturn = 'morte-book-21-chapter-1-source-9'
world.knowledgeFacts.push({
  ...stamp, id: 'morte-fact-mordred-forgery', title: 'Mordred’s false report',
  description: 'Mordred circulates letters falsely claiming that Arthur has been killed abroad.',
  tags: [], originEventId: mordredForgery, readerLearnsAtEventId: mordredForgery,
}, {
  ...stamp, id: 'morte-fact-arthur-returns', title: 'News of Arthur’s return',
  description: 'Mordred learns that Arthur is alive and on his way back.',
  tags: [], originEventId: arthurReturn, readerLearnsAtEventId: arthurReturn,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-arthur-return-mordred', factId: 'morte-fact-arthur-returns',
  characterId: characterId('mordred'), eventId: arthurReturn,
  note: 'News of Arthur’s approach prompts Mordred’s summons.',
})

const bragwaineRecognition = 'morte-book-9-chapter-26-source-2'
const passeBrewelRecognitionFactId = 'morte-fact-passe-brewel-recognition'
world.knowledgeFacts.push({
  ...stamp, id: passeBrewelRecognitionFactId, title: 'Bragwaine recognizes Tristram by his horse',
  description: 'The sleeper at the well is Tristram. The horse beside him is Passe-Brewel, whom Fergus kept while Tristram was in the forest.',
  tags: [], originEventId: bragwaineRecognition, readerLearnsAtEventId: bragwaineRecognition,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-passe-brewel-bragwaine', factId: passeBrewelRecognitionFactId,
  characterId: characterId('bragwaine'), eventId: bragwaineRecognition,
  note: 'Bragwaine identifies the sleeper by the familiar horse.',
})

const galardounWidowReport = 'morte-book-10-chapter-3-source-2'
const galardounReportFactId = 'morte-fact-galardoun-widow-report'
world.knowledgeFacts.push({
  ...stamp, id: galardounReportFactId, title: 'The widow’s account of Galardoun’s death',
  description: 'Galardoun’s wife says the stranger challenged him after hearing he belonged to Arthur’s court and struck him through with a spear.',
  tags: [], originEventId: galardounWidowReport, readerLearnsAtEventId: galardounWidowReport,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-galardoun-widow-report-tristram', factId: galardounReportFactId,
  characterId: characterId('tristram'), eventId: galardounWidowReport,
  note: 'Tristram hears the widow’s account and learns her husband’s name.',
})

const palomidesBaptismEvent = 'morte-book-12-chapter-14-source-8'
const palomidesBaptismFactId = 'morte-fact-palomides-baptism'
world.knowledgeFacts.push({
  ...stamp, id: palomidesBaptismFactId, title: 'Palomides is baptized',
  description: 'Palomides is christened with Tristram and Galleron as his godfathers.',
  tags: [], originEventId: palomidesBaptismEvent, readerLearnsAtEventId: palomidesBaptismEvent,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-palomides-baptism-arthur', factId: palomidesBaptismFactId,
  characterId: characterId('arthur'), eventId: 'morte-book-12-chapter-14-source-9',
  note: 'Arthur and the court are glad to learn that Palomides has been christened.',
})

const pelownesRescuerFactId = 'morte-fact-pelownes-rescuer'
const pelownesRescue = 'morte-book-10-chapter-85-source-8'
const joyousGardUnhelming = 'morte-book-10-chapter-86-source-4'
world.knowledgeFacts.push({
  ...stamp, id: pelownesRescuerFactId, title: 'The knight who frees Palomides',
  description: 'Launcelot is the knight who frees Palomides from his escort on the road to Pelownes.',
  tags: [], originEventId: pelownesRescue, readerLearnsAtEventId: pelownesRescue,
})
for (const identity of ['tristram', 'palamides']) {
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-pelownes-rescuer-${identity}`, factId: pelownesRescuerFactId,
    characterId: characterId(identity), eventId: joyousGardUnhelming,
    note: 'He recognizes Launcelot after Launcelot removes his helm at Joyous Gard.',
  })
}

const logrisRingMessage = 'morte-book-10-chapter-52-source-4'
const logrisRecognitionFactId = 'morte-fact-logris-tristram-recognition'
world.knowledgeFacts.push({
  ...stamp, id: logrisRecognitionFactId, title: 'The disguised rider at the tournament',
  description: 'The knight competing in disguise at the tournament in Logris is Tristram.',
  tags: [], originEventId: 'morte-book-10-chapter-52-source-2',
  readerLearnsAtEventId: 'morte-book-10-chapter-52-source-2',
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-logris-tristram-recognition-launcelot', factId: logrisRecognitionFactId,
  characterId: characterId('launcelot'), eventId: logrisRingMessage,
  note: 'Isoud sends a ring with word that the rider is Tristram. Launcelot declines to joust.',
})

const joyousGardNews = 'morte-book-10-chapter-52-source-7'
const joyousGardRefugeFactId = 'morte-fact-joyous-gard-refuge'
world.knowledgeFacts.push({
  ...stamp, id: joyousGardRefugeFactId, title: 'Tristram and Isoud reach Joyous Gard',
  description: 'Tristram and Isoud have escaped from Mark and found refuge with Launcelot.',
  tags: [], originEventId: 'morte-book-10-chapter-52-source-6',
  readerLearnsAtEventId: 'morte-book-10-chapter-52-source-6',
})
for (const [identity, note] of [
  ['guenever', 'Launcelot tells Guenever that Tristram and Isoud escaped from Mark.'],
  ['arthur', 'Guenever passes Launcelot’s news to Arthur.'],
]) {
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-joyous-gard-refuge-${identity}`, factId: joyousGardRefugeFactId,
    characterId: characterId(identity), eventId: joyousGardNews, note,
  })
}

const fosterDisclosure = 'morte-book-1-chapter-6-source-4'
const fosterFact = 'morte-fact-arthur-fostering'
world.knowledgeFacts.push({
  ...stamp, id: fosterFact, title: 'Arthur’s foster household',
  description: 'Ector raised Arthur in his household alongside Kay.',
  tags: [], originEventId: 'morte-book-1-chapter-3-source-7',
  readerLearnsAtEventId: 'morte-book-1-chapter-3-source-7',
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-arthur-fostering', factId: fosterFact,
  characterId: characterId('arthur'), eventId: fosterDisclosure,
  note: 'Ector tells Arthur how he was brought into the household.',
})

const pinelAct = 'morte-book-18-chapter-3-source-3'
const nimueDisclosure = 'morte-book-18-chapter-8-source'
const poisoningFactId = 'morte-fact-pinel-culprit'
world.knowledgeFacts.push({
  ...stamp, id: poisoningFactId, title: 'Pinel’s act at the dinner',
  description: 'Pinel intends to avenge Lamorak on Gawaine.',
  tags: [], originEventId: pinelAct, readerLearnsAtEventId: pinelAct,
})
for (const [identity, eventId, note] of [
  ['pinel-le-savage', pinelAct, 'Pinel acts on his own design.'],
  ['guenever', nimueDisclosure, 'Nimue publicly identifies Pinel and vindicates Guenever.'],
]) {
  const character = characterId(identity)
  assert.ok(world.events.find(event => event.id === eventId)?.involvedCharacterIds.includes(character), eventId)
  world.knowledgeReveals.push({
    ...stamp, id: `morte-reveal-pinel-culprit-${identity}`, factId: poisoningFactId,
    characterId: character, eventId, note,
  })
}

const tombInference = 'morte-book-21-chapter-6-source-3'
const arthurReturnTradition = 'morte-book-21-chapter-7-source'
const tombFactId = 'morte-fact-bedevere-tomb-inference'
world.knowledgeFacts.push({
  ...stamp, id: tombFactId, title: 'Bedevere’s belief about the tomb',
  description: 'Bedevere believes the newly buried man is Arthur after hearing the hermit’s account.',
  tags: [], originEventId: tombInference, readerLearnsAtEventId: tombInference,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-bedevere-tomb-inference', factId: tombFactId,
  characterId: characterId('bedevere'), eventId: tombInference,
  note: 'Bedevere draws this conclusion from the hermit’s account of the midnight burial.',
})
world.lorePages.push({
  ...stamp, id: 'morte-lore-nacien-bulls', categoryId: 'morte-lore-edition',
  title: 'Nacien interprets Gawaine’s dream',
  body: 'Nacien reads the herd as the fellowship of the Round Table. He names Galahad and Percivale as the two unmarked white bulls, and Bors as the white bull with a dark spot.',
  tags: [], coverImageId: null, linkedEntityIds: [characterId('nacien-grail-hermit'), characterId('gawaine')],
  visibleFromEventId: 'morte-book-16-chapter-3-source-8',
})

world.lorePages.push({
  ...stamp, id: 'morte-lore-damas-ontzlake-report', categoryId: 'morte-lore-edition',
  title: 'The dispute at Damas’s castle',
  body: 'The prisoners tell Arthur that Damas withholds land from his younger brother, Ontzlake. They say Damas is trying to find a champion to fight for his claim.',
  tags: [], coverImageId: null, linkedEntityIds: [],
  visibleFromEventId: 'morte-book-4-chapter-7-source',
})

world.lorePages.push({
  ...stamp, id: 'morte-lore-corbin-inscription', categoryId: 'morte-lore-edition',
  title: 'The inscription at Corbin',
  body: 'The golden letters foretell that a leopard of royal blood will kill the serpent and father a lion in a foreign country. The lion, the inscription says, will surpass every other knight.',
  tags: [], coverImageId: null,
  linkedEntityIds: [characterId('launcelot')],
  visibleFromEventId: 'morte-book-11-chapter-1-source-8',
})

world.lorePages.push({
  ...stamp, id: 'morte-lore-arthur-tomb', categoryId: 'morte-lore-edition',
  title: 'Arthur’s departure and the tomb',
  body: 'Arthur speaks aboard the barge before Bedevere loses sight of it. At the hermitage, Bedevere hears of an unidentified man buried at midnight and concludes that it was Arthur. The narrator leaves the identification uncertain and preserves a tradition of Arthur’s return.',
  tags: [], coverImageId: null,
  linkedEntityIds: [characterId('arthur'), characterId('bedevere'), 'morte-item-hermitage-tomb'],
  visibleFromEventId: arthurReturnTradition,
})

world.lorePages.push({
  ...stamp, id: 'morte-lore-final-knights', categoryId: 'morte-lore-edition',
  title: 'The knights’ last journey',
  body: 'Some English books say the knights stayed in England. Malory prefers the French account, in which Bors, Ector de Maris, Blamore, and Bleoberis go to the Holy Land and die there on a Good Friday. The account gives no year.',
  tags: [], coverImageId: null,
  linkedEntityIds: ['bors', 'ector-de-maris', 'blamore', 'bleoberis'].map(characterId),
  visibleFromEventId: 'morte-book-21-chapter-13-source-8',
})

world.lorePages.push({
  ...stamp, id: 'morte-lore-urre-roster-conflicts', categoryId: 'morte-lore-edition',
  title: 'Names in Urre’s roster',
  body: 'The roster names Uwaine les Avoutres and Colgrevance after the text has recorded their deaths. It also lists Constantine twice, once as Carados’s son and once as Cador’s. These discrepancies remain in the text.',
  tags: [], coverImageId: null, linkedEntityIds: [],
  visibleFromEventId: 'morte-book-19-chapter-11-source-9',
})

const marrokHistoryEvent = 'morte-book-19-chapter-11-source-9'
assert.match(world.sceneTexts.find(scene => scene.eventId === marrokHistoryEvent)?.text ?? '',
  /she made him seven year a were wolf/)
world.lorePages.push({
  ...stamp, id: 'morte-lore-marrok', categoryId: 'morte-lore-edition',
  title: 'Marrok’s seven years as a werewolf',
  body: 'In the roster of knights who examine Urre, the narrator recalls how Marrok’s wife made him live as a werewolf for seven years.',
  tags: [], coverImageId: null, linkedEntityIds: [characterId('marrok')],
  visibleFromEventId: marrokHistoryEvent,
})

for (const [key, name, visibleFromEventId, identity, body] of [
  ['lamorak-candlemas', 'Lamorak at Candlemas', 'morte-book-18-chapter-23-source-12', 'lamorak',
    'The tournament list names Lamorak, although Palamides reported his death in Book X.'],
  ['colgrevance-ambush', 'Colgrevance in the ambush', 'morte-book-20-chapter-4-source-3', 'colgrevaunce-gore',
    'At the chamber door, the narrator calls this knight Colgrevance of Gore. The Book I roster names Colgrevaunce de Gorre. Book XVI records the death of a knight named Colgrevance without the territorial name. The reading edition keeps their two accounts on separate character records.'],
  ['bagdemagus-benwick', 'Bagdemagus at Benwick', 'morte-book-20-chapter-19-source-5', 'bagdemagus',
    'The council at Benwick gives Bagdemagus a speaking part, although Book XVII records his burial.'],
]) {
  assert.ok(world.events.some(event => event.id === visibleFromEventId), visibleFromEventId)
  world.lorePages.push({
    ...stamp, id: `morte-lore-${key}`, categoryId: 'morte-lore-edition', title: name,
    body, tags: [], coverImageId: null, linkedEntityIds: [characterId(identity)], visibleFromEventId,
  })
}

const mordredParentageEvent = 'morte-book-1-chapter-19-source-3'
assert.match(world.sceneTexts.find(scene => scene.eventId === mordredParentageEvent).text,
  /he begat upon her Mordred/)
world.knowledgeFacts.push({
  ...stamp, id: 'morte-fact-mordred-parentage', title: 'Mordred’s parentage',
  description: 'Arthur and the queen of Orkney are Mordred’s parents.',
  tags: [], originEventId: mordredParentageEvent, readerLearnsAtEventId: mordredParentageEvent,
})

const colombeArrival = 'morte-book-2-chapter-6-source'
assert.match(world.sceneTexts.find(scene => scene.eventId === colombeArrival).text, /WAS LOVE TO LANCEOR/)
world.knowledgeFacts.push({
  ...stamp, id: 'morte-fact-lanceor-colombe', title: 'Lanceor and the damsel',
  description: 'The chapter identifies the approaching damsel as Lanceor’s beloved.',
  tags: [], originEventId: colombeArrival, readerLearnsAtEventId: colombeArrival,
})

const relationships = [
  ['gawaine-chestelaine', 'gawaine', 'chestelaine-gawaine-ward', 'morte-book-5-chapter-11-source-10',
    'Guardian and ward', 'The narrator names Chestelaine as Gawaine’s ward when reporting his death.',
    'positive', 'a child and ward of Sir Gawaine'],
  ['liones-laurel', 'liones', 'laurel', 'morte-book-7-chapter-35-source-2',
    'Aunt and niece', 'The narrator introduces Dame Laurel as Liones’s niece at the wedding.',
    'neutral', 'to wed Dame Liones’ niece'],
  ['uwaine-ider-campaign', 'uwaine-roman-war-pledger', 'ider-roman-war-pledger', 'morte-book-5-chapter-2-source-2',
    'Father and son', 'The Roman campaign’s council names Ider as the son of the Uwaine who pledges troops alongside him.',
    'neutral', 'Sir Uwaine, Sir Ider his son'],
  ['gerine-marriage', 'gerine-le-grose', 'alisander-malgrin-castle-maiden', 'morte-book-10-chapter-37-source-5',
    'Husband and wife', 'At the maiden’s request, Alisander arranges her marriage to Gerine, who has long loved her.',
    'positive', 'he made them handfast'],
  ...['lamorak', 'palamides', 'dinadan'].map(guest => [
    `galahalt-hosts-${guest}`, 'galahalt-mountain-castle-host', guest, 'morte-book-10-chapter-20-source-3',
    'Host and guest', 'Galahalt welcomes the travelling knights at his mountain castle.', 'positive',
    'a knight that hight Galahalt',
  ]),
  ['pedivere-marriage', 'pedivere', 'pedivere-wife', 'morte-book-6-chapter-17-source-2',
    'Husband and wife', 'The pursuing knight identifies the woman as his wife.', 'negative'],
  ['lucius-gainus', 'lucius', 'gainus', 'morte-book-5-chapter-6-source-5',
    'Cousins', 'The narrator identifies Gainus as Lucius’s cousin during the Roman audience.',
    'neutral', 'a knight named Sir Gainus, nigh cousin to the emperor'],
  ['nentres-elaine-garlot', 'nentres', 'elaine-garlot', 'morte-book-1-chapter-2-source-13',
    'Marriage', 'King Nentres marries Elaine at Uther’s request.',
    'neutral', 'King Nentres of the land of Garlot wedded Elaine'],
  ['arthur-bohart', 'arthur', 'bohart-cure-hardy', 'morte-book-19-chapter-11-source-9',
    'Father and son', 'The narrator identifies Bohart as Arthur’s son in the roster at Urre’s healing.',
    'neutral', 'Sir Bohart le Cure Hardy that was King Arthur’s son'],
  ['morgan-uwaine', 'morgan', 'uwaine-morgan-son', 'morte-book-4-chapter-13-source-7',
    'Mother and son', 'Morgan calls Uwaine her son as she asks him to keep what he saw secret.', 'complex'],
  ['uriens-uwaine', 'uriens', 'uwaine-morgan-son', 'morte-book-4-chapter-16-source-5',
    'Father and son', 'Arthur calls Uwaine Uriens’s son when he orders him to leave court.',
    'neutral', 'but as for your son, Sir Uwaine, I hold him suspect'],
  ['gawaine-grail-uwaine', 'gawaine', 'uwaine-les-avoutres-grail-return-role', 'morte-book-16-chapter-2-source-12',
    'Sworn brothers', 'The wounded knight names himself and reminds Gawaine of their sworn brotherhood.', 'complex'],
  ['arthur-lionors', 'arthur', 'lionors', 'morte-book-1-chapter-17-source-17',
    'Mutual affection', 'The narrator says Arthur and Lionors are drawn to one another.', 'positive'],
  ['bors-pedivere-straight-marches', 'bors', 'pedivere-straight-marches', 'morte-book-11-chapter-5-source-2',
    'Oath to appear at court', 'After yielding, Pedivere swears to present himself at Arthur’s court at Whitsunday.',
    'complex'],
  ['idrus-berel', 'idrus-roman-rescuer', 'berel', 'morte-book-5-chapter-6-source-13',
    'Rescuer and fellow knight', 'Idrus frees Berel from the Roman escort.', 'positive',
    'Sir Idrus in likewise rescued Sir Berel'],
  ['floris-floridas', 'floris-roman-outrider', 'floridas', 'morte-book-5-chapter-12-source-8',
    'Advance commanders', 'Arthur sends Floris and Floridas ahead with five hundred men.', 'neutral'],
  ['guenever-guy-camiliard', 'guenever', 'guy-camiliard', 'morte-book-10-chapter-36-source-4',
    'Cousins', 'The narrator identifies Guy of Camiliard as Guenever’s cousin when he comes to Morgan’s pavilion.',
    'neutral', 'were of Camiliard, cousins unto Queen Guenever, and that one hight Guy'],
  ['guenever-garaunt-camiliard', 'guenever', 'garaunt-camiliard', 'morte-book-10-chapter-36-source-4',
    'Cousins', 'The narrator identifies Garaunt of Camiliard as Guenever’s cousin when he comes to Morgan’s pavilion.',
    'neutral', 'cousins unto Queen Guenever, and that one hight Guy, and that other hight Garaunt'],
  ['bleise-merlin', 'bleise', 'merlin', 'morte-book-1-chapter-17-source-11',
    'Master and pupil', 'Merlin visits his master Bleise and recounts the battle and the knights who took part.',
    'positive', 'he departed and came to his master'],
  ['ban-elaine', 'ban', 'elaine-ban-wife', 'morte-book-4-chapter-1-source-7',
    'Marriage', 'Merlin speaks with Elaine, identified here as King Ban’s wife.',
    'neutral', 'King Ban’s wife, a fair lady and a good, and her name was Elaine'],
  ['arnold-gauter-cornwall', 'arnold-cornwall', 'gauter-cornwall', 'morte-book-7-chapter-26-source-10',
    'Brothers', 'Arnold and Gauter join the tournament gathering as brothers from Cornwall.',
    'neutral', 'Sir Arnold and Sir Gauter, two brethren, good knights of Cornwall'],
  ['tristram-andret', 'tristram', 'andred-tristram-cousin', 'morte-book-8-chapter-15-source-8',
    'Cousins', 'Tristram meets his cousin Andret and asks what news he brings.',
    'neutral', 'he met with Sir Andret his cousin'],
  ['mark-argius', 'mark', 'argius-mark-kinsman', 'morte-book-10-chapter-28-source-6',
    'Kinsmen', 'Argius leads the third Cornish division and is identified as Mark’s kinsman.',
    'neutral', 'Sir Argius led the third part; and he was of the blood of King Mark'],
  ['darras-daname', 'darras', 'daname-darras-nephew', 'morte-book-9-chapter-36-source-2',
    'Uncle and nephew', 'Daname is identified as Darras’s nephew when he refuses Dinadan lodging.',
    'neutral', 'Sir Daname, that was nephew to Sir Darras'],
  ['rience-nero', 'rience', 'nero', 'morte-book-2-chapter-9-source-12',
    'Brothers', 'Merlin warns Arthur that the host of Rience’s brother Nero is approaching.',
    'neutral', 'the host of Nero, King Rience’s brother'],
  ['edward-sadok-orkney', 'edward-orkney', 'sadok-orkney-edward-brother', 'morte-book-10-chapter-68-source-5',
    'Brothers', 'Edward and Sadok ask Arthur to let them open the jousts.', 'positive'],
  ['pellounes-persides-bloise', 'pellounes-persides-father', 'persides-bloise', 'morte-book-9-chapter-26-source-6',
    'Father and son', 'Pellounes tells Tristram he has not seen his son Persides for two years.',
    'positive', 'in two years he had not seen his son, Sir Persides'],
  ['patrise-mador', 'patrise', 'mador-de-la-porte', 'morte-book-18-chapter-3-source-4',
    'Cousins', 'The narrator identifies Patrise as Mador’s cousin at Guenever’s dinner.',
    'neutral', 'a good knight named Patrise, cousin unto Sir Mador de la Porte'],
  ['igraine-duke-tintagil', 'igraine', 'duke-tintagil', 'morte-book-1-chapter-1-source-2',
    'Marriage', 'The Duke of Tintagil and his wife Igraine come together to Uther’s court.', 'neutral'],
  ['arthur-lake-bargain', 'arthur', 'sword-lady-of-lake', 'morte-book-1-chapter-25-source-6',
    'Bargain at the lake', 'The Lady offers Arthur the sword in exchange for a future gift.', 'positive'],
  ['uwaine-lady-of-rock', 'uwaine-morgan-son', 'lady-of-rock', 'morte-book-4-chapter-26-source-4',
    'Lady and champion', 'Uwaine offers to help the Lady of the Rock recover her lands.', 'positive'],
  ['meliodas-elizabeth', 'meliodas', 'elizabeth-tristram-mother', 'morte-book-8-chapter-1-source',
    'Marriage', 'Meliodas of Liones marries Elizabeth, the sister of King Mark.', 'positive'],
  ['elizabeth-tristram', 'elizabeth-tristram-mother', 'tristram', 'morte-book-8-chapter-1-source-6',
    'Mother and son', 'Elizabeth asks to see her newborn son and gives him his name.', 'positive'],
  ['meliodas-tristram', 'meliodas', 'tristram', 'morte-book-8-chapter-2-source-2',
    'Father and son', 'Meliodas has his son christened and named as Elizabeth requested.',
    'positive', 'he let christen his child as his wife had commanded'],
  ['meliodas-second-marriage', 'meliodas', 'tristram-stepmother', 'morte-book-8-chapter-2-source-3',
    'Marriage', 'After seven years without a wife, Meliodas marries Howell’s daughter of Brittany.', 'neutral'],
  ['howell-liones-queen', 'howell-brittany', 'tristram-stepmother', 'morte-book-8-chapter-2-source-3',
    'Father and daughter', 'The narrator names King Howell as the queen’s father when she marries Meliodas.',
    'neutral', 'King Howell’s daughter of Brittany'],
  ['tristram-stepmother', 'tristram', 'tristram-stepmother', 'morte-book-8-chapter-2-source-3',
    'Stepmother and stepson', 'Meliodas’s new wife wants her own children to inherit Liones and plots against Tristram.', 'negative'],
  ['pelles-eliazar', 'pelles', 'eliazar-pelles-son', 'morte-book-17-chapter-19-source-5',
    'Father and son', 'Eliazar, identified as Pelles’s son, brings the broken sword before the questers.',
    'neutral', 'Eliazar, King Pelles’ son'],
  ['launcelot-guenever', 'launcelot', 'guenever', 'morte-book-6-chapter-1-source-2',
    'Mutual affection', 'The narrator describes Guenever favouring Launcelot above other knights and Launcelot loving her above other ladies.', 'positive',
    'Queen Guenever had him in great favour above all other knights'],
  ['gareth-liones', 'gareth', 'liones', 'morte-book-7-chapter-35-source-2',
    'Marriage', 'Gareth and Liones are married with great solemnity on Michaelmas Day.', 'positive'],
  ['gaheris-linet', 'gaheris', 'linet', 'morte-book-7-chapter-35-source-2',
    'Marriage', 'Arthur arranges the marriage of Gaheris and Linet, the Damosel Savage.', 'neutral'],
  ['agravaine-laurel', 'agravaine', 'laurel', 'morte-book-7-chapter-35-source-2',
    'Marriage', 'Arthur arranges the marriage of Agravaine and Laurel, the niece of Liones.', 'neutral'],
  ['launcelot-kay', 'launcelot', 'kay', 'morte-book-6-chapter-11-source-17',
    'Rescuer and companion', 'Kay recognizes Launcelot in the light and thanks him for saving his life twice. Launcelot welcomes his fellow and offers him rest.', 'positive'],
  ['launcelot-belleus', 'launcelot', 'belleus', 'morte-book-6-chapter-5-source-3',
    'Opponents', 'A mistaken encounter in the tent leads to a fight in the hollow, where Launcelot wounds the pavilion’s owner.', 'negative'],
  ['launcelot-lionel', 'launcelot', 'lionel', 'morte-book-6-chapter-1-source-3',
    'Kinsmen', 'Launcelot asks Lionel to accompany him in search of adventures.', 'positive',
    'he bade his nephew, Sir Lionel'],
  ['launcelot-ector', 'launcelot', 'ector-de-maris', 'morte-book-11-chapter-13-source-7',
    'Brothers', 'Ector names Launcelot as his brother when he identifies himself to Percivale.', 'neutral',
    'Sir Ector de Maris, brother unto the good knight, Sir Launcelot du Lake'],
  ['balin-balan', 'balin', 'balan', 'morte-book-2-chapter-6-source-7',
    'Brothers', 'Balin recognizes his brother Balan by his arms as he approaches from the forest.', 'positive'],
  ['pellam-garlon', 'pellam', 'garlon', 'morte-book-2-chapter-15-source',
    'Brothers', 'Pellam calls the slain Garlon his brother and claims the right to face Balin himself.',
    'neutral', 'Knight, hast thou slain my brother?'],
  ['pellam-balin', 'pellam', 'balin', 'morte-book-2-chapter-15-source',
    'Enemies at the feast', 'Pellam challenges Balin for killing Garlon.', 'negative'],
  ['manassen-accolon', 'manassen', 'accolon', 'morte-book-4-chapter-15-source-5',
    'Cousins', 'The captive identifies himself as Manassen, a cousin of Accolon of Gaul.',
    'neutral', 'cousin unto Accolon of Gaul'],
  ['sorlouse-brian-forest', 'sorlouse-forest', 'brian-forest', 'morte-book-3-chapter-6-source-2',
    'Brothers', 'The two knights tell Gawaine that they are brothers.', 'complex',
    'we two be two brethren born and begotten of one man and of one woman'],
  ['percivale-sister-kinship', 'percivale', 'percivale-sister', 'morte-book-17-chapter-2-source-12',
    'Brother and sister', 'The gentlewoman tells Percivale that she is his sister.', 'positive'],
  ['pellinore-percivale-sister', 'pellinore', 'percivale-sister', 'morte-book-17-chapter-2-source-12',
    'Father and daughter', 'The gentlewoman identifies King Pellinore as her father.',
    'neutral', 'which am daughter of King Pellinore'],
  ['tor-pavilion-companion', 'tor', 'tor-pavilion-dwarf', 'morte-book-3-chapter-9-source-10',
    'Travelling companions', 'The dwarf asks to serve Tor. Tor invites him to take a horse and ride with him.', 'positive'],
  ['aries-tor', 'aries', 'tor', 'morte-book-3-chapter-3-source-2',
    'Father and son', 'Aries presents the young man as his son and asks Arthur to knight him.', 'positive'],
  ['pellinore-tor', 'pellinore', 'tor', 'morte-book-3-chapter-3-source-10',
    'Father and son', 'Merlin identifies King Pellinore as Tor’s father.', 'neutral',
    'for King Pellinore is his father'],
  ['tor-mother-tor', 'tor-mother', 'tor', 'morte-book-3-chapter-3-source-12',
    'Mother and son', 'Tor’s mother tells Arthur and Merlin about his conception.',
    'neutral', 'at that time he begat my son Tor'],
  ['bernard-astolat-lavaine', 'bernard-astolat', 'lavaine', 'morte-book-18-chapter-18-source-10',
    'Father and son', 'Elaine brings her family together before Launcelot departs.', 'neutral'],
  ['bernard-astolat-tirre-astolat', 'bernard-astolat', 'tirre-astolat', 'morte-book-18-chapter-18-source-10',
    'Father and son', 'Elaine brings her family together before Launcelot departs.', 'neutral'],
  ['bernard-astolat-elaine-astolat', 'bernard-astolat', 'elaine-astolat', 'morte-book-18-chapter-18-source-10',
    'Father and daughter', 'Elaine brings her family together before Launcelot departs.', 'neutral'],
  ['lavaine-tirre-astolat', 'lavaine', 'tirre-astolat', 'morte-book-18-chapter-18-source-10',
    'Brothers', 'Elaine brings her family together before Launcelot departs.', 'neutral'],
  ['lavaine-elaine-astolat', 'lavaine', 'elaine-astolat', 'morte-book-18-chapter-18-source-10',
    'Brother and sister', 'Elaine brings her family together before Launcelot departs.', 'neutral'],
  ['tirre-astolat-elaine-astolat', 'tirre-astolat', 'elaine-astolat', 'morte-book-18-chapter-18-source-10',
    'Brother and sister', 'Elaine brings her family together before Launcelot departs.', 'neutral'],
  ['urre-felelolie', 'urre-hungary', 'felelolie', 'morte-book-19-chapter-10-source-4',
    'Brother and sister', 'Felelolie accompanies her brother Urre on the journey to find a knight who can ease his wounds.', 'positive'],
  ['lavaine-felelolie', 'lavaine', 'felelolie', 'morte-book-19-chapter-13-source-3',
    'Marriage', 'Lavaine and Felelolie are married with great joy.', 'positive'],
  ['igraine-arthur', 'igraine', 'arthur', 'morte-book-1-chapter-21-source-4',
    'Mother and son', 'Merlin introduces Igraine to Arthur as his mother, and they embrace.', 'positive'],
  ['arthur-morgan', 'arthur', 'morgan', 'morte-book-2-chapter-11-source-8',
    'Half-siblings', 'Arthur entrusts the scabbard of Excalibur to his sister Morgan.', 'complex'],
  ['arthur-margawse', 'arthur', 'margawse', mordredParentageEvent,
    'Half-siblings', 'The narrator identifies Arthur and the queen of Orkney as children of Igraine.', 'complex'],
  ['gawaine-gaheris', 'gawaine', 'gaheris', 'morte-book-1-chapter-19-source-2',
    'Brothers', 'The queen of Orkney comes to Arthur’s court with her four sons.', 'neutral'],
  ['gawaine-agravaine', 'gawaine', 'agravaine', 'morte-book-1-chapter-19-source-2',
    'Brothers', 'The queen of Orkney comes to Arthur’s court with her four sons.', 'neutral'],
  ['gawaine-gareth', 'gawaine', 'gareth', 'morte-book-1-chapter-19-source-2',
    'Brothers', 'The queen of Orkney comes to Arthur’s court with her four sons.', 'neutral'],
  ['gawaine-gingalin', 'gawaine', 'gingalin', 'morte-book-9-chapter-17-source-2',
    'Father and son', 'The narrator identifies Gingalin as Gawaine’s son when Gingalin meets Tristram at the gate.',
    'neutral', 'Gingalin, Sir Gawaine’s son'],
  ['gawaine-florence', 'gawaine', 'florence-gawaine-son', 'morte-book-19-chapter-11-source-3',
    'Father and son', 'Florence enters with Gawaine and is named among his sons.',
    'neutral', 'with his three sons, Sir Gingalin, Sir Florence, and Sir Lovel'],
  ['gawaine-lovel', 'gawaine', 'lovel-gawaine-son', 'morte-book-19-chapter-11-source-3',
    'Father and son', 'Lovel enters with Gawaine and is named among his sons.',
    'neutral', 'with his three sons, Sir Gingalin, Sir Florence, and Sir Lovel'],
  ['florence-lovel', 'florence-gawaine-son', 'lovel-gawaine-son', 'morte-book-19-chapter-11-source-3',
    'Brothers', 'The narrator identifies Florence and Lovel as sons of Gawaine and Brandiles’s sister.',
    'neutral', 'Sir Florence, and Sir Lovel, these two were begotten upon Sir Brandiles’ sister'],
  ['launcelot-menaduke', 'launcelot', 'menaduke', 'morte-book-19-chapter-11-source-3',
    'Kinsmen', 'Menaduke is named among Launcelot’s kin as they try to heal Urre.',
    'neutral', 'Sir Menaduke, Sir Villiars the Valiant, Sir Hebes le Renoumes. All these were of Sir Launcelot’s kin'],
  ['margawse-gawaine', 'margawse', 'gawaine', 'morte-book-1-chapter-19-source-2',
    'Mother and son', 'The queen of Orkney comes to Arthur’s court with her four sons.', 'neutral'],
  ['gaheris-agravaine', 'gaheris', 'agravaine', 'morte-book-1-chapter-19-source-2',
    'Brothers', 'The queen of Orkney comes to Arthur’s court with her four sons.', 'neutral'],
  ['gaheris-gareth', 'gaheris', 'gareth', 'morte-book-1-chapter-19-source-2',
    'Brothers', 'The queen of Orkney comes to Arthur’s court with her four sons.', 'neutral'],
  ['margawse-gaheris', 'margawse', 'gaheris', 'morte-book-1-chapter-19-source-2',
    'Mother and son', 'The queen of Orkney comes to Arthur’s court with her four sons.', 'neutral'],
  ['agravaine-gareth', 'agravaine', 'gareth', 'morte-book-1-chapter-19-source-2',
    'Brothers', 'The queen of Orkney comes to Arthur’s court with her four sons.', 'neutral'],
  ['margawse-agravaine', 'margawse', 'agravaine', 'morte-book-1-chapter-19-source-2',
    'Mother and son', 'The queen of Orkney comes to Arthur’s court with her four sons.', 'neutral'],
  ['margawse-gareth', 'margawse', 'gareth', 'morte-book-1-chapter-19-source-2',
    'Mother and son', 'The queen of Orkney comes to Arthur’s court with her four sons.', 'neutral'],
  ['ector-arthur', 'ector-foster', 'arthur', 'morte-book-1-chapter-6-source-4',
    'Foster father and son', 'Ector tells Arthur how he was raised in his household.', 'positive'],
  ['arthur-kay', 'arthur', 'kay', 'morte-book-1-chapter-6-source-4',
    'Foster brothers', 'Arthur learns how he and Kay came to be raised together.', 'positive'],
  ['elaine-galahad', 'elaine-pelles-daughter', 'galahad', 'morte-book-11-chapter-3-source-9',
    'Mother and son', 'Elaine gives birth to Galahad.', 'positive'],
  ['launcelot-galahad', 'launcelot', 'galahad', 'morte-book-13-chapter-4-source-7',
    'Father and son', 'Launcelot watches with joy as Galahad takes the Siege Perilous.', 'positive'],

  ['breunor-beauvivante', 'la-cote-male-taile', 'maledisant', 'morte-book-9-chapter-7-source-4',
    'Quest companions', 'Maledisant explains her concern for Breunor as they travel on the quest.', 'complex'],
  ['pelleas-gawaine', 'pelleas', 'gawaine', 'morte-book-4-chapter-21-source-5',
    'Pledge of help', 'Gawaine pledges on his faith to do what he can to win Ettard’s love for Pelleas.', 'positive'],
  ['pelleas-nimue', 'pelleas', 'nimue', 'morte-book-4-chapter-22-source-24',
    'Nimue intervenes', 'Nimue casts a spell that puts Pelleas to sleep.', 'complex'],
  ['uwaine-arroy-guide', 'uwaine-morgan-son', 'arroy-guide-sixty', 'morte-book-4-chapter-19-source',
    'Quest companions', 'Uwaine chooses the eldest guide for her experience.', 'positive'],
  ['marhaus-arroy-guide', 'marhaus', 'arroy-guide-thirty', 'morte-book-4-chapter-19-source',
    'Quest companions', 'Marhaus chooses the thirty-year-old guide for his journey.', 'positive'],
  ['gawaine-arroy-guide', 'gawaine', 'arroy-guide-fifteen', 'morte-book-4-chapter-19-source',
    'Quest companions', 'Gawaine takes the youngest guide as his travelling companion.', 'positive'],
  ['tristram-dinas', 'tristram', 'dinas-seneschal', 'morte-book-9-chapter-16-source-2',
    'Trusted friends', 'After landing, Tristram goes to Dinas, whom the narrator calls his trusted friend.',
    'positive', 'a trusty friend of Sir Tristram’s'],
  ['launcelot-palamides', 'launcelot', 'palamides', 'morte-book-10-chapter-85-source-8',
    'Rescuer and freed captive', 'Launcelot unbinds Palomides and sets him on the best horse he finds after defeating the escort.',
    'positive'],
  ['bagdemagus-daughter', 'bagdemagus', 'chariot-supper-helping-maiden', 'morte-book-6-chapter-4-source-3',
    'Father and daughter', 'The maiden tells Launcelot that King Bagdemagus is her father.',
    'neutral', 'my father is King Bagdemagus'],
  ['launcelot-bagdemagus-daughter', 'launcelot', 'chariot-supper-helping-maiden', 'morte-book-6-chapter-4-source-3',
    'Pledge of service', 'Launcelot promises to give the maiden and her father his service at the tournament.',
    'positive'],
  ['tristram-palamides', 'tristram', 'palamides', 'morte-book-10-chapter-86-source-13',
    'Rivals', 'Palomides openly tells Tristram that he loves Isoud above all other ladies.', 'complex'],
  ['galleron-palamides', 'galleron-galway', 'palamides', palomidesBaptismEvent,
    'Godfather and godson', 'Galleron joins Tristram as a godfather at Palomides’s baptism.', 'positive'],
  ['mark-dinas', 'mark', 'dinas-seneschal', 'morte-book-8-chapter-8-source-4',
    'King and seneschal', 'Dinas, named as the seneschal, helps Mark bring the wounded Tristram into the castle.',
    'neutral', 'Sir Dinas, the seneschal'],
  ['mark-sadok', 'mark', 'sadok', 'morte-book-10-chapter-33-source',
    'King and knight', 'Mark orders Sadok to ride after Anglides under threat of death.', 'complex'],
  ['sadok-dinas', 'sadok', 'dinas-seneschal', 'morte-book-10-chapter-50-source-13',
    'Allies against Mark', 'Sadok reports the treason, and Dinas repudiates Mark and helps muster the country.', 'positive'],
  ['pinel-lamorak', 'pinel-le-savage', 'lamorak', 'morte-book-18-chapter-3-source',
    'Cousins', 'The narrator identifies Pinel as Lamorak’s cousin among the knights invited to Guenever’s dinner.',
    'neutral', 'was cousin to Sir Lamorak de Galis'],

  ['morgan-uriens', 'morgan', 'uriens', 'morte-book-1-chapter-2-source-15',
    'Marriage', 'Morgan marries King Uriens.', 'neutral'],
  ['arthur-guenever', 'arthur', 'guenever', 'morte-book-3-chapter-5-source',
    'Marriage', 'Arthur and Guenever are married at Saint Stephen’s.', 'positive'],
  ['mark-isoud', 'mark', 'isoud-fair', 'morte-book-8-chapter-29-source',
    'Marriage', 'Mark and Isoud celebrate their wedding in Cornwall.', 'complex'],
  ['irish-queen-marhaus', 'anguish-queen', 'marhaus', 'morte-book-8-chapter-8-source-2',
    'Sister and brother', 'The Queen of Ireland keeps the piece of sword taken from her brother’s wound.',
    'neutral', 'that piece of the sword the queen, his sister, kept it'],
  ['irish-queen-isoud', 'anguish-queen', 'isoud-fair', 'morte-book-8-chapter-11-source',
    'Mother and daughter', 'The queen and her daughter Isoud prepare a bath for the guest they know as Tramtrist.',
    'positive', 'the queen and Isoud, her daughter'],
  ['bliant-selivant', 'bliant', 'selivant', 'morte-book-12-chapter-1-source-11',
    'Brothers', 'Bliant sends the dwarf to ask his brother Selivant for a horse litter.',
    'positive', 'unto my brother Sir Selivant'],
  ['breuse-bertelot', 'breuse-saunce-pite', 'bertelot-breuse-brother', 'morte-book-12-chapter-2-source-5',
    'Brothers', 'The narrator identifies Bertelot as Breuse’s brother when they attack Bliant.',
    'neutral', 'Breuse Saunce Pité, and his brother, Sir Bertelot'],
  ['percivale-recluse-aunt', 'percivale', 'forest-galahad-knowing-recluse', 'morte-book-14-chapter-1-source-2',
    'Aunt and nephew', 'The recluse welcomes Percivale after she recognizes him as her nephew.',
    'positive', 'for she was his aunt'],
  ['morgan-la-beale-regard-heiress', 'morgan', 'la-beale-regard-heiress', 'morte-book-10-chapter-37-source-9',
    'Cousins', 'The narrator identifies the heiress as Morgan’s cousin when she enters La Beale Regard.',
    'neutral', 'she was cousin to Morgan le Fay'],
  ['earl-pase-la-beale-regard-heiress', 'earl-pase', 'la-beale-regard-heiress', 'morte-book-10-chapter-37-source-9',
    'Kinsfolk', 'The narrator identifies the heiress as kin to the Earl of Pase.',
    'neutral', 'there came a damosel that was cousin to the Earl of Pase'],
  ['tristram-isoud', 'tristram', 'isoud-fair', 'morte-book-8-chapter-9-source',
    'Patient and healer', 'Isoud heals the poisoned wound of the knight she knows as Tramtrist.', 'positive'],
  ['tristram-isoud-white-hands', 'tristram', 'isoud-white-hands', 'morte-book-8-chapter-35-source-10',
    'Patient and healer', 'Tristram asks for help from Howel’s daughter, who heals him in Brittany.', 'positive',
    'I am come into this country to have help of your daughter'],
  ['howell-isoud-white-hands', 'howell-brittany', 'isoud-white-hands', 'morte-book-8-chapter-35-source-10',
    'Father and daughter', 'Tristram calls Isoud Howel’s daughter when he asks for her help.', 'neutral',
    'I am come into this country to have help of your daughter'],
  ['howell-kehydius', 'howell-brittany', 'kehydius', 'morte-book-8-chapter-36-source-6',
    'Father and son', 'Howel and his son Kehydius encourage the marriage in Brittany.', 'neutral', 'King Howel and Kehydius his son'],
  ['tristram-mark', 'tristram', 'mark', 'morte-book-8-chapter-13-source-8',
    'Nephew and uncle', 'Tristram unhorses King Mark, whom the narrator calls his uncle.', 'complex'],
  ['tristram-lamorak', 'tristram', 'lamorak', 'morte-book-8-chapter-38-source-10',
    'Reconciled knights', 'Tristram and Lamorak reconcile and agree to oppose Nabon.', 'positive'],
  ['launcelot-tristram', 'launcelot', 'tristram', 'morte-book-10-chapter-5-source-8',
    'Reconciled knights', 'Launcelot and Tristram reconcile at the tomb.', 'positive'],
  ['safere-palamides', 'safere', 'palamides', 'morte-book-10-chapter-83-source-13',
    'Brothers reconciled', 'Safere and Palamides reconcile.', 'positive'],
  ['dinadan-palamides', 'dinadan', 'palamides', 'morte-book-10-chapter-64-source-13',
    'Companions', 'Dinadan and Palamides greet each other with joy and share lodgings at Joyous Gard.', 'positive'],
  ['bors-lionel', 'bors', 'lionel', 'morte-book-16-chapter-9-source-5',
    'Brothers', 'Bors recognizes Lionel as his brother at the crossroads.', 'complex'],
  ['bors-helin', 'bors', 'helin-blank-bors-son', 'morte-book-12-chapter-9-source',
    'Father and son', 'When Bors reaches Brandegore’s household, the narrator identifies Helin le Blank as his son.',
    'neutral', 'for he had gotten a child upon the king’s daughter fifteen year tofore, and his name was Helin le Blank'],
  ['mark-boudwin', 'mark', 'boudwin-mark-brother', 'morte-book-10-chapter-32-source',
    'Brothers', 'The narrator introduces Boudwin, King Mark’s brother, as he responds to the landing in Cornwall.',
    'neutral', 'King Mark and his brother, that was called the good Prince Boudwin'],
  ['bors-tower-sisters', 'bors-elder-tower-claimant', 'bors-younger-tower-lady', 'morte-book-16-chapter-7-source-3',
    'Sisters in dispute', 'The squire warns the lady that her sister will take her castle and lands unless she finds a champion.',
    'complex', 'else your sister will have this castle and also your lands'],
  ['bors-rescued-maiden-kinship', 'bors-rescued-virgin-maiden', 'bors-maiden-abductor-cousin', 'morte-book-16-chapter-10-source-4',
    'Cousins', 'The maiden identifies the knight who took her from her father’s household as her cousin.',
    'negative', 'said she, he is my cousin'],
  ['colgrevance-bors', 'colgrevance', 'bors', 'morte-book-16-chapter-15-source-7',
    'Defender and fellow knight', 'Colgrevance intervenes to protect the fallen Bors from Lionel.', 'positive'],
  ['mador-guenever', 'mador-de-la-porte', 'guenever', 'morte-book-18-chapter-8-source-3',
    'Reconciliation', 'Launcelot helps Mador and Guenever reconcile.', 'positive'],
  ['gawaine-launcelot', 'gawaine', 'launcelot', 'morte-book-20-chapter-16-source-7',
    'Feud', 'Gawaine promises to challenge Launcelot personally.', 'negative'],
  ['damas-ontzlake', 'damas', 'ontzlake', 'morte-book-4-chapter-7-source',
    'Brothers in dispute', 'The prisoners tell Arthur that Damas and his younger brother Ontzlake are at odds over their inheritance.', 'complex',
    'he hath a younger brother'],
  ['edward-hue-red-castle', 'edward-red-castle', 'hue-red-castle', 'morte-book-4-chapter-26-source-3',
    'Brothers', 'The Lady of the Rock’s story introduces Edward and Hue as brothers who took her barony.',
    'neutral', 'Sir Edward of the Red Castle, and the other Sir Hue of the Red Castle; and these two brethren'],
  ['anguish-tristram-championship', 'anguish-ireland', 'tristram', 'morte-book-8-chapter-21-source-9',
    'King and champion', 'Tristram agrees to fight for King Anguish if the king swears he did not consent to the killing.', 'positive'],
  ['leodegrance-guenever', 'leodegrance', 'guenever', 'morte-book-1-chapter-18-source-4',
    'Father and daughter', 'The narrator introduces Guenever as the daughter of the king of Cameliard.', 'positive',
    "the king's daughter of Cameliard"],
  ['brasias-launcelot', 'brasias', 'launcelot', 'morte-book-18-chapter-5-source-6',
    'Host and guest', 'Bors finds Launcelot staying with Sir Brasias in Windsor Forest.', 'positive'],
  ['pelles-castor', 'pelles', 'castor-pelles-nephew', 'morte-book-12-chapter-4-source',
    'Uncle and nephew', 'The narrator introduces Castor as King Pelles’s nephew at Candlemas.', 'positive'],
  ['tristram-adtherp-lady', 'tristram', 'adtherp-castle-grief-helping-lady', 'morte-book-9-chapter-17-source-8',
    'Harp teacher and pupil', 'The lady recalls that Tristram taught her to play his harp.', 'positive'],
  ['gaunter-gilmere', 'gaunter', 'gilmere', 'morte-book-6-chapter-12-source-6',
    'Brothers', 'The narrator identifies the knights watching Gaunter as his brothers.', 'positive', 'his brethren said'],
  ['gaunter-raynold', 'gaunter', 'raynold', 'morte-book-6-chapter-12-source-6',
    'Brothers', 'Raynold speaks to Gilmere after their brother Gaunter falls.', 'positive', 'the third brother'],
  ['gilmere-raynold', 'gilmere', 'raynold', 'morte-book-6-chapter-12-source-6',
    'Brothers', 'Gilmere and Raynold speak together after their brother Gaunter falls.', 'positive', 'the third brother'],
  ['meliot-sister-meliot', 'meliot-sister', 'meliot-logres', 'morte-book-6-chapter-14-source-7',
    'Sister and brother', 'The maiden identifies the wounded knight as her brother, Sir Meliot de Logres.', 'positive',
    'his name was Sir Meliot de Logres'],
  ['launcelot-meliot', 'launcelot', 'meliot-logres', 'morte-book-6-chapter-15-source-15',
    'Fellow knights', 'Launcelot treats Meliot with the sword and silk and Meliot recovers.', 'positive'],
  ['arthur-la-cote', 'arthur', 'la-cote-male-taile', 'morte-book-9-chapter-1-source-7',
    'King and knight', 'Arthur knights Breunor after hearing Guenever recount what happened with the lion.', 'positive'],
  ['archade-goneries', 'archade', 'goneries', 'morte-book-10-chapter-43-source-2',
    'Brothers', 'The narrator identifies Archade as the brother of Goneries when he comes to challenge Palomides.', 'positive',
    'he was brother unto Goneries'],
  ['archade-palamides', 'archade', 'palamides', 'morte-book-10-chapter-43-source-2',
    'Challenge over a death', 'Archade challenges Palomides over the death of his brother Goneries.', 'negative'],
  ['palamides-surluse-maiden', 'palamides', 'goneries-dispossessed-maiden', 'morte-book-10-chapter-41-source-12',
    'Maiden and champion', 'Palomides agrees to fight for the maiden in the dispute over her lands.', 'positive'],
  ['arthur-tuscan-duchess', 'arthur', 'unnamed-tuscan-city-duchess', tuscanProtection,
    'Protection promised', 'Arthur promises safety to the duchess and her household before he takes possession of the city.', 'positive'],
  ['arthur-tuscan-duke', 'arthur', 'unnamed-tuscan-city-duke', 'morte-book-5-chapter-12-source-7',
    'Victor and captive', 'Arthur takes the duke prisoner and sends him to Dover for life.', 'negative'],
  ['pope-arthur-coronation', 'arthur-coronating-pope', 'arthur', arthurImperialCoronation,
    'Imperial coronation', 'The pope crowns Arthur emperor in Rome.', 'positive'],
  ['cador-launcelot', 'cador-cornwall', 'launcelot', 'morte-book-5-chapter-6-source-18',
    'Escort commanders', 'Arthur puts Cador and Launcelot in charge of escorting the prisoners to Paris.', 'positive'],
  ['arthur-cador-sessoine', 'arthur', 'cador-cornwall', 'morte-book-5-chapter-8-source-4',
    'King and rear-guard commander', 'Arthur assigns Cador to the rear guard with selected Round Table knights.', 'positive'],
  ['arthur-bawdwin-governance', 'arthur', 'baudwin-britain', 'morte-book-5-chapter-3-source-3',
    'King and governor', 'Arthur appoints Bawdwin as one of the two governors during his absence.', 'positive'],
  ['arthur-constantine-governance', 'arthur', 'constantine-cador-son', 'morte-book-5-chapter-3-source-3',
    'King and governor', 'Arthur appoints Constantine as one of the two governors during his absence.', 'positive'],
  ['cador-constantine', 'cador-cornwall', 'constantine-cador-son', 'morte-book-5-chapter-3-source-3',
    'Father and son', 'Arthur’s new governor Constantine is identified as Cador’s son.',
    'neutral', 'Sir Constantine, son to Sir Cador of Cornwall'],
  ['arthur-priamus', 'arthur', 'priamus', priamusBaptism,
    'King and knight', 'Arthur has Priamus baptised and makes him a duke and a Knight of the Round Table.', 'positive'],
  ['gawaine-priamus', 'gawaine', 'priamus', 'morte-book-5-chapter-10-source-12',
    'Former opponents', 'Priamus uses balm and the four waters to tend both his own wounds and Gawaine’s.', 'positive'],
  ['launcelot-lamorak', 'launcelot', 'lamorak', lamorakRecognition,
    'Friends', 'Launcelot welcomes Lamorak warmly. The narrator says only Tristram is dearer to him.', 'positive'],
  ['galahalt-guenever', 'galahad-haut-prince', 'guenever', surlusePermission,
    'Host and royal guest', 'Galahalt agrees to take charge of Guenever and her party for the Surluse tournament.', 'positive'],
  ['mordred-la-cote', 'mordred', 'la-cote-male-taile', 'morte-book-9-chapter-4-source-11',
    'Travelling companions', 'Mordred defends the younger knight and praises his swordsmanship after the courier returns.', 'positive'],
  ['launcelot-la-cote', 'launcelot', 'la-cote-male-taile', 'morte-book-9-chapter-7-source',
    'Fellow knights', 'La Cote Male Taile overtakes Launcelot and thanks him for the rescue at Pendragon.', 'positive'],
  ['launcelot-nerovens', 'launcelot', 'nerovens-lile', nerovensRecognition,
    'Knight and sponsor', 'Nerovens says Launcelot made him a knight. They recognize each other with joy.', 'positive'],
  ['la-cote-nerovens', 'la-cote-male-taile', 'nerovens-lile', 'morte-book-9-chapter-9-source-3',
    'Lord and governor', 'Launcelot entrusts Nerovens with the rule of the castle and country under La Cote Male Taile.', 'positive',
    'under La Cote Male Taile'],
  ['lucan-bedevere', 'lucan', 'bedevere', 'morte-book-21-chapter-3-source-7',
    'Brothers', 'Arthur sends the brothers Lucan and Bedevere to seek a truce.', 'positive'],
]
const firstBridgeBrothers = ['plaine-force', 'plaine-amours']
const namedAtThirdBridge = ['pillounes', 'pellogris', 'pellandris']
const earlierSurluseBrothers = [...firstBridgeBrothers, 'plenorius']
const surluseBrotherLinks = [
  {eventId: 'morte-book-9-chapter-7-source-8', witness: 'there met with him two brethren',
    pairs: [firstBridgeBrothers], description: 'The narrator introduces the two knights at the first bridge as brothers.'},
  {eventId: 'morte-book-9-chapter-7-source-11', witness: 'the third brother whose name was Sir Plenorius',
    pairs: firstBridgeBrothers.map(identity => [identity, 'plenorius']),
    description: 'At the next crossing the narrator identifies Plenorius as the third brother.'},
  {eventId: 'morte-book-9-chapter-8-source-8', witness: 'other three of his brethren',
    pairs: namedAtThirdBridge.flatMap((identity, index) =>
      [...earlierSurluseBrothers, ...namedAtThirdBridge.slice(0, index)].map(brother => [brother, identity])),
    description: 'The narrator names three more brothers at the other bridge.'},
]
for (const {eventId, witness, pairs, description} of surluseBrotherLinks) {
  for (const [a, b] of pairs) {
    relationships.push([`${a}-${b}`, a, b, eventId, 'Brothers', description, 'positive', witness])
  }
}
const relationshipKeys = new Set()
for (const [identity, , , name, witness] of persantBrotherDisclosures) {
  relationships.push([`persant-${identity}`, 'persant-inde', identity, persantNamesBrothers,
    'Brothers', `Persant names ${name} as his brother.`, 'neutral', witness])
}
for (const [key, a, b, startEventId, label, description, sentiment, narratorEvidence = null] of relationships) {
  assert.ok(!relationshipKeys.has(key), `Duplicate relationship: ${key}`)
  relationshipKeys.add(key)
  const event = world.events.find(row => row.id === startEventId)
  assert.ok(event, startEventId)
  const characterAId = characterId(a)
  const characterBId = characterId(b)
  assert.ok([characterAId, characterBId].every(id => world.characters.some(row => row.id === id)),
    `Missing relationship character: ${key}`)
  if (narratorEvidence !== null) {
    // Narrated relationships do not imply that either subject is physically onstage.
    assert.ok(typeof narratorEvidence === 'string' && narratorEvidence.length > 0, key)
    assert.ok(world.sceneTexts.find(row => row.eventId === startEventId)?.text.includes(narratorEvidence),
      `Missing narrator relationship evidence: ${key}`)
  } else {
    assert.ok([characterAId, characterBId].every(id => event.involvedCharacterIds.includes(id)),
      `Missing relationship witness at ${startEventId}`)
  }
  world.relationships.push({...stamp, id: `morte-relationship-${key}`, characterAId, characterBId,
    startEventId, label, description, sentiment, strength: 'strong', isBidirectional: true})
}

const torParentageDisclosed = world.events.find(event => event.id === 'morte-book-3-chapter-3-source-10')
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-aries-tor-parentage-disclosed',
  relationshipId: 'morte-relationship-aries-tor',
  eventId: torParentageDisclosed.id, sortKey: torParentageDisclosed.sortOrder,
  label: 'Foster father and son', strength: 'strong', sentiment: 'positive', isActive: true,
  description: 'Aries raised Tor in his household. Merlin identifies Pellinore as Tor’s birth father.',
})

const lakeDemandRefused = world.events.find(event => event.id === 'morte-book-2-chapter-3-source-4')
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-arthur-lake-bargain-refused',
  relationshipId: 'morte-relationship-arthur-lake-bargain',
  eventId: lakeDemandRefused.id, sortKey: lakeDemandRefused.sortOrder,
  label: 'Gift refused', strength: 'strong', sentiment: 'complex', isActive: true,
  description: 'Arthur refuses the Lady’s demand for either head and offers another gift. She refuses to name one.',
})

const belleusBleedingStopped = world.events.find(event => event.id === 'morte-book-6-chapter-5-source-5')
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-launcelot-belleus-aid',
  relationshipId: 'morte-relationship-launcelot-belleus',
  eventId: belleusBleedingStopped.id, sortKey: belleusBleedingStopped.sortOrder,
  label: 'Reconciled knights', strength: 'strong', sentiment: 'positive', isActive: true,
  description: 'Launcelot and the wounded knight return to the pavilion together, and Launcelot stops his bleeding.',
})

const tristramBrittanyWedding = world.events.find(event => event.id === 'morte-book-8-chapter-36-source-6')
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-tristram-isoud-white-hands-marriage',
  relationshipId: 'morte-relationship-tristram-isoud-white-hands',
  eventId: tristramBrittanyWedding.id, sortKey: tristramBrittanyWedding.sortOrder,
  label: 'Marriage', strength: 'strong', sentiment: 'positive', isActive: true,
  description: 'Tristram and Isoud of the White Hands solemnize their marriage in Brittany.',
})

const lionesMarriageTurns = [
  ['meliodas-second-marriage', 'morte-book-8-chapter-2-source-7', 'Confession', 'negative',
    'The queen confesses to Meliodas why she intended to kill Tristram.'],
  ['meliodas-second-marriage', 'morte-book-8-chapter-2-source-10', 'Reconciled spouses', 'positive',
    'After the pardon, Tristram brings Meliodas and the queen back into accord.'],
  ['tristram-stepmother', 'morte-book-8-chapter-2-source-10', 'Reprieve and reconciliation', 'positive',
    'Tristram saves his stepmother from execution and reconciles her with his father.'],
]
for (const [key, eventId, label, sentiment, description] of lionesMarriageTurns) {
  const event = world.events.find(row => row.id === eventId)
  world.relationshipSnapshots.push({
    ...stamp, id: `morte-relationship-${key}-${eventId}`, relationshipId: `morte-relationship-${key}`,
    eventId, sortKey: event.sortOrder, label, sentiment, strength: 'strong', isActive: true, description,
  })
}

const arroyPartings = [
  ['gawaine', 'morte-book-4-chapter-20-source-11', 'The youngest guide chooses to leave with another knight.'],
  ['uwaine', 'morte-book-4-chapter-28-source-2', 'Uwaine parts from his guide at the fountain after the reunion.'],
  ['marhaus', 'morte-book-4-chapter-28-source-2', 'Marhaus parts from his guide at the fountain after the reunion.'],
]
for (const [knight, eventId, description] of arroyPartings) {
  const event = world.events.find(row => row.id === eventId)
  world.relationshipSnapshots.push({
    ...stamp, id: `morte-relationship-${knight}-arroy-guide-parting`,
    relationshipId: `morte-relationship-${knight}-arroy-guide`,
    eventId, sortKey: event.sortOrder, label: 'Parted ways',
    strength: 'strong', sentiment: 'neutral', isActive: false, description,
  })
}

const sadokDefiesMark = world.events.find(event => event.id === 'morte-book-10-chapter-35-source-5')
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-mark-sadok-open-hostility',
  relationshipId: 'morte-relationship-mark-sadok',
  eventId: sadokDefiesMark.id, sortKey: sadokDefiesMark.sortOrder,
  label: 'Open hostility', strength: 'strong', sentiment: 'negative', isActive: true,
  description: 'Sadok defies Mark and admits saving Alisander. Mark calls him a traitor.',
})

const pelleasFindsSleepers = world.events.find(event => event.id === 'morte-book-4-chapter-22-source-13')
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-pelleas-gawaine-broken-pledge',
  relationshipId: 'morte-relationship-pelleas-gawaine',
  eventId: pelleasFindsSleepers.id, sortKey: pelleasFindsSleepers.sortOrder,
  label: 'Broken pledge', strength: 'strong', sentiment: 'negative', isActive: true,
  description: 'Pelleas finds Gawaine asleep in Ettard’s arms and realizes that Gawaine has broken faith with him.',
})

const pelleasNimueLaterLove = world.events.find(event => event.id === 'morte-book-4-chapter-23-source-4')
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-pelleas-nimue-later-love',
  relationshipId: 'morte-relationship-pelleas-nimue',
  eventId: pelleasNimueLaterLove.id, sortKey: pelleasNimueLaterLove.sortOrder,
  label: 'Lifelong love', strength: 'strong', sentiment: 'positive', isActive: true,
  description: 'The narrator says Pelleas and Nimue love each other for the rest of their lives.',
})

for (const [key, cut, label, sentiment, description] of [
  ['defiance', '50-source-13', 'Dinas defies Mark', 'negative',
    'After hearing Sadok’s account, Dinas declares that he will give up the lands he holds from Mark.'],
  ['muster-dispersed', '51-source-10', 'Dinas disperses the muster', 'complex',
    'Dinas sends his people home after receiving Mark’s sworn undertaking to go to Rome and undertake a war.'],
  ['imprisonment', '51-source-14', 'Mark imprisoned', 'negative',
    'The plan to put Mark in prison is carried out and Tristram is released.'],
]) {
  const event = world.events.find(row => row.id === `morte-book-10-chapter-${cut}`)
  world.relationshipSnapshots.push({
    ...stamp, id: `morte-relationship-mark-dinas-${key}`, relationshipId: 'morte-relationship-mark-dinas',
    eventId: event.id, sortKey: event.sortOrder, label, strength: 'strong', sentiment, isActive: true, description,
  })
}

const palomidesForgiven = world.events.find(event => event.id === 'morte-book-12-chapter-14-source-7')
assert.ok(['tristram', 'palamides'].every(key =>
  palomidesForgiven?.involvedCharacterIds.includes(characterId(key))))
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-tristram-palamides-forgiveness',
  relationshipId: 'morte-relationship-tristram-palamides',
  eventId: palomidesForgiven.id, sortKey: palomidesForgiven.sortOrder,
  label: 'Reconciliation', strength: 'strong', sentiment: 'positive', isActive: true,
  description: 'Tristram forgives Palomides and agrees to take him to the nearby church.',
})

const palomidesBaptism = world.events.find(event => event.id === palomidesBaptismEvent)
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-tristram-palamides-godfather',
  relationshipId: 'morte-relationship-tristram-palamides',
  eventId: palomidesBaptism.id, sortKey: palomidesBaptism.sortOrder,
  label: 'Godfather and godson', strength: 'strong', sentiment: 'positive', isActive: true,
  description: 'Tristram and Galleron stand as godfathers when Palomides is christened.',
})

const joyousGardRefuge = world.events.find(event => event.id === 'morte-book-10-chapter-52-source-6')
assert.ok(['launcelot', 'tristram', 'isoud-fair'].every(key =>
  joyousGardRefuge?.involvedCharacterIds.includes(characterId(key))))
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-launcelot-tristram-joyous-gard',
  relationshipId: 'morte-relationship-launcelot-tristram',
  eventId: joyousGardRefuge.id, sortKey: joyousGardRefuge.sortOrder,
  label: 'Refuge at Joyous Gard', strength: 'strong', sentiment: 'positive', isActive: true,
  description: 'Launcelot gives Tristram and Isoud the use of Joyous Gard and asks his household to honour them as they would him.',
})

const cornishCommand = world.events.find(event => event.id === 'morte-book-10-chapter-29-source-3')
assert.ok(['tristram', 'mark', 'dinas-seneschal'].every(key =>
  cornishCommand?.involvedCharacterIds.includes(characterId(key))))
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-tristram-mark-cornish-command',
  relationshipId: 'morte-relationship-tristram-mark',
  eventId: cornishCommand.id, sortKey: cornishCommand.sortOrder,
  label: 'Nephew given command', strength: 'strong', sentiment: 'complex', isActive: true,
  description: 'Mark gives Tristram command for the coming battle. Tristram divides the host into six and assigns the vanguard to Dinas.',
})

const lorraineGrant = world.events.find(event => event.id === 'morte-book-5-chapter-12-source-19')
assert.ok(['arthur', 'priamus'].every(key =>
  lorraineGrant?.involvedCharacterIds.includes(characterId(key))))
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-arthur-priamus-lorraine',
  relationshipId: 'morte-relationship-arthur-priamus',
  eventId: lorraineGrant.id, sortKey: lorraineGrant.sortOrder,
  label: 'Lord and duke of Lorraine', strength: 'strong', sentiment: 'positive', isActive: true,
  description: 'Arthur grants Priamus the duchy of Lorraine. Priamus thanks him and promises lifelong service.',
})

const priamusJoinsBattle = world.events.find(event => event.id === 'morte-book-5-chapter-11-source-9')
assert.ok(['gawaine', 'priamus'].every(key =>
  priamusJoinsBattle?.involvedCharacterIds.includes(characterId(key))))
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-gawaine-priamus-allies',
  relationshipId: 'morte-relationship-gawaine-priamus',
  eventId: priamusJoinsBattle.id, sortKey: priamusJoinsBattle.sortOrder,
  label: 'Allies in battle', strength: 'strong', sentiment: 'positive', isActive: true,
  description: 'Priamus rides under his own pennon beside the knights of the Round Table.',
})

const surluseKinshipScene = world.events.find(event => event.id === 'morte-book-10-chapter-41-source-14')
assert.ok(['palamides', 'goneries-dispossessed-maiden'].every(key =>
  surluseKinshipScene?.involvedCharacterIds.includes(characterId(key))))
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-palamides-surluse-maiden-kinship',
  relationshipId: 'morte-relationship-palamides-surluse-maiden',
  eventId: surluseKinshipScene.id, sortKey: surluseKinshipScene.sortOrder,
  label: 'Kinsfolk', strength: 'strong', sentiment: 'complex', isActive: true,
  description: 'The maiden loves Palomides as a paramour. The narrator says they are kin and leaves the degree of kinship unspecified.',
})

const letterEvent = world.events.find(event => event.id === 'morte-book-21-chapter-8-source')
assert.ok(letterEvent?.involvedCharacterIds.includes(characterId('launcelot')))
assert.ok(!letterEvent.involvedCharacterIds.includes(characterId('gawaine')))
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-gawaine-launcelot-letter',
  relationshipId: 'morte-relationship-gawaine-launcelot',
  eventId: letterEvent.id, sortKey: letterEvent.sortOrder,
  label: 'Forgiveness received', strength: 'strong', sentiment: 'complex', isActive: false,
  description: 'Launcelot receives the letter in which Gawaine forgives him and asks him to help Arthur.',
})

const breunorWedding = world.events.find(event => event.id === 'morte-book-9-chapter-9-source-5')
assert.ok(['la-cote-male-taile', 'maledisant'].every(key =>
  breunorWedding?.involvedCharacterIds.includes(characterId(key))))
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-breunor-beauvivante-marriage',
  relationshipId: 'morte-relationship-breunor-beauvivante',
  eventId: breunorWedding.id, sortKey: breunorWedding.sortOrder,
  label: 'Marriage', strength: 'strong', sentiment: 'positive', isActive: true,
  description: 'Breunor marries the damsel, who is now called Beauvivante.',
})

const loveDrinkEffect = world.events.find(event => event.id === 'morte-book-8-chapter-24-source-8')
assert.ok(['tristram', 'isoud-fair'].every(key =>
  loveDrinkEffect?.involvedCharacterIds.includes(characterId(key))))
world.relationshipSnapshots.push({
  ...stamp, id: 'morte-relationship-tristram-isoud-lovers',
  relationshipId: 'morte-relationship-tristram-isoud',
  eventId: loveDrinkEffect.id, sortKey: loveDrinkEffect.sortOrder,
  label: 'Lovers', strength: 'strong', sentiment: 'positive', isActive: true,
  description: 'After sharing the drink aboard ship, Tristram and Isoud fall in love with each other.',
})

const eventById = new Map(world.events.map(event => [event.id, event]))
eventById.get('morte-book-17-chapter-1-source-10').title = 'Galahad lodges at the hermitage'
eventById.get('morte-book-12-chapter-1-source-7').title = 'The sword breaks and the host falls wounded'
eventById.get('morte-book-12-chapter-1-source-9').title = 'The lady’s cry wakes the host from his swoon'
for (const [eventId, title] of [
  [borsHearsLionelReport, 'A traveller brings news of Lionel'],
  ['morte-book-16-chapter-10-source-8', 'Bors sees a fallen body and swoons'],
  ['morte-book-16-chapter-10-source-9', 'Bors mourns his brother'],
  ['morte-book-16-chapter-10-source-10', 'Bors carries the body to a chapel'],
  ['morte-book-16-chapter-11-source', 'The traveller proposes leaving the body for the night'],
  ['morte-book-16-chapter-11-source-3', 'The traveller interprets the birds'],
  ['morte-book-16-chapter-11-source-4', 'Bors hears a threat to Launcelot'],
  ['morte-book-16-chapter-11-source-5', 'The traveller presses Bors to accept his counsel'],
  ['morte-book-16-chapter-11-source-6', 'The tower household welcomes and unarms Bors'],
]) {
  eventById.get(eventId).title = title
}
const relationshipById = new Map(world.relationships.map(relationship => [relationship.id, relationship]))
const relationshipMoments = new Set()
for (const snapshot of world.relationshipSnapshots) {
  const relationship = relationshipById.get(snapshot.relationshipId)
  assert.ok(relationship, snapshot.id)
  const event = eventById.get(snapshot.eventId)
  const start = eventById.get(relationship.startEventId)
  assert.ok(event && start && event.sortOrder >= start.sortOrder, snapshot.id)
  assert.equal(snapshot.sortKey, event.sortOrder, snapshot.id)
  const moment = JSON.stringify([snapshot.relationshipId, snapshot.eventId])
  assert.ok(!relationshipMoments.has(moment), snapshot.id)
  relationshipMoments.add(moment)
}

const motifs = [
  {
    key: 'fellowship', name: 'Fellowship', color: '#806436',
    description: 'The obligations knights accept when they join a fellowship.',
    events: [
      'morte-book-3-chapter-2-source-6', 'morte-book-3-chapter-15-source-8', 'morte-book-3-chapter-15-source-9',
      'morte-book-10-chapter-6-source-9', 'morte-book-13-chapter-7-source-9', 'morte-book-13-chapter-7-source-10',
      'morte-book-20-chapter-5-source-3', 'morte-book-20-chapter-17-source-8',
    ],
  },
  {
    key: 'arms-and-disguise', name: 'Arms and disguise', color: '#4b6578',
    description: 'Names, shields, armour, and tokens by which knights recognize one another.',
    events: [
      'morte-book-6-chapter-11-source-19', 'morte-book-6-chapter-18-source-2', 'morte-book-7-chapter-1-source-5',
      'morte-book-7-chapter-27-source-4', 'morte-book-7-chapter-30-source-2', 'morte-book-9-chapter-36-source-12',
      'morte-book-18-chapter-9-source-9', 'morte-book-18-chapter-14-source-2', 'morte-book-20-chapter-4-source-4',
    ],
  },
  {
    key: 'mercy', name: 'Mercy in combat', color: '#536e55',
    description: 'A knight’s decision about whether to spare a defeated or defenceless opponent.',
    events: [
      'morte-book-3-chapter-7-source-8', 'morte-book-7-chapter-8-source-8', 'morte-book-8-chapter-23-source-4',
      'morte-book-10-chapter-24-source-8', 'morte-book-12-chapter-14-source-4',
      'morte-book-20-chapter-13-source-4', 'morte-book-20-chapter-21-source-6', 'morte-book-20-chapter-22-source-9',
    ],
  },
  {
    key: 'grail-and-healing', name: 'The Grail and healing', color: '#755774',
    description: 'The holy vessel appears in scenes of nourishment, recovery, and prayer.',
    events: [
      'morte-book-11-chapter-2-source-3', 'morte-book-11-chapter-14-source-2', 'morte-book-12-chapter-4-source-11',
      'morte-book-13-chapter-7-source-5', 'morte-book-13-chapter-18-source-3',
      'morte-book-17-chapter-20-source-8', 'morte-book-17-chapter-21-source', 'morte-book-17-chapter-22-source',
    ],
  },
]
world.motifs ??= []
for (const {key, name, color, description, events} of motifs) {
  const id = `morte-motif-${key}`
  world.motifs.push({...stamp, id, name, color, description})
  for (const eventId of events) {
    const event = eventById.get(eventId)
    assert.ok(event && !event.motifIds.includes(id), `Invalid motif scene: ${id} / ${eventId}`)
    event.motifIds.push(id)
  }
}

const threads = [
  {
    key: 'balin-and-balan', name: 'Balin and the maiden’s sword',
    description: 'Balin draws a sword that Arthur’s knights could not take from its girdle.',
    events: ['morte-book-2-chapter-2-source-4', 'morte-book-2-chapter-2-source-6',
      'morte-book-2-chapter-6-source-8', 'morte-book-2-chapter-11-source-5',
      'morte-book-2-chapter-15-source-7', 'morte-book-2-chapter-18-source-12',
      'morte-book-2-chapter-18-source-19', 'morte-book-2-chapter-19-source-8'],
  },
  {
    key: 'gareth-quest', name: 'The petitioner and the three gifts',
    description: 'An unnamed young man asks Arthur for three gifts, beginning with a year’s lodging and food.',
    events: ['morte-book-7-chapter-1-source-4', 'morte-book-7-chapter-3-source',
      'morte-book-7-chapter-5-source-2', 'morte-book-7-chapter-13-source-6',
      'morte-book-7-chapter-17-source-7', 'morte-book-7-chapter-21-source-5',
      'morte-book-7-chapter-27-source-4', 'morte-book-7-chapter-30-source-2',
      'morte-book-7-chapter-33-source-4', 'morte-book-7-chapter-35-source-2'],
  },
  {
    key: 'elaine-of-astolat', name: 'Elaine of Astolat',
    description: 'Elaine meets a knight who lodges with her father on his way to the tournament.',
    events: ['morte-book-18-chapter-9-source-7', 'morte-book-18-chapter-9-source-10',
      'morte-book-18-chapter-10-source-6', 'morte-book-18-chapter-14-source-4',
      'morte-book-18-chapter-15-source-9', 'morte-book-18-chapter-19-source',
      'morte-book-18-chapter-19-source-9', 'morte-book-18-chapter-19-source-11',
      'morte-book-18-chapter-20-source-6', 'morte-book-18-chapter-20-source-10'],
  },
  {
    key: 'tristram-secret-captivity', name: 'Tristram’s imprisonment in Cornwall',
    description: 'Mark secretly imprisons Tristram after the wounded knight falls asleep.',
    events: [
      'morte-book-10-chapter-50-source-7',
      'morte-book-10-chapter-50-source-8', 'morte-book-10-chapter-50-source-9',
      'morte-book-10-chapter-50-source-10', 'morte-book-10-chapter-50-source-11',
      'morte-book-10-chapter-50-source-12', 'morte-book-10-chapter-50-source-13',
      'morte-book-10-chapter-51-source',
      'morte-book-10-chapter-51-source-2', 'morte-book-10-chapter-51-source-3',
      'morte-book-10-chapter-51-source-4', 'morte-book-10-chapter-51-source-5',
      'morte-book-10-chapter-51-source-6',
      'morte-book-10-chapter-51-source-7', 'morte-book-10-chapter-51-source-9',
      'morte-book-10-chapter-51-source-10', 'morte-book-10-chapter-51-source-11',
      'morte-book-10-chapter-51-source-12', 'morte-book-10-chapter-51-source-13',
      'morte-book-10-chapter-51-source-14',
    ],
  },
  {
    key: 'joyous-gard-siege', name: 'The siege of Joyous Gard',
    description: 'Arthur’s host surrounds the town and castle where Launcelot has taken refuge with Guenever.',
    events: ['morte-book-20-chapter-10-source-7', 'morte-book-20-chapter-10-source-8',
      'morte-book-20-chapter-11-source-4', 'morte-book-20-chapter-12-source-7',
      'morte-book-20-chapter-13-source-11', 'morte-book-20-chapter-14-source-3',
      'morte-book-20-chapter-14-source-9', 'morte-book-20-chapter-15-source'],
  },

  {
    key: 'questing-beast', name: 'The strange beast',
    description: 'A beast with a sound like hounds draws knights into pursuit.',
    events: ['morte-book-1-chapter-19-source-10', 'morte-book-1-chapter-19-source-11',
      'morte-book-1-chapter-19-source-13', 'morte-book-1-chapter-19-source-15',
      'morte-book-1-chapter-20-source', 'morte-book-1-chapter-20-source-2',
      'morte-book-9-chapter-12-source', 'morte-book-10-chapter-53-source-3',
      'morte-book-10-chapter-53-source-7'],
  },

  {
    key: 'succession', name: 'The succession after Uther',
    description: 'The realm must find a king after Uther’s death.',
    events: ['morte-book-1-chapter-5-source', 'morte-book-1-chapter-5-source-5',
      'morte-book-1-chapter-5-source-14', 'morte-book-1-chapter-6-source-2',
      'morte-book-1-chapter-6-source-7', 'morte-book-1-chapter-6-source-8',
      'morte-book-1-chapter-6-source-9', 'morte-book-1-chapter-7-source',
      'morte-book-1-chapter-7-source-4'],
  },

  {
    key: 'excalibur', name: 'Arthur’s sword and scabbard',
    description: 'The sword and its scabbard pass between several hands.',
    events: ['morte-book-1-chapter-25-source-14', 'morte-book-2-chapter-11-source-7',
      'morte-book-2-chapter-11-source-8', 'morte-book-4-chapter-9-source-7',
      'morte-book-4-chapter-10-source-5', 'morte-book-4-chapter-14-source-14',
      'morte-book-21-chapter-5-source-3', 'morte-book-21-chapter-5-source-7'],
  },
  {
    key: 'grail', name: 'The quest of the Grail',
    description: 'Gawaine’s vow begins the company’s search for the Grail.',
    events: ['morte-book-13-chapter-7-source-8', 'morte-book-13-chapter-7-source-9',
      'morte-book-13-chapter-8-source-14', 'morte-book-13-chapter-18-source-3',
      'morte-book-16-chapter-1-source-3', 'morte-book-17-chapter-7-source-8',
      'morte-book-17-chapter-20-source-8', 'morte-book-17-chapter-21-source',
      'morte-book-17-chapter-22-source-9', 'morte-book-17-chapter-22-source-10',
      'morte-book-17-chapter-23-source-7'],
  },
  {
    key: 'roman-tribute', name: 'The Roman demand for tribute',
    description: 'Arthur consults his council after the Roman embassy demands tribute.',
    events: ['morte-book-5-chapter-1-source-5', 'morte-book-5-chapter-1-source-6',
      'morte-book-5-chapter-8-source-4', 'morte-book-5-chapter-8-source-12',
      'morte-book-5-chapter-8-source-18', 'morte-book-5-chapter-12-source-15',
      'morte-book-5-chapter-12-source-18'],
  },
  {
    key: 'mordred-regency', name: 'Mordred’s charge in England',
    description: 'Before sailing, Arthur leaves England and Guenever in Mordred’s charge.',
    events: ['morte-book-20-chapter-19-source-2', 'morte-book-21-chapter-1-source',
      'morte-book-21-chapter-1-source-4', 'morte-book-21-chapter-1-source-9',
      'morte-book-21-chapter-2-source', 'morte-book-21-chapter-3-source-2',
      'morte-book-21-chapter-4-source-3', 'morte-book-21-chapter-4-source-8'],
  },
]
for (const thread of threads) {
  const id = `morte-thread-${thread.key}`
  let prior = -1
  for (const eventId of thread.events) {
    const event = eventById.get(eventId)
    assert.ok(event && event.sortOrder > prior, `Out-of-order thread anchor: ${eventId}`)
    event.threadIds.push(id)
    prior = event.sortOrder
  }
  world.plotThreads.push({...stamp, id, name: thread.name, description: thread.description,
    color: '#75623e', resolvedEventId: thread.key === 'questing-beast' ? null : thread.events.at(-1)})
}

const roundTableFactionId = 'morte-faction-round-table'
world.factions.push({
  ...stamp, id: roundTableFactionId, name: 'The Round Table',
  description: 'The fellowship of knights gathered around Arthur’s table.',
  color: '#75623e', coverImageId: null, tags: [],
})
for (const [identity, startEventId, notes = 'Arthur admits the knight in this scene.'] of [
  ['pellinore', 'morte-book-3-chapter-4-source-5', 'Pellinore takes his allotted seat.'],
  ...['uriens', 'king-of-lake', 'hervis-revel', 'galagars', 'gawaine', 'griflet', 'kay', 'tor']
    .map(identity => [identity, 'morte-book-4-chapter-5-source-3', 'The knight takes one of the eight vacant seats.']),
  ['pelleas', 'morte-book-4-chapter-28-source-8'],
  ['marhaus', 'morte-book-4-chapter-28-source-8'],
  ['persant-inde', 'morte-book-7-chapter-35-source-10'],
  ['green-knight-gareth', 'morte-book-7-chapter-35-source-10'],
  ['red-white-tower-knight', 'morte-book-7-chapter-35-source-10'],
  ['red-laundes-knight', 'morte-book-7-chapter-35-source-11'],
  ['duke-de-la-rowse', 'morte-book-7-chapter-35-source-12'],
  ['la-cote-male-taile', 'morte-book-9-chapter-9-source-4'],
  ['plenorius', 'morte-book-9-chapter-9-source-4'],
  ['tristram', 'morte-book-10-chapter-6-source-9'],
  ['helin-blank-bors-son', 'morte-book-12-chapter-9-source-5'],
  ['galahad', 'morte-book-13-chapter-4-source-4', 'Galahad takes his appointed place in the Siege Perilous.'],
  ['urre-hungary', 'morte-book-19-chapter-13-source-2'],
  ['lavaine', 'morte-book-19-chapter-13-source-2'],
]) {
  const id = characterId(identity)
  assert.ok(eventById.get(startEventId)?.involvedCharacterIds.includes(id), startEventId)
  world.factionMemberships.push({
    ...stamp, id: `morte-membership-round-table-${identity}`, factionId: roundTableFactionId,
    characterId: id, role: 'Knight of the Round Table', startEventId, endEventId: null,
    notes,
  })
}
const exileFactionId = 'morte-faction-launcelot-exile'
const exilePledge = 'morte-book-20-chapter-17-source-6'
world.factions.push({
  ...stamp, id: exileFactionId, name: 'Launcelot’s companions in exile',
  description: 'Knights who follow Launcelot overseas and share in his settlement at Benwick.',
  color: '#546f69', coverImageId: null, tags: [],
})
for (const [identity, role] of [['launcelot', 'Leader'], ['palamides', 'Companion'],
  ['safere', 'Companion'], ['bellangere-beuse', 'Companion'], ['urre-hungary', 'Companion'],
  ['lavaine', 'Companion']]) {
  const id = characterId(identity)
  assert.ok(eventById.get(exilePledge)?.involvedCharacterIds.includes(id), id)
  world.factionMemberships.push({
    ...stamp, id: `morte-membership-exile-${identity}`, factionId: exileFactionId,
    characterId: id, role, startEventId: exilePledge, endEventId: null,
    notes: 'The companions pledge to go overseas with Launcelot.',
  })
}
const exileMembers = new Map(world.factionMemberships.filter(row => row.factionId === exileFactionId)
  .map(row => [row.characterId, row]))
for (const [startEventId, grants] of [
  ['morte-book-20-chapter-18-source-5', [
    ['lionel', 'King of France'], ['bors', 'King of Claudas’s lands'], ['ector-de-maris', 'King of Benwick and Guienne'],
  ]],
  ['morte-book-20-chapter-18-source-6', [
    ['blamore', 'Duke of Limosin'], ['bleoberis', 'Duke of Poictiers'], ['gahalantine', 'Duke of Querne'],
    ['galihodin', 'Duke of Sentonge'], ['galihud', 'Earl of Perigot'], ['menaduke', 'Earl of Roerge'],
    ['villiars-valiant', 'Earl of Bearn'], ['hebes-renoumes', 'Earl of Comange'],
  ]],
  ['morte-book-20-chapter-18-source-7', [
    ['lavaine', 'Earl of Arminak'], ['urre-hungary', 'Earl of Estrake'], ['nerovens-lile', 'Earl of Pardiak'],
    ['plenorius', 'Earl of Foise'], ['selises-dolorous-tower', 'Earl of Masauke'],
    ['melias-lile', 'Earl of Tursauk'], ['bellangere-beuse', 'Earl of the Laundes'],
  ]],
  ['morte-book-20-chapter-18-source-8', [
    ['palamides', 'Duke of the Provence'], ['safere', 'Duke of Landok'], ['clegis', 'Earl of Agente'],
    ['sadok-final-exile-role', 'Earl of Surlat'], ['dinas-seneschal', 'Duke of Anjou'],
    ['clarrus-cleremont', 'Duke of Normandy'],
  ]],
]) {
  for (const [identity, role] of grants) {
    const id = characterId(identity)
    assert.ok(eventById.get(startEventId)?.involvedCharacterIds.includes(id), id)
    const earlier = exileMembers.get(id)
    if (earlier) earlier.endEventId = startEventId
    world.factionMemberships.push({
      ...stamp, id: `morte-membership-benwick-grant-${identity}`, factionId: exileFactionId,
      characterId: id, role, startEventId, endEventId: null,
      notes: 'Launcelot grants this title in the parliament at Benwick.',
    })
  }
}
world.lorePages.push({
  ...stamp, id: 'morte-lore-pentecost-oath', categoryId: 'morte-lore-edition',
  title: 'The Pentecost oath',
  body: 'Arthur charges his knights to avoid murder and treason, to grant mercy when asked, and to give aid to women. The fellowship is to renew its oath at Pentecost.',
  tags: [], coverImageId: null, linkedEntityIds: [roundTableFactionId],
  visibleFromEventId: 'morte-book-3-chapter-15-source-9',
})

const galahadBirthEvent = 'morte-book-11-chapter-3-source-9'
const galahadParentageEvent = 'morte-book-11-chapter-4-source-6'
const galahadParentageFact = 'morte-fact-galahad-parentage'
assert.ok(eventById.get(galahadParentageEvent)?.involvedCharacterIds.includes(characterId('bors')))
world.knowledgeFacts.push({
  ...stamp, id: galahadParentageFact, title: 'Galahad’s parentage',
  description: 'Galahad is the son of Elaine and Launcelot.',
  tags: [], originEventId: galahadBirthEvent, readerLearnsAtEventId: galahadBirthEvent,
})
world.knowledgeFacts.push({
  ...stamp, id: 'morte-fact-galahad-baptism-name', title: 'The name Galahad',
  description: 'The narrator says Galahad was also Launcelot’s baptismal name. The child is named for his father.',
  tags: [], originEventId: galahadBirthEvent, readerLearnsAtEventId: galahadBirthEvent,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-galahad-parentage-bors', factId: galahadParentageFact,
  characterId: characterId('bors'), eventId: galahadParentageEvent, note: 'Elaine confirms it to Bors.',
})

const excaliburId = 'morte-item-excalibur'
const excaliburImageId = 'morte-image-excalibur'
world.blobs.push({
  ...stamp, id: excaliburImageId, mimeType: 'image/webp',
  dataBase64: fs.readFileSync(read('./art/excalibur.webp')).toString('base64'),
})
world.items.push({
  ...stamp, id: excaliburId, name: 'Excalibur',
  description: 'A sword associated with Arthur. Malory uses the name before recounting the sword received at the lake.',
  iconType: 'artifact', imageId: excaliburImageId, tags: [], isCollective: false,
})
const excaliburMoments = [
  ['morte-book-1-chapter-25-source-14', 'arthur', 'Arthur examines the sword and scabbard after receiving them.'],
  ['morte-book-4-chapter-9-source-7', 'accolon', 'Accolon returns carrying Excalibur.'],
  ['morte-book-4-chapter-10-source-4', null, 'Excalibur falls from Accolon’s hand.'],
  ['morte-book-4-chapter-10-source-5', 'arthur', 'Arthur takes up Excalibur again.'],
  ['morte-book-5-chapter-8-source-7', 'arthur', 'Arthur draws Excalibur to relieve his hard-pressed knights.'],
  ['morte-book-5-chapter-8-source-12', 'arthur', 'Arthur strikes Lucius with Excalibur.'],
  ['morte-book-21-chapter-5-source-3', 'bedevere', 'Arthur entrusts Excalibur to Bedevere.'],
  ['morte-book-21-chapter-5-source-4', null, 'Bedevere hides the sword under a tree.'],
  ['morte-book-21-chapter-5-source-5', null, 'Bedevere retrieves and conceals the sword a second time.'],
  ['morte-book-21-chapter-5-source-6', null, 'The sword remains hidden while Arthur orders Bedevere to go again.'],
  ['morte-book-21-chapter-5-source-7', null, 'An unidentified hand catches the sword and vanishes beneath the water with it.', 'lost'],
]
for (const cut of [4, 5, 6]) {
  const eventId = `morte-book-21-chapter-5-source-${cut}`
  world.itemPlacements.push({
    ...stamp, id: `morte-placement-excalibur-${cut}`, itemId: excaliburId, eventId,
    locationMarkerId: 'morte-place-final-shore-trees', sortKey: 0,
    notes: 'Excalibur remains hidden under a tree at the end of this scene.',
  })
}
const scabbardId = 'morte-item-excalibur-scabbard'
const scabbardImageId = 'morte-image-excalibur-scabbard'
world.blobs.push({
  ...stamp, id: scabbardImageId, mimeType: 'image/webp',
  dataBase64: fs.readFileSync(read('./art/scabbard.webp')).toString('base64'),
})
world.items.push({
  ...stamp, id: scabbardId, name: 'Excalibur’s scabbard',
  description: 'The scabbard Merlin says will prevent its wearer from losing blood.',
  iconType: 'artifact', imageId: scabbardImageId, tags: [], isCollective: false,
})
const scabbardMoments = [
  ['morte-book-1-chapter-25-source-14', 'arthur', 'Arthur examines the scabbard with his new sword.'],
  ['morte-book-2-chapter-11-source-7', 'arthur', 'Merlin urges Arthur to keep the protective scabbard.'],
  ['morte-book-2-chapter-11-source-8', 'accolon', 'Arthur entrusts it to Morgan. The account then says Morgan gives the original to Accolon and makes an imitation.'],
  ['morte-book-4-chapter-10-source-6', null, 'Arthur pulls the scabbard from Accolon and throws it away on the field.'],
  ['morte-book-4-chapter-14-source-7', 'morgan', 'Morgan takes the scabbard while Arthur sleeps. The text does not describe how it was recovered from the field.'],
  ['morte-book-4-chapter-14-source-14', null, 'Morgan has the scabbard thrown into deep water, where it sinks.'],
]
const grailId = 'morte-item-grail'
const grailImageId = 'morte-image-grail'
world.blobs.push({
  ...stamp, id: grailImageId, mimeType: 'image/webp',
  dataBase64: fs.readFileSync(read('./art/grail.webp')).toString('base64'),
})
world.items.push({
  ...stamp, id: grailId, name: 'The Holy Grail',
  description: 'The sacred vessel Malory also calls the Sangreal.',
  iconType: 'artifact', imageId: grailImageId, tags: [], isCollective: false,
})
const grailMoments = [
  ['morte-book-11-chapter-4-source-7', null, 'A maiden bears the Grail in procession at Corbin.'],
  ['morte-book-11-chapter-4-source-8', null, 'The maiden vanishes with the Grail.'],
  ['morte-book-11-chapter-14-source-2', null, 'The Grail passes, and both wounded knights recover.'],
  ['morte-book-13-chapter-18-source-2', null, 'The Grail and a candlestick appear at the cross.'],
  ['morte-book-17-chapter-22-source-10', null, 'A hand takes the Grail and the spear to heaven.'],
]
const strangeSwordId = 'morte-item-sword-with-strange-girdles'
const strangeSheathId = 'morte-item-mover-of-blood'
world.items.push(
  {...stamp, id: strangeSwordId, name: 'The sword aboard the ship',
    description: 'The sword found beside the bed aboard the ship.', iconType: 'artifact',
    imageId: null, tags: [], isCollective: false},
  {...stamp, id: strangeSheathId, name: 'The sheath aboard the ship',
    description: 'The sheath fitted to the sword found aboard the ship.', iconType: 'artifact',
    imageId: null, tags: [], isCollective: false},
)
const strangeSwordMoments = [
  ['morte-book-17-chapter-3-source-2', null, 'The questers find the sword half drawn beside the bed.'],
  ['morte-book-17-chapter-3-source-4', null, 'Percivale and Bors try and fail to grip the sword.'],
  ['morte-book-17-chapter-7-source-7', null, 'The fellowship learns the name Sword with the Strange Girdles.'],
  ['morte-book-17-chapter-7-source-8', 'galahad', 'Galahad grips and receives the sword.'],
  ['morte-book-17-chapter-10-source-6', 'galahad', 'Galahad wields the sword in battle.'],
  ['morte-book-17-chapter-13-source-10', 'galahad', 'Launcelot examines and kisses Galahad’s sword.'],
]
const strangeSheathMoments = [
  ['morte-book-17-chapter-4-source', null, 'The questers examine the sheath and its plain girdle.'],
  ['morte-book-17-chapter-7-source-7', null, 'Percivale’s sister fits the new girdle and names the sheath Mover of Blood.'],
  ['morte-book-17-chapter-7-source-8', 'galahad', 'Galahad receives the sword with the newly fitted sheath.'],
]
const josephSwordId = 'morte-item-joseph-sword'
world.items.push({
  ...stamp, id: josephSwordId, name: 'Joseph’s sword',
  description: 'The sword Eliazar brings to the questers at Carbonek.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const josephSwordMoments = [
  ['morte-book-17-chapter-19-source-5', null,
    'Eliazar brings the fragments. Bors and Percivale each try to join them.', 'broken'],
  ['morte-book-17-chapter-19-source-6', 'bors',
    'Galahad joins the fragments, and the restored sword is given to Bors.'],
]
const riverSwordId = 'morte-item-floating-stone-sword'
world.items.push({
  ...stamp, id: riverSwordId, name: 'The damsel’s sword',
  description: 'The blade a visiting damsel brings to Arthur’s court.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const riverSwordMoments = [
  ['morte-book-2-chapter-2-source-4', 'balin', 'Balin draws the sword from the damsel’s sheath.'],
  ['morte-book-2-chapter-2-source-5', 'balin', 'Balin keeps the blade when the damsel asks him to return it.'],
  ['morte-book-2-chapter-19-source-3', 'merlin', 'Merlin takes Balin’s sword and replaces its pommel.'],
  ['morte-book-2-chapter-19-source-8', null, 'Merlin sets the sword in a marble stone that floats on the water.'],
  ['morte-book-13-chapter-2-source-7', null, 'Arthur and the knights see the stone and its sword in the river.'],
  ['morte-book-13-chapter-2-source-8', null, 'The barons read the gold letters on the pommel.'],
  ['morte-book-13-chapter-2-source-9', null, 'Launcelot declines to attempt to draw it.'],
  ['morte-book-13-chapter-5-source-3', 'galahad', 'Galahad draws the sword and sheathes it.'],
  ['morte-book-13-chapter-5-source-4', 'galahad', 'Galahad identifies the blade as Balin’s.'],
]
const gawaineLetterId = 'morte-item-gawaine-letter'
const letterWrittenAt = 'morte-book-21-chapter-2-source-5'
world.items.push({
  ...stamp, id: gawaineLetterId, name: 'Gawaine’s letter',
  description: 'The letter Gawaine writes to Launcelot at Dover.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const gawaineLetterMoments = [
  [letterWrittenAt, 'gawaine', 'Gawaine writes to Launcelot, forgives him, and asks him to come to Arthur’s aid.'],
  [letterEvent.id, 'launcelot', 'Launcelot receives the letter in France.'],
]
const letterFactId = 'morte-fact-gawaine-letter'
world.knowledgeFacts.push({
  ...stamp, id: letterFactId, title: 'Gawaine’s request to Launcelot',
  description: 'Gawaine asks Launcelot to help Arthur and visit his tomb.',
  tags: [], originEventId: letterWrittenAt, readerLearnsAtEventId: letterWrittenAt,
})
world.knowledgeReveals.push({
  ...stamp, id: 'morte-reveal-gawaine-letter-launcelot', factId: letterFactId,
  characterId: characterId('launcelot'), eventId: letterEvent.id,
  note: 'Launcelot receives the letter after Gawaine’s death.',
})
const elaineLetterId = 'morte-item-elaine-letter'
const elaineBargeId = 'morte-item-elaine-barge'
world.items.push(
  {...stamp, id: elaineLetterId, name: 'Elaine’s letter',
    description: 'The letter Elaine of Astolat dictates to her brother Tirre.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: false},
  {...stamp, id: elaineBargeId, name: 'Elaine’s black barge',
    description: 'A boat covered in black samite and steered by one man.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: false},
)
const elaineLetterMoments = [
  ['morte-book-18-chapter-19-source-9', 'tirre-astolat', 'Tirre writes the letter as Elaine dictates.'],
  ['morte-book-18-chapter-20-source-5', 'arthur', 'Guenever notices the letter, and Arthur takes it from Elaine’s right hand.'],
  ['morte-book-18-chapter-20-source-7', null, 'Launcelot hears the letter read aloud.'],
]
const elaineBargeMoments = [
  ['morte-book-18-chapter-19-source-12', null, 'The boatman carries Elaine’s body and bed along the Thames to Westminster.'],
  ['morte-book-18-chapter-20-source', null, 'Arthur and Guenever see the black barge.'],
  ['morte-book-18-chapter-20-source-4', null, 'Arthur and Guenever board the barge.'],
  ['morte-book-18-chapter-20-source-10', null, 'After the burial, the boatman goes back with the barge.'],
]
const churchyardSwordId = 'morte-item-churchyard-sword'
world.items.push({
  ...stamp, id: churchyardSwordId, name: 'The sword in the churchyard stone',
  description: 'The sword first seen in the anvil at the London churchyard.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const churchyardSwordMoments = [
  ['morte-book-1-chapter-5-source-5', null, 'The sword is found in the anvil, with an inscription about the rightful king.'],
  ['morte-book-1-chapter-5-source-14', 'arthur', 'Arthur draws the sword at the churchyard stile.'],
  ['morte-book-1-chapter-5-source-15', 'kay', 'Arthur brings the sword to Kay.'],
  ['morte-book-1-chapter-5-source-20', null, 'Arthur puts the sword back into the anvil for Ector’s test.'],
  ['morte-book-1-chapter-6-source-2', 'arthur', 'Arthur draws the sword again after Ector and Kay fail.'],
]
const roundTableItemId = 'morte-item-round-table'
world.items.push({
  ...stamp, id: roundTableItemId, name: 'The Round Table',
  description: 'The table Uther gave Leodegrance, which Leodegrance offers to Arthur.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const roundTableMoments = [
  ['morte-book-3-chapter-1-source-7', null, 'Leodegrance promises Arthur the table and describes its full company of 150 knights.'],
  ['morte-book-3-chapter-1-source-8', null, 'The table and a company of one hundred knights leave with Guenever and Merlin.'],
  ['morte-book-3-chapter-2-source-5', null, 'The seats are blessed.'],
  ['morte-book-3-chapter-2-source-7', null, 'Names in gold are seen at the seats. The text says two places remain empty.'],
]
const perilousSeatId = 'morte-item-siege-perilous'
world.items.push({
  ...stamp, id: perilousSeatId, name: 'The Siege Perilous',
  description: 'The perilous seat at the Round Table, left vacant for its appointed knight.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const perilousSeatMoments = [
  ['morte-book-11-chapter-1-source-2', null, 'The seat remains vacant as a hermit foretells the coming of its occupant.'],
  ['morte-book-13-chapter-2-source-4', null, 'Launcelot examines the new inscription and says the seat will be filled that day.'],
  ['morte-book-13-chapter-4-source-4', null, 'The guide seats Galahad safely beside Launcelot.'],
]
const papalBullsId = 'morte-item-papal-bulls'
const safeConductId = 'morte-item-queen-safe-conduct'
world.items.push(
  {...stamp, id: papalBullsId, name: 'The papal bulls',
    description: 'The writings the Bishop of Rochester brings to Arthur.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: true},
  {...stamp, id: safeConductId, name: 'Arthur’s sealed assurance',
    description: 'The written promise of safe passage and immunity for the queen’s return.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: false},
)
const papalBullsMoments = [
  ['morte-book-20-chapter-14-source', 'bishop-rochester-peace-envoy', 'The bishop presents the papal bulls at Carlisle.'],
  ['morte-book-20-chapter-14-source-5', 'bishop-rochester-peace-envoy', 'The bishop shows the papal writings to Launcelot.'],
]
const safeConductMoments = [
  ['morte-book-20-chapter-14-source-2', 'bishop-rochester-peace-envoy', 'The bishop receives Arthur’s written assurance under the great seal.'],
  ['morte-book-20-chapter-14-source-5', 'bishop-rochester-peace-envoy', 'Launcelot accepts the assurance when the bishop shows him the seal.'],
]
const mordredLettersId = 'morte-item-mordred-letters'
world.items.push({
  ...stamp, id: mordredLettersId, name: 'Mordred’s forged letters',
  description: 'Letters made to appear as news from overseas.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: true,
})
const mordredLettersMoments = [
  [mordredForgery, null, 'Mordred uses the letters to circulate the false account of Arthur’s death.'],
]
const sarrasTableImageId = 'morte-image-sarras-silver-table'
world.blobs.push({
  ...stamp, id: sarrasTableImageId, mimeType: 'image/webp',
  dataBase64: fs.readFileSync(read('./art/silver-table.webp')).toString('base64'),
})
const grailShrineImageId = 'morte-image-grail-shrine'
world.blobs.push({
  ...stamp, id: grailShrineImageId, mimeType: 'image/webp',
  dataBase64: fs.readFileSync(read('./art/golden-shrine.webp')).toString('base64'),
})
const grailSpearImageId = 'morte-image-grail-spear'
world.blobs.push({
  ...stamp, id: grailSpearImageId, mimeType: 'image/webp',
  dataBase64: fs.readFileSync(read('./art/grail-spear.webp')).toString('base64'),
})
const sarrasTableId = 'morte-item-sarras-silver-table'
const grailShrineId = 'morte-item-grail-shrine'
const grailSpearId = 'morte-item-grail-spear'
world.items.push(
  {...stamp, id: sarrasTableId, name: 'The silver table',
    description: 'The table the three companions carry from the ship at Sarras.',
    iconType: 'artifact', imageId: sarrasTableImageId, tags: [], isCollective: false},
  {...stamp, id: grailShrineId, name: 'The golden shrine',
    description: 'A chest of gold and precious stones made to cover the Grail.',
    iconType: 'artifact', imageId: grailShrineImageId, tags: [], isCollective: false},
  {...stamp, id: grailSpearId, name: 'The bleeding spear',
    description: 'The spear brought forward during the service at Carbonek.',
    iconType: 'artifact', imageId: grailSpearImageId, tags: [], isCollective: false},
)
const sarrasTableMoments = [
  ['morte-book-17-chapter-21-source-11', null, 'Galahad, Percivale, and Bors carry the table toward the city.'],
  ['morte-book-17-chapter-21-source-12', null, 'An old man is healed at the gate and helps the companions carry the table.'],
  ['morte-book-17-chapter-22-source-4', null, 'The gold and jewel chest is made over the silver table.'],
]
const grailShrineMoments = [
  ['morte-book-17-chapter-22-source-4', null, 'Galahad commissions the shrine that covers the Grail.'],
]
const grailSpearMoments = [
  ['morte-book-17-chapter-20-source-4', null, 'The bleeding spear is brought forward in the service at Carbonek.'],
  ['morte-book-17-chapter-22-source-10', null, 'The hand takes the spear and the Grail away.'],
]
const corbinRobeId = 'morte-item-castor-scarlet-robe'
world.items.push({
  ...stamp, id: corbinRobeId, name: 'Castor’s scarlet gift',
  description: 'The scarlet robe Castor gives Launcelot at Corbin.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const corbinRobeMoments = [
  ['morte-book-12-chapter-4-source-2', 'launcelot', 'Castor gives Launcelot a scarlet robe and the rest of his attire.'],
  ['morte-book-12-chapter-4-source-3', 'launcelot', 'Newly dressed, Launcelot goes into the garden and sleeps by the well.'],
]
const tristramHarpId = 'morte-item-tristram-harp'
world.items.push({
  ...stamp, id: tristramHarpId, name: 'Tristram’s harp',
  description: 'The harp on which Tristram taught the lady at Adtherp’s castle to play.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const tristramHarpMoments = [
  ['morte-book-9-chapter-17-source-8', null, 'The lady says she has a harp of Tristram’s and recalls his teaching.'],
  ['morte-book-9-chapter-17-source-10', 'tristram', 'Tristram plays the harp the lady sent him. The handoff is left unstated.'],
  ['morte-book-9-chapter-17-source-11', null, 'The lady plays to draw him back and Tristram sometimes plays in turn. The passage gives no last holder.'],
]
const loveDrinkId = 'morte-item-love-drink'
world.items.push({
  ...stamp, id: loveDrinkId, name: 'The love drink',
  description: 'A drink prepared by the queen of Ireland for Isoud and King Mark.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const loveDrinkMoments = [
  ['morte-book-8-chapter-24-source-5', null, 'The queen entrusts the drink to Bragwaine and Gouvernail for the wedding.'],
  ['morte-book-8-chapter-24-source-6', null, 'A small gold flask stands beside Tristram and Isoud in the cabin.'],
  ['morte-book-8-chapter-24-source-7', null, 'Tristram takes up the flask, and he and Isoud drink from it.'],
]
const surluseLauncelotGarmentId = 'morte-item-surluse-launcelot-garment'
const surluseDinadanGarmentId = 'morte-item-surluse-dinadan-garment'
world.items.push(
  {...stamp, id: surluseLauncelotGarmentId, name: 'The maiden’s garment worn over armour',
    description: 'A freshly attired garment worn as a disguise in the Surluse lists.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: false},
  {...stamp, id: surluseDinadanGarmentId, name: 'The garment put on Dinadan',
    description: 'A woman’s garment put on Dinadan in the wood beside the Surluse lists.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: false},
)

const urbinoBannerId = 'morte-item-urbino-banner'
world.items.push({
  ...stamp, id: urbinoBannerId, name: 'The king’s banner at Urbino',
  description: 'Arthur’s banner carried by the outriders at Urbino.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const urbinoBannerMoments = [
  ['morte-book-5-chapter-12-source-10', null, 'The outriders set the banner on the walls after taking the town.'],
  ['morte-book-5-chapter-12-source-11', null, 'Arthur sees his banner on the walls from the hill.'],
]
for (const [eventId, , notes] of urbinoBannerMoments) {
  world.itemPlacements.push({
    ...stamp, id: `morte-placement-urbino-banner-${eventId}`, itemId: urbinoBannerId,
    eventId, locationMarkerId: 'morte-place-urbino-book-five-walls', sortKey: 0, notes,
  })
}

const galatineId = 'morte-item-galatine'
world.items.push({
  ...stamp, id: galatineId, name: 'Galatine',
  description: 'The sword carried by Sir Gawaine.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})

const colgrevanceHarnessId = 'morte-item-colgrevance-harness'
world.items.push({
  ...stamp, id: colgrevanceHarnessId, name: 'Colgrevance’s harness',
  description: 'The armour worn by Colgrevance of Gore at the doorway in Carlisle.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})

const lionesSilverCupId = 'morte-item-liones-silver-cup'
const lionesSilverCupPlaced = 'morte-book-8-chapter-2-source-4'
world.items.push({
  ...stamp, id: lionesSilverCupId, name: 'Silver drinking vessel',
  description: 'A silver vessel left in the children’s chamber at the royal household of Liones.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
world.itemPlacements.push({
  ...stamp, id: 'morte-placement-liones-silver-cup', itemId: lionesSilverCupId,
  eventId: lionesSilverCupPlaced, locationMarkerId: 'morte-place-liones-royal-household-quarters',
  sortKey: 0, notes: 'The vessel is placed where Tristram and the other children are together.',
})

const turquinePrisonKeysId = 'morte-item-turquine-prison-keys'
world.items.push({
  ...stamp, id: turquinePrisonKeysId, name: 'Keys to Turquine’s prison',
  description: 'The set of keys kept by the porter at Turquine’s manor.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})

const herlewsSpearFragmentId = 'morte-item-herlews-spear-fragment'
const herlewsFragmentLodged = 'morte-book-2-chapter-14-source-15'
world.items.push({
  ...stamp, id: herlewsSpearFragmentId, name: 'Fragment of the spear that killed Herlews',
  description: 'A broken shaft carried by the maiden who travelled with Sir Herlews.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
world.itemPlacements.push({
  ...stamp, id: 'morte-placement-herlews-spear-fragment', itemId: herlewsSpearFragmentId,
  eventId: herlewsFragmentLodged, locationMarkerId: 'morte-place-pellam-castle-hall',
  sortKey: 0, notes: 'The fragment remains in Garlon’s body at the feast.',
})

const boudwinDoubletId = 'morte-item-boudwin-doublet'
const boudwinShirtId = 'morte-item-boudwin-shirt'
world.items.push(
  {...stamp, id: boudwinDoubletId, name: 'Boudwin’s doublet',
    description: 'The doublet Anglides keeps among her husband’s clothes.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: false},
  {...stamp, id: boudwinShirtId, name: 'Boudwin’s shirt',
    description: 'The linen shirt Anglides keeps among her husband’s clothes.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: false},
)
const anglidesKeepsClothes = 'morte-book-10-chapter-32-source-8'
const anglidesShowsClothes = 'morte-book-10-chapter-34-source-6'

const windsorArrowId = 'morte-item-windsor-hunting-arrow'
world.items.push({
  ...stamp, id: windsorArrowId, name: 'The Windsor hunting arrow',
  description: 'The arrow loosed by the huntress beside the well in Windsor Forest.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})

const bleiseBattleAccountId = 'morte-item-bleise-battle-account'
world.items.push({
  ...stamp, id: bleiseBattleAccountId, name: 'Bleise’s written account of the battle',
  description: 'Bleise’s account of the battle as Merlin tells it to him.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})

const monasteryCrownId = 'morte-item-monastery-crown'
const monasteryCrownPlaced = 'morte-book-14-chapter-3-source-5'
world.items.push({
  ...stamp, id: monasteryCrownId, name: 'The wounded king’s crown',
  description: 'The gold crown worn by the wounded king at the fortified monastery.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
world.itemPlacements.push({
  ...stamp, id: 'morte-placement-monastery-crown', itemId: monasteryCrownId,
  eventId: monasteryCrownPlaced, locationMarkerId: 'morte-place-evelake-monastery-altar',
  sortKey: 0, notes: 'The king removes his crown and has it set on the altar.',
})

const carlisleRingExchange = 'morte-book-20-chapter-4-source-10'
const carlisleQueenRingId = 'morte-item-carlisle-queen-ring'
const carlisleLauncelotRingId = 'morte-item-carlisle-launcelot-ring'
world.items.push(
  {...stamp, id: carlisleQueenRingId, name: 'Ring given by Guenever at Carlisle',
    description: 'The ring Guenever gives Launcelot when they part at Carlisle. Its appearance is editorial.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: false},
  {...stamp, id: carlisleLauncelotRingId, name: 'Ring given by Launcelot at Carlisle',
    description: 'The ring Launcelot gives Guenever when they part at Carlisle. Its appearance is editorial.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: false},
)

const tuscanCityKeysId = 'morte-item-tuscan-city-keys'
world.items.push({
  ...stamp, id: tuscanCityKeysId, name: 'Keys of the Tuscan city',
  description: 'The set of keys brought out from the walled city in Book V.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})

const priamusVialId = 'morte-item-priamus-four-waters'
world.items.push({
  ...stamp, id: priamusVialId, name: 'Vial of the four waters',
  description: 'A vial containing the waters that the narrator says came from paradise.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})

const goneriesGloveId = 'morte-item-goneries-glove'
world.items.push({
  ...stamp, id: goneriesGloveId, name: 'Goneries’s glove',
  description: 'The glove Goneries casts to challenge anyone who will fight in the maiden’s name.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})

const breunorCoatId = 'morte-item-breunor-torn-coat'
world.items.push({
  ...stamp, id: breunorCoatId, name: 'The torn coat of cloth of gold',
  description: 'A rich over-garment cut in several places, which sits awkwardly on the young man who wears it to court.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const breunorCoatMoments = [
  ['morte-book-9-chapter-1-source', 'la-cote-male-taile', 'Breunor wears the ill-fitting coat to court, where Kay mocks it.', 'damaged'],
  ['morte-book-9-chapter-1-source-2', 'la-cote-male-taile', "Breunor says he wears his father's coat as he found it and will keep it until he is avenged.", 'damaged'],
  ['morte-book-9-chapter-2-source-6', 'la-cote-male-taile', 'The maiden points to the cuts in the coat as she warns the new knight.', 'damaged'],
]

const whiteHandShieldId = 'morte-item-white-hand-shield'
world.items.push({
  ...stamp, id: whiteHandShieldId, name: 'Black shield with the white hand',
  description: 'A black shield bearing a painted white hand holding a sword.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const whiteHandShieldMoments = [
  ['morte-book-9-chapter-2-source', 'maledisant', 'The maiden brings the shield to the court.'],
  ['morte-book-9-chapter-2-source-2', 'maledisant', 'The maiden recounts why the wounded knight sent her with his shield.'],
  ['morte-book-9-chapter-2-source-4', null, 'Kay handles the shield but declines the adventure.'],
  ['morte-book-9-chapter-2-source-5', 'la-cote-male-taile', 'La Cote Male Taile undertakes to take the shield and the adventure.'],
  ['morte-book-9-chapter-7-source-6', 'la-cote-male-taile', 'The shield prompts the bridge keepers to admit only one rider at a time.'],
]

const chapelSwordId = 'morte-item-chapel-perilous-sword'
const chapelSilkId = 'morte-item-chapel-perilous-silk'
world.items.push(
  {...stamp, id: chapelSwordId, name: 'The sword from the chapel',
    description: 'A sword lying beside the shrouded figure in the Chapel Perilous.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: false},
  {...stamp, id: chapelSilkId, name: 'The piece of silk',
    description: 'A piece of silk cut from the cloth in the Chapel Perilous.',
    iconType: 'artifact', imageId: null, tags: [], isCollective: false},
)
const chapelSwordMoments = [
  ['morte-book-6-chapter-15-source-6', 'launcelot', 'Launcelot takes the sword from beside the shrouded figure.'],
  ['morte-book-6-chapter-15-source-7', 'launcelot', 'Launcelot keeps the sword when the figures in the churchyard demand it.'],
  ['morte-book-6-chapter-15-source-8', 'launcelot', 'Launcelot refuses to leave the sword when the maiden asks him to.'],
  ['morte-book-6-chapter-15-source-11', 'launcelot', 'Launcelot rides away with the sword.'],
  ['morte-book-6-chapter-15-source-15', 'launcelot', "Launcelot touches Meliot's wounds with Gilbert's sword."],
]
const chapelSilkMoments = [
  ['morte-book-6-chapter-15-source-5', 'launcelot', 'Launcelot cuts and takes a piece of the silk.'],
  ['morte-book-6-chapter-15-source-11', 'launcelot', 'Launcelot rides away with the piece of silk.'],
  ['morte-book-6-chapter-15-source-15', 'launcelot', 'Launcelot wipes the wounds with the piece of silk.'],
]
const elaineSleeveId = 'morte-item-elaine-sleeve'
world.items.push({
  ...stamp, id: elaineSleeveId, name: 'Elaine’s red sleeve',
  description: 'A scarlet sleeve embroidered with large pearls.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const elaineSleeveMoments = [
  ['morte-book-18-chapter-9-source-9', 'launcelot', 'Elaine brings the sleeve to Launcelot, who accepts it.'],
  ['morte-book-18-chapter-10-source-2', null, 'Launcelot has the sleeve carried with him to Winchester.'],
  ['morte-book-18-chapter-10-source-6', 'launcelot', 'Launcelot fastens the sleeve to his helmet.'],
]
const launcelotShieldId = 'morte-item-launcelot-shield'
world.items.push({
  ...stamp, id: launcelotShieldId, name: 'Launcelot’s own shield',
  description: 'A shield bearing Launcelot’s familiar arms.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const launcelotShieldMoments = [
  ['morte-book-18-chapter-9-source-10', 'elaine-astolat', 'Launcelot leaves his own shield with Elaine for safekeeping.'],
  ['morte-book-18-chapter-14-source-2', null, 'Gawaine removes the case and recognizes Launcelot’s arms.'],
]
const tirreShieldId = 'morte-item-tirre-white-shield'
world.items.push({
  ...stamp, id: tirreShieldId, name: 'Tirre’s white shield',
  description: 'The white shield Bernard offers to lend Launcelot for the jousts.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const tirreShieldMoments = [
  ['morte-book-18-chapter-9-source-6', null, 'Bernard offers the shield of his wounded elder son, Tirre.'],
  ['morte-book-18-chapter-10-source-2', 'launcelot', 'Launcelot rides toward Winchester with the borrowed white shield.'],
]
const oliveBranchesId = 'morte-item-escort-olive-branches'
world.items.push({
  ...stamp, id: oliveBranchesId, name: 'The escort’s olive branches',
  description: 'Olive branches carried by the knights in Guenever’s ceremonial escort.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: true,
})
const oliveBranchesMoments = [
  ['morte-book-20-chapter-14-source-8', null, 'Launcelot’s escort carries olive branches as tokens of peace.'],
]
const arthurBargeId = 'morte-item-arthur-barge'
world.items.push({
  ...stamp, id: arthurBargeId, name: 'Arthur’s barge',
  description: 'The vessel that waits at the shore to receive the wounded king.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const arthurBargeMoments = [
  ['morte-book-21-chapter-5-source-9', null, 'Bedevere sets Arthur aboard the waiting barge.'],
  ['morte-book-21-chapter-5-source-10', null, 'The women row away with Arthur aboard.'],
]
for (const [eventId, , notes] of arthurBargeMoments) {
  world.itemPlacements.push({
    ...stamp, id: `morte-placement-arthur-barge-${eventId}`, itemId: arthurBargeId,
    eventId, locationMarkerId: 'morte-place-final-shore-water', sortKey: 0, notes,
  })
}
// These places change within scenes whose cast positions do not establish
// the item's position. Record the place itself at its first use.
world.locationSnapshots ??= []
for (const [id, eventId, locationMarkerId, status, notes] of [
  ['urbino-banner-on-walls', 'morte-book-5-chapter-12-source-10', 'morte-place-urbino-book-five-walls',
    'Arthur’s banner displayed', 'The outriders set the banner on the city walls after taking Urbino.'],
  ['excalibur-hiding-place', 'morte-book-21-chapter-5-source-4', 'morte-place-final-shore-trees',
    'Sword concealed', 'Bedevere hides Excalibur under a tree before returning to Arthur.'],
  ['arthur-barge-landing-water', 'morte-book-21-chapter-5-source-9', 'morte-place-final-shore-water',
    'Barge at the landing', 'Bedevere places Arthur aboard the vessel that has come to the shore.'],
]) {
  const event = world.events.find(row => row.id === eventId)
  const chapter = world.chapters.find(row => row.id === event?.chapterId)
  assert.ok(event && chapter && world.locationMarkers.some(marker => marker.id === locationMarkerId), id)
  world.locationSnapshots.push({
    ...stamp, id: `morte-location-state-${id}`, eventId, locationMarkerId,
    sortKey: chapter.number + event.sortOrder / 1_000_000, status, notes,
  })
}
const hermitageTombId = 'morte-item-hermitage-tomb'
const markFirstForgedLetterId = 'morte-item-mark-first-forged-letter'
world.items.push({
  ...stamp, id: markFirstForgedLetterId, name: 'Mark’s first counterfeit papal letter',
  description: 'A false summons addressed to Mark. The parchment and seal are editorial.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const markFirstForgedLetterMoments = [
  ['morte-book-10-chapter-51-source-2', 'mark-forged-papal-letter-clerk', 'Mark commissions the forgery and has a clerk bear it to him.'],
  ['morte-book-10-chapter-51-source-3', 'mark-forged-papal-letter-clerk', 'The clerk takes the letter to Tristram with Mark’s conditional offer of release.'],
  ['morte-book-10-chapter-51-source-4', null, 'Tristram refuses the offer. The clerk brings back his answer, and the text gives no further custody for the letter.'],
]
const bagdemagusShieldsId = 'morte-item-bagdemagus-four-white-shields'
world.items.push({
  ...stamp, id: bagdemagusShieldsId, name: 'Four plain white shields',
  description: 'Four blank shields sent for Launcelot and his three companions. The shapes and finish are editorial.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: true,
})
const isoudRecognitionRingId = 'morte-item-isoud-recognition-ring'
world.items.push({
  ...stamp, id: isoudRecognitionRingId, name: 'The ring Isoud sends to Launcelot',
  description: 'A ring sent with a message identifying Tristram. Its metal and setting are editorial.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const markSecondForgedLetterId = 'morte-item-mark-second-forged-letter'
world.items.push({
  ...stamp, id: markSecondForgedLetterId, name: 'Mark’s second counterfeit papal letter',
  description: 'A false summons that names Tristram personally. The vellum, cord and seal are editorial.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const pelleasSwordId = 'morte-item-pelleas-sword'
world.items.push({
  ...stamp, id: pelleasSwordId, name: 'Pelleas’s sword',
  description: 'Sir Pelleas’s sword. Its illustrated blade and hilt are editorial.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const pelleasSwordMoments = [
  ['morte-book-4-chapter-22-source-17', null, 'Pelleas draws his sword and leaves it across the sleepers’ throats.'],
  ['morte-book-4-chapter-22-source-20', null, 'Ettard wakes and recognizes the sword. Its later removal is unreported.'],
]
for (const [eventId, , notes] of pelleasSwordMoments) {
  world.itemPlacements.push({
    ...stamp, id: `morte-placement-pelleas-sword-${eventId}`, itemId: pelleasSwordId,
    eventId, locationMarkerId: 'morte-place-ettard-pavilions-red', sortKey: 0, notes,
  })
}
const horseBierId = 'morte-item-horse-bier'
world.items.push({
  ...stamp, id: horseBierId, name: 'The horse bier',
  description: 'A bier carried by horses in the funeral procession.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
const hermitageTombEvent = 'morte-book-21-chapter-6-source'
world.items.push({
  ...stamp, id: hermitageTombId, name: 'The newly made tomb',
  description: 'A freshly made tomb beside which the hermit prays.',
  iconType: 'artifact', imageId: null, tags: [], isCollective: false,
})
world.itemPlacements.push({
  ...stamp, id: 'morte-placement-hermitage-tomb', itemId: hermitageTombId,
  eventId: hermitageTombEvent, locationMarkerId: 'morte-place-glastonbury-hermitage-chapel',
  sortKey: 0, notes: 'Bedevere sees the new tomb when he enters the chapel.',
})
for (const [itemId, moments] of [[excaliburId, excaliburMoments], [scabbardId, scabbardMoments], [grailId, grailMoments],
  [strangeSwordId, strangeSwordMoments], [strangeSheathId, strangeSheathMoments], [josephSwordId, josephSwordMoments],
  [riverSwordId, riverSwordMoments], [gawaineLetterId, gawaineLetterMoments],
  [elaineLetterId, elaineLetterMoments], [elaineBargeId, elaineBargeMoments],
  [churchyardSwordId, churchyardSwordMoments], [roundTableItemId, roundTableMoments],
  [perilousSeatId, perilousSeatMoments],
  [papalBullsId, papalBullsMoments], [safeConductId, safeConductMoments],
  [mordredLettersId, mordredLettersMoments],
  [sarrasTableId, sarrasTableMoments], [grailShrineId, grailShrineMoments], [grailSpearId, grailSpearMoments],
  [corbinRobeId, corbinRobeMoments],
  [tristramHarpId, tristramHarpMoments],
  [surluseLauncelotGarmentId, [
    [surluseDisguise, 'launcelot', 'Launcelot puts the garment over his armour.'],
    ['morte-book-10-chapter-49-source-6', 'launcelot', 'Launcelot is still disguised when he meets Dinadan in the lists.'],
  ]],
  [surluseDinadanGarmentId, [
    ['morte-book-10-chapter-49-source-7', 'dinadan', 'The party puts the garment on Dinadan in the wood, then brings him back to the field.'],
  ]],
  [urbinoBannerId, urbinoBannerMoments],
  [pelleasSwordId, pelleasSwordMoments],
  [markFirstForgedLetterId, markFirstForgedLetterMoments],
  [bagdemagusShieldsId, [
    ['morte-book-6-chapter-6-source-9', null, 'Bagdemagus sends three knights to Launcelot with the four white shields.'],
    ['morte-book-6-chapter-6-source-10', null, 'The party waits in the wood with the shields supplied for the tournament.'],
  ]],
  [isoudRecognitionRingId, [
    ['morte-book-10-chapter-52-source-4', null, 'Isoud sends the ring to Launcelot with word that the disguised rider is Tristram. Launcelot gets the message and declines to joust. The text does not state who keeps the ring.'],
  ]],
  [markSecondForgedLetterId, [
    ['morte-book-10-chapter-51-source-5', 'tristram', 'Mark forges a second summons. The clerk hands it to Tristram, who examines it and recognizes Mark’s forgery. The clerk returns to Mark without any stated return of the letter.'],
  ]],
  [galatineId, [
    ['morte-book-5-chapter-6-source-12', 'gawaine', 'Gawaine draws Galatine when he rides to rescue Bors.'],
    ['morte-book-5-chapter-10-source-2', 'gawaine', 'Gawaine uses Galatine in the encounter by the wood.'],
  ]],
  [colgrevanceHarnessId, [
    ['morte-book-20-chapter-4-source-3', null, 'Colgrevance falls at the threshold still wearing his armour.'],
    ['morte-book-20-chapter-4-source-4', 'launcelot', 'Guenever and her ladies help Launcelot put on the fallen knight’s armour.'],
    ['morte-book-20-chapter-4-source-5', 'launcelot', 'Now armed, Launcelot offers to answer before Arthur the next day.'],
    ['morte-book-20-chapter-4-source-6', 'launcelot', 'Launcelot remains in the harness as the offer is rejected.'],
    ['morte-book-20-chapter-4-source-7', 'launcelot', 'Launcelot opens the door and breaks through the besiegers.'],
    ['morte-book-20-chapter-4-source-8', 'launcelot', 'Launcelot wounds Mordred during the same encounter.'],
    ['morte-book-20-chapter-4-source-9', 'launcelot', 'Launcelot returns to the queen. No removal of the harness is narrated.'],
    ['morte-book-20-chapter-4-source-10', 'launcelot', 'Launcelot takes leave. Later custody of the harness is unstated.'],
  ]],
  [lionesSilverCupId, [
    [lionesSilverCupPlaced, null, 'A poisoned drink is placed in the children’s chamber.'],
    ['morte-book-8-chapter-2-source-5', null, 'The queen’s son drinks from the silver vessel. The vessel’s later custody is unstated.'],
  ]],
  [turquinePrisonKeysId, [
    ['morte-book-6-chapter-9-source-7', 'gaheris', 'Gaheris takes the keys from the porter.'],
    ['morte-book-6-chapter-9-source-8', 'gaheris', 'Gaheris opens the prison door and lets the captives out. Later custody of the keys is unstated.'],
  ]],
  [herlewsSpearFragmentId, [
    ['morte-book-2-chapter-12-source-11', 'herlews-guide-maiden', 'The maiden carries the broken shaft after Herlews is killed.', 'broken'],
    ['morte-book-2-chapter-14-source-14', 'balin', 'The maiden hands the fragment to Balin at Pellam’s feast.', 'broken'],
    [herlewsFragmentLodged, null, 'The fragment remains in Garlon’s body. Later custody is unstated.', 'broken'],
  ]],
  [boudwinDoubletId, [
    [anglidesKeepsClothes, 'anglides', 'Anglides secretly keeps her husband’s doublet.'],
    [anglidesShowsClothes, 'anglides', 'Anglides shows Alisander the stained doublet during the knighting mass.'],
    [anglidesAccount, 'anglides', 'Anglides identifies the doublet as his father’s. Its later custody is unstated.'],
  ]],
  [boudwinShirtId, [
    [anglidesKeepsClothes, 'anglides', 'Anglides secretly keeps her husband’s shirt.'],
    [anglidesShowsClothes, 'anglides', 'Anglides shows Alisander the shirt alongside the doublet.'],
    [anglidesAccount, 'anglides', 'Anglides identifies the shirt as his father’s and tells him how Boudwin died.'],
    ['morte-book-10-chapter-36-source', 'alisander-orphelin', 'Alisander leaves with the shirt his mother gives him.'],
  ]],
  [windsorArrowId, [
    [windsorAccident, null, 'The arrow misses the hind and strikes Launcelot.'],
    [windsorShooterSeen, null, 'Launcelot wakes wounded and sees the huntress.'],
    [windsorApology, null, 'The huntress apologizes while Launcelot is still wounded.'],
    ['morte-book-18-chapter-22-source-2', null, 'The shaft comes free, but the head remains lodged.', 'broken'],
    ['morte-book-18-chapter-22-source-3', null, 'Brasias extracts the head. The text gives no later custody for the pieces.', 'broken'],
  ]],
  [bleiseBattleAccountId, [
    ['morte-book-1-chapter-17-source-12', 'bleise', 'Bleise writes down how the battle began, who took part, and how it ended.'],
  ]],
  [monasteryCrownId, [
    ['morte-book-14-chapter-3-source-4', 'evelake', 'The wounded king uncovers his head, showing his crown.'],
    [monasteryCrownPlaced, null, 'The king removes the crown and orders it set on the altar. The bearer is unnamed.'],
  ]],
  [carlisleQueenRingId, [[carlisleRingExchange, 'launcelot', 'Launcelot receives a ring from Guenever.']]],
  [carlisleLauncelotRingId, [[carlisleRingExchange, 'guenever', 'Guenever receives a ring from Launcelot.']]],
  [tuscanCityKeysId, [
    ['morte-book-5-chapter-12-source-6', 'arthur', 'The duke’s eldest son brings the keys from the city and delivers them to Arthur.'],
  ]],
  [priamusVialId, [
    ['morte-book-5-chapter-10-source-12', 'priamus', 'Priamus takes the vial from his page and uses the waters after applying balm.'],
  ]],
  [goneriesGloveId, [
    ['morte-book-10-chapter-41-source-10', 'goneries-dispossessed-maiden', 'Goneries casts the glove and the maiden takes it up.'],
  ]],
  [breunorCoatId, breunorCoatMoments],
  [whiteHandShieldId, whiteHandShieldMoments],
  [chapelSwordId, chapelSwordMoments], [chapelSilkId, chapelSilkMoments],
  [loveDrinkId, loveDrinkMoments], [elaineSleeveId, elaineSleeveMoments],
  [launcelotShieldId, launcelotShieldMoments], [tirreShieldId, tirreShieldMoments],
  [oliveBranchesId, oliveBranchesMoments], [arthurBargeId, arthurBargeMoments],
  [horseBierId, [
    ['morte-book-21-chapter-11-source-6', null, 'The horse bier carries Guenever from Almesbury to Glastonbury.'],
    ['morte-book-21-chapter-12-source-7', null, 'The fellowship carries Launcelot to Joyous Gard on the same bier.'],
  ]],
  [hermitageTombId, [
    [hermitageTombEvent, null, 'Bedevere finds the hermit praying beside the new tomb.'],
    ['morte-book-21-chapter-6-source-2', null, 'The hermit recounts the burial and says he cannot identify the body with certainty.'],
    [tombInference, null, 'Bedevere concludes that the tomb holds Arthur.'],
  ]]]) {
  for (const [eventId, holder, notes, condition = 'intact'] of moments) {
    const event = eventById.get(eventId)
    assert.ok(event, eventId)
    event.involvedItemIds.push(itemId)
    if (holder) {
      const snapshot = world.characterSnapshots.find(row =>
        row.eventId === eventId && row.characterId === characterId(holder))
      assert.ok(snapshot, `Missing item holder at ${eventId}`)
      snapshot.inventoryItemIds.push(itemId)
    }
    world.itemSnapshots.push({
      ...stamp, id: `${itemId}-state-${eventId}`, itemId: itemId,
      eventId, sortKey: event.sortOrder, condition, notes,
    })
  }
}

// Keep the reviewed wounds through later appearances, including scenes
// where the prose turns to another subject while the knight is onstage.
for (const [identity, phases] of [
  ['gareth', [
    ['morte-book-7-chapter-22-source-5', 'The wound in Gareth’s thigh is still fresh.'],
    ['morte-book-7-chapter-22-source-10', 'Gareth is nearly recovered from his thigh wound.'],
    ['morte-book-7-chapter-23-source', 'Gareth’s thigh wound has reopened.'],
    ['morte-book-7-chapter-23-source-4', 'Gareth’s bleeding has stopped. The thigh wound still needs healing.'],
    ['morte-book-7-chapter-26-source-6', null],
  ]],
  ['launcelot', [
    ['morte-book-18-chapter-11-source-5', 'A broken spearhead remains lodged in Launcelot’s side.'],
    ['morte-book-18-chapter-12-source-6', 'The spearhead is out. Launcelot is still recovering from the wound in his side.'],
    ['morte-book-18-chapter-17-source-5', 'Launcelot’s side wound has reopened.'],
    ['morte-book-18-chapter-17-source-9', 'Baudwin has stopped the bleeding. Launcelot still needs to recover.'],
    ['morte-book-18-chapter-19-source-6', null],
  ]],
  ['tristram', [
    ['morte-book-10-chapter-87-source-6', 'Tristram is still recovering from the accidental arrow wound.'],
    ['morte-book-10-chapter-88-source-7', null],
  ]],
  ['gawaine', [
    ['morte-book-20-chapter-21-source-6', 'Gawaine is recovering from the blow to his head in the first Benwick duel.'],
    ['morte-book-20-chapter-22-source-3', 'Gawaine can ride again. The head wound remains vulnerable.'],
    ['morte-book-20-chapter-22-source-8', 'The second duel has reopened Gawaine’s head wound.'],
    ['morte-book-20-chapter-22-source-10', 'Gawaine has regained enough strength to plan another duel.'],
    ['morte-book-21-chapter-2-source-3', 'Gawaine lies gravely wounded in the boat.'],
    ['morte-book-21-chapter-2-source-4', 'Gawaine says a blow at Dover reopened his old wound.'],
    ['morte-book-21-chapter-2-source-7', null],
  ]],
]) {
  const snapshots = world.characterSnapshots.filter(snapshot => snapshot.characterId === characterId(identity))
  for (const [index, [eventId, note]] of phases.entries()) {
    assert.ok(snapshots.some(snapshot => snapshot.eventId === eventId && (note === null || snapshot.isAlive)),
      `Missing injury milestone: ${identity} at ${eventId}`)
    if (note === null) continue
    const from = eventById.get(eventId).sortOrder
    const to = eventById.get(phases[index + 1][0]).sortOrder
    assert.ok(from < to, eventId)
    for (const snapshot of snapshots) {
      if (snapshot.isAlive && snapshot.sortKey > from && snapshot.sortKey < to) {
        snapshot.statusNotes = `${snapshot.statusNotes} ${note}`.trim()
      }
    }
  }
}

applyScenePacing(world)

validateManuscript(world)
assert.equal(world.timelines.length, 1, 'The Everyman text follows one reading sequence')
for (const [position, event] of world.events.entries()) {
  assert.equal(event.timelineId, world.timelines[0].id, event.id)
  assert.equal(event.sortOrder, position, event.id)
  assert.equal(event.inWorldTime, position, event.id)
  assert.ok(Number.isFinite(event.travelDays) && event.travelDays >= 0, event.id)
  assert.ok(Number.isInteger(event.tension) && event.tension >= 1 && event.tension <= 5, event.id)
}
const expected = world.events.flatMap(event => event.involvedCharacterIds.map(id => `${event.id}/${id}`))
const actual = world.characterSnapshots.map(row => `${row.eventId}/${row.characterId}`)
assert.deepEqual(actual, expected)
assert.equal(new Set(actual).size, actual.length)
for (const fact of world.knowledgeFacts) {
  const event = world.events.find(row => row.id === fact.readerLearnsAtEventId)
  assert.ok(event)
  const deathTag = fact.tags.find(tag => tag.startsWith('offstage-death:'))
  if (!deathTag) continue
  const subject = deathTag.slice('offstage-death:'.length)
  assert.ok(!event.involvedCharacterIds.includes(subject), fact.id)
}
for (const character of world.characters) {
  let previousOrder = -1
  for (const change of character.nameChanges) {
    const event = eventById.get(change.eventId)
    // The narrator names Hellawes after she leaves the scene.
    const narratorNamesHellawes = character.id === hellawes.id && change.eventId === hellawesNarratorReport
    const narratorNamesBargeQueen = character.id === characterId('arthur-barge-waste-lands-queen') &&
      change.eventId === 'morte-book-21-chapter-6-source-6' &&
      world.sceneTexts.find(scene => scene.eventId === change.eventId)?.text.includes('the third was the Queen of the Waste Lands')
    const brotherNamesEvelake = character.id === evelake.id && change.eventId === evelakeNamedByBrother &&
      world.sceneTexts.find(scene => scene.eventId === change.eventId)?.text.includes('a king whose name was Evelake')
    const narratorNamesMordrains = character.id === evelake.id && change.eventId === mordrainsNamedAtAbbey &&
      world.sceneTexts.find(scene => scene.eventId === change.eventId)?.text.includes('the abbey where King Mordrains was')
    const persantNamesBrother = change.eventId === persantNamesBrothers &&
      persantBrotherDisclosures.some(([identity, , , , witness]) =>
        characterId(identity) === character.id &&
        world.sceneTexts.find(scene => scene.eventId === change.eventId)?.text.includes(witness))
    assert.ok(event && (event.involvedCharacterIds.includes(character.id) || narratorNamesHellawes ||
      narratorNamesBargeQueen || brotherNamesEvelake || narratorNamesMordrains || persantNamesBrother),
      change.eventId)
    assert.ok(event.sortOrder > previousOrder, change.eventId)
    previousOrder = event.sortOrder
  }
}
for (const [identity, alias, eventId, evidence = `Sir ${alias}`] of laterKnightAliases) {
  assert.ok(eventById.get(eventId)?.involvedCharacterIds.includes(characterId(identity)), eventId)
  assert.ok(world.sceneTexts.find(scene => scene.eventId === eventId)?.text.includes(evidence),
    `Missing source spelling for ${identity}: ${alias}`)
}
const factsById = new Map(world.knowledgeFacts.map(fact => [fact.id, fact]))
assert.equal(factsById.size, world.knowledgeFacts.length, 'Duplicate knowledge fact')
for (const reveal of world.knowledgeReveals) {
  const fact = factsById.get(reveal.factId)
  const event = eventById.get(reveal.eventId)
  assert.ok(fact && event?.involvedCharacterIds.includes(reveal.characterId), reveal.id)
  const origin = eventById.get(fact.originEventId)
  assert.ok(origin && origin.sortOrder <= event.sortOrder, reveal.id)
}
const documentedReturns = new Set([
  'morte-book-7-chapter-26-source-10', 'morte-book-7-chapter-28-source-2',
  'morte-book-7-chapter-29-source-2', 'morte-book-7-chapter-29-source-3',
])
const linetRestorations = new Set([
  'morte-book-7-chapter-22-source-8', 'morte-book-7-chapter-23-source-4',
])
const deadCharacters = new Set()
for (const snapshot of world.characterSnapshots) {
  if (!snapshot.isAlive) {
    deadCharacters.add(snapshot.characterId)
  } else if (snapshot.characterId === characterId('linet-restored-night-knight') &&
      linetRestorations.delete(snapshot.eventId)) {
    assert.ok(deadCharacters.delete(snapshot.characterId), `Missing death before restoration: ${snapshot.id}`)
  } else if (deadCharacters.has(snapshot.characterId)) {
    assert.ok(snapshot.characterId === characterId('turquine') && documentedReturns.has(snapshot.eventId),
      `Living appearance after recorded death: ${snapshot.id}`)
  }
}
assert.equal(linetRestorations.size, 0, 'Missing staged restoration by Linet')
for (const [itemId, filename] of [
  [churchyardSwordId, 'churchyard-sword.webp'],
  [riverSwordId, 'damsel-sword.webp'],
  [elaineBargeId, 'elaine-barge.webp'],
  [elaineLetterId, 'elaine-letter.webp'],
  [gawaineLetterId, 'gawaine-letter.webp'],
  [papalBullsId, 'papal-bulls.webp'],
  [safeConductId, 'sealed-assurance.webp'],
  [mordredLettersId, 'mordred-letters.webp'],
  [corbinRobeId, 'castor-scarlet-robe.webp'],
  [tristramHarpId, 'tristram-harp.webp'],
  [loveDrinkId, 'love-drink.webp'],
  [surluseLauncelotGarmentId, 'surluse-launcelot-garment.webp'],
  [surluseDinadanGarmentId, 'surluse-dinadan-garment.webp'],
  [urbinoBannerId, 'urbino-banner.webp'],
  [galatineId, 'galatine.webp'],
  [colgrevanceHarnessId, 'colgrevance-harness.webp'],
  [lionesSilverCupId, 'liones-silver-cup.webp'],
  [turquinePrisonKeysId, 'turquine-prison-keys.webp'],
  [herlewsSpearFragmentId, 'herlews-spear-fragment.webp'],
  [boudwinDoubletId, 'boudwin-doublet.webp'],
  [boudwinShirtId, 'boudwin-shirt.webp'],
  [windsorArrowId, 'windsor-hunting-arrow.webp'],
  [bleiseBattleAccountId, 'bleise-record-of-battle.webp'],
  [monasteryCrownId, 'evelake-crown-matched.webp'],
  [carlisleQueenRingId, 'carlisle-queens-exchange-ring.webp'],
  [carlisleLauncelotRingId, 'carlisle-launcelot-exchange-ring.webp'],
  [pelleasSwordId, 'pelleas-sword.webp'],
  [markFirstForgedLetterId, 'mark-first-forged-letter.webp'],
  [markSecondForgedLetterId, 'mark-second-forged-letter.webp'],
  [isoudRecognitionRingId, 'isoud-recognition-ring.webp'],
  [bagdemagusShieldsId, 'bagdemagus-four-white-shields.webp'],
  [tuscanCityKeysId, 'tuscan-city-keys.webp'],
  [priamusVialId, 'priamus-four-waters.webp'],
  [goneriesGloveId, 'goneries-glove.webp'],
  [breunorCoatId, 'breunor-torn-coat.webp'],
  [whiteHandShieldId, 'white-hand-shield.webp'],
  [chapelSwordId, 'chapel-perilous-sword.webp'],
  [chapelSilkId, 'chapel-perilous-silk.webp'],
  [elaineSleeveId, 'elaine-sleeve.webp'],
  [launcelotShieldId, 'launcelot-shield.webp'],
  [tirreShieldId, 'tirre-white-shield.webp'],
  [oliveBranchesId, 'escort-olive-branches.webp'],
  [arthurBargeId, 'arthur-barge.webp'],
  [hermitageTombId, 'hermitage-tomb.webp'],
  [horseBierId, 'horse-bier.webp'],
  ['morte-item-mover-of-blood', 'ship-sheath.webp'],
  ['morte-item-sword-with-strange-girdles', 'ship-sword.webp'],
  ['morte-item-joseph-sword', 'joseph-sword.webp'],
  [roundTableItemId, 'round-table.webp'],
  [perilousSeatId, 'siege-perilous.webp'],
]) {
  const item = world.items.find(row => row.id === itemId)
  assert.ok(item && !item.imageId, itemId)
  const imageId = itemId.replace('morte-item-', 'morte-image-')
  world.blobs.push({...stamp, id: imageId, mimeType: 'image/webp',
    dataBase64: fs.readFileSync(read(`./art/${filename}`)).toString('base64')})
  item.imageId = imageId
}
const itemsById = new Map(world.items.map(item => [item.id, item]))
const itemKey = (eventId, itemId) => JSON.stringify([eventId, itemId])
const itemStates = new Set()
for (const state of world.itemSnapshots) {
  const key = itemKey(state.eventId, state.itemId)
  assert.ok(itemsById.has(state.itemId), state.id)
  assert.ok(eventById.get(state.eventId)?.involvedItemIds.includes(state.itemId), state.id)
  assert.ok(!itemStates.has(key), `Duplicate item state: ${key}`)
  itemStates.add(key)
}
for (const event of world.events) {
  assert.equal(new Set(event.involvedItemIds).size, event.involvedItemIds.length, event.id)
  for (const itemId of event.involvedItemIds) assert.ok(itemStates.has(itemKey(event.id, itemId)), event.id)
}
const holders = new Map()
for (const snapshot of world.characterSnapshots) {
  assert.equal(new Set(snapshot.inventoryItemIds).size, snapshot.inventoryItemIds.length, snapshot.id)
  for (const itemId of snapshot.inventoryItemIds) {
    const key = itemKey(snapshot.eventId, itemId)
    const item = itemsById.get(itemId)
    assert.ok(item && itemStates.has(key), snapshot.id)
    if (!item.isCollective) assert.ok(!holders.has(key), `Conflicting holders for ${key}`)
    holders.set(key, snapshot.characterId)
  }
}
const mapsById = new Map(world.mapLayers.map(layer => [layer.id, layer]))
const routeMarkersById = new Map(world.locationMarkers.map(marker => [marker.id, marker]))
for (const route of world.mapRoutes) {
  const layer = mapsById.get(route.mapLayerId)
  assert.ok(layer && route.waypoints.length >= 2, route.id)
  for (const waypoint of route.waypoints) {
    if (typeof waypoint === 'string') {
      assert.equal(routeMarkersById.get(waypoint)?.mapLayerId, layer.id, `${route.id}: ${waypoint}`)
    } else {
      assert.ok(Number.isFinite(waypoint.x) && waypoint.x >= 0 && waypoint.x <= layer.imageWidth &&
        Number.isFinite(waypoint.y) && waypoint.y >= 0 && waypoint.y <= layer.imageHeight, route.id)
    }
  }
}
const locationsById = new Map(world.locationMarkers.map(marker => [marker.id, marker]))
const locationIllustrations = [
  ['morte-place-westminster-stake', 'westminster-stake'],
  ['morte-place-london-church-churchyard', 'london-churchyard'],
  ['morte-place-castle-dangerous-vale', 'castle-dangerous-vale'],
  ['morte-place-lanceor-mountain-saddle', 'lanceor-mountain-saddle'],
  ['morte-place-gringamore-castle-hall', 'gringamore-castle-hall'],
  ['morte-place-baudwin-hermitage-bedchamber', 'baudwin-hermitage-bedchamber'],
  ['morte-place-astolat-house', 'astolat-house'],
  ['morte-place-balan-island-field', 'balan-island-field'],
  ['morte-place-belleus-pavilion-interior', 'belleus-pavilion'],
  ['morte-place-benwick-gate', 'benwick-gate'],
  ['morte-place-benwick-joust-ground', 'benwick-joust-ground'],
  ['morte-place-benwick-royal-precinct', 'benwick-royal-precinct'],
  ['morte-place-bleise-northumberland-dwelling-dwelling', 'bleise-dwelling'],
  ['morte-place-brandegore-court-court', 'brandegore-court'],
  ['morte-place-bedegraine-field', 'bedegraine-field'],
  ['morte-place-bors-lionel-hermitage-chapel', 'bors-lionel-hermitage-chapel'],
  ['morte-place-camelot-court', 'camelot-royal-court'],
  ['morte-place-camelot-riverbank', 'camelot-riverbank'],
  ['morte-place-carbonek-hall', 'carbonek-hall'],
  ['morte-place-carlisle-court', 'carlisle-court'],
  ['morte-place-carlisle-meadow', 'carlisle-meadow'],
  ['morte-place-carlion-court', 'carlion-court'],
  ['morte-place-carlion-fountain-spring', 'carlion-fountain-spring'],
  ['morte-place-castle-dangerous-meadow', 'castle-dangerous-meadow'],
  ['morte-place-castle-maidens-field', 'castle-maidens-field'],
  ['morte-place-corbin-hall', 'corbin-hall'],
  ['morte-place-corbin-castle', 'corbin-castle'],
  ['morte-place-damas-ontzlake-field', 'damas-ontzlake-field'],
  ['morte-place-glastonbury-hermitage-chapel', 'glastonbury-hermitage-chapel'],
  ['morte-place-guenever-london-court-hall', 'guenever-london-court-hall'],
  ['morte-place-guenever-london-chamber', 'guenever-london-chamber'],
  ['morte-place-tintagil-castle', 'tintagil-castle-royal-hall'],
  ['morte-place-joyous-gard-lower-court', 'joyous-gard-lower-court'],
  ['morte-place-joyous-gard-fortress', 'joyous-gard-fortress'],
  ['morte-place-lonazep-field', 'lonazep-field'],
  ['morte-place-lonazep-priory', 'lonazep-priory-window'],
  ['morte-place-lonazep-well', 'lonazep-well-pavilions'],
  ['morte-place-nacien-hermitage', 'nacien-hermitage'],
  ['morte-place-pellam-castle-hall', 'pellam-castle-hall'],
  ['morte-place-pluere-field-castle', 'pluere-gate'],
  ['morte-place-pluere-field-field', 'pluere-castle-field'],
  ['morte-place-prewedding-court-hall', 'prewedding-court-hall'],
  ['morte-place-salisbury-field', 'salisbury-field'],
  ['morte-place-sarras-waterfront', 'sarras-waterfront'],
  ['morte-place-ship-of-faith-deck', 'ship-of-faith-deck'],
  ['morte-place-surluse-precinct-court', 'surluse-precinct-court'],
  ['morte-place-surluse-tournament', 'surluse-tournament'],
  ['morte-place-turquine-ford-ford', 'turquine-ford'],
  ['morte-place-westminster-meadow', 'westminster-meadow'],
  ['morte-place-westminster-candlemas-field', 'westminster-candlemas-field'],
  ['morte-place-winchester-tournament-field', 'winchester-tournament-field'],
]
for (const [markerId, artwork] of locationIllustrations) {
  const marker = locationsById.get(markerId)
  assert.ok(marker && !marker.imageId, markerId)
  const imageId = `morte-image-location-${artwork}`
  world.blobs.push({...stamp, id: imageId, mimeType: 'image/webp',
    dataBase64: fs.readFileSync(read(`./art/location-${artwork}.webp`)).toString('base64')})
  marker.imageId = imageId
}
const blobsById = new Map(world.blobs.map(blob => [blob.id, blob]))
const readingOrder = new Map(world.events.map((event, index) => [event.id, index]))
const firstPlaceUse = new Map()
for (const [eventId, markerId] of [
  ...world.events.map(event => [event.id, event.locationMarkerId]),
  ...world.characterSnapshots.map(snapshot => [snapshot.eventId, snapshot.currentLocationMarkerId]),
  ...world.locationSnapshots.map(snapshot => [snapshot.eventId, snapshot.locationMarkerId]),
]) {
  if (!markerId) continue
  const index = readingOrder.get(eventId)
  assert.ok(index !== undefined && locationsById.has(markerId), `Invalid place use: ${eventId} / ${markerId}`)
  firstPlaceUse.set(markerId, Math.min(firstPlaceUse.get(markerId) ?? Infinity, index))
}
const placedItems = new Set()
for (const placement of world.itemPlacements) {
  const key = itemKey(placement.eventId, placement.itemId)
  const item = itemsById.get(placement.itemId)
  assert.ok(item && itemStates.has(key) && locationsById.has(placement.locationMarkerId), placement.id)
  assert.ok(firstPlaceUse.get(placement.locationMarkerId) <= readingOrder.get(placement.eventId),
    `Item placement precedes the reader's discovery of its location: ${placement.id}`)
  if (!item.isCollective) {
    assert.ok(!holders.has(key) && !placedItems.has(key), `Conflicting placement: ${key}`)
  }
  placedItems.add(key)
}
for (const event of world.events) {
  if (event.locationMarkerId) assert.ok(locationsById.has(event.locationMarkerId), event.id)
}
for (const snapshot of world.characterSnapshots) {
  if (snapshot.currentLocationMarkerId) assert.ok(locationsById.has(snapshot.currentLocationMarkerId), snapshot.id)
}
const gatewaysByLayer = new Map()
for (const marker of world.locationMarkers) {
  if (marker.mapLayerId === null) {
    assert.equal(marker.linkedMapLayerId, null, `Unplaced gateway: ${marker.id}`)
    continue
  }
  const layer = mapsById.get(marker.mapLayerId)
  assert.ok(layer, `Missing map for ${marker.id}`)
  assert.ok(marker.x > 0 && marker.x < layer.imageWidth &&
    marker.y > 0 && marker.y < layer.imageHeight, `Marker outside map: ${marker.id}`)
  if (!marker.linkedMapLayerId) continue
  const child = mapsById.get(marker.linkedMapLayerId)
  assert.equal(child?.parentMapId, layer.id, `Invalid gateway: ${marker.id}`)
  assert.ok(!gatewaysByLayer.has(child.id), `Multiple parent gateways: ${child.id}`)
  gatewaysByLayer.set(child.id, marker.id)
}
const mapsUsedInReading = new Set([
  ...world.events.map(event => locationsById.get(event.locationMarkerId)?.mapLayerId),
  ...world.characterSnapshots.map(snapshot => snapshot.currentMapLayerId),
])
for (const layer of world.mapLayers) {
  assert.ok(mapsUsedInReading.has(layer.id), `No reading scene reveals map: ${layer.id}`)
  assert.ok(blobsById.get(layer.imageId)?.dataBase64, `Missing relief image: ${layer.id}`)
  const ancestors = new Set([layer.id])
  let ancestor = layer
  while (ancestor.parentMapId) {
    assert.ok(gatewaysByLayer.has(ancestor.id), `Missing parent gateway: ${ancestor.id}`)
    assert.ok(!ancestors.has(ancestor.parentMapId), `Map hierarchy cycle: ${layer.id}`)
    ancestors.add(ancestor.parentMapId)
    ancestor = mapsById.get(ancestor.parentMapId)
  }
}
for (const relationship of [...world.relationships, ...world.relationshipSnapshots]) {
  assert.ok(['positive', 'neutral', 'negative', 'complex'].includes(relationship.sentiment),
    `Invalid relationship sentiment: ${relationship.id}`)
  assert.ok(['weak', 'moderate', 'strong', 'bond'].includes(relationship.strength),
    `Invalid relationship strength: ${relationship.id}`)
}
const artworkOwners = new Map()
for (const [ownerId, imageId] of [
  [world.world.id, world.world.coverImageId],
  ...world.mapLayers.map(row => [row.id, row.imageId]),
  ...world.locationMarkers.map(row => [row.id, row.imageId]),
  ...world.items.map(row => [row.id, row.imageId]),
  ...world.characters.map(row => [row.id, row.portraitImageId]),
]) {
  if (!imageId) continue
  const blob = blobsById.get(imageId)
  assert.ok(blob?.dataBase64 && blob.mimeType.startsWith('image/'), `Missing artwork for ${ownerId}`)
  const digest = createHash('sha256').update(Buffer.from(blob.dataBase64, 'base64')).digest('hex')
  assert.ok(!artworkOwners.has(digest), `Duplicate artwork for ${ownerId} and ${artworkOwners.get(digest)}`)
  artworkOwners.set(digest, ownerId)
}
const output = process.argv[2] ?? read('./reading-preview.pwk')
validatePreviewReferences(world)
// Preserve the normal PWK JSON layout while keeping the encoded artwork out
// of a single V8 string. The reader still needs to parse the whole download.
const file = fs.createWriteStream(output)
const written = finished(file)
written.catch(() => {}) // A write may fail before we reach the final await.
async function writeJsonChunks(chunks) {
  for (const chunk of chunks) {
    if (!file.write(chunk, 'utf8')) await once(file, 'drain')
  }
}
function* packageChunks() {
  yield '{'
  for (const [index, [key, value]] of Object.entries(world).entries()) {
    if (index) yield ','
    yield JSON.stringify(key) + ':'
    if (key !== 'blobs') {
      yield JSON.stringify(value)
      continue
    }
    yield '['
    for (const [blobIndex, blob] of value.entries()) {
      if (blobIndex) yield ','
      yield JSON.stringify(blob)
    }
    yield ']'
  }
  yield '}\n'
}
try {
  await writeJsonChunks(packageChunks())
  file.end()
  await written
} catch (error) {
  file.destroy()
  throw error
}
console.log(`Wrote authoring preview: ${world.events.length} scenes, ${world.characterSnapshots.length} principal cast snapshots.`)
