const identityEquivalences = new Map([
  ['bors-younger', 'bors'], ['bedivere', 'bedevere'], ['morgawse', 'margawse'],
  ['meliot-logris', 'meliot-logres'], ['ozanna-cure-hardy', 'ozana-cure-hardy'],
  ['sagramore-desirous', 'sagramore'], ['mador-porte', 'mador-de-la-porte'],
  ['king-hundred-knights', 'hundred-knights-king'], ['meliaganus', 'meliagaunce'],
  ['epinogris', 'epinegris'], ['persant', 'persant-inde'], ['ironside', 'red-laundes-knight'],
  ['dinas-cornwall', 'dinas-seneschal'], ['earl-lambaile', 'lambaile-earl'],
  ['earl-ulbause', 'ulbawes-earl'], ['sentraile', 'sentraille-lushon'],
  ['suppinabilis', 'suppinabiles'], ['plaine-fors', 'plaine-force'],
  ['clarance-northumberland', 'clariance-northumberland'],
  ['hermind-hermance-brother', 'hermind'],
  ['aglovale', 'aglavale'], ['epinogrus', 'epinegris'],
  // Book VIII.9 explicitly names the returning messenger from VIII.5.
  ['faramon-daughter-messenger', 'hebes-renoumes'],
  // Books I, V and VII name Arthur’s officer Sir Baudwin/Bawdwin of Britain.
  ['bawdwin-britain-governor', 'baudwin-britain'],
  // The long vigil and restoration of sight in XVII fulfil Evelake’s prayer in XIV.
  ['mordrains', 'evelake'],
  ['pertolepe', 'green-knight-gareth'], ['perimones', 'red-white-tower-knight'],
  // Books XIX and XX recall the Nerovens and Plenorius encounters from IX.
  ['nerovens', 'nerovens-lile'],
  // Book XIX identifies Urre’s visitors as the brothers from Launcelot’s bridge encounter.
  ['gautere', 'gaunter'], ['reynold', 'raynold'], ['gillemere', 'gilmere'],
  // The chamber scene names the attacker of Gore, as in the Book I roster.
  ['colgrevance-final-ambush-role', 'colgrevaunce-gore'],
  // The Bedegraine narrative styles Morganore both seneschal and king.
  ['king-morganore-variant', 'morganore'],
  // The Book IX search episode names the knight who catches up with Lucan as Uriens’s son.
  ['uwaine-tristram-search-role', 'uwaine-morgan-son'],
  // Book IX explicitly gives Blanche Mains as another name for Uriens’s son.
  ['uwaine-blanchemains', 'uwaine-morgan-son'],
  // The qualified Book VII name recurs on the Grail quest before the death in XVI.
  ['uwaine-avoutres', 'uwaine-les-avoutres-grail-return-role'],
  // Both rosters name the same uncommon knight without incompatible details.
  ['marrok-werewolf', 'marrok'],
  ['andret', 'andred-tristram-cousin'],
  ['dodias-savage', 'dodinas-savage'], ['dodinas', 'dodinas-savage'],
])

export function canonicalIdentity(identity) {
  return identityEquivalences.get(identity) ?? identity
}
