import assert from 'node:assert/strict'

// Rate the immediate stakes of each scene in reading order:
// 1 for reflection or routine, 2 for anticipation or aftermath, 3 for
// sustained pressure, 4 for acute peril or grief, and 5 for the climax.
const closingBookTension = [
  [4, 4, 3, 3, 4, 4, 3, 3, 4, 1, 3], // Usurpation and the Tower
  [4, 4, 4, 3, 4, 3, 4, 4], // Dover and Gawaine
  [2, 2, 4, 4, 4, 3, 3, 3], // The warning and proposed truce
  [4, 3, 5, 5, 5, 4, 5, 5, 4, 3, 3], // The final battle
  [3, 4, 3, 3, 3, 4, 5, 4, 5, 5, 2], // Excalibur and the barge
  [3, 3, 4, 2, 1, 2, 2], // The unidentified burial
  [2, 1, 4, 2, 1], // Guenever enters religious life
  [4, 3, 2, 4, 3, 1, 2, 2], // Launcelot returns to Dover
  [3, 2, 4, 4, 4, 3, 3], // The meeting at Almesbury
  [4, 2, 3, 2, 4, 2, 1, 1, 1, 4], // Separation and the summons
  [3, 3, 4, 3, 2, 2, 2, 3, 4, 4], // Guenever’s burial
  [3, 4, 3, 3, 4, 4, 2, 2, 3], // Launcelot’s death
  [4, 4, 2, 1, 2, 2, 1, 3, 1, 1], // The remaining companions and colophon
]
const arthurAccessionTension = [
  [2, 3, 4, 4, 4, 4, 4, 3, 3, 3, 4, 4, 3], // Igraine leaves court and Uther besieges Terrabil
  [3, 4, 5, 4, 4, 5, 4, 4, 3, 3, 4, 2, 2, 1, 2], // Merlin’s bargain and the marriages
  [4, 3, 3, 2, 5, 3, 2], // Arthur taken from Tintagil and fostered
  [4, 3, 4, 4, 3, 4, 5, 4], // Uther’s last campaign and death
  [4, 3, 3, 2, 5, 3, 4, 3, 2, 2, 3, 3, 3, 5, 4, 4, 3, 4, 4, 4, 5], // Christmas assembly and the sword drawn
  [4, 5, 4, 4, 3, 4, 4, 4, 4, 4], // The repeated trials and the claim to the crown
  [4, 5, 4, 5, 3, 2, 3], // The common petition and coronation
  [2, 3, 2, 4, 4, 4, 3, 4, 3], // The visiting kings reject Arthur
  [4, 4, 4, 4, 4, 4, 3, 5, 5, 5, 5, 5, 4], // The battle at Carlion
  [3, 3, 3, 2, 2, 4, 5, 5, 5, 2, 2, 3, 3, 3, 2, 1, 3, 2, 1, 2, 1], // The embassy to Ban and Bors and the tournament preparations
  [3, 4, 4, 4, 4, 5, 5, 5, 3, 1, 2, 2, 1, 3, 3, 2, 3, 2, 3, 3, 3, 3, 4, 3], // The jousts, the alliance, and the muster
  [3, 4, 4, 3, 3, 4], // The confederacy at Bedegraine
  [4, 4, 4, 5], // The midnight approach
  [5, 4, 4, 5, 5, 5, 5, 5, 5, 4, 5, 4, 5, 5, 5, 4, 4, 4, 4, 4, 5, 5, 5, 4, 4, 5, 5, 4, 3], // The first battle at Bedegraine and the remounts
  [5, 4, 4, 4, 5, 5, 4, 4, 4, 5, 5, 5, 4, 4, 5, 4, 5, 5], // Lot regroups and Bors enters
  [5, 5, 5, 5, 5, 5, 5, 5, 4, 5, 4, 4, 4, 3, 4, 4, 5], // Ban’s peril and the last northern rally
  [4, 4, 5, 5, 5, 5, 4, 2, 2, 2, 2, 2, 1, 3, 3, 2, 3, 4, 3], // Merlin halts the battle and Bleise records it
  [3, 2, 1, 3, 2, 3, 4, 4, 3, 3, 3, 3, 2], // Cameliard and the continuing alliance
  [2, 2, 4, 2, 4, 2, 3, 4, 2, 4, 5, 3, 4, 2, 4], // Arthur’s dream and the beast at the fountain
  [4, 4, 2, 3, 5, 4, 4, 3, 4, 3, 3], // Arthur’s parentage and the summoning of Igraine
  [5, 5, 4, 5, 2, 4, 3, 4], // Arthur acknowledges his mother and hears the squire’s appeal
  [4, 4, 4, 3, 3, 3, 4, 5], // Griflet’s knighting and encounter at the fountain
  [5, 4, 3, 4, 2, 3, 2, 5, 5, 3, 3, 5, 4, 4, 5, 4, 5, 4, 4, 5, 5, 5, 5, 5, 5], // The embassy, Merlin’s rescue, and Pellinore’s fight with Arthur
  [5, 5, 4, 4, 3, 3], // Merlin saves Arthur
  [3, 2, 2, 4, 4, 5, 3, 4, 5, 4, 3, 2, 4, 4, 3, 3, 2], // Arthur receives the sword and scabbard
  [3, 4, 4, 2, 3], // Rience’s demand and Arthur’s refusal
  [5, 5, 5, 5, 4, 4, 4], // The May-day children and the shipwreck
]
const balinAndBalanTension = [
  [3, 3, 2, 3, 4, 4, 4, 4], // The maiden and the sword test
  [2, 2, 4, 5, 4, 5, 3, 3, 3, 3], // Balin draws the sword and keeps it
  [3, 3, 5, 4, 4, 5, 5, 4, 3, 3, 2, 3], // The Lady of the Lake killed at court
  [4, 3, 3, 4], // Lanceor takes leave and Merlin explains the errand
  [3, 4, 4, 5, 5], // Lanceor pursues Balin
  [3, 4, 5, 5, 5, 4, 3, 4, 2, 3, 3], // Colombe dies and the brothers meet
  [2, 3, 4, 3, 3], // Mark orders the burial and tomb
  [3, 4, 3, 4, 4, 4, 3, 2, 3, 4], // Merlin warns Balin and meets him again
  [2, 3, 4, 5, 4, 4, 3, 3, 2, 3, 3, 4], // The capture of Rience and warning of Nero
  [4, 4, 4, 5, 5, 4, 4, 4, 5, 5, 5, 5, 5, 4, 3], // The battles at Terrabil and Lot’s death
  [3, 2, 2, 3, 4, 3, 4, 3, 4], // Lot’s tomb and the warnings
  [1, 3, 2, 3, 3, 3, 5, 5, 4, 3, 4], // The invisible stroke at Herlews
  [2, 3, 5, 3, 4, 3, 5, 4, 4, 4, 5, 2, 1, 3], // Perin killed and the castle’s blood custom
  [1, 2, 4, 4, 3, 2, 3, 2, 3, 4, 4, 5, 5, 4, 5, 5], // Garlon identified and killed at the feast
  [5, 5, 5, 5, 4, 5, 5, 5, 5], // The Dolorous Stroke and the collapse
  [4, 5, 4, 3, 4, 2, 3, 5, 4, 3, 3, 3, 4, 4], // The aftermath and the search with Garnish
  [4, 5, 5, 5, 3, 3, 4, 4, 3, 4, 4, 3, 4, 4], // Garnish’s death and the island encounter
  [4, 4, 5, 5, 5, 4, 5, 5, 5, 5, 5, 5, 4, 3, 4, 4, 5, 5, 3], // The brothers fight and recognize each other
  [3, 4, 4, 4, 4, 4, 3, 5, 3, 3], // Merlin leaves the sword in the floating stone
]
const weddingAndFirstQuestsTension = [
  [2, 2, 3, 4, 2, 2, 3, 2], // Arthur chooses Guenever and Merlin warns him
  [2, 1, 2, 2, 3, 2, 4, 3], // The Round Table is assembled
  [2, 3, 2, 2, 2, 2, 3, 3, 4, 4, 3, 5, 4], // Tor knighted and his parentage revealed
  [2, 3, 3, 3, 4, 4, 3], // Pellinore takes his seat and Gawaine remembers Lot
  [3, 1, 4, 4, 4, 3, 5, 4, 4, 3], // The wedding interrupted and the three quests commissioned
  [2, 4, 3, 4, 3, 2, 3, 4, 4, 5, 4, 4, 5], // Gawaine follows the hart and encounters Allardin
  [4, 4, 5, 4, 4, 4, 5, 4, 5, 5, 4, 4, 3, 4, 2], // Ablamar’s lady interposes
  [2, 5, 5, 5, 4, 3, 4, 4, 3, 4, 4, 4, 5, 4], // Gawaine captured and judged
  [2, 3, 3, 4, 5, 5, 4, 3, 3, 2, 2], // Tor and the pavilion knights
  [2, 2, 3, 4, 4, 3, 2, 1, 1, 2, 4, 5, 5, 5, 5], // The brachet recovered and Abelleus gives chase
  [3, 4, 4, 4, 5, 5, 2, 1, 1, 1, 2, 2, 3, 3, 3], // Tor grants the maiden’s request and returns
  [2, 4, 5, 5, 5, 2, 3, 4, 4, 4, 4, 5, 5, 5], // Pellinore passes the wounded knight and fights Hontzlake
  [4, 2, 1, 2, 3, 3, 2, 4, 2, 3, 2, 4], // The surviving knight yields and Nimue is named
  [4, 4, 5, 3, 2, 5, 4, 3, 3], // The poison plot and the bodies by the well
  [4, 3, 3, 4, 5, 4, 2, 3, 4], // Pellinore learns the truth and the fellowship swears its oath
]
const morganAndThreeKnightsTension = [
  [2, 4, 3, 2, 4, 2, 2, 3, 2, 4, 5, 4], // Nimue leaves Merlin beneath the stone
  [1, 4, 3, 4, 3, 3, 4], // The invasion of the five kings
  [5, 3, 3, 5, 5, 4, 5, 5, 5, 5, 5, 5, 4, 4, 4, 4, 5, 3, 3], // The night attack and counterattack
  [3, 2, 3, 2, 2, 2, 3, 2, 2], // The losses and the empty seats
  [3, 3, 4, 3, 2, 3, 2, 4, 4, 2], // Tor chosen and Bagdemagus finds Merlin
  [2, 3, 3, 2, 3, 3, 4, 3, 2, 3, 4, 5], // The mysterious ship and Arthur’s imprisonment
  [4, 3, 4, 4, 4, 3, 4, 4, 4], // The covenant with Damas
  [3, 4, 4, 2, 2, 3, 4, 4, 3, 3, 3, 4, 4, 4, 5], // Accolon takes the real Excalibur
  [5, 5, 4, 5, 5, 5, 5, 5, 4, 5, 5, 5], // The counterfeit blade breaks
  [5, 5, 4, 5, 5, 5, 5, 5, 4, 4, 4], // Arthur recovers Excalibur
  [4, 5, 4, 5, 4, 4, 3, 4], // Accolon confesses and Arthur grants mercy
  [3, 3, 4, 3, 3, 2, 2, 4, 5, 3, 3], // Settlement and Accolon’s death
  [4, 4, 5, 5, 5, 5, 4, 4], // Uwaine prevents Morgan killing Uriens
  [4, 3, 3, 3, 4, 4, 5, 4, 4, 3, 4, 5, 4, 5, 4, 5, 4, 3, 3], // Morgan takes and discards the scabbard
  [2, 5, 4, 4, 3, 5, 4, 5, 3, 2, 2, 3, 4, 4], // Manassen’s reversal and the gift of the mantle
  [4, 5, 5, 4, 4, 5, 4, 2, 3, 2, 3], // Nimue exposes the mantle and Uwaine departs
  [3, 3, 2, 3, 3, 4, 4], // Marhaus at the turret
  [3, 4, 3, 5, 5, 4, 4, 5, 5, 4, 3, 2, 1, 1, 2, 1, 2, 3, 3], // Marhaus and Gawaine fight, then meet the guides
  [3, 2, 3, 2, 2, 3], // The three adventures part at Arroy
  [3, 5, 4, 4, 3, 3, 3, 4, 3, 5, 4, 3, 4], // Gawaine’s encounters on the launde
  [4, 3, 2, 3, 4, 3, 4], // Gawaine offers to help Pelleas
  [4, 3, 4, 4, 3, 4, 4, 2, 3, 4, 3, 3, 5, 5, 4, 5, 5, 4, 4, 5, 3, 3, 4, 4, 4, 4, 5, 5], // Gawaine’s betrayal and Nimue’s intervention
  [3, 3, 3, 4], // Nimue and Pelleas leave and Ettard’s death is reported
  [2, 3, 2, 3, 2, 3, 4, 3, 3, 2, 4, 5], // Marhaus accepts the duke’s challenge
  [5, 5, 4, 4, 4, 3, 4, 3, 2, 4, 3, 4, 5, 5, 5, 5, 4, 2, 2, 2, 2, 2], // Marhaus defeats the duke’s party and Taulurd
  [2, 2, 2, 4, 3, 4, 4], // Uwaine takes the Lady of the Rock’s cause
  [3, 3, 5, 5, 5, 5, 5, 4, 4, 2, 3, 2, 2], // The land restored after the fight
  [2, 2, 3, 2, 2, 3, 4, 3, 2, 3, 2], // The three knights return and the seats are filled
]
const romanCampaignTension = [
  [3, 3, 5, 4, 4, 4], // The Roman embassy and the demand for tribute
  [3, 3, 3, 4, 2, 2, 4, 3, 4, 3, 4, 3, 3], // Arthur’s reply and Lucius’s levy
  [2, 2, 3, 3, 4, 3], // The English preparations and departure
  [4, 3, 3, 2], // The dream and the landing
  [4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 4, 3, 2, 2, 3], // The giant at Saint Michael’s Mount
  [3, 3, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 4, 4, 3, 3, 3], // Gainus killed and the pursuit to the wood
  [4, 3, 4, 4, 5, 4, 3, 3], // The attempt to intercept the captives
  [2, 3, 3, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 3, 4, 4, 3, 4], // Sessoine and the death of Lucius
  [2, 4, 3, 2, 3, 3, 4], // The Tuscan siege and Gawaine’s challenge
  [5, 5, 5, 5, 4, 4, 3, 4, 4, 3, 4, 4, 3, 4], // The encounter with Priamus and the healing waters
  [3, 4, 5, 5, 4, 5, 5, 5, 5, 5, 3, 2], // The foragers’ battle
  [3, 4, 5, 5, 4, 3, 3, 2, 5, 5, 4, 3, 2, 2, 3, 4, 3, 5, 3, 2, 1, 2], // The city surrenders and Arthur is crowned
]
const launcelotErrantryTension = [
  [1, 2, 2, 1, 2, 4, 5, 5, 4, 5, 4, 5], // Lionel follows the captor
  [2, 2, 3, 3, 4, 5, 4, 4, 5, 4], // Ector comes to Turquine’s prison
  [3, 4, 4, 5, 3, 3, 5, 3, 5, 4], // The four queens’ enchantment and demand
  [3, 3, 3, 3, 5, 3, 2, 2, 1], // The bargain and escape from Castle Chariot
  [4, 5, 5, 4, 4, 4, 3, 3, 1], // Belleus wounded in the mistaken encounter
  [2, 1, 2, 2, 3, 4, 3, 3, 2, 3, 3, 4], // Bagdemagus and the four white shields
  [4, 4, 4, 4, 4, 5, 5, 3, 1, 2, 3, 4, 3, 4, 3, 5, 4, 5], // Victory and the challenge at Turquine’s ford
  [5, 5, 4, 4, 4, 5, 5], // The mortal fight and the grievance over Carados
  [5, 3, 3, 4, 3, 2, 4, 5, 3, 3, 2, 1, 2, 2], // Gaheris opens the dungeon
  [3, 4, 5, 5, 5, 3, 3, 3, 2, 3, 4, 4, 3], // The guide’s rescue and the way to Tintagil
  [5, 5, 4, 2, 2, 1, 1, 2, 4, 4, 5, 4, 5, 4, 4, 2, 3, 1, 3, 3, 2], // The giants, Kay’s rescue and the exchanged armour
  [3, 3, 3, 3, 4, 3, 4, 4, 4, 5, 5, 4, 4, 2], // Gaunter, Gilmere and Raynold at the bridge
  [2, 3, 4, 4, 4, 4, 4, 2, 3], // The four knights beneath the oak
  [3, 3, 4, 4, 3, 4, 4, 3], // The blood trail and Meliot’s sister
  [4, 4, 4, 4, 4, 4, 5, 4, 4, 5, 3, 4, 3, 4, 5, 1, 2], // Chapel Perilous and Meliot’s healing
  [2, 3, 3, 2, 3, 3, 5, 5, 4, 4, 5, 5, 5, 4, 4, 3], // Phelot’s trap at the elm
  [5, 5, 4, 4, 5, 5, 5, 4, 4, 3, 4, 4, 4, 3], // Pedivere’s murder and penance
  [2, 3, 3, 3, 3, 4, 3, 3, 3, 2], // The witnesses return to Arthur’s court
]
const garethQuestTension = [
  [1, 2, 3, 3, 3, 2], // Arthur receives the unknown youth
  [3, 2, 1, 2, 4, 4], // The kitchen year and the appeal at Carlion
  [4, 3, 3, 3], // Gareth claims his remaining gifts
  [3, 4, 5, 3, 5, 5], // The fights with Kay and Launcelot
  [3, 4, 4, 3, 3, 4, 5, 5, 2, 3, 1, 3], // The private knighting and the captive’s rescue
  [2, 5, 5, 3, 3], // The two river guardians
  [3, 3, 4, 5, 5, 4, 3], // The Black Knight’s defeat
  [4, 3, 5, 5, 5, 4, 4, 5, 2], // Gareth spares the Green Knight
  [2, 3, 2, 3, 4], // Hospitality and the warning of the pass
  [3, 3, 4, 5, 5, 4, 5, 2, 3, 2], // The Red Knight of the White Tower
  [3, 2, 3, 3, 4, 4, 3], // Gareth and the messenger reconcile
  [4, 5, 5, 4, 3, 2, 4, 4, 4, 3], // Persant defeated and the encounter refused
  [1, 4, 4, 3, 3, 4], // The siege explained and Gareth’s lineage disclosed
  [3, 3, 2, 3, 1, 4, 4], // The dwarf carries messages and keeps Gareth’s name
  [2, 4, 4, 3, 4, 5, 4], // The hanged knights and the sounding of the horn
  [3, 4, 4, 5, 5], // Liones watches the champions fight
  [5, 5, 4, 4, 5, 5, 5, 4, 4], // Gareth rises again and the besieger yields
  [4, 4, 3, 2, 3, 3, 3], // The release terms and the report at court
  [3, 4, 3, 2, 4, 4, 5, 5], // The closed gate and the dwarf’s abduction
  [4, 3, 3, 2, 4, 3, 3, 3], // Gareth pursues Gringamore and regains the dwarf
  [2, 3, 3, 4, 4], // The lovers pledge fidelity and Liones names herself
  [4, 4, 3, 4, 5, 5, 5, 5, 4, 3], // The first interruption and restoration
  [5, 5, 5, 5, 4, 3, 3, 4, 3], // The second restoration and Ironside’s submission
  [3, 3, 4, 3], // Forgiveness and the news of Percard
  [2, 4, 3, 2, 3, 3], // Morgawse asks Arthur for her son
  [2, 2, 3, 3, 2, 5, 3, 3, 2, 2], // The tournament announced and Gareth healed
  [2, 1, 3, 4, 2, 1, 3, 4, 4, 4], // The changing ring and the opening jousts
  [4, 4, 4, 4, 4, 5, 4, 5, 4, 5, 4, 3], // Gareth defeats the kings in changing colours
  [4, 5, 5, 5, 4, 4, 3, 4], // The sword tournament and the ring removed
  [3, 5, 5, 4, 4, 3, 2, 3], // Gareth’s name exposed and his departure
  [3, 3, 4, 2, 3, 4, 5, 5], // The duchess’s condition and Bendelaine’s challenge
  [5, 5, 3, 5, 2, 4, 4, 5, 4], // The mourning ladies and the Duke de la Rowse
  [3, 5, 5, 4, 3, 3, 4, 4, 2, 2, 3], // Gareth and Gawaine recognize each other and the family reunites
  [2, 3, 3, 2, 2, 1, 2], // The marriage approved and the wedding appointed
  [2, 4, 3, 2, 2, 2, 3, 3, 1, 4, 4, 4, 2, 1, 1], // The weddings, homage, and Round Table admissions
]
const tristramBeginningsTension = [
  [1, 2, 4, 4, 5, 5, 5], // Tristram’s birth and Elizabeth’s death
  [4, 3, 4, 5, 5, 5, 4, 5, 5, 3], // The poisoned cups and the reprieve
  [2, 2, 1, 1, 2], // Gouvernail and Tristram’s education
  [3, 3, 4, 3, 4, 3, 3], // Anguish’s demand and Marhaus’s challenge
  [3, 3, 2, 4, 4, 4, 4, 2, 4], // Tristram volunteers and is knighted
  [3, 3, 4, 4, 4], // The landing and farewell to Gouvernail
  [4, 4, 4, 5, 5, 5, 5, 3], // The fight with Marhaus
  [5, 4, 5, 4, 5, 4, 3, 3, 4, 4], // The fatal fragment and the voyage to Ireland
  [3, 2, 2, 3, 3, 4, 3, 4], // Isoud treats Tramtrist and Hebes recognizes him
  [2, 3, 3, 5, 3, 4, 5, 4, 3, 2, 3, 2], // Palamides defeated and sworn away
  [2, 4, 4, 4, 5, 5, 5, 4], // The queen fits the fragment to the blade
  [4, 3, 2, 4, 4, 4], // Tristram explains himself and leaves Isoud
  [2, 2, 3, 3, 4, 5, 5, 5, 4], // Mark ambushes Tristram
  [3, 4, 4, 5, 4, 4, 5, 3, 3, 4, 2], // Segwarides pursues and is wounded
  [2, 4, 4, 3, 3, 4, 3, 3, 3], // Bleoberis takes the lady
  [3, 4, 4, 5, 3, 3, 2, 3], // Tristram defends Cornish knighthood
  [4, 3, 5, 4, 4, 4], // Tristram fights Bleoberis
  [4, 3, 3, 2, 3, 3, 2], // The lady chooses to return to her husband
  [4, 2, 4, 2, 3, 5, 3], // Mark’s embassy and the storm
  [3, 2, 4, 3, 4, 4], // Anguish accused and the messenger’s child taken
  [5, 3, 3, 3, 3, 3, 2, 4, 4], // The child restored and Tristram offers his aid
  [3, 4, 3, 4, 5, 5, 5, 5], // Tristram fights Blamore for Anguish
  [5, 4, 4, 3, 3, 4, 2], // Blamore spared despite refusing to yield
  [2, 4, 3, 2, 3, 3, 5, 4, 5, 4], // The love drink and captivity at Pluere
  [4, 4, 4, 5, 4, 5, 5, 5], // Pluere’s deadly custom
  [5, 5, 5, 5, 4, 3], // Breunor defeated and the custom abolished
  [4, 5, 5, 5, 5, 4, 3, 4, 3], // The haut prince makes peace with Tristram
  [2, 4, 4, 4, 4, 5, 5, 3, 2], // Launcelot rescues Gawaine
  [2, 5, 4, 4, 4, 3, 4, 4], // Bragwaine rescued and Palamides lays claim to the boon
  [4, 5, 5, 4, 4, 4, 5, 4, 3, 4, 4, 4, 3], // Isoud escapes Palamides after Lambegus falls
  [4, 4, 3, 4, 4, 4, 5, 5, 4, 3], // Tristram confronts Palamides at the gate
  [2, 3, 4, 5, 4, 4, 3, 4, 5, 3, 3], // Andred’s spying and the drawn sword
  [1, 4, 3, 3, 4, 5, 4, 4], // Mark demands another joust from the weary Lamorak
  [3, 4, 5, 5, 4, 4, 5, 5, 4, 5, 5, 5, 5], // The horn test and Tristram’s leap from the chapel
  [4, 4, 5, 5, 3, 5, 5, 4, 4, 3], // The lovers’ flight and refuge in Brittany
  [4, 3, 3, 5, 3, 4, 4, 3, 4], // Grip defeated and Tristram’s marriage
  [4, 4, 3, 5, 4, 3], // The news of Launcelot’s enmity and Lamorak’s wreck
  [5, 5, 3, 3, 3, 3, 4, 4, 4, 4], // Tristram and Lamorak reconcile on Servage
  [3, 3, 4, 5, 5, 4, 4, 4, 4, 5, 3, 4, 2], // Nabon defeated and the prisoners freed
  [2, 2, 5, 4, 4, 5, 3, 3, 4, 3, 2, 2], // Lamorak rescues Frol
  [2, 4, 4, 5, 5, 4, 4, 5, 4, 4, 5, 4, 3, 2, 1], // Lamorak’s fight and reconciliation with Belliance
]
const blackShieldAndTristramTension = [
  [3, 4, 2, 1, 5, 5, 4, 3], // Breunor’s account, the lion and knighting
  [3, 4, 3, 2, 4, 3, 2, 4], // The black shield and the unfinished quest
  [3, 4, 4, 3, 4, 2, 4, 5, 5, 5], // The young knight and the castle’s guardians
  [5, 4, 3, 4, 5, 5, 3, 3, 2, 3, 3, 1], // Escape through the postern
  [2, 3, 2, 3, 3, 4, 5, 4, 4, 4, 4], // Capture at Pendragon and Nerovens’s warning
  [4, 5, 5, 5, 4, 5, 4, 4, 2, 3, 4], // Launcelot releases the prisoners
  [2, 2, 3, 3, 4, 3, 4, 5, 5, 4, 4, 5], // Bienpensant and the bridges of Surluse
  [5, 4, 4, 4, 5, 5, 4, 5, 4, 2, 3, 2], // Launcelot fights Plenorius and frees Carados
  [2, 3, 2, 3, 4, 2], // Grants, marriage, and Beauvivante
  [3, 3, 2, 2, 3, 4, 5, 5, 5, 4], // Tristram sails and fights the unknown Lamorak
  [4, 4, 3, 5, 4, 4], // The horn grievance and the oath
  [3, 5, 1, 4, 2, 3, 3, 4], // Palomides pursues Galtisant
  [3, 3, 4, 4, 5, 4, 4, 3, 2, 4], // Lamorak quarrels with Meliagaunce
  [3, 4, 1, 5, 3, 2, 4, 3, 2], // Tristram’s encounters and Kay’s change of mind
  [4, 3, 4, 4, 4, 5, 5, 5, 5, 3, 4, 2], // Nimue and Tristram save Arthur
  [2, 2, 3, 4, 4, 4, 3, 4, 5, 5, 4], // The secret reunion and the discovered letters
  [4, 5, 2, 4, 3, 4, 4, 3, 3, 4, 3, 2], // Tristram leaves Tintagil and withdraws
  [2, 4, 3, 3, 3, 3, 4, 5, 4], // Dagonet and the shepherds
  [4, 4, 5, 4, 3, 2, 3, 2, 5, 5], // The false death and the rescue from Tawleas
  [3, 2, 4, 3, 3, 3, 2, 4, 5, 4, 4], // The brachet recognizes Tristram
  [4, 5, 5, 4, 3, 4, 3, 3], // Tristram banished rather than executed
  [3, 4, 4, 4, 4, 3, 4, 4, 5, 5, 3], // The thirty knights’ ambush broken
  [3, 4, 4, 5, 4, 4, 4, 4, 2, 1, 2], // Disputed lodging and the separated combatants
  [3, 3, 5, 2, 3, 4, 4, 3, 3, 4, 4], // The Castle of Maidens and Morgan’s plot
  [4, 4, 3, 2, 4, 4, 5, 5, 2], // Gawaine tries to rescue a lady from Breuse
  [1, 3, 4, 3, 2, 2, 4, 3], // Bragwaine brings Isoud’s letters
  [3, 3, 3, 4, 5, 3, 3, 2, 4, 3, 5, 4], // Preliminary jousts and the Cornish shield
  [4, 3, 5, 4, 5, 5, 2], // Launcelot defeats Palomides and escapes the twelve
  [3, 3, 5, 4, 3, 4, 4, 2], // The first day at the Castle of Maidens
  [3, 4, 4, 4, 5, 5, 3, 4, 5, 4, 4, 3], // Tristram ends the unequal fight
  [2, 3, 3, 3, 4, 4, 3, 4, 5, 4, 4, 3, 3, 1, 2], // Palomides’s distress beside the fountain
  [3, 4, 5, 5, 5, 5, 4, 4, 5, 4, 5], // Arthur and Tristram clash on the third day
  [4, 5, 4, 4, 3, 4, 3, 4, 5, 2, 3, 3, 4], // The wound and Launcelot’s award to Tristram
  [2, 3, 3, 1, 3, 4, 2, 5, 5], // Tristram sought and Palomides’s fall in the river
  [3, 2, 2, 2, 3, 3, 3, 2, 5, 4, 3], // The search begins and Bragwaine flees Breuse
  [2, 3, 4, 4, 5, 5, 4, 5, 4, 4, 4, 4, 5, 4, 5, 4], // The fights at Darras’s gate and the imprisonment
  [2, 3, 3, 4, 4, 3, 4, 3, 4, 5, 4, 4, 3, 4], // Mark’s ambush of Uwaine
  [3, 4, 3, 4, 5, 5, 4, 4, 5, 4, 4, 2, 2], // Kay and Gaheris defeat Mark and Andred
  [3, 4, 3, 2, 4, 3, 3, 4, 4, 4, 4, 3, 2], // Tristram’s illness and the prisoners’ release
  [4, 5, 2, 2, 4, 3, 4, 4, 3, 3, 4, 3], // Morgan imposes the painted shield
  [3, 4, 4, 5, 3], // Hemison’s fatal pursuit
  [4, 5, 3, 2, 2, 3, 2], // Hemison’s burial and the arrival at Roche Dure
  [3, 4, 5, 3, 4, 3, 3, 5, 1], // The painted shield and Arthur’s challenge
]
const tristramAtCamelotTension = [
  [3, 4, 5, 4, 3, 2, 4, 4, 4], // Morgan’s arms and the unequal fight
  [5, 4, 4, 4, 3, 4, 3, 2, 4, 5, 3, 3], // The rescue and the roadside challenges
  [4, 3, 2, 3, 3, 2, 2, 1], // Galardoun and the wounded knights
  [2, 2, 3, 4, 4, 3, 3, 2], // Tristram defers the renewed fight
  [3, 3, 4, 5, 4, 5, 4, 3, 2], // Tristram and Launcelot recognize each other
  [3, 2, 3, 3, 4, 2, 2, 3, 4, 3], // Tristram takes Marhaus’s seat
  [3, 2, 3, 3, 4, 4, 5, 4, 3, 2], // Mark plots murder and kills Bersules
  [3, 3, 2, 3, 2, 3, 4, 3, 4, 5, 2], // Lamorak spares Mark
  [3, 4, 2, 1, 4, 3], // The bridge and Berluse’s grievance
  [2, 4, 3, 5, 5, 3, 3, 4, 3], // Dinadan protects Mark and encounters Tor
  [2, 3, 1, 3, 3, 3, 2, 3], // Tor named and Mark flees
  [2, 1, 2, 3, 3, 2, 3, 3, 3, 4, 3], // Dagonet pursues Mark in borrowed armour
  [3, 4, 4, 4, 3, 5, 2, 1, 3, 3, 2], // Palomides defends Mark at the well
  [3, 3, 2, 4, 3, 4, 5, 4], // Palomides’s lament and Amant’s mortal wound
  [4, 4, 4, 3, 4, 4, 4, 3, 4, 3], // Launcelot brings Mark back to Arthur
  [2, 3, 3, 2, 2, 3, 3, 2], // Dinadan befriends Palomides
  [3, 4, 3, 4, 3, 3, 5, 3], // The red knight attacks Morgan’s custom
  [5, 3, 4, 5, 4, 2, 5, 4, 3, 4, 3], // Palomides wounded and the custom ended
  [4, 3, 4, 5, 5, 4, 4, 3, 3, 2], // Lamorak and Palomides put away their quarrel
  [3, 3, 1, 3, 3, 3, 3, 1, 3, 3, 2, 3], // The reports of Palomides and Lamorak
  [2, 3, 3, 4, 4, 5, 3, 3, 4, 5], // Lamorak wins the prize and his enemies plot
  [3, 4, 4, 3, 4, 4, 3], // Mark’s oath and Tristram’s return to Cornwall
  [2, 3, 2, 2, 3, 4, 4], // Percivale knighted and the maiden dies
  [4, 3, 4, 4, 5, 5, 4, 5, 3, 4, 4, 3], // Gaheris kills Morgawse
  [3, 3, 5, 5, 3, 4, 5, 4, 2], // Dinadan rescues the wounded fugitive
  [2, 3, 3, 2, 4, 3, 3, 4, 4, 4], // The warnings and Mark’s secret letters
  [3, 4, 3, 3, 3, 3, 2, 3], // Dinadan prepares the satirical lay
  [3, 4, 4, 4, 3, 4, 5, 5, 4, 5, 4, 4, 5, 3], // Elias invades and Tintagil is relieved
  [4, 4, 4, 5, 4, 5, 5, 5, 3, 4, 4], // The battle and the offer of single combat
  [4, 4, 4, 3, 4, 5, 5, 5, 5, 4, 5, 3, 3], // Tristram defeats Elias before both armies
  [3, 3, 4, 4, 3, 2, 4], // Eliot sings the lay and Mark suspects Tristram
  [4, 5, 4, 4, 4, 5, 4, 4, 5], // Mark kills Boudwin and his family flees
  [4, 4, 4, 4, 3, 3, 2], // Sadok shields Alisander from Mark
  [2, 2, 2, 2, 3, 4, 5], // Anglides discloses Boudwin’s murder
  [4, 3, 4, 5, 5, 5, 3, 3, 5, 4], // Sadok defies Mark and escapes
  [3, 4, 3, 3, 3, 4, 4, 4, 5, 5, 4, 4, 5, 4, 4], // Alisander’s fight with Malgrin
  [4, 3, 3, 3, 3, 5, 4, 3, 3], // Morgan confines Alisander
  [4, 3, 4, 3, 4, 4, 5, 4, 2, 3, 4, 3], // The burning of La Beale Regard
  [3, 4, 4, 3, 3, 3, 5, 2, 4, 5, 4, 2, 2], // The challenges and Mordred’s trick
  [4, 1, 2, 2, 2, 2, 3], // Alisander’s fate and the Surluse tournament
  [3, 4, 4, 4, 4, 5, 4, 4, 3, 4, 2, 4, 5, 3, 3], // The first day and Goneries’s challenge
  [4, 5, 3, 3, 4, 3, 3, 5, 4, 4, 2], // The second day and Galahalt’s amends
  [1, 4, 4, 5, 5, 2], // Archade seeks revenge
  [3, 4, 4, 4, 5, 4, 2, 3, 4, 5, 5, 4, 3], // The third day and Lamorak’s recognition
  [3, 4, 5, 3, 5, 5, 4, 3, 2], // Lamorak surrounded and rescued
  [3, 4, 4, 4, 4, 2, 3, 5, 3, 4], // The fifth morning and Corsabrin’s coercion
  [3, 3, 4, 2, 2, 3, 4, 5, 4, 5, 5, 3, 3, 1], // Corsabrin’s duel and Palomides’s vow
  [3, 4, 4, 5, 3, 4, 4, 1, 1, 2, 2, 1], // The sixth day and Dinadan’s jests
  [3, 4, 4, 3, 2, 4, 3, 2, 3, 4, 4], // The final prizes and Lamorak’s farewell
  [4, 4, 5, 5, 4, 4, 5, 4, 5, 5, 5, 4, 4], // Tristram imprisoned and Cornwall rallies
  [3, 4, 4, 4, 4, 4, 5, 2, 4, 4, 5, 4, 4, 5], // Forged letters, repeated capture, and release
  [4, 3, 4, 4, 3, 2, 3, 3, 3, 2, 1, 1], // The escape and preparations for Lonazep
  [3, 2, 4, 3, 3, 3, 4, 4, 4, 3, 4, 4, 5, 5, 5, 5, 4, 4], // The Questing Beast and Breuse’s deception
  [4, 4, 5, 4, 2], // Palomides reports Lamorak’s murder
  [2, 3, 2, 3, 4, 3, 2, 4, 5, 4, 4, 4, 4], // The hunt and Tristram spares the brothers
  [4, 5, 3, 2, 2, 3, 2, 2, 3, 3, 1, 2, 2], // The brothers’ second attack and Isoud’s welcome
  [3, 3, 2, 3, 4, 3, 3, 4, 3, 5, 4, 4, 3, 3], // The roadside jousts and Tristram’s disclosure
  [2, 2, 2, 4, 4, 5, 4, 3], // The camp and the account of Lamorak’s death
  [3, 3, 3, 4, 4, 4, 3, 3, 4], // The body of Hermance and the pledge of vengeance
  [2, 1, 3, 4, 4, 4, 4, 5, 3, 2, 4, 4, 4, 5, 3, 5, 2], // Tristram’s host turns against him
  [2, 2, 3, 2, 3, 2, 4, 5, 5, 4], // Ebel recounts the attack on Hermance
  [4, 4, 4, 3, 3, 4, 4, 4, 5, 4], // Palomides claims the enterprise
  [3, 4, 4, 2, 4, 3, 4, 2, 3, 4, 5], // Hermind identified and the brothers admit the crime
  [5, 5, 5, 5, 5, 5, 5, 3, 3, 2, 2, 2, 1, 1], // Palomides avenges Hermance
  [2, 3, 5, 4, 3, 3, 2, 2, 3, 1, 3, 4, 4], // The woodland attacker and the journey to Lonazep
  [5, 4, 2, 2, 3, 4, 5, 3, 2, 3, 2, 3, 3], // Palomides defeats both groups of challengers
  [3, 3, 2, 3, 3, 2, 3, 5, 3, 3, 2], // The mistaken identification and Gareth’s fall
  [3, 2, 3, 3, 3, 4, 4, 3, 4, 4, 5, 4], // The four green knights take the field
  [3, 4, 3, 5, 5, 4, 4, 5, 5, 3], // Arthur’s matched encounters and the change to red
  [4, 5, 4, 4, 3, 4, 3, 2, 4, 4, 5, 4], // Tristram remounts his companions and Palomides strikes the horse
  [5, 4, 4, 4, 3, 5, 4, 5, 3, 2, 4, 3, 3], // The final press and Palomides’s prize
  [3, 2, 2, 1], // Dinadan’s taunt and Palomides’s acknowledgement
  [2, 2, 3, 2, 4, 5, 4, 5, 4, 4, 4, 4, 3, 1], // Arthur unhorsed while visiting Isoud
  [3, 4, 3, 4, 3, 3, 4, 3, 3, 5, 4, 4], // The second day and Palomides’s growing jealousy
  [4, 5, 3, 4, 2, 3, 3, 3, 4], // Tristram leaves the press and changes to black
  [4, 4, 4, 5, 5, 4, 4, 5, 4, 5, 4, 5, 5, 5, 5, 3, 4], // The silver shield and the unrecognized fight
  [4, 3, 3, 4, 4, 4, 2, 3, 1, 4, 4, 4], // Isoud exposes the deception
  [3, 3, 4, 2, 2, 3, 4, 3, 3, 3, 2], // Arthur and Launcelot visit the pavilions
  [2, 4, 4, 4, 3, 5, 5, 5, 5, 4, 5, 4], // The third day and Arthur’s peril
  [4, 4, 5, 4, 3, 2, 3, 4, 5, 2, 3], // Tristram aids Arthur and Palomides breaks with him
  [1, 2, 2, 2, 2, 3], // Lonazep reported to Guenever
  [2, 3, 3, 3, 3, 3, 4, 4], // Epinogris and Palomides exchange sorrows
  [2, 4, 4, 3, 3, 4, 5, 4, 3, 4, 5, 5, 4, 3], // The lady recovered and the brothers fight unrecognized
  [4, 2, 3, 2, 3, 4, 4, 5, 5, 4, 5, 4, 4, 4], // Palomides captured and condemned
  [4, 3, 4, 4, 4, 4, 5, 5, 4, 4, 3], // The escape thanks to Launcelot
  [3, 3, 2, 4, 3, 2, 3, 3, 4, 4, 4, 5, 4, 4], // Palomides’s song and Tristram’s accusation
  [5, 4, 3, 3, 3, 5, 4, 4], // The appointment and Tristram’s accidental wound
  [4, 3, 3, 3, 4, 3, 2, 2, 4, 4, 2, 2, 1], // The duel deferred and the transition to Launcelot
]
const corbinAndSearchTension = [
  [2, 4, 2, 4, 4, 2, 4, 4, 5, 2], // Corbin’s tormented lady and the serpent
  [2, 4, 4, 4, 3, 4, 4, 3, 3, 5, 5], // The Grail and Brisen’s deception
  [5, 5, 5, 4, 4, 3, 3, 2, 4, 2, 4], // Elaine spared, Galahad born, Bromel threatens
  [4, 5, 3, 2, 4, 4, 5, 4, 3, 3, 2, 4, 5, 5, 5], // Bors at the Castle Adventurous
  [5, 3, 5, 5, 4, 5, 3, 4, 3, 4], // Pedivere, the lion and the portents
  [4, 3, 5, 2, 3, 4, 4, 2], // Bors returns and Guenever learns of Galahad
  [2, 1, 2, 3, 4, 3, 3, 4, 5], // Elaine at court and the second deception planned
  [4, 5, 4, 4, 4, 5, 5, 5, 5, 4], // The discovery and Launcelot’s flight
  [4, 4, 4, 2, 4, 3, 4, 4, 4], // Elaine and Bors respond to the disappearance
  [4, 3, 3, 2, 3, 4, 2, 2, 4, 4, 4], // The search and Percivale’s mother
  [2, 3, 3, 5, 4, 4, 4, 4, 4, 5, 5, 2], // The squire murdered and Goodewin confronted
  [2, 3, 4, 4, 4, 5, 4, 3, 2, 2, 3, 3], // Percivale frees Persides
  [3, 3, 3, 4, 5, 4, 5, 5, 5], // Percivale and Ector recognize each other too late
  [5, 5, 3, 3, 2, 2, 1], // The Grail heals both knights
]
const launcelotReturnTension = [
  [3, 2, 3, 4, 2, 4, 5, 3, 3, 3, 2], // The pavilion and Bliant’s wound
  [2, 3, 3, 2, 4, 4, 5, 5, 5, 4, 3, 1, 2], // Launcelot breaks his restraints
  [3, 4, 5, 5, 3, 4, 3, 4, 3, 2, 4, 3], // The boar wound and Corbin
  [2, 2, 2, 3, 4, 3, 3, 4, 3, 4, 5, 4], // Elaine recognizes Launcelot and the Grail restores him
  [3, 3, 3, 2, 4, 2, 2], // Recovery and Launcelot’s request for refuge
  [2, 3, 3, 3, 2, 3, 3, 3], // The island castle and the assumed name
  [2, 2, 3, 3, 2, 3, 5, 5, 4, 4], // Percivale encounters the unknown knight
  [4, 5, 3, 3, 4, 3], // Recognition and reunion
  [2, 3, 3, 2, 3, 3, 3, 3, 4], // Helin and the return to court
  [1, 3, 2, 4, 3, 3, 1], // Camelot welcomes Launcelot
  [2, 2, 2, 3, 3, 3, 3], // Isoud warns Tristram against attending together
  [2, 3, 4, 4, 4, 3, 3, 3, 2], // Tristram confronts the unarmed Palomides
  [3, 4, 2, 3, 3, 3, 4, 4], // Galleron lends his armour
  [4, 5, 5, 4, 4, 3, 3, 4, 2, 3, 1, 1], // The duel gives way to reconciliation and baptism
]
const grailDepartureTension = [
  [2, 3, 2, 2, 2, 3, 3, 4], // Galahad’s knighting
  [2, 2, 3, 4, 3, 3, 4, 4, 4], // The seat and the sword inscriptions
  [3, 4, 4, 2, 4, 3, 4, 4], // The failed attempts and the knight in red
  [3, 2, 4, 5, 3, 2, 3, 3, 3, 3], // The Siege Perilous
  [2, 4, 5, 4, 2, 4, 3, 4, 2], // Galahad draws the sword and hears Nacien’s message
  [3, 2, 3, 3, 4], // Galahad’s tournament
  [2, 3, 2, 4, 5, 3, 2, 4, 4, 4], // The Grail appears and the fellowship vows to seek it
  [4, 3, 3, 3, 3, 1, 4, 2, 2, 3, 4, 3, 1, 3], // The fellowship parts
  [2, 3, 3, 4, 2, 4, 5, 3, 3, 4, 2], // Bagdemagus tries to take the shield
  [3, 2, 2, 3, 2, 3, 3, 4, 4, 3, 4, 3], // The white knight recounts the shield’s history
  [3, 4, 3, 2, 4, 3, 1, 4], // Joseph’s cross and the noisy tomb
  [4, 4, 5, 4, 4, 3, 2, 3, 2, 1, 3, 4], // The fiend and Melias’s choice
  [2, 3, 4, 5, 5, 4, 5, 5, 4, 5, 3, 2], // Melias is wounded and rescued
  [2, 3, 3, 2, 1, 3, 4], // The two roads explained and the new charge
  [3, 4, 4, 3, 4, 5, 5, 3, 2, 2, 3, 4, 4, 4, 3, 3], // Galahad liberates the Castle of Maidens
  [2, 2, 3, 2, 2, 5, 5, 2, 2, 4, 3, 4, 2, 2], // The brothers slain and Gawaine refuses penance
  [4, 5, 3, 4, 3, 2, 3, 2], // Galahad unhorses Launcelot and Percivale
  [3, 5, 5, 3, 3, 4], // The healing beside the cross
  [3, 4, 4, 4, 2, 2, 3, 4], // The rebuke and the walk to the hermit
  [3, 4, 4, 3, 3, 3, 4, 3], // Launcelot confesses and undertakes penance
]
const percivaleQuestTension = [
  [2, 2, 3, 4, 4, 3], // Percivale’s aunt reveals herself and brings news
  [2, 3, 2, 3, 2], // The three bulls and the road to Carbonek
  [2, 2, 3, 4, 3, 4, 3], // Evelake’s vigil
  [3, 2, 4, 5, 5, 4, 3, 2, 2, 3, 4], // Galahad rescues Percivale
  [3, 4, 5, 4, 4, 3, 4, 4, 5], // The stolen horse and the midnight ride
  [5, 5, 3, 4, 4, 5, 3, 2, 2, 2, 4, 3], // The water, the lion and the two riders
  [4, 3, 4, 3, 3, 3, 2, 3, 3, 2], // The demand for service and the white ship
  [3, 3, 3, 2, 3, 3, 3, 4], // The stranger’s appeal
  [3, 3, 2, 3, 4, 4, 4, 5, 5], // The temptation and the sign of the cross
  [4, 4, 5, 4, 4, 3, 4, 3, 2], // Percivale’s wound and departure
]
const launcelotPenanceTension = [
  [2, 2, 4, 4, 4, 3, 4], // The dead hermit and the fiend’s account
  [3, 4, 5, 4, 4, 2, 2, 3, 1, 3, 2, 2], // The pyre, burial and penance
  [2, 4, 4, 4, 4, 3, 1, 2], // The vision and the recovered horse
  [3, 4, 3, 2, 3, 1], // The ancestral vision interpreted
  [2, 3, 4, 5, 4, 4, 2, 4, 2], // Launcelot fights for the black knights
  [2, 3, 2, 3, 3, 4, 3, 1, 3, 5, 3], // The recluse’s counsel and the black rider
]
const gawaineAndBorsTension = [
  [2, 2, 3, 2, 1, 3, 3], // Gawaine’s dream at the ruined chapel
  [3, 3, 3, 2, 4, 3, 2, 3, 5, 4, 4, 4], // Two visions and the fatal joust
  [4, 5, 3, 2, 3, 2, 3, 3, 4], // Uwaine’s death and Nacien’s interpretation
  [2, 2, 2, 3, 4, 3, 3], // Nacien interprets Ector’s vision
  [2, 3, 4, 3, 3, 1], // Gawaine declines counsel
  [2, 2, 2, 2, 2, 3, 4, 2], // Bors’s penance and the great bird
  [1, 2, 3, 3, 2, 3, 4, 3], // The threatened young lady
  [3, 3, 4, 2, 3, 4, 3, 5, 4, 5, 4], // The dreams and Pridam’s defeat
  [2, 2, 1, 2, 5, 5, 5, 5, 5], // The choice at the crossroads
  [4, 5, 4, 3, 2, 3, 4, 5, 4, 4], // The rescue and Lionel’s apparent death
  [3, 2, 3, 4, 4, 3, 3, 4, 4], // False counsel and the apparent court
  [4, 4, 5, 5, 5, 5, 2, 2, 3, 2], // The threatened fall and its dissolution
  [2, 2, 2, 3, 4, 3, 3], // The abbot interprets the ordeals
  [1, 2, 2, 4, 4, 4, 5, 4, 5, 5], // Lionel’s return and assault
  [4, 5, 5, 5, 5, 5, 5, 5, 4, 5, 5, 4], // The hermit and Colgrevance intervene
  [5, 5, 5, 5, 5, 5], // Colgrevance falls and Bors prepares to strike
  [5, 5, 4, 3, 4, 1, 2, 3, 3, 3, 2, 2], // The brothers reconcile and Bors rejoins Percivale
]
const grailBookTension = [
  [1, 2, 4, 3, 4, 3, 4, 4, 3, 1, 3, 3], // Galahad’s blow and Gawaine’s withdrawal
  [2, 2, 1, 2, 3, 2, 2, 2, 2, 3, 4, 4, 3], // The ships and the test of faith
  [3, 3, 2, 4, 4, 3, 3, 4, 5, 4], // The sword and Hurlame’s account
  [2, 3, 3, 2, 3, 4, 4, 3, 3, 4, 2], // Nacien and Mordrains
  [2, 4, 3, 2, 2, 2, 4, 2, 3, 3], // Pelles, the tree and Solomon’s lineage
  [3, 2, 2, 2, 2, 3, 1, 2, 4, 2], // Solomon’s preparations
  [4, 3, 2, 2, 3, 3, 4, 5, 3, 2, 4], // The new girdle and Galahad’s sword
  [2, 3, 4, 4, 5, 4, 3, 3, 4, 4, 2, 4], // Carteloise and the imprisoned earl
  [4, 3, 4, 3, 2, 5, 5, 3, 3, 1, 3], // Hernox and the hart’s transformation
  [4, 4, 4, 5, 5, 5, 3, 3, 3], // The demand for blood
  [3, 4, 2, 5, 5, 4, 4, 5, 3, 4, 5, 4, 4], // The sister’s death and the tempest
  [3, 4, 4, 4, 3], // The dead at the castle and the parting
  [3, 3, 2, 4, 2, 3, 4, 4, 2, 3, 2], // Launcelot finds the barge and Galahad
  [3, 4, 4, 2, 4, 4, 4, 4, 4, 3], // The farewell and the gate at Carbonek
  [3, 3, 4, 4, 4, 4, 5, 5, 4, 4, 3], // The forbidden entry and collapse
  [4, 3, 3, 3, 2, 2, 2, 4, 1, 3, 3, 3, 4, 4], // Recovery and the missed reunion
  [3, 2, 1, 4, 4, 2, 3, 2, 3], // Bagdemagus’s tomb and the return
  [2, 4, 5, 2, 4, 2, 4, 5, 4, 3], // Mordrains and Simeon
  [2, 3, 2, 2, 3, 4, 4, 3, 3, 4, 3, 4], // The reunited questers at Carbonek
  [2, 4, 2, 3, 4, 2, 5, 4, 4, 3, 3, 3], // The Grail service at Carbonek
  [4, 2, 2, 2, 2, 3, 4, 3, 3, 4, 2, 3, 4, 4], // Healing, voyage, and captivity
  [3, 4, 4, 2, 4, 5, 4, 4, 5, 5], // Galahad’s reign and final vision
  [4, 2, 4, 2, 3, 2, 3, 2], // Percivale and Bors
]
const roundTableFallTension = [
  [2, 3, 3, 4, 2, 3], // The brothers turn against Launcelot
  [4, 3, 4, 4, 3, 4, 4], // The trap arranged
  [4, 5, 4, 4, 4, 4, 5], // The queen’s chamber surrounded
  [5, 4, 5, 4, 3, 4, 5, 4, 4, 3], // Launcelot breaks out
  [3, 3, 3, 3, 2, 2, 3, 4], // Launcelot’s allies assemble
  [3, 3, 4, 4, 2, 3, 3, 4], // The queen’s rescue planned
  [4, 4, 5, 4, 4, 4, 3], // The queen condemned
  [4, 4, 4, 4, 5, 5, 5, 4, 3], // The rescue and the brothers’ deaths
  [4, 4, 3, 4, 3, 5, 4], // The deaths reach Arthur and Gawaine
  [4, 4, 4, 5, 4, 3, 4, 2], // War declared and Joyous Gard besieged
  [3, 4, 4, 3, 4, 4, 4, 4, 4], // The parley from the walls
  [4, 4, 4, 3, 4, 4, 5, 3], // The sortie
  [4, 4, 5, 5, 4, 2, 5, 4, 3, 4, 3], // Arthur spared and the pope intervenes
  [3, 3, 3, 3, 2, 2, 2, 1, 2, 4], // Peace terms and the return procession
  [4, 4, 3, 2, 3, 3, 3], // Launcelot answers the charges
  [4, 4, 3, 4, 4, 4, 4], // Gawaine refuses reconciliation
  [4, 4, 4, 2, 3, 3, 2, 3], // Banishment and the fellowship’s farewell
  [3, 2, 2, 3, 2, 1, 1, 1], // The voyage and grants overseas
  [4, 3, 4, 3, 3, 3, 3, 3, 2, 4], // Invasion and a peace embassy
  [4, 3, 4, 5, 4, 4, 3, 4, 4, 4], // The siege and Gawaine’s challenge
  [5, 4, 3, 4, 4, 5, 3, 3], // The first duel
  [3, 2, 4, 4, 5, 4, 4, 5, 5, 4], // The second duel and news from England
]
const meliagranceAndUrreTension = [
  [1, 2, 1, 3, 1, 4], // The Maying ride and the planned abduction
  [4, 4, 4, 5, 5, 4, 3, 3], // Guenever surrenders to spare her knights
  [3, 4, 4, 3, 4, 3, 4, 3, 2], // Captivity and the messenger’s escape
  [3, 4, 5, 4, 3, 5, 4, 4, 3, 5], // Launcelot’s pursuit and arrival
  [4, 3, 4, 3, 2, 2, 1, 3, 2], // The negotiated release and the secret meeting
  [2, 3, 3, 3, 4, 3, 3, 4, 5, 4, 4], // The window and the accusation
  [4, 4, 4, 4, 3, 3, 5, 3, 2, 4], // The challenge and imprisonment
  [4, 5, 4, 4, 4, 4, 3, 3], // Launcelot negotiates his release
  [5, 4, 5, 4, 5, 4, 5, 4, 4, 5, 2], // The trial by combat
  [2, 4, 4, 3, 2, 3, 2, 2], // Urre’s wounds and arrival
  [3, 2, 2, 2, 1, 1, 1, 3, 1, 3], // The unsuccessful examinations
  [3, 3, 3, 4, 4, 5, 4, 2, 2], // The cure
  [2, 3, 2, 1, 4, 1, 3], // The jousts and Agravaine’s suspicion
]
const returnFromGrailTension = [
  [2, 3, 2, 4, 3, 4, 3], // The lovers reunite and suspicion grows
  [4, 5, 3, 3, 4, 3, 3], // Guenever banishes Launcelot
  [2, 1, 4, 5, 4, 3, 5, 4], // The poisoned apples
  [4, 3, 4, 4, 5, 2, 3, 3, 4, 3], // The charge and the trial arranged
  [4, 4, 4, 4, 4, 3, 4, 3, 3, 4, 3], // Bors and Launcelot agree to defend her
  [4, 3, 3, 5, 4, 4, 4, 4, 5, 4], // The arrival of the unknown champion
  [4, 4, 4, 5, 5, 5, 5, 3, 4, 2, 3, 2], // Trial by combat and acquittal
  [4, 2, 2, 2, 1, 2, 3, 1, 3], // Pinel exposed and Winchester announced
  [3, 2, 3, 1, 2, 2, 3, 3, 3, 2], // Astolat, the shield and the sleeve
  [1, 2, 2, 2, 2, 3, 4, 4, 4, 3], // The tournament opens
  [4, 4, 4, 4, 5, 4, 4, 5, 4, 5], // Bors wounds Launcelot by mistake
  [3, 2, 4, 4, 4, 5, 4, 4, 3, 3, 4], // The spear fragment and the hermitage
  [4, 4, 4, 2, 4, 3, 2, 2, 3, 3], // Baudwin treats Launcelot
  [2, 3, 2, 4, 4, 3, 3, 3], // The shield identifies the wounded knight
  [4, 4, 3, 3, 3, 4, 3, 3, 2], // Elaine finds Launcelot
  [2, 3, 4, 3, 2, 3, 3, 2], // Bors seeks forgiveness
  [2, 2, 2, 3, 5, 5, 4, 4, 4, 3], // The wound reopens
  [2, 3, 4, 2, 3, 3, 2, 2, 2, 3], // All Hallowmass and the return to Astolat
  [4, 4, 4, 3, 3, 3, 4, 4, 4, 4, 5, 4], // Elaine’s farewell and death
  [3, 3, 4, 4, 4, 5, 4, 4, 3, 3, 3, 1], // The barge and the letter
  [2, 2, 3, 2, 1, 2, 3, 5, 4], // The Windsor accident
  [3, 4, 4, 4, 3, 2, 2], // The arrowhead removed and Candlemas begins
  [3, 4, 4, 4, 4, 4, 3, 3, 4, 4, 4, 3], // Gareth joins Launcelot and Lavaine
  [4, 3, 3, 3, 3, 3, 1, 2, 2, 1], // Arthur ends the contest and welcomes them
  [1, 2, 1, 1, 2], // The narrator reflects on love in May
]
export function applyScenePacing(world) {
  const reviewedPacing = new Set()
  for (const [book, firstChapter, chapters] of [
    [1, 1, arthurAccessionTension],
    [2, 1, balinAndBalanTension],
    [3, 1, weddingAndFirstQuestsTension],
    [4, 1, morganAndThreeKnightsTension],
    [5, 1, romanCampaignTension],
    [6, 1, launcelotErrantryTension],
    [7, 1, garethQuestTension],
    [8, 1, tristramBeginningsTension],
    [9, 1, blackShieldAndTristramTension],
    [10, 1, tristramAtCamelotTension],
    [11, 1, corbinAndSearchTension],
    [12, 1, launcelotReturnTension], [13, 1, grailDepartureTension],
    [14, 1, percivaleQuestTension], [15, 1, launcelotPenanceTension],
    [16, 1, gawaineAndBorsTension], [17, 1, grailBookTension],
    [18, 1, returnFromGrailTension], [19, 1, meliagranceAndUrreTension],
    [20, 1, roundTableFallTension], [21, 1, closingBookTension],
  ]) {
    for (const [index, ratings] of chapters.entries()) {
      const chapterId = `morte-book-${book}-chapter-${firstChapter + index}`
      const scenes = world.events.filter(event => event.chapterId === chapterId)
      assert.equal(scenes.length, ratings.length, `Pacing review needs updating: ${chapterId}`)
      for (const [sceneIndex, scene] of scenes.entries()) {
        assert.ok(!reviewedPacing.has(scene.id), `Duplicate pacing review: ${scene.id}`)
        scene.tension = ratings[sceneIndex]
        reviewedPacing.add(scene.id)
      }
    }
  }
  for (const event of world.events) {
    if (event.chapterId.startsWith('morte-book-')) {
      assert.ok(reviewedPacing.has(event.id), `Missing pacing review: ${event.id}`)
    }
  }
}
