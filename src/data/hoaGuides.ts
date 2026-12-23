// Yearly Daybreak HOA and amenities guides, shown at /daybreak-hoa-fees.
//
// To add a new year:
//   1. Add a new guide object to the FRONT of the list at the bottom of this file. Newest year first.
//   2. Save the PDF as public/downloads/{year}-daybreak-hoa-guide.pdf
//   3. Save the village illustrations in public/guides/{year}/
// The page adds the new year's tab, and the download form emails the newest year's PDF.

export interface CostRow {
  type: string
  added?: string
  total?: string
  change?: string
  /** Set for fees reported on MLS listings. Replaces the three number columns. */
  mls?: string
}

export interface Amenity {
  name?: string
  text?: string
}

export interface VillageGuide {
  name: string
  id: string
  /** File name in public/guides/{year}/ */
  image?: string
  /** Slug of the matching neighborhood page, when there is one. */
  pageSlug?: string
  summary?: string
  costs: CostRow[]
  note?: string
  amenityGroups: { title: string; items: Amenity[] }[]
  whatsNew?: string
}

export interface HoaGuide {
  year: number
  metaTitle: string
  metaDescription: string
  baseMonthly: string
  baseQuarterly: string
  baseSummary: string
  /** Lowest and highest published townhome and condo totals, used in the intro. */
  attachedRange: string
  baseFee: { charge: string; before: string; now: string; change: string }[]
  billingNote: string
  whyItChanged: string
  newAmenities: Amenity[]
  newAmenitiesNote: string
  biggestMoves: { name: string; total: string; change: string }[]
  comparison: { name: string; neighborhood: string; total: string; change: string }[]
  comparisonNote: string
  included: { title: string; items: Amenity[] }[]
  townhomeFeesAdd: string
  includedNote: string
  villages: VillageGuide[]
  beforeYouBuy: Amenity[]
  sources: Amenity[]
  disclaimer: string
}

const guide2027: HoaGuide = {
  year: 2027,
  metaTitle: '2027 Daybreak HOA Fees by Neighborhood | Tommy Wolf, REALTOR®',
  metaDescription:
    'Daybreak HOA fees for 2027 start at $148 a month. Compare costs, amenities and changes for every village, townhome and condo association in South Jordan, UT.',
  baseMonthly: '$148',
  baseQuarterly: '$444',
  baseSummary:
    'The 2027 base fee per month, up $3.50 from $144.50. Every Daybreak home pays it, except Founders Village Phase 1, which pays $115 without the fiber charge.',
  attachedRange: '$298 to $605',
  baseFee: [
    { charge: 'Daybreak Community Association', before: '$111.50', now: '$115.00', change: '+$3.50' },
    { charge: 'Quantum Fiber internet', before: '$33.00', now: '$33.00', change: '$0' },
    { charge: 'Total', before: '$144.50', now: '$148.00', change: '+$3.50' },
  ],
  billingNote:
    'Fees are billed quarterly, due January 1, April 1, July 1 and October 1. The 2027 quarterly base is $444.',
  whyItChanged:
    'The association points to new parks and common areas to maintain, higher operating costs, and larger reserve contributions after an updated reserve study.',
  newAmenities: [
    {
      name: 'Watermark Village pool, expected summer 2027.',
      text: 'Community pool, sand volleyball court and fire pits, plus a hot tub and saunas planned to stay open year-round.',
    },
    {
      name: 'Watercourse expansion, expected summer 2027.',
      text: 'A longer stretch of the Upper Villages waterway, next to the new pool.',
    },
    {
      name: 'Central Park, opening 2027.',
      text: 'A five-acre sports park with basketball, pickleball and volleyball. The developer has not published an exact location.',
    },
  ],
  newAmenitiesNote: 'Opening dates and features can change with construction and weather.',
  biggestMoves: [
    { name: 'Chocolate Townhomes', total: '$345', change: '+$26.85' },
    { name: 'Lake Village Townhomes, with Waterside Club', total: '$472', change: '+$24.50' },
    { name: 'South Station Townhomes', total: '$375', change: '+$17.50' },
    { name: 'The Island', total: '$178', change: '-$7.75' },
  ],
  comparison: [
    { name: 'Detached homes, base fee only', neighborhood: 'Most villages', total: '$148', change: '+$3.50' },
    { name: 'Founders Village Phase 1', neighborhood: 'Founders Park', total: '$115', change: '+$3.50' },
    { name: 'Cottage court homes', neighborhood: 'Cascade, Watermark', total: '$163', change: '+$3.50' },
    { name: 'Paired Homes', neighborhood: 'Cascade, Watermark', total: '$228', change: '+$0.50' },
    { name: 'Creekside Townhomes', neighborhood: 'Creekside', total: '$388.50', change: '+$5.00' },
    { name: 'Garden Park single-family', neighborhood: 'Garden Park', total: '$290', change: '+$3.50' },
    { name: 'Garden Park Townhomes', neighborhood: 'Garden Park', total: '$473', change: '+$3.50' },
    { name: 'Garden Park Condos', neighborhood: 'Garden Park', total: '$605', change: '+$13.50' },
    { name: 'Heights Park Townhomes, Holmes', neighborhood: 'Heights Park', total: '$368', change: '+$11.39' },
    { name: 'Heights Park Townhomes, Sego', neighborhood: 'Heights Park', total: '$319', change: '+$5.20' },
    { name: 'Highland Park Townhomes', neighborhood: 'Highland Park', total: '$374', change: '+$15.50' },
    { name: 'Chocolate Townhomes', neighborhood: 'Highland Park', total: '$345', change: '+$26.85' },
    { name: 'Lake Village homes', neighborhood: 'Lake Village', total: '$159', change: '+$3.50' },
    { name: 'Lake Village Townhomes', neighborhood: 'Lake Village', total: '$472', change: '+$24.50' },
    { name: 'North Shore Townhomes', neighborhood: 'North Shore', total: '$436', change: '+$16.50' },
    { name: 'SoDa Row Townhomes', neighborhood: 'SoDa Row', total: '$388', change: '+$10.50' },
    { name: 'South Station Townhomes', neighborhood: 'South Station', total: '$375', change: '+$17.50' },
    { name: 'SpringHouse', neighborhood: 'SpringHouse', total: '$377', change: '+$8.00' },
    { name: 'The Island', neighborhood: 'The Island', total: '$178', change: '-$7.75' },
    { name: 'Watermark Townhomes', neighborhood: 'Watermark', total: '$311', change: '+$4.13' },
    { name: 'Lexington Townhomes', neighborhood: 'Watermark', total: '$298', change: '+$8.25' },
    { name: 'Axis at North Station', neighborhood: 'North Station', total: '$340', change: '+$4.21' },
    { name: 'Downtown Towns', neighborhood: 'Downtown Daybreak', total: '$301', change: '+$3.50' },
    { name: 'Imagination Collection', neighborhood: 'Confirm by address', total: '$324', change: '+$6.28' },
    { name: 'Marina Village', neighborhood: 'Confirm by address', total: '$344', change: '+$6.69' },
    { name: 'Parkside', neighborhood: 'Confirm by address', total: '$301', change: '+$4.63' },
    { name: 'Urban Townhomes', neighborhood: 'Confirm by address', total: '$318', change: '+$1.29' },
    { name: 'Water Garden', neighborhood: 'Confirm by address', total: '$307', change: '+$10.19' },
  ],
  comparisonNote:
    'Five associations run by outside companies do not publish rates on the 2027 sheet: Carriage Condos, Eastlake Village Condos, Lake Village Condos, Tempo Condos and Townhome 1. MLS figures for each are in its neighborhood section below.',
  included: [
    {
      title: 'Pools',
      items: [
        { name: 'Community Center Pool,', text: '4544 W Harvest Moon Dr' },
        { name: 'Eastlake Pool,', text: '10761 Indigo Sky Way: 25-yard lap lanes and hot tub' },
        { name: 'Brookside Pool,', text: '10304 Fish Hook Rd: zero-entry' },
        { name: 'Highland Park Pool at The Hub,', text: '6172 W Lake Ave: outdoor lap swim and open plunge' },
        { name: 'Founders Park Splash Pool,', text: '11428 S Kestrel Rise Rd' },
      ],
    },
    {
      title: 'Oquirrh Lake and the Watercourse',
      items: [
        { text: 'Free canoe, kayak and paddleboard rentals' },
        { text: 'Resident boating on the 67-acre lake' },
        { text: 'Sailing lessons' },
        { text: 'Beach Club with observation deck and beach' },
        { text: 'Fishing' },
        { text: 'The Watercourse, the Upper Villages waterway for paddling' },
      ],
    },
    {
      title: 'Fitness and sports',
      items: [
        { text: 'Daybreak Community Center with fitness center, gym and track' },
        { text: 'Tennis, pickleball, basketball and volleyball courts' },
        { text: 'Soccer fields' },
        { text: 'The Spoke bike park with pump track and dirt trails' },
        { text: 'BMX track with bike jumps' },
      ],
    },
    {
      title: 'Parks, trails and gardens',
      items: [
        { text: '50+ miles of trails, including The Loop' },
        { text: 'Dozens of parks, at least one within a five-minute walk of any home' },
        { text: 'Fenced dog park with pet water station' },
        { text: 'Community gardens at Church, Eastlake Commons, Founders, Sunflower and Vermillion parks' },
        { text: 'Rentable pavilions at Bowery, Firmont and Founders parks' },
      ],
    },
    {
      title: 'Services',
      items: [
        { text: 'Quantum Fiber internet, 500 Mb' },
        { text: 'Community management and design review' },
      ],
    },
  ],
  townhomeFeesAdd:
    'Usually limited exterior building maintenance, landscaping, building insurance, reserves and, in most associations, snow pushing. Coverage differs by association, so read the maintenance chart before you buy.',
  includedNote: 'Some programs, rentals, garden plots and classes cost extra.',
  villages: [
    {
      name: 'Cascade Village',
      id: 'cascade-village',
      image: 'cascade-village.jpg',
      summary:
        'Upper Villages neighborhood along the Watercourse and The Loop, with new construction still selling.',
      costs: [
        { type: 'Detached homes, base fee only', added: '$0', total: '$148', change: '+$3.50' },
        { type: 'Cottage court homes', added: '$15', total: '$163', change: '+$3.50' },
        { type: 'Paired homes', added: '$80', total: '$228', change: '+$0.50' },
      ],
      note: 'The cottage court fee covers snow pushing on shared driveways only. Townhomes here belong to separate service areas, so confirm the fee by address.',
      amenityGroups: [
        {
          title: 'Village parks and amenities',
          items: [
            { name: 'Gambit Park:', text: 'play structures, chess and checkers, grills' },
            { name: 'Matchpoint Park:', text: 'basketball, street hockey, foosball, ping pong' },
            { name: 'Pennant Park:', text: 'climbing wall, rope course, hammocks, grills' },
            { name: 'Playhouse Park:', text: 'swings, climbing structure, giant sandbox' },
            { name: 'Blue Sky Park:', text: 'swings and play structure' },
            { text: 'The Loop trail and the Watercourse' },
          ],
        },
      ],
      whatsNew:
        'The $3.50 base increase. The new pool and longer Watercourse are planned next door in Watermark Village for summer 2027.',
    },
    {
      name: 'Creekside Village',
      id: 'creekside-village',
      image: 'creekside-village.jpg',
      pageSlug: 'creekside-village',
      summary: 'Northwest of Oquirrh Lake, built around Brookside Park.',
      costs: [
        { type: 'Detached homes, base fee only', added: '$0', total: '$148', change: '+$3.50' },
        { type: 'Creekside Townhomes', added: '$240.50', total: '$388.50', change: '+$5.00' },
      ],
      amenityGroups: [
        {
          title: 'Village parks and amenities',
          items: [
            { name: 'Brookside Park:', text: 'zipline, basketball, volleyball net, BBQ areas, picnic tables' },
            { name: 'Brookside Pool:', text: 'zero-entry with changing facilities' },
            { name: 'Bowstring Park:', text: 'playground and benches' },
            { name: 'Ewok Park:', text: 'tall wooden poles for hammocks' },
          ],
        },
      ],
      whatsNew: 'Townhome dues rise $1.50 a month on top of the $3.50 base increase.',
    },
    {
      name: 'Eastlake Village',
      id: 'eastlake-village',
      image: 'eastlake-village.jpg',
      pageSlug: 'eastlake-village',
      summary: 'On the east shore of Oquirrh Lake, with one of the longest park lists in Daybreak.',
      costs: [
        { type: 'Detached homes, base fee only', added: '$0', total: '$148', change: '+$3.50' },
        { type: 'Eastlake Village Condos', mls: '$441 to $762*' },
        { type: 'Townhome 1 townhomes', mls: '$300*' },
      ],
      note: '*Listing-reported on the MLS in 2026, not confirmed for 2027. Listings do not say whether the $148 base is included. Verify with the manager: Eastlake Village Condos, FCS Management, (801) 256-0465. Ask both associations about special assessments.',
      amenityGroups: [
        {
          title: 'Village parks and amenities',
          items: [
            { name: 'Eastlake Commons:', text: 'pool, tennis and pickleball, skateable art, playground, community garden' },
            { name: 'Eastlake Beach Park:', text: 'playground and trails' },
            { name: 'Daybreak Promenade:', text: 'playground, bocce' },
            { name: 'Bowery Park:', text: 'playground, rentable pavilion' },
            { name: 'Sunrise Mountain Park:', text: 'trails, mountain views' },
            { name: 'Secret Garden:', text: 'shaded paths, benches' },
            { name: 'Playgrounds:', text: 'Boulder, Garden Corner, Orchard, Overlook, Sunset and Trellis parks' },
          ],
        },
      ],
      whatsNew: 'The $3.50 base increase. Outside-managed condo and townhome rates were not published.',
    },
    {
      name: 'Founders Park Village',
      id: 'founders-park-village',
      image: 'founders-park-village.jpg',
      pageSlug: 'founders-park-village',
      summary: "Daybreak's first village, home to the Community Center.",
      costs: [
        { type: 'Detached homes, base fee only', added: '$0', total: '$148', change: '+$3.50' },
        { type: 'Phase 1 homes, no fiber charge', added: '$0', total: '$115', change: '+$3.50' },
        { type: 'Townhome 1 townhomes', mls: '$300*' },
        { type: 'Carriage Condos, Oakmond Rd area', mls: '$444 to $446*' },
      ],
      note: '*Listing-reported on the MLS in 2026, not confirmed for 2027. Listings do not say whether the $148 base is included. Verify with the manager: Carriage, Densley, (801) 981-5285. Townhome 1, start with the HOA office, (801) 254-8062. One 2026 Townhome 1 sale disclosed a separate $246.48 monthly special assessment.',
      amenityGroups: [
        {
          title: 'Village parks and amenities',
          items: [
            { name: 'Daybreak Community Center', text: 'and pool' },
            { name: 'Founders Park:', text: 'splash pool, courts, sensory play, garden, pavilion, grills' },
            { name: 'Firmont Park:', text: 'playground, basketball, pavilions' },
            { name: 'Sunflower Park:', text: 'playground, garden, grill' },
            { name: 'Hillside Park:', text: 'playground, soccer field, pavilion' },
            { name: 'Callendar Square:', text: 'trail and lawn' },
            { name: 'Playgrounds:', text: 'Peek-a-Boo and Silent Rain parks' },
          ],
        },
      ],
      whatsNew: 'The $3.50 base increase, including Phase 1 homes.',
    },
    {
      name: 'Garden Park',
      id: 'garden-park',
      image: 'garden-park.jpg',
      pageSlug: 'garden-park',
      summary: '55+ community of single-family homes, townhomes and condos with its own clubhouse.',
      costs: [
        { type: 'Single-family homes', added: '$142', total: '$290', change: '+$3.50' },
        { type: 'Townhomes', added: '$325', total: '$473', change: '+$3.50' },
        { type: 'Condos', added: '$457', total: '$605', change: '+$13.50' },
      ],
      note: 'All three fees include the $70 clubhouse assessment. Condo owners are billed separately by the condo, village and master associations.',
      amenityGroups: [
        {
          title: 'Residents-only amenities',
          items: [
            { text: 'Garden Park Clubhouse with event space' },
            { text: 'Private pool, 11150 S Tydeman Way' },
            { text: 'Pickleball courts' },
            { text: 'Workout equipment' },
            { text: 'Garden Park pavilion' },
          ],
        },
        {
          title: 'Nearby and included',
          items: [
            { text: 'All community-wide pools, trails and lake access' },
            { text: 'Close to Oquirrh Lake' },
          ],
        },
      ],
      whatsNew:
        'The clubhouse share rises $10 to $70 a month. Home and townhome dues drop $10 to offset it. Condo dues do not, so condos absorb the full increase.',
    },
    {
      name: 'Heights Park Village',
      id: 'heights-park-village',
      image: 'heights-park-village.jpg',
      pageSlug: 'heights-park-village',
      summary: 'Single-family homes and townhomes between the lake and the Upper Villages.',
      costs: [
        { type: 'Detached homes, base fee only', added: '$0', total: '$148', change: '+$3.50' },
        { type: 'Townhomes by Holmes Homes', added: '$220', total: '$368', change: '+$11.39' },
        { type: 'Townhomes by Sego Homes', added: '$171', total: '$319', change: '+$5.20' },
      ],
      note: "The two builders' townhomes sit in the same village but cost $49 a month apart.",
      amenityGroups: [
        {
          title: 'Village parks and amenities',
          items: [
            { name: 'Linear Park on Lake Avenue:', text: 'play structures, picnic tables, fire pits' },
            { name: 'Dog Park:', text: 'fenced and gated, pet water station' },
            { name: 'Basin Park:', text: 'fire pit, shade structure' },
            { name: 'Firefly Park:', text: 'playground, picnic tables, lights' },
            { name: 'Heights Park:', text: 'picnic tables, shade structure' },
          ],
        },
      ],
      whatsNew:
        'Holmes townhome dues rise $7.89 a month and Sego dues rise $1.70, before the $3.50 base increase.',
    },
    {
      name: 'Highland Park Village',
      id: 'highland-park-village',
      pageSlug: 'highland-park-village',
      summary:
        'The first Upper Village, west of Mountain View Corridor, with its own community pool and bike park.',
      costs: [
        { type: 'Detached homes, base fee only', added: '$0', total: '$148', change: '+$3.50' },
        { type: 'Highland Park Townhomes', added: '$226', total: '$374', change: '+$15.50' },
        { type: 'Chocolate Townhomes', added: '$197', total: '$345', change: '+$26.85' },
      ],
      note: 'Chocolate Townhomes are placed here from their Village 8 plat. Confirm by address.',
      amenityGroups: [
        {
          title: 'Village parks and amenities',
          items: [
            { name: 'Highland Park Pool at The Hub:', text: 'lap swim, open plunge and water aerobics' },
            {
              name: 'Highland Park:',
              text: 'pickleball courts, playground, several grass sports fields, picnic tables (South Jordan city park)',
            },
            { name: 'The Spoke:', text: 'pump track, berms, gaps and dirt bike trails along a half-mile of The Loop' },
            { name: 'Skyward Park:', text: 'playground, shaded sitting areas' },
            { name: 'Neighborhood Park:', text: 'swing set, picnic tables, large lawn' },
            { name: 'The Loop:', text: 'bike and walking trails linking the Upper and Lower Villages' },
          ],
        },
      ],
      whatsNew:
        'Highland Park Townhomes rise $12 a month and Chocolate Townhomes rise $23.35, both before the $3.50 base increase. Chocolate is the largest increase on the 2027 sheet.',
    },
    {
      name: 'Lake Village',
      id: 'lake-village',
      image: 'lake-village.jpg',
      pageSlug: 'lake-village',
      summary: 'On the shore of Oquirrh Lake, with a residents-only waterside club.',
      costs: [
        { type: 'Homes, with Waterside Club', added: '$11', total: '$159', change: '+$3.50' },
        { type: 'Lake Village Townhomes, with Waterside Club', added: '$324', total: '$472', change: '+$24.50' },
        { type: 'Lake Village Condos', mls: '$283 to $300*' },
      ],
      note: '*Listing-reported on the MLS in 2026, not confirmed for 2027. Listings do not say whether the $148 base is included. Verify with the manager: Treo Management, (801) 355-1136. The $11 Waterside Club fee is billed separately.',
      amenityGroups: [
        {
          title: 'Residents-only amenities',
          items: [
            { text: 'Waterside Club on Oquirrh Lake' },
            { text: 'Canoe storage' },
            { text: 'Firepit' },
          ],
        },
        {
          title: 'Nearby and included',
          items: [
            { text: 'Lakeside trails and Oquirrh Lake frontage' },
            { text: 'All community-wide pools, parks and boat rentals' },
          ],
        },
      ],
      whatsNew:
        'Townhome dues rise $21 a month before the $3.50 base increase. The $11 Waterside Club fee did not change.',
    },
    {
      name: 'North Shore Village',
      id: 'north-shore-village',
      image: 'north-shore-village.jpg',
      pageSlug: 'north-shore-village',
      summary: 'Along the north shore of Oquirrh Lake, near a Harmons grocery and restaurants.',
      costs: [
        { type: 'Detached homes, base fee only', added: '$0', total: '$148', change: '+$3.50' },
        { type: 'North Shore Townhomes', added: '$288', total: '$436', change: '+$16.50' },
      ],
      amenityGroups: [
        {
          title: 'Village parks and amenities',
          items: [
            { name: 'Church Park:', text: 'playground, basketball, tennis and pickleball, garden' },
            { name: 'Willoughby Park:', text: 'playground, zipline' },
            { name: 'BMX Track:', text: 'track and bike jumps' },
            { name: 'Vermillion Park:', text: 'playground, community garden' },
            { name: 'Finch Park:', text: 'playground, lawn, benches' },
            { name: 'Noyo Park:', text: 'swings, sensory equipment, lawn' },
            { name: 'Tulip and Zig Zag parks:', text: 'open lawns' },
            { text: 'North shore beach on the lake' },
          ],
        },
      ],
      whatsNew: 'Townhome dues rise $13 a month before the $3.50 base increase.',
    },
    {
      name: 'SoDa Row',
      id: 'soda-row',
      image: 'soda-row.jpg',
      pageSlug: 'soda-row',
      summary: "Townhomes around Daybreak's original main street, close to the lake.",
      costs: [
        { type: 'SoDa Row Townhomes', added: '$240', total: '$388', change: '+$10.50' },
        { type: 'Townhomes with garbage service (20 lots)', added: '$268', total: '$416', change: 'n/a' },
      ],
      note: 'Twenty lots pay an extra $28 a month for garbage removal. Ask whether the address is one of them. Shops and restaurants are open to the public and not funded by HOA fees.',
      amenityGroups: [
        {
          title: 'Village parks and amenities',
          items: [
            { text: 'Walkable restaurants, cafes, shops and services' },
            { text: 'Saturday farmers market in summer' },
            { text: 'Oquirrh Lake trails and boat rentals nearby' },
            { text: 'All community-wide pools, parks and courts' },
          ],
        },
      ],
      whatsNew: 'Townhome dues rise $7 a month before the $3.50 base increase.',
    },
    {
      name: 'South Station Village',
      id: 'south-station-village',
      image: 'south-station-village.jpg',
      pageSlug: 'south-station-village',
      summary: 'Townhomes and condos beside TRAX, near Downtown Daybreak.',
      costs: [
        { type: 'South Station Townhomes', added: '$227', total: '$375', change: '+$17.50' },
        { type: 'Tempo Condos', mls: '$333 to $367*' },
      ],
      note: '*Listing-reported on the MLS in 2026, not confirmed for 2027. Listings do not say whether the $148 base is included. Verify with the manager: Mihi Management, (801) 835-2403. Tempo listings were matched by street address. Transit, health and retail are public, not HOA amenities.',
      amenityGroups: [
        {
          title: 'Village parks and amenities',
          items: [
            { text: 'TRAX Red Line at Daybreak Parkway Station' },
            { text: 'University of Utah South Jordan Health Center' },
            { text: 'Coffee shops and library nearby' },
            { text: 'Close to Downtown Daybreak and the Salt Lake Bees ballpark' },
            { text: 'All community-wide pools, parks and lake access' },
          ],
        },
      ],
      whatsNew: 'Townhome dues rise $14 a month before the $3.50 base increase.',
    },
    {
      name: 'SpringHouse Village',
      id: 'springhouse-village',
      image: 'springhouse-village.jpg',
      pageSlug: 'springhouse-village',
      summary: '55+ Upper Villages neighborhood with a private 10,000-square-foot clubhouse.',
      costs: [
        { type: 'Single-family homes', added: '$229', total: '$377', change: '+$8.00' },
        { type: 'Duet homes, with insurance', added: '$258.33', total: '$406.33', change: '+$10.33' },
      ],
      note: 'Dues cover limited exterior maintenance, landscaping, snow pushing, building insurance and reserves.',
      amenityGroups: [
        {
          title: 'Residents-only amenities',
          items: [
            { text: 'The Spring House clubhouse' },
            { text: 'Fitness center and group studio' },
            { text: 'Outdoor pool and spa' },
            { text: 'Pickleball courts' },
            { text: 'Golf simulator and game room' },
            { text: 'Great room and catering kitchen' },
            { text: 'Locker rooms and showers' },
            { text: 'Clubs, classes and events' },
          ],
        },
        {
          title: 'Nearby and included',
          items: [
            { text: 'A short bike ride from the Watercourse' },
            { text: 'All community-wide pools, trails and lake access' },
          ],
        },
      ],
      whatsNew:
        'Village dues rise $4.50 a month before the $3.50 base increase. Duet insurance rises from $27 to $29.33.',
    },
    {
      name: 'Highland Heights Village',
      id: 'highland-heights-village',
      image: 'highland-heights-village.jpg',
      costs: [{ type: 'Detached homes, base fee only', added: '$0', total: '$148', change: '+$3.50' }],
      note: 'The 2027 rate sheet has no separate Highland Heights fee, so this shows the base only. Homes here get every community-wide amenity listed under "Included with every home." Confirm by address.',
      amenityGroups: [],
    },
    {
      name: 'Watermark Village',
      id: 'watermark-village',
      costs: [
        { type: 'Detached homes, base fee only', added: '$0', total: '$148', change: '+$3.50' },
        { type: 'Cottage court homes', added: '$15', total: '$163', change: '+$3.50' },
        { type: 'Paired homes', added: '$80', total: '$228', change: '+$0.50' },
        { type: 'Watermark Townhomes', added: '$163', total: '$311', change: '+$4.13' },
        { type: 'Lexington Townhomes', added: '$150', total: '$298', change: '+$8.25' },
      ],
      amenityGroups: [
        {
          title: 'Village parks and amenities',
          items: [
            { name: 'Lookout Park:', text: 'two lookout towers, curlycue slide, climbing structure' },
            { text: 'The Watercourse and The Cove House' },
          ],
        },
      ],
      whatsNew: 'Pool, hot tub, saunas, sand volleyball and fire pits, expected summer.',
    },
    {
      name: 'The Island',
      id: 'the-island',
      costs: [{ type: 'Homes, with Island amenities', added: '$30', total: '$178', change: '-$7.75' }],
      amenityGroups: [
        {
          title: 'Village parks and amenities',
          items: [
            { text: 'Private paddling beach with hammocks and boardwalk' },
            { text: 'Pavilion and fireplace' },
            { text: 'Fishing from the North Green dock' },
          ],
        },
      ],
      whatsNew: 'The Island fee drops $11.25 to $30 a month.',
    },
  ],
  beforeYouBuy: [
    { name: 'Confirm the fee by address.', text: 'Two homes on nearby streets can belong to different associations.' },
    { name: 'Order the HOA documents.', text: 'Official rates, balances and closing fees come through HomeWiseDocs.com.' },
    { name: 'Ask about special assessments.', text: 'They are billed on top of monthly dues.' },
    {
      name: 'Budget for closing.',
      text: 'A Community Enhancement Fee is also due at closing. HomeWiseDocs confirms the amount.',
    },
    { name: 'Read the maintenance chart.', text: 'It shows what the association repairs and what you repair.' },
  ],
  sources: [
    {
      name: '2027 fees:',
      text: 'Daybreak Community Association 2027 Quarterly Assessment Rates, updated November 24, 2026. Monthly figures are quarterly rates divided by three.',
    },
    { name: '2027 changes:', text: "the same rate sheet and the association's 2027 Budget Notice." },
    {
      name: 'Amenities:',
      text: 'mydaybreak.com, daybreakutah.com and local real estate guides, checked December 2026.',
    },
    {
      name: 'Figures marked with *:',
      text: 'association fees reported on WFRMLS listings active, pending or sold in 2026.',
    },
  ],
  disclaimer:
    'Information is believed reliable but not guaranteed. Rates, amenities and opening dates can change without notice. This guide is not legal or financial advice, and it is not published or endorsed by the Daybreak Community Association or the developer. Neighborhood images are illustrations, not photographs of specific homes for sale. Equal Housing Opportunity.',
}

// Newest year first.
const hoaGuides: HoaGuide[] = [guide2027]

export default hoaGuides
