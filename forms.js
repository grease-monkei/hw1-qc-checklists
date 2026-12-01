// The two checklists. Item = [number, what to check, [details], frequency].
// Fence = HW1-QC-CHK-12.01 Fences and Gates: Installation / Removal, rev 03 (July 3, 2026), wording kept to the form.
// "when" decides which sections the crew sees: w = work picked (remove / install), t = fence types picked.
const FENCE_TYPES = [
  ['AB', 'Type A, B or B1 (wire / wildlife)'],
  ['C', 'Type C, C1 or C2 (with droppers)'],
  ['D', 'Type D chain link'],
  ['HT', 'High-tensile smooth wire (HT-1)'],
  ['W', 'Wood fence (6x6 posts, 2x6 boards)'],
  ['G', 'Gates'],
];
const FENCE = {
  key: 'fence', icon: '<svg viewBox="0 0 48 48" width="50" height="50" aria-hidden="true"><defs><clipPath id="mesh"><rect x="9" y="10" width="30" height="30"/></clipPath></defs><g clip-path="url(#mesh)" stroke="#8a9399" stroke-width="1.3" fill="none"><line x1="-26" y1="10" x2="4" y2="40"/><line x1="4" y1="10" x2="-26" y2="40"/><line x1="-18" y1="10" x2="12" y2="40"/><line x1="12" y1="10" x2="-18" y2="40"/><line x1="-10" y1="10" x2="20" y2="40"/><line x1="20" y1="10" x2="-10" y2="40"/><line x1="-2" y1="10" x2="28" y2="40"/><line x1="28" y1="10" x2="-2" y2="40"/><line x1="6" y1="10" x2="36" y2="40"/><line x1="36" y1="10" x2="6" y2="40"/><line x1="14" y1="10" x2="44" y2="40"/><line x1="44" y1="10" x2="14" y2="40"/><line x1="22" y1="10" x2="52" y2="40"/><line x1="52" y1="10" x2="22" y2="40"/><line x1="30" y1="10" x2="60" y2="40"/><line x1="60" y1="10" x2="30" y2="40"/><line x1="38" y1="10" x2="68" y2="40"/><line x1="68" y1="10" x2="38" y2="40"/></g><line x1="6" y1="10" x2="42" y2="10" stroke="#5f686e" stroke-width="2.4"/><rect x="3" y="6" width="6" height="38" rx="2" fill="#5f686e"/><rect x="39" y="6" width="6" height="38" rx="2" fill="#5f686e"/><line x1="2" y1="44" x2="46" y2="44" stroke="#7a5a3a" stroke-width="2"/></svg>', title: 'Fence & Gates Checklist', code: 'HW1-QC-CHK-12.01 (rev 03)',
  pdfTitle: 'Fences and Gates: Installation / Removal', every: 'Fill in and send weekly',
  freq: true, qcCol: true,
  sections: [
    { no: '1', t: 'Documentation', when: () => true, items: [
      ['1.01', 'Reviewed the project documents (SP 6.15)', ['Project Documents, CEMP, Property Right-of-Way Drawings, Project Drawings, Quality Documents, Site Safety Plan and Reference Criteria'], 'S'],
      ['1.02', 'Shop drawing accepted', ['SUBM-0105'], 'S'],
      ['1.03', 'Mill test reports and non-destructive testing records submitted to the Ministry', [], 'O'],
      ['1.04', 'Concrete mix design accepted (SS 218)', ['Mix design noted at the top of the form'], 'S'],
      ['1.05', 'Purchase Order or Work Order shows Type, Class, Style and Grade (SS 316.04)', [], 'O'],
      ['1.06', 'Treated wood QC', ['3rd party inspection done before shipping and accepted by the Ministry; includes Use Category and type of preservative', 'Testing as per CSA O80'], 'HP'],
    ]},
    { no: '2', t: 'Pre-work and survey', when: (w) => w.includes('install'), items: [
      ['2.01', 'Fence location surveyed as per the design drawings (Surfacing Drawings)', [], 'O'],
      ['2.02', 'Clearing and grubbing accepted (SS 741.32)', ['3 m wide on each side of the fence', 'Cross-fall is 2-5%'], 'S'],
    ]},
    { no: '3', t: 'Fence removal (3.02 (k))', when: (w) => w.includes('remove'), items: [
      ['3.1', 'New fence or Ministry acceptance in place before the old fence is removed', [], 'E'],
      ['3.2', 'All post holes and voids backfilled and compacted to match the surrounding area', [], 'O'],
    ]},
    { no: '4', t: 'Installation - general work', when: (w) => w.includes('install'), items: [
      ['4.01', 'Fence installed as per the design drawing (SP 741-01.01, SP 741-02.01, SP 741-05.01)', [], 'O'],
      ['4.02', 'Fence in good shape, no damage, stays not shifting', [], 'O'],
      ['4.03', 'Wood posts', ['Posts plumb (perpendicular to slope)', 'Posts on a curve 50 mm off plumb, away from the curve centre (SP 741-04.02)', 'All wood pressure treated', 'No defects: nails, cracks, splits, holes, rot or decay (SS 909.05.01)'], 'O'],
      ['4.04', 'All posts new, within tolerance (SS 741.11.02)', ['Length within 2%', 'Min. tip diameter 150 mm', 'Max. butt diameter 200 mm'], 'O'],
      ['4.05', 'Cutting of posts (SS 741.30)', ['All cuts confirmed with the Ministry Rep', 'Tops of posts bevelled', 'PT wood cut or drilled on site treated with preservative per SS 908 (Micropro Sienna Cut N Seal)'], 'O'],
      ['4.06', 'Post embedment min. 650 mm, as per each type (SS 741.35.02, SP 741-03.01)', [], 'O'],
      ['4.07', 'Fabric / wire on the right side of the posts', ['Type A, B, C (SS 741.34.03): fabric and wire on the side away from the highway', 'On a curve: on the highway side and double stapled', 'Type D chain link (SS 741.36.03): mesh on the highway side'], 'O'],
      ['4.08', 'Barbed wire', ['Continuously twisted double strand, 2.5 mm (12.5 ga), min. breaking 4000 N', '4-point barbs, min. 2.0 mm (14 ga), 150 mm max. spacing'], 'O'],
    ]},
    { no: '5', t: 'Type A, B & B1 fence (SP 741-01)', when: (w, t) => w.includes('install') && t.includes('AB'), items: [
      ['5.01', 'Installation', ['Highway: fabric + barbed wire (200 mm apart)', 'Wildlife: fabric + smooth wire (200 mm apart)'], 'O'],
      ['5.02', 'Fence wire and mesh as per SS 316.03', ['Type B: 9 vertical stays at 150 mm spacing, height 990 mm', 'Wire 2.5 mm (12.5 ga), breaking force 4250 N'], 'O'],
      ['5.03', 'Zinc coating uniform, 90 g/m² (min. 80 g/m²)', [], 'O'],
      ['5.04', 'Top of posts to top wire 50 mm, uniform', [], 'O'],
      ['5.05', 'Bury depth and length, line posts (SP 741-01.01)', ['Standard: 0.85 m (2.2 m post)', 'Peat soil: 1.05 m (2.4 m post)', '+400 mm for stabilizing depth of bury'], 'O'],
      ['5.06', 'Post spacing 5 m (SP 741-01.01)', [], 'O'],
      ['5.07', 'Ground clearance 80 ± 50 mm between posts', [], 'O'],
      ['5.08', 'Fence runs and rolls (SP 741-01.02)', ['End conditions (corners and intersections) and brace panels: not over 100 m', 'Alternative and straining panels: over 100 m but not over 200 m'], 'O'],
      ['5.09', 'End connection and intermediate braces', ['3 m long cross brace (rolls not over 100 m), OR', '2 side-by-side 2.4 or 3 m single slope braces (rolls 100 m to 200 m)'], 'O'],
      ['5.10', 'Post diameters', ['All posts 120 mm, except:', 'Line posts 100 mm min.', 'Corner posts 140 mm min.'], 'O'],
      ['5.11', 'Wood brace', ['Horizontal 80 mm dia / 2.4 m long / 2.5 m spacing', 'Horizontal 100 mm dia / 3.0 m long / 3.1 m spacing', 'Diagonal 100 mm dia / 3.0 m long / 2.9 m spacing'], 'O'],
      ['5.12', 'Wire brace', ['2 strands 3.75 mm galvanized wire looped around a dowel (9.5 mm mild steel x 250 mm) and stapled to the posts', 'Twisted taut one way or both ways'], 'O'],
    ]},
    { no: '6', t: 'Type C, C1 & C2 fence (SP 741-02)', when: (w, t) => w.includes('install') && t.includes('C'), items: [
      ['6.01', 'Top of posts to top wire 50 mm, uniform', ['Droppers 100 mm above the top line, equally spaced'], 'O'],
      ['6.02', 'Post spacing 5-7 m (SP 741-02.01)', [], 'O'],
      ['6.03', 'Post size (SP 741-02.03)', ['All posts 120 mm min., except:', 'Line posts 100 mm min.', 'Corner posts 140 mm min.'], 'O'],
      ['6.04', 'Bury depth and length, Type C (SP 741-02.02)', ['850 mm bury / 2.0 m length', '+400 mm for stabilizing depth of bury'], 'O'],
      ['6.05', 'Ground clearance 300 ± 50 mm between posts', [], 'O'],
      ['6.06', 'Runs and rolls not over 200 m', ['End conditions (corners and intersections) and brace panels'], 'O'],
      ['6.07', 'Runs and rolls over 200 m but not over 400 m', ['Alternative and straining panels'], 'O'],
      ['6.08', 'Droppers', ['Free from knots and other imperfections', '50 mm dia', '1100 ± 25 mm for 4-wire Type C'], 'O'],
      ['6.09', 'Bracing (SP 741-02.03)', ['Horizontal: 80 mm dia / 2.4 m post / 2.5 m spacing', 'Horizontal: 100 mm dia / 3.0 m post / 3.1 m spacing', 'Diagonal: 100 mm dia / 3.0 m post / 2.9 m spacing'], 'O'],
      ['6.10', 'Wire brace', ['2 strands 3.75 mm galvanized wire looped around a dowel (9.5 mm mild steel x 250 mm) and stapled to the posts', 'Twisted taut one way or both ways'], 'O'],
    ]},
    { no: '7', t: 'Type D - chain link fence (SP 741-05)', when: (w, t) => w.includes('install') && t.includes('D'), items: [
      ['7.01', 'Installation', ['Woven diamond mesh 50 ± 3.0 mm', 'Height ± 25 mm', '1.8 m high and over: knuckled on one edge, twisted on the other (as per drawings)'], 'O'],
      ['7.02', 'Chain link (SS 316.04), Type 1A', ['Heavy (highway): 5.0 ± 0.1 mm zinc coated wire, 10000 N breaking force', 'Medium (standard): 3.5 ± 0.1 mm, 5000 N', 'Light (residential): 3.0 ± 0.1 mm, 3600 N', 'Zinc coating uniform 490 g/m², min. 440 g/m² (Grade 2 heavy: 610 g/m², each 550 g/m²)'], 'O'],
      ['7.03', 'Chain link fabric (SS 316.05)', ['Woven diamond mesh 75 mm', '3.0 m long rolls', 'Knuckled on both selvage edges, 15 m long'], 'O'],
      ['7.04', 'Post spacing 3 m max.', [], 'O'],
      ['7.05', 'Post and rail OD (Residential / Standard / Security, mm)', ['Line posts: 38 / 48 / 60', 'End, corner and straining posts: 48 / 60 / 73', 'Top rails: 33 / 33 / 42', 'Horizontal: - / 33 / 42'], 'O'],
      ['7.06', 'Metal posts', ['Concrete footing as per SP 741-05.01', 'Class C concrete (25 MPa, C-4 sulphate exposure) or 20 MPa grout', 'Concrete material accepted by the Ministry 2 weeks before placement'], 'O'],
      ['7.07', 'Footings for 1.8 m fence (SP 741-05.01)', ['Terminal posts: 0.9 m embedment, 0.3 m wide cylinder, 1.05 m deep', 'Line posts: 0.6 m embedment, 0.25 m wide cylinder, 0.75 m deep'], 'O'],
      ['7.08', 'Clearance ground to bottom rail 50 ± 25 mm', [], 'O'],
    ]},
    { no: '8', t: 'High-tensile smooth-wire fence (Type HT-1, livestock) (SS 741.35)', when: (w, t) => w.includes('install') && t.includes('HT'), items: [
      ['8.01', 'Installed as per SP 741-03.01 to 741-03.03', [], 'O'],
      ['8.02', '6 high-tensile smooth galvanized wires (2.5 mm) at 200 mm spacing', [], 'O'],
      ['8.03', 'Wire in sections of 1000 m max.', [], 'O'],
      ['8.04', 'Staples and tie-off', ['3.5 mm x 45 mm long, galvanized', 'Double staples on curves and rise/dip posts', '2 mechanical fasteners at end posts, 3 at splices'], 'O'],
      ['8.05', 'Posts and braces pressure-treated wood as per section 909', [], 'O'],
      ['8.06', 'Post spacing 7 m max., metal droppers every 3-4 m', [], 'O'],
      ['8.07', 'Post sizes', ['All posts 120 mm min., except:', 'Line posts 100 mm min.', 'Corner posts 140 mm min.', 'Gate posts 190 mm min.', 'Horizontal posts 100 mm min. (3.0 m single or 2.4 m double)'], 'O'],
      ['8.08', 'Post 1.25 m above ground', ['50 mm projection over the top wire', 'Ground to bottom wire 200 ± 50 mm'], 'O'],
      ['8.09', 'Post depths', ['Firm soil 0.75 m (2.0 m post), medium clay 0.95 m (2.2 m), peat 1.15 m (2.4 m)', 'Corners and intersections (single / double): firm 1.15 / 0.95 m, medium clay 1.35 / 1.15 m, peat 1.35 / 1.35 m'], 'O'],
      ['8.10', 'Terminal and intermediate tension assemblies (SP 741-03.02): single', [], 'O'],
    ]},
    { no: '9', t: 'Gates', when: (w, t) => w.includes('install') && t.includes('G'), items: [
      ['9.01', 'Gates completed as per SP 741-01.01 and 741-02.01', [], 'O'],
      ['9.02', 'Gates prefabricated as per SP 741-04.04, 741-04.05, 741-05.03, 741-05.04 and SS 316.11', [], 'O'],
      ['9.03', 'Gates swing back one way against the fence', [], 'O'],
      ['9.04', 'Gate posts and gates installed as per SP 741-05.03', ['190 mm dia x 2.5 m long'], 'O'],
      ['9.05', 'Bottom of gate has 150 mm clearance', [], 'O'],
      ['9.06', 'Post treated wood anchors', ['38 x 89 mm, securely spiked and wired', 'Not required in firm soil'], 'O'],
    ]},
    { no: '10', t: 'Wood fence', when: (w, t) => w.includes('install') && t.includes('W'), items: [
      ['10.01', 'Wood posts', ['6x6 (150 x 150 mm) pressure-treated posts as per 741-02.01', 'Embedment min. 1.02 m', 'Projected min. 1.2 m', 'Post spacing max. 3.65 m (12 ft)'], 'O'],
      ['10.02', 'Fence boards', ['3 evenly spaced 2x6 (150 x 50 mm) pressure-treated boards', '250 mm between boards', '250 mm from finished grade to the bottom of the bottom board'], 'O'],
      ['10.03', 'Over a watercourse', ['Min. 600 mm from channel bottom to the bottom of the 2x6 board', 'Avoid posts in the watercourse; if needed, never on the centreline'], 'O'],
      ['10.04', 'Fasteners', ['3/8"', 'All hot-dipped galvanized steel'], 'O'],
      ['10.05', 'Cutting', ['All timber cuts coated 2x with Micropro Sienna Cut N Seal (or per manufacturer spec)', 'All sealing done away from the watercourse, spills contained'], 'O'],
    ]},
  ],
};
const PLANT_TYPES = ['Tree planting', 'Shrub planting', 'Restoration / compensation planting', 'Riparian / emergent planting', 'Seeding'];
// Same checks as the KEA Planting Completion Sign-Off, with the KEA-only references taken out.
const PLANT = {
  key: 'plant', icon: '<svg viewBox="0 0 48 48" width="50" height="50" aria-hidden="true"><rect x="21" y="36" width="6" height="9" rx="1" fill="#7a5a3a"/><polygon points="24,3 34,16 29,16 38,27 32,27 41,38 7,38 16,27 10,27 19,16 14,16" fill="#2f7a44"/><polygon points="24,3 34,16 29,16 38,27 32,27 41,38 24,38" fill="#1f4d2b"/></svg>', title: 'Planting Sign-Off', code: 'Planting Completion Sign-Off',
  pdfTitle: 'Planting Completion Sign-Off', every: 'When an area is finished',
  freq: false, qcCol: false,
  sections: [
    { no: 'A', t: 'All planting', when: () => true, items: [
      ['A1', 'Species and sizes match the plant schedule', [], ''],
      ['A2', 'Quantities and spacing as per the plan', [], ''],
      ['A3', 'Planted within the area shown on the plan', [], ''],
      ['A4', 'Pots, tags, twine and wrap removed; area cleaned up', [], ''],
      ['A5', 'Watered in after planting', [], ''],
      ['A6', 'All disturbed areas seeded', [], ''],
    ]},
    { no: 'B', t: 'Trees', when: () => true, items: [
      ['B1', 'Root flare visible, 25-50 mm above finished grade', [], ''],
      ['B2', 'B&B: wire basket and burlap folded down min. 1/3', [], ''],
      ['B3', 'Backfill boot-firm around the rootball, no air pockets', [], ''],
      ['B4', 'Trees staked as per the detail, tie 100 mm below the lowest branch', [], ''],
      ['B5', 'Mulch ring installed where required', [], ''],
    ]},
    { no: 'C', t: 'Shrubs', when: () => true, items: [
      ['C1', 'Rootball top at finished grade (flat or slope)', [], ''],
      ['C2', 'Backfilled and firmed around the rootball', [], ''],
      ['C3', 'Mulch where shown on the plan', [], ''],
    ]},
    { no: 'D', t: 'Emergent / plugs', when: () => true, items: [
      ['D1', 'Plugs set and tamped', [], ''],
      ['D2', 'Emergents planted in the zone shown on the plan', [], ''],
    ]},
    { no: 'E', t: 'Bark mulch areas', when: () => true, items: [
      ['E1', 'Bark applied to the specified thickness', [], ''],
      ['E2', 'Bark pulled back from plant crowns', [], ''],
    ]},
  ],
};
const FREQ = { S: 'Start', O: 'Ongoing', E: 'End', D: 'Daily', W: 'Weekly', M: 'Monthly', HP: 'HOLD POINT' };
