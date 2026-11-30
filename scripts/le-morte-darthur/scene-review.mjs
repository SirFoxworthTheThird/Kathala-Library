// First source-reading/boundary pass. These are proposed cuts, not a completed
// cast/snapshot audit. Each anchor must occur once in its source chapter.
// Much of Everyman is printed as one long paragraph per chapter. The explicit
// sentence/clause anchors below preserve prose bytes while separating changes
// of place, time, participating people and custody inside those paragraphs.
import {bookOneContinuation} from './review-book-1-continuation.mjs'
import {bookTwoReview} from './review-book-2.mjs'
import {bookThreeReview} from './review-book-3.mjs'
import {bookFourReview} from './review-book-4.mjs'
import {bookFiveReview} from './review-book-5.mjs'
import {bookSixReview} from './review-book-6.mjs'
import {bookSevenReview} from './review-book-7.mjs'
import {bookEightReview} from './review-book-8.mjs'
import {bookNineReview} from './review-book-9.mjs'
import {bookTenReview} from './review-book-10.mjs'
import {bookElevenReview} from './review-book-11.mjs'
import {bookTwelveReview} from './review-book-12.mjs'
import {bookThirteenReview} from './review-book-13.mjs'
import {bookFourteenReview} from './review-book-14.mjs'
import {bookFifteenReview} from './review-book-15.mjs'
import {bookSixteenReview} from './review-book-16.mjs'
import {bookSeventeenReview} from './review-book-17.mjs'
import {bookEighteenReview} from './review-book-18.mjs'
import {bookNineteenReview} from './review-book-19.mjs'
import {bookTwentyReview} from './review-book-20.mjs'
import {bookTwentyOneReview} from './review-book-21.mjs'
import assert from 'node:assert/strict'
export const sceneReview = [
  {book:1, chapter:1, castAudit:'OPEN', notes:'Separate the summons and messenger reports from direct meetings. The king’s opening court is unnamed; do not assign London. Ulfius’s encounter with Merlin has no established location.', scenes:[
    ['', 'The duke’s summons'],
    ['So when the duke and his wife were come unto the king,', 'At the king’s court'],
    ['And then she told the duke her husband,', 'Igraine’s counsel'],
    ['And in like wise as she said so they departed,', 'Departure by night'],
    ['All so soon as King Uther knew of their departing so suddenly,', 'The privy council'],
    ['So that was done, and the messengers had their answers,', 'The messengers’ answer'],
    ['Then was the king wonderly wroth. And then the king sent him plain word again,', 'The forty-day warning'],
    ['When the duke had this warning,', 'Two strong castles'],
    ['So his wife Dame Igraine he put in the castle of Tintagil,', 'Igraine at Tintagil'],
    ['and himself he put in the castle of Terrabil,', 'The duke at Terrabil'],
    ['Then in all haste came Uther with a great host,', 'Before Terrabil'],
    ['Then for pure anger and for great love of fair Igraine', 'Ulfius visits the king'],
    ['So Ulfius departed, and by adventure he met Merlin', 'A traveller in beggar’s array'],
  ]},
  {book:1, chapter:2, castAudit:'OPEN', notes:'Brastias and Jordans are the proposed likenesses, not witnesses. Keep the duke’s sortie separate from Uther at Tintagil. Igraine learns of her husband’s death but does not yet learn Uther’s identity. The sisters’ marriages/schooling are narrated across unspecified time, not one shared gathering.', scenes:[
    ['', 'Ulfius returns'],
    ['therewithal Ulfius was ware where Merlin stood', 'At the pavilion door'],
    ['Sir, said Merlin, I know all your heart every deal;', 'The king’s promise'],
    ['Now make you ready, said Merlin,', 'Merlin’s instructions'],
    ['But the duke of Tintagil espied how the king rode', 'The duke’s postern'],
    ['So after the death of the duke, King Uther lay with Igraine', 'At Tintagil'],
    ['and or day came Merlin to the king,', 'Before daybreak'],
    ['But when the lady heard tell of the duke her husband,', 'Igraine hears tidings'],
    ['Then all the barons by one assent prayed the king', 'An accord proposed'],
    ['so by the entreaty at the last the king and she met together.', 'Ulfius’s proposal'],
    ['And anon, like a lusty knight, he assented thereto', 'The morning marriage'],
    ['And King Lot of Lothian and of Orkney then wedded Margawse', 'The marriage to Lot'],
    ['and King Nentres of the land of Garlot wedded Elaine.', 'The marriage to Nentres'],
    ['And the third sister Morgan le Fay was put to school', 'Morgan’s schooling'],
    ['and after she was wedded to King Uriens', 'Morgan’s marriage'],
  ]},
  {book:1, chapter:3, castAudit:'OPEN', notes:'Igraine’s recollection of the disguised visitors does not put Brastias/Jordans in the bedroom. Ector is first discussed, then explicitly comes. Distinguish the birth, postern handoff, christening and fostering; the source does not establish the castle’s name or the baptism site.', scenes:[
    ['', 'The queen’s account'],
    ['Soon came Merlin unto the king,', 'A household proposed'],
    ['And when Sir Ector was come', 'Ector’s undertaking'],
    ['Then when the lady was delivered,', 'The cloth of gold'],
    ['So the child was delivered unto Merlin,', 'At the privy postern'],
    ['and so he bare it forth unto Sir Ector,', 'The child’s christening'],
    ["and so Sir Ector's wife nourished him", 'The foster household'],
  ]},
  {book:1, chapter:4, castAudit:'OPEN', notes:'Northern attacks are initially reported. Ulfius/Brastias participate at St Albans, but Merlin is not established there. Arthur is named as successor without being physically present at the bedside. Do not pin Igraine to the grave merely because her grief is narrated.', scenes:[
    ['', 'The king’s malady'],
    ['Sir, said Merlin, ye may not lie so as ye do,', 'Merlin’s counsel'],
    ['So it was done as Merlin had devised,', 'The horse-litter'],
    ['And at St. Albans there met with the king', 'At St Albans'],
    ['And then the king returned unto London,', 'The return to London'],
    ['And then he fell passing sore sick,', 'The barons seek counsel'],
    ['So on the morn all the barons with Merlin came', 'The royal blessing'],
    ['and then was he interred as longed to a king.', 'The court in mourning'],
  ]},
  {book:1, chapter:5, castAudit:'OPEN', notes:'The text explicitly refuses to identify London’s church as St Paul’s. Preserve that uncertainty. Ten guards are commissioned but are absent at Arthur’s arrival. Keep Kay’s ordinary sword distinct from the sword in the stone, and do not equate the latter with the later lake sword without source evidence. The Archbishop’s title does not establish Canterbury as the meeting place.', scenes:[
    ['', 'The uncertain realm'],
    ['Then Merlin went to the Archbishop of Canterbury,', 'The Archbishop’s counsel'],
    ['So the Archbishop, by the advice of Merlin,', 'The Christmas summons'],
    ["So in the greatest church of London, whether it were Paul's", 'Before day in London'],
    ['And when matins and the first mass was done,', 'The stone and anvil'],
    ['Then the people marvelled, and told it to the Archbishop.', 'The Archbishop’s instruction'],
    ['So when all masses were done all the lords went', 'The first attempts'],
    ['He is not here, said the Archbishop,', 'Ten knights appointed'],
    ["And upon New Year's Day the barons let make a jousts", 'The tournament ordained'],
    ["So upon New Year's Day, when the service was done,", 'The household rides out'],
    ['So as they rode to the jousts-ward,', 'Kay’s missing sword'],
    ['I will well, said Arthur, and rode fast after the sword,', 'The empty lodging'],
    ['Then was Arthur wroth, and said to himself,', 'Arthur’s resolve'],
    ['So when he came to the churchyard,', 'At the churchyard stile'],
    ['and took his horse and rode his way until he came', 'The sword delivered'],
    ['And as soon as Sir Kay saw the sword,', 'Kay speaks to Ector'],
    ['When Sir Ector beheld the sword,', 'Three return to the church'],
    ['And anon he made Sir Kay swear upon a book', 'Ector’s questions'],
    ['Now, said Sir Ector to Arthur, I understand', 'Ector’s understanding'],
    ['Now let me see whether ye can put the sword', 'The sword restored'],
    ['therewithal Sir Ector assayed to pull out the sword', 'Ector’s attempt'],
  ]},
  ...bookOneContinuation,
  ...bookTwoReview,
  ...bookThreeReview,
  ...bookFourReview,
  ...bookFiveReview,
  ...bookSixReview,
  ...bookSevenReview,
  ...bookEightReview,
  ...bookNineReview,
  ...bookTenReview,
  ...bookElevenReview,
  ...bookTwelveReview,
  ...bookThirteenReview,
  ...bookFourteenReview,
  ...bookFifteenReview,
  ...bookSixteenReview,
  ...bookSeventeenReview,
  ...bookEighteenReview,
  ...bookNineteenReview,
  ...bookTwentyReview,
  ...bookTwentyOneReview,
]

export function validateSceneReview(sections) {
  const keys = sceneReview.map(r => `${r.book}:${r.chapter}`)
  assert.equal(new Set(keys).size, keys.length, 'Duplicate source review entry')
  for (const review of sceneReview) {
    const section = sections.find(s => s.kind === 'narrative' && s.book === review.book && s.chapter === review.chapter)
    assert.ok(section, `Review points at missing chapter ${review.book}:${review.chapter}`)
    assert.equal(review.scenes[0][0], '', 'First cut must begin at the source section start')
    assert.ok(review.notes.trim(), 'Source findings required')
    assert.ok(sourceCuts(section).every(c => c.title.trim()))
  }
}

export function sourceCuts(section) {
  const review = sceneReview.find(r => r.book === section.book && r.chapter === section.chapter)
  if (!review) return [{offset:0, title:section.title}]
  const cuts = review.scenes.map(([anchor,title], i) => {
    if (!i) return {offset:0, title}
    const offset = section.text.indexOf(anchor)
    if (offset < 0 || section.text.indexOf(anchor, offset + 1) >= 0) throw new Error(`Non-unique/missing cut in ${section.id}: ${anchor}`)
    return {offset,title}
  })
  if (cuts.some((cut, i) => i && cut.offset <= cuts[i-1].offset)) throw new Error(`Out-of-order cuts in ${section.id}`)
  return cuts
}
