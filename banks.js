const CONCLUSIONS_QUESTIONS = [
  // ==================== EASY TIER (1 - 26) ====================
  {
    id: "AC-001",
    topic: "Public Health",
    difficulty: "Easy",
    passage: "Regular aerobic exercise strengthens the heart muscle and lowers resting blood pressure. Furthermore, it improves insulin sensitivity and reduces chronic inflammation. Therefore, adults should incorporate at least 150 minutes of moderate cardio into their weekly routine.",
    options: [
      "Adults should incorporate at least 150 minutes of moderate cardio into their weekly routine.",
      "Regular aerobic exercise strengthens the heart muscle and lowers resting blood pressure.",
      "Aerobic exercise improves insulin sensitivity and reduces chronic inflammation.",
      "Heart health depends primarily on weekly physical activity."
    ],
    correctIndex: 0,
    explanation: "The conclusion sits at the end: 'Therefore' directly introduces the main recommendation supported by the cardiovascular and metabolic benefits listed in the first two sentences."
  },
  {
    id: "AC-002",
    topic: "Urban Planning",
    difficulty: "Easy",
    passage: "Cities should invest heavily in protected bike lanes. Commuters are far more likely to cycle when physical barriers separate them from fast-moving traffic. Moreover, every car taken off the road reduces both downtown congestion and tailpipe emissions.",
    options: [
      "Cities should invest heavily in protected bike lanes.",
      "Commuters are more likely to cycle when barriers separate them from traffic.",
      "Taking cars off the road reduces downtown traffic congestion.",
      "Protected bike lanes eliminate tailpipe emissions in urban centers."
    ],
    correctIndex: 0,
    explanation: "The conclusion opens the argument in the first sentence, followed by two supporting premises explaining why protected lanes increase cycling and cut congestion."
  },
  {
    id: "AC-003",
    topic: "Workplace Policy",
    difficulty: "Easy",
    passage: "Remote work eliminates daily commutes and lowers commercial office overhead. Thus, software companies should adopt permanent hybrid or remote-first policies. Indeed, employees consistently report higher job satisfaction when given schedule autonomy.",
    options: [
      "Software companies should adopt permanent hybrid or remote-first policies.",
      "Remote work eliminates daily commutes for software engineers.",
      "Employees report higher job satisfaction when given schedule autonomy.",
      "Commercial office overhead is the largest expense for tech firms."
    ],
    correctIndex: 0,
    explanation: "The conclusion sits in the middle, signaled by 'Thus.' Both the cost savings before it and the employee satisfaction finding after it serve as supporting premises."
  },
  {
    id: "AC-004",
    topic: "Education",
    difficulty: "Easy",
    passage: "Demand for audio formats has surged over the past five years. In addition, audiobooks make literature accessible to patrons with visual impairments or long commutes. For these reasons, public libraries should expand their digital audiobook collections.",
    options: [
      "Public libraries should expand their digital audiobook collections.",
      "Demand for audio formats has surged over the past five years.",
      "Audiobooks make literature accessible to patrons with visual impairments.",
      "Printed books are becoming obsolete in modern public libraries."
    ],
    correctIndex: 0,
    explanation: "The conclusion appears in the final sentence, introduced by 'For these reasons,' following two evidentiary premises about rising demand and accessibility."
  },
  {
    id: "AC-005",
    topic: "Consumer Economics",
    difficulty: "Easy",
    passage: "For most casual readers, buying physical books is actually the greener choice. Many consumers assume digital books have a smaller carbon footprint because they require no paper. However, manufacturing an e-reader generates substantial greenhouse gases.",
    options: [
      "For most casual readers, buying physical books is actually the greener choice.",
      "Many consumers assume digital books have a smaller carbon footprint than printed ones.",
      "Manufacturing an e-reader generates substantial greenhouse gases.",
      "Printed books require no industrial manufacturing emissions."
    ],
    correctIndex: 0,
    explanation: "The author states the main verdict right at the start, then mentions a common misconception and counters it with the manufacturing emissions of e-readers."
  },
  {
    id: "AC-006",
    topic: "Nutrition",
    difficulty: "Easy",
    passage: "Ultra-processed snacks are engineered to override natural satiety signals. Consequently, households trying to manage weight should prioritize whole, minimally processed foods. Whole foods digest more slowly and help people stop eating when comfortably full.",
    options: [
      "Households trying to manage weight should prioritize whole, minimally processed foods.",
      "Ultra-processed snacks are engineered to override natural satiety signals.",
      "Eating ultra-processed food always leads to severe obesity.",
      "Natural satiety signals prevent people from overeating any food."
    ],
    correctIndex: 0,
    explanation: "The conclusion appears in the middle sentence, flagged by 'Consequently,' supported both by the preceding fact about ultra-processed snacks and the following note on whole foods."
  },
  {
    id: "AC-007",
    topic: "Agriculture",
    difficulty: "Easy",
    passage: "Planting cover crops like clover during winter prevents topsoil erosion and naturally fixes nitrogen in the soil. Grain farmers ought to sow winter cover crops rather than leaving fields bare between harvests.",
    options: [
      "Grain farmers ought to sow winter cover crops rather than leaving fields bare between harvests.",
      "Clover fixes nitrogen in agricultural soil more effectively than synthetic fertilizer.",
      "Topsoil erosion is the primary threat to global grain harvests.",
      "Leaving fields bare between harvests reduces winter labor costs."
    ],
    correctIndex: 0,
    explanation: "The second and final sentence states what grain farmers 'ought' to do, directly supported by the soil benefits described in the first sentence."
  },
  {
    id: "AC-008",
    topic: "Cybersecurity",
    difficulty: "Easy",
    passage: "Everyone should use a dedicated password manager to generate unique credentials for every service. Reusing the same password across multiple websites means that a single data breach exposes all of a user's accounts. Password managers remove the burden of memorizing dozens of complex logins.",
    options: [
      "Everyone should use a dedicated password manager to generate unique credentials for every service.",
      "Reusing passwords across multiple websites is extremely common.",
      "A single data breach can expose multiple user accounts.",
      "Password managers are completely immune to cyberattacks."
    ],
    correctIndex: 0,
    explanation: "The recommendation opens the passage as the main conclusion, justified by the subsequent premises about breach risk and ease of use."
  },
  {
    id: "AC-009",
    topic: "Astronomy",
    difficulty: "Easy",
    passage: "Light pollution from unshielded streetlamps washes out faint stars across metropolitan skies. Municipalities should therefore mandate downward-shielded LED fixtures for all new street lighting. Doing so also protects nocturnal wildlife migration patterns that rely on dark skies.",
    options: [
      "Municipalities should mandate downward-shielded LED fixtures for all new street lighting.",
      "Unshielded streetlamps wash out faint stars in urban night skies.",
      "Nocturnal wildlife relies on starlight for seasonal migration.",
      "LED streetlamps consume less electricity than older sodium bulbs."
    ],
    correctIndex: 0,
    explanation: "The policy prescription sits in the middle, marked by 'therefore.' Both the astronomical harm before it and the wildlife benefit after it support the mandate."
  },
  {
    id: "AC-010",
    topic: "Personal Finance",
    difficulty: "Easy",
    passage: "High-interest credit card debt compounds faster than nearly any safe investment can grow. Paying off credit card balances must take priority over contributing to a taxable brokerage account.",
    options: [
      "Paying off credit card balances must take priority over contributing to a taxable brokerage account.",
      "High-interest credit card debt compounds rapidly over time.",
      "Safe investments rarely yield high short-term returns.",
      "Taxable brokerage accounts carry significant market risk."
    ],
    correctIndex: 0,
    explanation: "The final sentence draws a prescriptive conclusion ('must take priority') directly from the mathematical comparison in the first sentence."
  },
  {
    id: "AC-011",
    topic: "Architecture",
    difficulty: "Easy",
    passage: "Commercial developers should incorporate vegetated roofs into new urban warehouse designs. Green roofs absorb rainwater runoff and insulate buildings against summer heat. They also extend the lifespan of underlying roofing membranes.",
    options: [
      "Commercial developers should incorporate vegetated roofs into new urban warehouse designs.",
      "Green roofs absorb rainwater runoff and insulate buildings.",
      "Vegetated roofs extend the lifespan of roofing membranes.",
      "Urban warehouses generate more heat than residential buildings."
    ],
    correctIndex: 0,
    explanation: "The recommendation leads off the passage; the second and third sentences supply three functional benefits as supporting premises."
  },
  {
    id: "AC-012",
    topic: "Linguistics",
    difficulty: "Easy",
    passage: "Children acquire second languages with native-like phonology far more easily before adolescence than in adulthood. School districts should therefore begin foreign language instruction in early elementary school rather than waiting until high school. Early exposure also builds cultural curiosity before rigid speaking habits form.",
    options: [
      "School districts should begin foreign language instruction in early elementary school rather than waiting until high school.",
      "Children acquire native-like pronunciation more easily before adolescence.",
      "High school students struggle to learn foreign grammar rules.",
      "Elementary schools currently lack qualified language teachers."
    ],
    correctIndex: 0,
    explanation: "The conclusion is in the middle sentence, flanked by the developmental advantage before it and an added benefit of early exposure after it."
  },
  {
    id: "AC-013",
    topic: "Marine Ecology",
    difficulty: "Easy",
    passage: "Oyster reefs filter tens of gallons of water per oyster each day and buffer coastlines against storm surges. Restoring native oyster beds is one of the most cost-effective ways to protect coastal estuaries.",
    options: [
      "Restoring native oyster beds is one of the most cost-effective ways to protect coastal estuaries.",
      "Each adult oyster filters tens of gallons of water per day.",
      "Oyster reefs buffer coastlines against severe storm surges.",
      "Coastal estuaries are threatened by rising sea levels."
    ],
    correctIndex: 0,
    explanation: "The evaluative claim in the final sentence summarizes and concludes what follows from the ecological functions described in the first sentence."
  },
  {
    id: "AC-014",
    topic: "Software Engineering",
    difficulty: "Easy",
    passage: "Development teams should require comprehensive unit test coverage before merging new features. Automated unit tests catch regressions within seconds of a code change. By contrast, manual testing often misses subtle edge cases.",
    options: [
      "Development teams should require comprehensive unit test coverage before merging new features.",
      "Automated unit tests catch regressions within seconds of a code change.",
      "Manual testing frequently overlooks subtle software edge cases.",
      "Merging new features without testing always crashes production servers."
    ],
    correctIndex: 0,
    explanation: "The workflow rule is stated up front as the main conclusion, followed by premises contrasting automated unit testing with manual testing."
  },
  {
    id: "AC-015",
    topic: "Transportation",
    difficulty: "Easy",
    passage: "Roundabouts eliminate high-speed right-angle collisions at busy crossroads. Traffic engineers should therefore replace signalized four-way intersections with roundabouts wherever space permits. Roundabouts also keep traffic flowing without electricity during power outages.",
    options: [
      "Traffic engineers should replace signalized four-way intersections with roundabouts wherever space permits.",
      "Roundabouts eliminate high-speed right-angle vehicle collisions.",
      "Roundabouts continue functioning without electricity during power outages.",
      "Signalized intersections are expensive to maintain."
    ],
    correctIndex: 0,
    explanation: "The engineering recommendation sits in the middle, supported by the safety benefit before it and the power-outage reliability after it."
  },
  {
    id: "AC-016",
    topic: "Sleep Science",
    difficulty: "Easy",
    passage: "Blue light emitted by smartphone screens suppresses melatonin secretion and delays deep sleep onset. Reading a paper book instead of scrolling on a phone during the hour before bed will improve sleep quality.",
    options: [
      "Reading a paper book instead of scrolling on a phone during the hour before bed will improve sleep quality.",
      "Blue light from smartphone screens suppresses melatonin secretion.",
      "Melatonin suppression delays the onset of deep sleep.",
      "Paper books contain no artificial light sources."
    ],
    correctIndex: 0,
    explanation: "The predictive claim in the final sentence is the conclusion drawn from the physiological mechanism in sentence one."
  },
  {
    id: "AC-017",
    topic: "Horticulture",
    difficulty: "Easy",
    passage: "Chemical pest control in home gardens often backfires. Many home gardeners spray broad-spectrum insecticides at the first sign of leaf damage. Yet these chemicals kill predatory insects like ladybugs alongside pests, leading to worse infestations later in the season.",
    options: [
      "Chemical pest control in home gardens often backfires.",
      "Many home gardeners spray broad-spectrum insecticides when they see leaf damage.",
      "Broad-spectrum insecticides kill predatory insects such as ladybugs.",
      "Ladybugs are the only natural predators of garden pests."
    ],
    correctIndex: 0,
    explanation: "The opening sentence states the overarching conclusion, which the following causal chain explains and supports."
  },
  {
    id: "AC-018",
    topic: "Museums & Culture",
    difficulty: "Easy",
    passage: "Digitizing fragile historical manuscripts allows scholars worldwide to examine high-resolution scans remotely. Archives should therefore prioritize digitizing their rarest holdings. Doing so spares delicate originals from repeated physical handling.",
    options: [
      "Archives should prioritize digitizing their rarest holdings.",
      "High-resolution scans allow scholars worldwide to inspect manuscripts remotely.",
      "Physical handling accelerates the deterioration of historical documents.",
      "Most archives lack the funding to preserve paper manuscripts."
    ],
    correctIndex: 0,
    explanation: "The prioritization policy appears in the middle sentence, justified by remote access before it and physical preservation after it."
  },
  {
    id: "AC-019",
    topic: "Aviation",
    difficulty: "Easy",
    passage: "Modern turboprop aircraft burn roughly 30 percent less fuel than regional jets on routes under 400 miles while adding only ten minutes to total flight time. Airlines ought to deploy turboprops rather than regional jets on short-haul commuter routes.",
    options: [
      "Airlines ought to deploy turboprops rather than regional jets on short-haul commuter routes.",
      "Modern turboprop aircraft burn 30 percent less fuel than regional jets on short routes.",
      "Turboprop flights add only ten minutes to trips under 400 miles.",
      "Regional jets are faster than turboprops on long-distance routes."
    ],
    correctIndex: 0,
    explanation: "The fuel efficiency and minimal time trade-off in sentence one act as premises for the fleet deployment recommendation in the final sentence."
  },
  {
    id: "AC-020",
    topic: "Forestry",
    difficulty: "Easy",
    passage: "Prescribed low-intensity burns are necessary to prevent catastrophic megafires. Decades of aggressive wildfire suppression allowed dead underbrush to accumulate to unnatural levels in western forests. Controlled burns safely clear that excess fuel before summer heatwaves arrive.",
    options: [
      "Prescribed low-intensity burns are necessary to prevent catastrophic megafires.",
      "Decades of wildfire suppression caused dead underbrush to accumulate.",
      "Western forests naturally experience frequent low-intensity fires.",
      "Catastrophic megafires destroy commercial timberland."
    ],
    correctIndex: 0,
    explanation: "The conclusion leads the passage in the first sentence, supported by the historical fuel buildup and safety mechanism that follow."
  },
  {
    id: "AC-021",
    topic: "Consumer Rights",
    difficulty: "Easy",
    passage: "Proprietary repair restrictions force consumers to discard perfectly fixable electronics when a single battery fails. Legislatures should consequently enact right-to-repair laws requiring manufacturers to sell spare parts and diagnostic manuals. Independent repair shops could then extend the useful life of millions of devices.",
    options: [
      "Legislatures should enact right-to-repair laws requiring manufacturers to sell spare parts and diagnostic manuals.",
      "Proprietary repair restrictions force consumers to throw away fixable electronics.",
      "Batteries and screens are the components most likely to fail in modern devices.",
      "Manufacturers profit from selling replacement devices rather than spare parts."
    ],
    correctIndex: 0,
    explanation: "The legislative recommendation sits in the middle sentence, bracketed by the problem statement before it and the expected outcome after it."
  },
  {
    id: "AC-022",
    topic: "Culinary Arts",
    difficulty: "Easy",
    passage: "Cast-iron skillets retain heat far more evenly than thin aluminum pans and develop a natural nonstick patina over years of use. A well-seasoned cast-iron skillet is a superior everyday cooking vessel.",
    options: [
      "A well-seasoned cast-iron skillet is a superior everyday cooking vessel.",
      "Cast-iron skillets retain heat more evenly than thin aluminum pans.",
      "Cast iron develops a natural nonstick patina over years of use.",
      "Thin aluminum pans warp easily under high stove temperatures."
    ],
    correctIndex: 0,
    explanation: "The two physical properties in sentence one provide the evidence for the overall value judgment in the final sentence."
  },
  {
    id: "AC-023",
    topic: "Psychology",
    difficulty: "Easy",
    passage: "Taking notes by hand leads to stronger long-term retention than typing on a laptop. Students who handwrite lecture notes must summarize ideas in their own words rather than transcribing verbatim. That active processing deepens conceptual encoding.",
    options: [
      "Taking notes by hand leads to stronger long-term retention than typing on a laptop.",
      "Handwriting lecture notes forces students to summarize ideas in their own words.",
      "Laptop users tend to transcribe lectures verbatim.",
      "Conceptual encoding occurs only during live classroom lectures."
    ],
    correctIndex: 0,
    explanation: "The opening sentence states the comparative conclusion; the next two sentences supply the cognitive mechanism supporting it."
  },
  {
    id: "AC-024",
    topic: "Energy Policy",
    difficulty: "Easy",
    passage: "Solar generation peaks during sunny afternoons across most regions. Therefore, combining solar and wind power on the same regional grid produces a far steadier electricity supply than relying on either source alone. Wind speeds, after all, often pick up at night after solar output fades.",
    options: [
      "Combining solar and wind power on the same regional grid produces a far steadier electricity supply than relying on either source alone.",
      "Solar power generation peaks during sunny afternoons.",
      "Wind speeds frequently increase during nighttime hours.",
      "Regional power grids cannot function without fossil fuel backup."
    ],
    correctIndex: 0,
    explanation: "The middle sentence holds the main conclusion, introduced by 'Therefore,' with solar timing before it and wind timing after it acting as complementary premises."
  },
  {
    id: "AC-025",
    topic: "Veterinary Medicine",
    difficulty: "Easy",
    passage: "Cats instinctively mask signs of physical pain until an illness has progressed to an advanced stage. Annual wellness exams with bloodwork are essential for catching feline kidney and dental disease early.",
    options: [
      "Annual wellness exams with bloodwork are essential for catching feline kidney and dental disease early.",
      "Cats instinctively hide signs of physical pain from their owners.",
      "Kidney and dental diseases are common in aging felines.",
      "Veterinary bloodwork can detect every type of feline illness."
    ],
    correctIndex: 0,
    explanation: "Because cats hide symptoms (first sentence), proactive annual exams are necessary (final sentence)."
  },
  {
    id: "AC-026",
    topic: "Public Transit",
    difficulty: "Easy",
    passage: "Installing bus lanes is a fast, affordable way to boost commuter reliability. Dedicated bus-only lanes prevent public transit vehicles from getting stuck behind single-occupancy cars during rush hour. They can also be striped onto existing streets in a matter of weeks.",
    options: [
      "Installing bus lanes is a fast, affordable way to boost commuter reliability.",
      "Dedicated bus lanes keep buses from getting stuck behind single-occupancy cars.",
      "Single-occupancy vehicles cause the majority of rush-hour traffic delays.",
      "Subway construction is more expensive than painting bus lanes."
    ],
    correctIndex: 0,
    explanation: "The conclusion appears right at the start; the remaining two sentences substantiate its reliability, speed, and affordability."
  },

  // ==================== MEDIUM TIER (27 - 55) ====================
  {
    id: "AC-027",
    topic: "Environmental Policy",
    difficulty: "Medium",
    passage: "Deep-sea mining disturbs sediment plumes that can smother fragile benthic ecosystems for decades. International regulators ought therefore to impose a moratorium on deep-sea mining licenses until independent environmental baselines are established. Marine biologists widely agree that commercial extraction poses severe ecological risks.",
    options: [
      "International regulators ought to impose a moratorium on deep-sea mining licenses until independent environmental baselines are established.",
      "Marine biologists widely agree that commercial deep-sea extraction poses severe ecological risks.",
      "Deep-sea mining disturbs sediment plumes that smother benthic ecosystems for decades.",
      "Independent environmental baselines have never been conducted in deep ocean trenches."
    ],
    correctIndex: 0,
    explanation: "The policy demand sits in the middle sentence, signaled by 'therefore,' supported by the ecological harm before it and biologists' consensus after it."
  },
  {
    id: "AC-028",
    topic: "Logistics & Business",
    difficulty: "Medium",
    passage: "Because battery energy density has improved dramatically while manufacturing costs have plummeted, electric utility trucks are now cheaper to operate over a ten-year lifespan than diesel equivalents. Fleet operators looking to maximize long-term profitability should therefore transition to electric vehicles.",
    options: [
      "Fleet operators looking to maximize long-term profitability should transition to electric vehicles.",
      "Electric utility trucks are now cheaper to operate over ten years than diesel equivalents.",
      "Battery energy density has improved while manufacturing costs have plummeted.",
      "Diesel utility trucks require more frequent mechanical maintenance than electric trucks."
    ],
    correctIndex: 0,
    explanation: "The conclusion is at the end: lower ten-year operating cost is an intermediate conclusion derived from battery improvements, supporting the 'therefore' recommendation."
  },
  {
    id: "AC-029",
    topic: "Urban Economics",
    difficulty: "Medium",
    passage: "Far from hurting working-class commuters, congestion pricing actually benefits them. Critics argue that congestion pricing in city centers unfairly burdens low-income drivers. However, low-income urban residents overwhelmingly rely on public transit rather than private cars, and congestion fees directly fund faster, more reliable bus and subway service.",
    options: [
      "Congestion pricing actually benefits working-class commuters rather than hurting them.",
      "Critics argue that congestion pricing unfairly burdens low-income drivers.",
      "Low-income urban residents overwhelmingly rely on public transit rather than private cars.",
      "Congestion fees are the sole funding source for urban subway improvements."
    ],
    correctIndex: 0,
    explanation: "The author states the main thesis upfront, notes an opposing view, and refutes it with transit usage and fee revenue evidence."
  },
  {
    id: "AC-030",
    topic: "Hospitality",
    difficulty: "Medium",
    passage: "No restaurant that relies heavily on imported seasonal produce can guarantee fixed menu prices year-round, since international shipping rates and crop yields fluctuate unpredictably. Clearly, diners at Bistro Lumière should expect periodic price adjustments. The bistro sources nearly all of its specialty ingredients from overseas farms.",
    options: [
      "Diners at Bistro Lumière should expect periodic price adjustments.",
      "No restaurant relying on imported seasonal produce can guarantee fixed menu prices.",
      "International shipping rates and crop yields fluctuate unpredictably.",
      "Bistro Lumière sources nearly all of its specialty ingredients from overseas farms."
    ],
    correctIndex: 0,
    explanation: "The conclusion sits in the middle, flagged by 'Clearly,' deduced from the general rule before it and the specific fact about Bistro Lumière after it."
  },
  {
    id: "AC-031",
    topic: "Behavioral Science",
    difficulty: "Medium",
    passage: "High-achieving athletes are often praised for extraordinary willpower, yet willpower is a finite cognitive resource that depletes rapidly under stress. Elite performers succeed consistently not because they possess superhuman self-control, but because they design daily routines that remove temptation altogether.",
    options: [
      "Elite performers succeed consistently because they design routines that remove daily temptation.",
      "Willpower is a finite cognitive resource that depletes rapidly under stress.",
      "High-achieving athletes are frequently praised for extraordinary willpower.",
      "Self-control plays no role in athletic training or competition."
    ],
    correctIndex: 0,
    explanation: "The author rebuts a popular explanation using a psychological premise to arrive at the main explanatory conclusion in the final sentence."
  },
  {
    id: "AC-032",
    topic: "Higher Education",
    difficulty: "Medium",
    passage: "Relying on standardized test scores as the primary metric for college readiness is misguided. Standardized tests measure how well students recall isolated facts under artificial time pressure, a skill rarely required in modern workplaces. Meanwhile, collaborative problem-solving and clear communication—traits employers actually value—go unassessed.",
    options: [
      "Relying on standardized test scores as the primary metric for college readiness is misguided.",
      "Standardized tests measure how well students recall isolated facts under time pressure.",
      "Collaborative problem-solving and clear communication go unassessed on standardized tests.",
      "Modern workplaces never require employees to work under deadlines."
    ],
    correctIndex: 0,
    explanation: "The evaluative conclusion leads the argument; the second and third sentences critique what standardized tests measure versus what they miss."
  },
  {
    id: "AC-033",
    topic: "Climate Policy",
    difficulty: "Medium",
    passage: "Planting millions of trees is widely promoted as a quick fix for carbon emissions. Still, reforestation efforts will fail to deliver promised climate benefits unless policymakers prioritize protecting existing native ecosystems alongside diverse replanting. Monoculture tree plantations store far less carbon than intact old-growth forests and frequently collapse during droughts.",
    options: [
      "Reforestation efforts will fail to deliver promised climate benefits unless policymakers prioritize protecting existing native ecosystems alongside diverse replanting.",
      "Planting millions of trees is widely promoted as a quick fix for carbon emissions.",
      "Monoculture tree plantations store far less carbon than intact old-growth forests.",
      "Monoculture plantations frequently collapse during severe droughts."
    ],
    correctIndex: 0,
    explanation: "The conditional policy conclusion appears in the middle, following a common viewpoint and supported by the ecological evidence in the final sentence."
  },
  {
    id: "AC-034",
    topic: "Legal Industry",
    difficulty: "Medium",
    passage: "True, automating routine legal document review reduces billable hours for junior associates in the short term. Yet law firms that resist artificial intelligence tools risk losing corporate clients to leaner competitors offering flat-fee predictability. Ultimately, adopting AI-assisted workflows is essential for mid-sized law firms to remain competitive.",
    options: [
      "Adopting AI-assisted workflows is essential for mid-sized law firms to remain competitive.",
      "Automating routine legal document review reduces billable hours for junior associates.",
      "Corporate clients prefer flat-fee predictability over hourly legal billing.",
      "Junior associates spend most of their time reviewing routine documents."
    ],
    correctIndex: 0,
    explanation: "'True...' introduces a concession, 'Yet...' introduces the competitive threat, and 'Ultimately...' signals the main conclusion at the end."
  },
  {
    id: "AC-035",
    topic: "Public Health & Policy",
    difficulty: "Medium",
    passage: "Municipal soda taxes are a net benefit to public equity. Some economists warn that taxing sugary beverages disproportionately affects lower-income shoppers. Even so, low-income communities suffer the highest rates of diet-related diabetes and stand to gain the greatest health improvements when soda consumption drops.",
    options: [
      "Municipal soda taxes are a net benefit to public equity.",
      "Some economists warn that taxing sugary beverages affects lower-income shoppers.",
      "Low-income communities suffer the highest rates of diet-related diabetes.",
      "Soda consumption drops significantly whenever municipal taxes are introduced."
    ],
    correctIndex: 0,
    explanation: "The conclusion is asserted in the first sentence, then defended after acknowledging and outweighing an economic objection."
  },
  {
    id: "AC-036",
    topic: "Archaeology",
    difficulty: "Medium",
    passage: "For decades, historians assumed the ancient settlement at Karahan lacked complex social organization because no royal tombs were found at the site. Clearly, however, the inhabitants of Karahan possessed sophisticated civic institutions. Recent excavations uncovered massive communal grain silos and intricate water channels that required coordinated labor by hundreds of workers.",
    options: [
      "The inhabitants of Karahan possessed sophisticated civic institutions.",
      "No royal tombs have ever been discovered at the Karahan archaeological site.",
      "Recent excavations uncovered massive communal grain silos and water channels.",
      "Building water channels always requires a centralized monarchy."
    ],
    correctIndex: 0,
    explanation: "The conclusion sits in the middle, marked by 'Clearly, however,' overturning the old assumption cited first using the excavation evidence presented last."
  },
  {
    id: "AC-037",
    topic: "Pharmaceuticals",
    difficulty: "Medium",
    passage: "Clinical trials often exclude elderly patients with multiple chronic conditions in order to isolate a drug's effects cleanly. As a result, dosage guidelines published upon regulatory approval frequently trigger adverse reactions when prescribed to older adults in real-world clinics. Regulators must require age-diverse trial cohorts before granting full market authorization.",
    options: [
      "Regulators must require age-diverse trial cohorts before granting full market authorization.",
      "Clinical trials often exclude elderly patients with multiple chronic conditions.",
      "Published dosage guidelines frequently trigger adverse reactions in older adults.",
      "Isolating a drug's effects cleanly is impossible in real-world clinics."
    ],
    correctIndex: 0,
    explanation: "Sentence 1 leads to Sentence 2 (intermediate conclusion), which motivates the final policy demand at the end."
  },
  {
    id: "AC-038",
    topic: "Media & Journalism",
    difficulty: "Medium",
    passage: "Speed-first journalism systematically erodes public trust. Breaking news alerts incentivize digital outlets to publish unverified claims within minutes of an event. Worse still, correcting an error hours later rarely reaches the same audience that saw the initial headline.",
    options: [
      "Speed-first journalism systematically erodes public trust.",
      "Breaking news alerts incentivize outlets to publish unverified claims quickly.",
      "Corrections published hours later rarely reach the original audience.",
      "Digital news outlets prioritize advertising clicks over journalistic ethics."
    ],
    correctIndex: 0,
    explanation: "The main conclusion opens the passage; the following two sentences describe the incentives and correction gap that cause public trust to erode."
  },
  {
    id: "AC-039",
    topic: "Sports Analytics",
    difficulty: "Medium",
    passage: "Basketball coaches traditionally benched players who accumulated two fouls in the first quarter to save them for the final minutes. Early foul-trouble benching is mathematically counterproductive. Statistical tracking shows that sitting a star player for an entire quarter costs a team more points than the player would lose by fouling out late in the game.",
    options: [
      "Early foul-trouble benching is mathematically counterproductive.",
      "Basketball coaches traditionally bench players with two first-quarter fouls.",
      "Sitting a star player for a quarter costs more points than fouling out late.",
      "Star players rarely commit a third foul in the second quarter."
    ],
    correctIndex: 0,
    explanation: "The middle sentence delivers the verdict, sandwiched between background context on coaching habits and the statistical tracking evidence."
  },
  {
    id: "AC-040",
    topic: "Manufacturing",
    difficulty: "Medium",
    passage: "Just-in-time supply chains minimize warehouse storage expenses during periods of geopolitical stability. Nevertheless, a single port closure or regional semiconductor shortage can halt entire assembly lines for months. Manufacturers should maintain strategic buffer inventories of critical components even if doing so slightly reduces short-term margins.",
    options: [
      "Manufacturers should maintain strategic buffer inventories of critical components even if doing so slightly reduces short-term margins.",
      "Just-in-time supply chains minimize warehouse storage expenses during stable periods.",
      "A single port closure can halt automotive assembly lines for months.",
      "Short-term profit margins are unimportant to modern manufacturers."
    ],
    correctIndex: 0,
    explanation: "The author concedes the efficiency of just-in-time logistics, highlights its fragility, and concludes with the prescriptive recommendation in the last sentence."
  },
  {
    id: "AC-041",
    topic: "Ecology & Conservation",
    difficulty: "Medium",
    passage: "Apex predators clearly play an irreplaceable role in maintaining ecosystem health. For example, reintroducing gray wolves to Yellowstone curtailed elk overgrazing along riverbanks. That allowed willow and aspen groves to recover and stabilized eroding stream channels.",
    options: [
      "Apex predators play an irreplaceable role in maintaining ecosystem health.",
      "Reintroducing gray wolves curtailed elk overgrazing along riverbanks.",
      "Willow and aspen groves recovered after elk populations declined.",
      "Eroding stream channels are caused exclusively by elk overgrazing."
    ],
    correctIndex: 0,
    explanation: "The general ecological conclusion appears first, followed by the Yellowstone trophic cascade as empirical evidence."
  },
  {
    id: "AC-042",
    topic: "Workplace Management",
    difficulty: "Medium",
    passage: "Mandatory annual performance rankings pit coworkers against one another. Organizations seeking genuine cross-team innovation should therefore abolish forced stack-ranking systems. Such rankings discourage employees from sharing knowledge or mentoring struggling teammates.",
    options: [
      "Organizations seeking genuine cross-team innovation should abolish forced stack-ranking systems.",
      "Mandatory annual performance rankings pit coworkers against each other.",
      "Forced rankings discourage employees from mentoring struggling teammates.",
      "Employees only share knowledge when promised financial bonuses."
    ],
    correctIndex: 0,
    explanation: "The middle sentence contains the organizational recommendation ('therefore'), supported by the competitive friction described before and after it."
  },
  {
    id: "AC-043",
    topic: "Space Exploration",
    difficulty: "Medium",
    passage: "Sending human astronauts to Mars requires massive life-support payloads, radiation shielding, and return-propellant infrastructure, multiplying mission costs tenfold compared to robotic rovers. For the foreseeable future, robotic probes remain a far wiser investment for planetary science.",
    options: [
      "For the foreseeable future, robotic probes remain a far wiser investment for planetary science.",
      "Sending human astronauts to Mars multiplies mission costs tenfold compared to rovers.",
      "Human missions require heavy radiation shielding and return-propellant infrastructure.",
      "Robotic rovers can perform every scientific experiment a human geologist can."
    ],
    correctIndex: 0,
    explanation: "The cost and engineering burdens detailed in the opening sentence support the comparative investment judgment in the final sentence."
  },
  {
    id: "AC-044",
    topic: "Nutrition & Law",
    difficulty: "Medium",
    passage: "Governments should mandate clear front-of-package nutritional warnings rather than relying solely on dense back-of-box tables. Warning labels indicating high sodium or added sugar prompt food manufacturers to reformulate recipes voluntarily. That health benefit occurs even before consumer shopping habits shift.",
    options: [
      "Governments should mandate clear front-of-package nutritional warnings rather than relying solely on dense back-of-box tables.",
      "Front-of-package warning labels prompt food manufacturers to reformulate recipes voluntarily.",
      "Consumers rarely read dense nutritional tables printed on the back of food boxes.",
      "High sodium and added sugar are the primary causes of heart disease."
    ],
    correctIndex: 0,
    explanation: "The regulatory policy conclusion opens the passage, followed by empirical premises about voluntary reformulation."
  },
  {
    id: "AC-045",
    topic: "History of Science",
    difficulty: "Medium",
    passage: "Nineteenth-century physicians initially mocked Ignaz Semmelweis's insistence on handwashing. Thus, accurate empirical correlations in medicine should never be dismissed merely because their underlying mechanism is not yet understood. Germ theory had not yet been formulated during Semmelweis's lifetime to explain why chlorinated lime prevented childbed fever.",
    options: [
      "Accurate empirical correlations in medicine should never be dismissed merely because their underlying mechanism is not yet understood.",
      "Nineteenth-century physicians mocked Semmelweis's insistence on handwashing.",
      "Germ theory had not been formulated during Semmelweis's lifetime.",
      "Chlorinated lime completely eliminated childbed fever in nineteenth-century hospitals."
    ],
    correctIndex: 0,
    explanation: "The broad methodological principle sits in the middle, marked by 'Thus,' illustrated by the historical details placed before and after it."
  },
  {
    id: "AC-046",
    topic: "Urban Housing",
    difficulty: "Medium",
    passage: "Minimum parking mandates force apartment developers to build costly underground garages, expenses that are passed directly onto tenants in the form of higher rents—even for residents who do not own cars. Eliminating mandatory parking minimums is a crucial step toward improving urban housing affordability.",
    options: [
      "Eliminating mandatory parking minimums is a crucial step toward improving urban housing affordability.",
      "Minimum parking mandates force developers to build expensive underground garages.",
      "Tenants without cars still pay for garage construction through higher rents.",
      "Urban residents no longer need private automobiles."
    ],
    correctIndex: 0,
    explanation: "The economic pass-through described in the first sentence supports the housing policy conclusion in the final sentence."
  },
  {
    id: "AC-047",
    topic: "Cognitive Psychology",
    difficulty: "Medium",
    passage: "Relying on gut intuition to evaluate personal risk leads to poorly calibrated safety decisions. People routinely overestimate the likelihood of vivid, dramatic events like plane crashes. At the same time, they underestimate mundane hazards such as sedentary lifestyles.",
    options: [
      "Relying on gut intuition to evaluate personal risk leads to poorly calibrated safety decisions.",
      "People routinely overestimate the likelihood of vivid events like plane crashes.",
      "Sedentary lifestyles pose a greater statistical threat than aviation accidents.",
      "Gut intuition is always inaccurate in emergency situations."
    ],
    correctIndex: 0,
    explanation: "The general conclusion leads the argument; the two following sentences illustrate the availability bias supporting it."
  },
  {
    id: "AC-048",
    topic: "Music Education",
    difficulty: "Medium",
    passage: "Budget cuts frequently target school band and orchestra programs on the assumption that music is an extracurricular luxury. Cutting school music programs, however, undermines core academic achievement. Longitudinal studies demonstrate that sustained musical training strengthens auditory processing and executive attention, boosting reading and mathematics scores.",
    options: [
      "Cutting school music programs undermines core academic achievement.",
      "School districts frequently cut band and orchestra programs during budget shortfalls.",
      "Sustained musical training strengthens auditory processing and executive attention.",
      "Music education is more important than reading or mathematics instruction."
    ],
    correctIndex: 0,
    explanation: "The main conclusion sits in the middle, pivoting from the common budget assumption in sentence one and supported by the longitudinal research in sentence three."
  },
  {
    id: "AC-049",
    topic: "Water Resources",
    difficulty: "Medium",
    passage: "Although desalination plants can convert seawater into fresh drinking water, the process consumes vast amounts of electricity and discharges hypersaline brine that harms coastal marine habitats. Desalination should therefore be treated as a last-resort supplement rather than a substitute for water conservation and leak repair.",
    options: [
      "Desalination should be treated as a last-resort supplement rather than a substitute for water conservation and leak repair.",
      "Desalination plants convert seawater into fresh drinking water.",
      "Desalination consumes vast amounts of electricity and discharges hypersaline brine.",
      "Water conservation and leak repair are completely free for municipalities."
    ],
    correctIndex: 0,
    explanation: "The concession is followed by energy and ecological costs, leading directly to the 'therefore' policy conclusion at the end."
  },
  {
    id: "AC-050",
    topic: "Economics & Labor",
    difficulty: "Medium",
    passage: "Fears that artificial intelligence will inevitably cause permanent mass unemployment overlook how labor markets adapt to new tools. Automation historically displaces specific manual tasks rather than eliminating entire professions. That frees workers to focus on judgment, supervision, and interpersonal coordination.",
    options: [
      "Fears that artificial intelligence will inevitably cause permanent mass unemployment overlook how labor markets adapt to new tools.",
      "Automation historically displaces specific manual tasks rather than entire professions.",
      "New technologies free workers to focus on judgment and interpersonal coordination.",
      "Artificial intelligence will never displace any white-collar jobs."
    ],
    correctIndex: 0,
    explanation: "The critique of alarmist fears opens the passage, followed by historical evidence showing how automation reshapes rather than eliminates jobs."
  },
  {
    id: "AC-051",
    topic: "Medical Ethics",
    difficulty: "Medium",
    passage: "When pharmaceutical companies fund clinical trials of their own drugs, positive outcomes are published at nearly twice the rate of independently funded studies. Mandatory pre-registration of all clinical trials in a public database is therefore necessary to prevent publication bias. Without it, unfavorable trials are too easily shelved without ever reaching the public.",
    options: [
      "Mandatory pre-registration of all clinical trials in a public database is necessary to prevent publication bias.",
      "Industry-funded clinical trials report positive outcomes at nearly twice the rate of independent studies.",
      "Unfavorable pharmaceutical trials are often quietly shelved without publication.",
      "Pharmaceutical companies fabricate data in order to obtain regulatory approval."
    ],
    correctIndex: 0,
    explanation: "The policy conclusion sits in the middle sentence, marked by 'therefore,' flanked by the empirical disparity before it and the underlying mechanism after it."
  },
  {
    id: "AC-052",
    topic: "Art Restoration",
    difficulty: "Medium",
    passage: "Aggressive chemical cleaning can strip away the subtle glazes that Renaissance painters applied to create depth and luminosity, permanently altering the artist's intended tonal balance. Conservators should favor minimal, reversible interventions over dramatic visual overhauls.",
    options: [
      "Conservators should favor minimal, reversible interventions over dramatic visual overhauls.",
      "Aggressive chemical cleaning strips away subtle glazes applied by Renaissance painters.",
      "Renaissance glazes create depth and luminosity in oil paintings.",
      "No historical painting should ever be cleaned or stabilized."
    ],
    correctIndex: 0,
    explanation: "The irreversible damage caused by aggressive cleaning supports the professional standard advocated in the final sentence."
  },
  {
    id: "AC-053",
    topic: "Criminal Justice",
    difficulty: "Medium",
    passage: "Juries should never convict a defendant solely on uncorroborated eyewitness testimony. Eyewitness confidence at trial correlates poorly with actual accuracy. Memory is malleable and easily reinforced by suggestive police lineup procedures.",
    options: [
      "Juries should never convict a defendant solely on uncorroborated eyewitness testimony.",
      "Eyewitness confidence at trial correlates poorly with actual identification accuracy.",
      "Human memory is malleable and influenced by suggestive lineup procedures.",
      "Police lineups are intentionally designed to produce false identifications."
    ],
    correctIndex: 0,
    explanation: "The evidentiary rule leads the passage; the following two sentences supply the psychological findings justifying that rule."
  },
  {
    id: "AC-054",
    topic: "Business Strategy",
    difficulty: "Medium",
    passage: "Competing solely on rock-bottom prices erodes profit margins. Building brand loyalty through superior durability and customer service offers a far more resilient competitive advantage. Price-focused firms, after all, remain vulnerable whenever raw material costs spike.",
    options: [
      "Building brand loyalty through superior durability and customer service offers a far more resilient competitive advantage.",
      "Competing solely on rock-bottom prices erodes corporate profit margins.",
      "Raw material costs spike unpredictably in global markets.",
      "Customers never care about product prices when durability is high."
    ],
    correctIndex: 0,
    explanation: "The strategic recommendation occupies the middle sentence, supported by the margin erosion and cost-spike vulnerabilities around it."
  },
  {
    id: "AC-055",
    topic: "Botany & Urbanism",
    difficulty: "Medium",
    passage: "Municipalities often plant exclusively male street trees to avoid the mess of fallen fruit and seeds. Unfortunately, male trees release massive clouds of allergenic pollen every spring. Urban foresters should plant a balanced mix of male and female trees rather than creating pollen-heavy monocultures.",
    options: [
      "Urban foresters should plant a balanced mix of male and female trees rather than creating pollen-heavy monocultures.",
      "Municipalities often plant male street trees to avoid fallen fruit and seeds.",
      "Male street trees release large amounts of allergenic pollen each spring.",
      "Female trees produce no allergenic pollen whatsoever."
    ],
    correctIndex: 0,
    explanation: "After explaining current practice and identifying the allergy consequence, the author draws the main policy conclusion in the final sentence."
  },

  // ==================== HARD TIER (56 - 85) ====================
  {
    id: "AC-056",
    topic: "Philosophy of Science",
    difficulty: "Hard",
    passage: "Certain sweeping psychological theories that reinterpret every apparent counterexample as subconscious resistance fail to qualify as genuine science. A hypothesis that can be adjusted after the fact to accommodate any conceivable experimental outcome explains nothing at all. Genuine explanation requires ruling out at least some observable possibilities.",
    options: [
      "Certain sweeping psychological theories that reinterpret every counterexample as subconscious resistance fail to qualify as genuine science.",
      "A hypothesis that can accommodate any conceivable experimental outcome explains nothing at all.",
      "Genuine scientific explanation requires ruling out at least some observable possibilities.",
      "All psychological theories rely on unfalsifiable claims about the subconscious."
    ],
    correctIndex: 0,
    explanation: "The specific verdict on unfalsifiable psychological theories opens the argument, supported by the falsifiability criterion unpacked in the next two sentences."
  },
  {
    id: "AC-057",
    topic: "Constitutional Law",
    difficulty: "Hard",
    passage: "Proponents of strict originalism contend that interpreting constitutional provisions by their ratification-era meaning prevents judges from imposing personal preferences. Far from eliminating judicial discretion, however, originalism merely disguises contemporary value judgments behind selective historical citations. Historical records from the framing era are frequently fragmentary, contradictory, and silent on modern technologies.",
    options: [
      "Originalism merely disguises contemporary value judgments behind selective historical citations rather than eliminating judicial discretion.",
      "Proponents of originalism contend that it prevents judges from imposing personal policy preferences.",
      "Historical records from the framing era are frequently fragmentary and contradictory.",
      "Judges should ignore historical records entirely when interpreting constitutional text."
    ],
    correctIndex: 0,
    explanation: "The middle sentence contains the sharp evaluative conclusion, positioned between the opposing thesis and the historical evidence that undercuts it."
  },
  {
    id: "AC-058",
    topic: "Macroeconomics",
    difficulty: "Hard",
    passage: "Gross domestic product measures the total monetary value of goods and services exchanged in an economy, regardless of whether those expenditures improve human well-being. Because spending on oil-spill cleanups, chronic illness care, and traffic congestion all inflate GDP, policymakers who treat GDP growth as synonymous with societal progress are measuring the wrong thing.",
    options: [
      "Policymakers who treat GDP growth as synonymous with societal progress are measuring the wrong thing.",
      "Gross domestic product measures the total monetary value of goods and services exchanged.",
      "Spending on oil-spill cleanups and chronic illness care increases GDP.",
      "GDP should be completely abolished as an economic statistic."
    ],
    correctIndex: 0,
    explanation: "The definition of GDP and the 'Because' clause both serve to prove the main evaluative claim at the end of the passage."
  },
  {
    id: "AC-059",
    topic: "Bioethics",
    difficulty: "Hard",
    passage: "Prohibiting regulated donor compensation while allowing paid hazardous labor reflects paternalistic inconsistency rather than coherent moral protection. Some ethicists argue that offering financial compensation to living kidney donors would exploit impoverished individuals desperate for cash. However, society routinely permits people to accept hazardous jobs—such as deep-sea fishing or structural firefighting—in exchange for wages.",
    options: [
      "Prohibiting regulated donor compensation while allowing paid hazardous labor reflects paternalistic inconsistency rather than coherent moral protection.",
      "Some ethicists argue that compensating living kidney donors exploits impoverished individuals.",
      "Society routinely permits people to accept hazardous jobs like firefighting in exchange for wages.",
      "Living kidney donation carries less physical risk than deep-sea fishing."
    ],
    correctIndex: 0,
    explanation: "The critique of moral inconsistency leads the passage, followed by the ethical objection and the contrasting societal practice that reveals the inconsistency."
  },
  {
    id: "AC-060",
    topic: "Evolutionary Biology",
    difficulty: "Hard",
    passage: "It is tempting to assume that every prominent anatomical trait in an organism evolved because it confers a direct survival advantage. Evolutionary biologists must therefore test adaptive hypotheses rigorously rather than spinning plausible-sounding stories for every trait. Many features arise simply as structural byproducts of other adaptations—much like the triangular spandrels formed inevitably when arches are placed side by side.",
    options: [
      "Evolutionary biologists must test adaptive hypotheses rigorously rather than spinning plausible-sounding stories for every trait.",
      "Many anatomical features arise simply as structural byproducts of other adaptations.",
      "Triangular spandrels are formed inevitably when architectural arches are placed side by side.",
      "Most prominent anatomical traits confer no survival advantage whatsoever."
    ],
    correctIndex: 0,
    explanation: "The methodological conclusion sits in the middle ('therefore'), supported by the cautionary framing before it and the spandrel analogy after it."
  },
  {
    id: "AC-061",
    topic: "Artificial Intelligence",
    difficulty: "Hard",
    passage: "Large language models generate fluent, persuasive prose by predicting statistically probable token sequences rather than verifying claims against an external model of truth. Consequently, treating these systems as authoritative factual encyclopedias—rather than fallible drafting assistants—invites subtle, high-confidence errors into professional workflows.",
    options: [
      "Treating large language models as authoritative factual encyclopedias invites subtle, high-confidence errors into professional workflows.",
      "Large language models generate fluent prose by predicting statistically probable token sequences.",
      "Language models lack an internal mechanism for verifying claims against external truth.",
      "Professionals should never use language models for drafting or brainstorming."
    ],
    correctIndex: 0,
    explanation: "'Consequently' introduces the practical warning at the end, following the architectural limitation described in the first sentence."
  },
  {
    id: "AC-062",
    topic: "Literary Criticism",
    difficulty: "Hard",
    passage: "Great fiction is diminished, not illuminated, when read primarily as a coded diary. Biographical critics often interpret a novel's moral ambiguities as direct confessions of the author's private life. Doing so flattens complex works of imagination into mere autobiography and ignores how deliberate narrative unreliability invites readers to wrestle with ethical dilemmas on their own.",
    options: [
      "Great fiction is diminished, not illuminated, when read primarily as a coded diary.",
      "Biographical critics often interpret a novel's moral ambiguities as confessions of the author's private life.",
      "Deliberate narrative unreliability invites readers to wrestle with ethical dilemmas.",
      "Authors never draw inspiration from their personal experiences when writing fiction."
    ],
    correctIndex: 0,
    explanation: "The opening aphoristic sentence is the main conclusion; the remaining sentences describe biographical criticism and its literary harms."
  },
  {
    id: "AC-063",
    topic: "Antitrust Economics",
    difficulty: "Hard",
    passage: "For four decades, antitrust enforcement focused almost exclusively on whether corporate mergers raised short-term consumer prices. Yet consumer-price tests alone are blind to modern monopolistic harm. Dominant digital platforms often offer services to consumers for free while crushing nascent rivals and dictating terms to merchants.",
    options: [
      "Consumer-price tests alone are blind to modern monopolistic harm.",
      "Antitrust enforcement focused for four decades on whether mergers raised short-term consumer prices.",
      "Dominant digital platforms frequently offer services to consumers at zero monetary price.",
      "All free digital platforms operate as illegal monopolies."
    ],
    correctIndex: 0,
    explanation: "The middle sentence delivers the main conclusion, bridging the historical context before it and the zero-price platform evidence after it."
  },
  {
    id: "AC-064",
    topic: "Epistemology",
    difficulty: "Hard",
    passage: "When two equally well-informed experts examine the exact same body of evidence and reach incompatible conclusions, neither can rationally maintain complete certainty while dismissing the other as merely biased. Peer disagreement among epistemic equals obligates both parties to moderate their confidence and re-examine their underlying assumptions.",
    options: [
      "Peer disagreement among epistemic equals obligates both parties to moderate their confidence and re-examine their underlying assumptions.",
      "Well-informed experts sometimes examine the same evidence and reach incompatible conclusions.",
      "Experts frequently dismiss colleagues who disagree with them as biased.",
      "Truth does not exist when two qualified experts disagree."
    ],
    correctIndex: 0,
    explanation: "The normative epistemic obligation stated in the final sentence is the main conclusion drawn from the scenario in sentence one."
  },
  {
    id: "AC-065",
    topic: "Urban Sociology",
    difficulty: "Hard",
    passage: "Hostile architecture fails both ethically and practically. Installing features such as spiked ledges and segmented benches does not reduce the number of unhoused residents in a neighborhood. It merely displaces vulnerable people into less visible, more dangerous alleys while making public spaces uncomfortable for everyone.",
    options: [
      "Hostile architecture fails both ethically and practically.",
      "Segmented benches and spiked ledges do not reduce the number of unhoused residents.",
      "Hostile architecture displaces vulnerable people into less visible alleys.",
      "Public spaces should be redesigned exclusively for unhoused residents."
    ],
    correctIndex: 0,
    explanation: "The concise overarching judgment opens the passage; sentences two and three provide the practical and ethical evidence supporting it."
  },
  {
    id: "AC-066",
    topic: "Agricultural Economics",
    difficulty: "Hard",
    passage: "Subsidizing water-intensive crops like alfalfa in arid river basins encourages farmers to flood desert fields. Unless agricultural water pricing reflects actual scarcity, technological efficiency upgrades alone will never resolve chronic western water shortages. Indeed, cheap water continues to drain downstream reservoirs to critically low levels.",
    options: [
      "Unless agricultural water pricing reflects actual scarcity, technological efficiency upgrades alone will never resolve chronic western water shortages.",
      "Subsidizing water-intensive crops encourages farmers to flood desert fields.",
      "Downstream reservoirs in arid river basins have dropped to critically low levels.",
      "Farmers refuse to adopt modern drip-irrigation technologies."
    ],
    correctIndex: 0,
    explanation: "The conditional policy claim sits in the middle sentence, supported by the subsidy incentive before it and the reservoir depletion after it."
  },
  {
    id: "AC-067",
    topic: "Neuroscience",
    difficulty: "Hard",
    passage: "Functional MRI scans highlight regions of increased blood oxygenation while subjects perform cognitive tasks, but blood flow changes occur seconds after neural firing and reflect both excitatory and inhibitory activity. Interpreting colorful brain scans as direct photographs of isolated thoughts oversimplifies a deeply distributed, dynamic organ.",
    options: [
      "Interpreting colorful brain scans as direct photographs of isolated thoughts oversimplifies a deeply distributed, dynamic organ.",
      "Functional MRI scans highlight regions of increased blood oxygenation during cognitive tasks.",
      "Changes in cerebral blood flow occur seconds after actual neural firing.",
      "Functional MRI technology has contributed nothing to modern neuroscience."
    ],
    correctIndex: 0,
    explanation: "The physiological limitations of fMRI in sentence one provide the technical basis for the main methodological critique in the final sentence."
  },
  {
    id: "AC-068",
    topic: "International Trade",
    difficulty: "Hard",
    passage: "Protectionist steel tariffs ultimately destroy more domestic jobs than they preserve. Tariffs enacted to shield domestic steelmakers from foreign competition raise input costs for domestic automakers, appliance manufacturers, and construction firms. Those downstream industries employ vastly more workers than steel mills do.",
    options: [
      "Protectionist steel tariffs ultimately destroy more domestic jobs than they preserve.",
      "Tariffs shield domestic steelmakers from foreign price competition.",
      "Steel tariffs raise input costs for domestic automakers and construction firms.",
      "Domestic automakers employ more workers than domestic steel mills."
    ],
    correctIndex: 0,
    explanation: "The net employment conclusion opens the passage, followed by the cost-increase and workforce-size premises that prove it."
  },
  {
    id: "AC-069",
    topic: "Tax Policy",
    difficulty: "Hard",
    passage: "Complicated tax codes riddled with targeted deductions disproportionately benefit wealthy households that can afford specialized accountants. Simplifying the tax code by broadening the base and eliminating narrow loopholes would therefore enhance both fairness and economic efficiency. It would also relieve the heavy compliance burdens currently placed on ordinary wage earners.",
    options: [
      "Simplifying the tax code by broadening the base and eliminating narrow loopholes would enhance both fairness and economic efficiency.",
      "Complicated tax codes with targeted deductions benefit households that hire specialized accountants.",
      "Ordinary wage earners face heavy compliance burdens under complex tax rules.",
      "Wealthy households pay zero taxes under current deduction rules."
    ],
    correctIndex: 0,
    explanation: "The structural reform conclusion sits in the middle ('therefore'), supported by the unfairness to ordinary earners noted around it."
  },
  {
    id: "AC-070",
    topic: "Philosophy of Technology",
    difficulty: "Hard",
    passage: "Every social media ranking algorithm makes an implicit editorial choice about which human emotions to amplify, since optimizing for engagement systematically rewards outrage and tribal polarization. Platforms cannot claim to be neutral pipes while deploying algorithms engineered to maximize attention.",
    options: [
      "Platforms cannot claim to be neutral pipes while deploying algorithms engineered to maximize attention.",
      "Optimizing social media feeds for engagement systematically rewards outrage and polarization.",
      "Every ranking algorithm makes an implicit editorial choice about human emotions.",
      "Social media platforms should be regulated as public utilities."
    ],
    correctIndex: 0,
    explanation: "The causal link between engagement optimization and editorial bias in sentence one proves the inconsistency exposed in the final sentence."
  },
  {
    id: "AC-071",
    topic: "Climate Science",
    difficulty: "Hard",
    passage: "Severe winter blizzards are entirely consistent with—and even intensified by—long-term planetary warming. Critics occasionally point to record winter snowstorms in mid-latitude cities as evidence against global warming. Yet a warmer atmosphere holds roughly seven percent more moisture per degree Celsius, fueling heavier precipitation events when temperatures dip below freezing.",
    options: [
      "Severe winter blizzards are entirely consistent with, and even intensified by, long-term planetary warming.",
      "Critics point to record winter snowstorms as evidence against global warming.",
      "A warmer atmosphere holds roughly seven percent more moisture per degree Celsius.",
      "Mid-latitude cities experience more snowstorms today than in previous centuries."
    ],
    correctIndex: 0,
    explanation: "The main conclusion opens the passage, followed by the skeptic's objection and the thermodynamic premise that refutes it."
  },
  {
    id: "AC-072",
    topic: "Corporate Governance",
    difficulty: "Hard",
    passage: "Tying executive compensation primarily to quarterly stock-price targets incentivizes CEOs to slash research and development budgets. Boards of directors should therefore replace quarterly stock-price bonuses with multi-year operational and product-quality metrics. Current pay structures reward debt-funded share buybacks at the expense of long-term innovation.",
    options: [
      "Boards of directors should replace quarterly stock-price bonuses with multi-year operational and product-quality metrics.",
      "Tying executive pay to quarterly stock targets incentivizes cuts to research and development.",
      "Debt-funded share buybacks boost short-term stock prices.",
      "CEOs care only about their personal compensation packages."
    ],
    correctIndex: 0,
    explanation: "The governance recommendation sits in the middle, signaled by 'therefore,' flanked by two short-term distortion premises."
  },
  {
    id: "AC-073",
    topic: "Linguistic Anthropology",
    difficulty: "Hard",
    passage: "When an indigenous language dies out, humanity loses not merely a vocabulary list, but centuries of locally encoded ecological knowledge—such as medicinal plant classifications and seasonal weather indicators—that may never have been written down. Preserving endangered languages is therefore vital to safeguarding irreplaceable human knowledge.",
    options: [
      "Preserving endangered languages is vital to safeguarding irreplaceable human knowledge.",
      "Indigenous languages contain centuries of locally encoded ecological knowledge.",
      "Medicinal plant classifications are often transmitted orally rather than in writing.",
      "Every language will eventually go extinct unless governments intervene."
    ],
    correctIndex: 0,
    explanation: "'Therefore' flags the main conclusion at the end, supported by the premise detailing unwritten ecological knowledge."
  },
  {
    id: "AC-074",
    topic: "Public Health Policy",
    difficulty: "Hard",
    passage: "Expanding access to preventive primary care ultimately reduces aggregate public healthcare expenditures. Emergency room visits cost the healthcare system many times more per patient than preventive appointments. Yet uninsured patients frequently delay treatment until minor infections become life-threatening crises.",
    options: [
      "Expanding access to preventive primary care ultimately reduces aggregate public healthcare expenditures.",
      "Emergency room visits cost many times more per patient than preventive primary care.",
      "Uninsured patients frequently delay treatment until minor conditions become crises.",
      "Emergency rooms should turn away patients with non-life-threatening conditions."
    ],
    correctIndex: 0,
    explanation: "The macroeconomic conclusion leads the argument; the cost differential and delayed-care mechanism provide the supporting evidence."
  },
  {
    id: "AC-075",
    topic: "Historiography",
    difficulty: "Hard",
    passage: "Official diplomatic archives preserve the treaties and speeches of heads of state. Historians who rely exclusively on state papers therefore risk mistaking the ambitions of ruling elites for the lived reality of an entire society. Those archives rarely capture the daily economic struggles of ordinary citizens.",
    options: [
      "Historians who rely exclusively on state papers risk mistaking the ambitions of ruling elites for the lived reality of an entire society.",
      "Official diplomatic archives preserve the treaties and speeches of heads of state.",
      "State papers rarely capture the daily economic struggles of ordinary citizens.",
      "Diplomatic archives are unreliable sources for studying foreign policy."
    ],
    correctIndex: 0,
    explanation: "The historiographical warning occupies the middle sentence ('therefore'), supported by what state papers preserve versus what they omit."
  },
  {
    id: "AC-076",
    topic: "Game Theory",
    difficulty: "Hard",
    passage: "In a shared fishery where no individual boat owner can exclude competitors, each fisher has a rational incentive to harvest as many fish as possible today before someone else does, even though collective overfishing collapses the stock for everyone. Unregulated open-access commons inevitably invite resource depletion.",
    options: [
      "Unregulated open-access commons inevitably invite resource depletion.",
      "In a shared fishery, no individual boat owner can exclude competitors.",
      "Each fisher has a rational incentive to maximize immediate harvest before rivals do.",
      "Fishers are unaware that overfishing will eventually collapse the stock."
    ],
    correctIndex: 0,
    explanation: "The specific fishery dilemma in sentence one illustrates and supports the general game-theoretic conclusion in the final sentence."
  },
  {
    id: "AC-077",
    topic: "Architecture & Sustainability",
    difficulty: "Hard",
    passage: "Retrofitting existing structures is almost always greener than tearing them down to build anew. Demolishing an older brick office building to erect a new energy-efficient glass tower releases massive amounts of embodied carbon from concrete and steel production. Those upfront emissions take decades of operational energy savings to offset.",
    options: [
      "Retrofitting existing structures is almost always greener than tearing them down to build anew.",
      "Demolishing an older building to build a glass tower releases massive embodied carbon.",
      "Concrete and steel emissions take decades of operational savings to offset.",
      "Older brick office buildings are more aesthetically pleasing than glass towers."
    ],
    correctIndex: 0,
    explanation: "The comparative sustainability conclusion opens the passage, followed by embodied-carbon accounting premises."
  },
  {
    id: "AC-078",
    topic: "Statistics & Medicine",
    difficulty: "Hard",
    passage: "Screening an entire asymptomatic population for a rare disease inevitably produces a high number of false positives, even when the diagnostic test is 99 percent accurate. Universal screening programs for rare conditions consequently often cause more harm from unnecessary invasive follow-ups than benefit from early detection. That happens because healthy individuals vastly outnumber true cases.",
    options: [
      "Universal screening programs for rare conditions often cause more harm from unnecessary invasive follow-ups than benefit from early detection.",
      "Screening an asymptomatic population for a rare disease produces many false positives.",
      "Even a 99 percent accurate test yields false positives when healthy people outnumber true cases.",
      "Diagnostic tests for rare diseases are poorly designed."
    ],
    correctIndex: 0,
    explanation: "The medical policy conclusion sits in the middle ('consequently'), bracketed by the false-positive outcome and its base-rate explanation."
  },
  {
    id: "AC-079",
    topic: "Ethics of AI",
    difficulty: "Hard",
    passage: "An algorithmic hiring tool trained on a company's past ten years of promotion decisions will inevitably replicate historical gender and racial disparities embedded in those records, even if explicit demographic variables are removed from the dataset. Removing demographic labels does not make a machine-learning model fair.",
    options: [
      "Removing demographic labels does not make a machine-learning model fair.",
      "An algorithmic hiring tool trained on past promotion decisions replicates historical disparities.",
      "Historical promotion records often contain embedded gender and racial disparities.",
      "Companies should abandon all software tools in their human resources departments."
    ],
    correctIndex: 0,
    explanation: "The proxy-bias mechanism in sentence one proves the concise negative conclusion in the final sentence."
  },
  {
    id: "AC-080",
    topic: "Urban Transport",
    difficulty: "Hard",
    passage: "Expanding highway capacity cannot solve urban traffic congestion. Widening congested urban highways temporarily speeds up traffic, which promptly induces more residents to drive rather than take transit or live near work. That added demand restores the exact same gridlock within a few years.",
    options: [
      "Expanding highway capacity cannot solve urban traffic congestion.",
      "Widening urban highways temporarily speeds up vehicle traffic.",
      "Faster highway speeds induce more residents to drive rather than use public transit.",
      "Public transit is the only factor that influences where residents choose to live."
    ],
    correctIndex: 0,
    explanation: "The general impossibility claim opens the argument, supported by the induced-demand loop explained in the next two sentences."
  },
  {
    id: "AC-081",
    topic: "Philosophy of Mind",
    difficulty: "Hard",
    passage: "Imagine a person locked inside a room following an English rulebook to manipulate Chinese symbols. Formal symbol manipulation alone is therefore insufficient to produce genuine semantic understanding. That person could pass a written Chinese conversation test without understanding a single word of the language.",
    options: [
      "Formal symbol manipulation alone is insufficient to produce genuine semantic understanding.",
      "A person following a rulebook could pass a written conversation test in an unfamiliar language.",
      "Understanding a language requires biological brain tissue.",
      "Computers will never be able to translate human languages accurately."
    ],
    correctIndex: 0,
    explanation: "The conclusion sits in the middle ('therefore'), splitting the setup and payoff of Searle's Chinese Room thought experiment."
  },
  {
    id: "AC-082",
    topic: "Environmental Economics",
    difficulty: "Hard",
    passage: "Voluntary corporate carbon offsets frequently fund forest preservation projects that were never actually threatened with logging, creating paper credits without reducing real atmospheric emissions. Regulators must forbid companies from claiming 'carbon neutrality' based on unverified offset purchases.",
    options: [
      "Regulators must forbid companies from claiming 'carbon neutrality' based on unverified offset purchases.",
      "Voluntary carbon offsets frequently fund forest projects that were never threatened with logging.",
      "Unverified offset purchases create paper credits without reducing atmospheric emissions.",
      "Corporations have no genuine interest in reducing greenhouse gas emissions."
    ],
    correctIndex: 0,
    explanation: "The lack of additionality in voluntary offsets justifies the regulatory prohibition demanded in the final sentence."
  },
  {
    id: "AC-083",
    topic: "Education Policy",
    difficulty: "Hard",
    passage: "Social promotion merely postpones academic failure while making remediation vastly harder. Eliminating failing grades in middle school so that struggling students advance automatically spares teenagers short-term embarrassment. Yet it leaves them unprepared for high-school coursework where cumulative foundations are essential.",
    options: [
      "Social promotion merely postpones academic failure while making remediation vastly harder.",
      "Eliminating failing grades spares struggling teenagers short-term embarrassment.",
      "High-school coursework requires strong cumulative academic foundations.",
      "Middle schools should retain every student who scores below average."
    ],
    correctIndex: 0,
    explanation: "The main conclusion opens the passage, followed by a short-term concession and the long-term consequence that supports it."
  },
  {
    id: "AC-084",
    topic: "Political Philosophy",
    difficulty: "Hard",
    passage: "A democracy in which citizens rarely encounter viewpoints that challenge their preexisting beliefs gradually loses the capacity for reasoned compromise. Publicly funded broadcast media and shared civic institutions therefore remain vital. Algorithmic newsfeeds, by contrast, cannot sustain a deliberative public sphere.",
    options: [
      "Publicly funded broadcast media and shared civic institutions remain vital.",
      "A democracy without viewpoint diversity gradually loses the capacity for reasoned compromise.",
      "Algorithmic newsfeeds cannot sustain a deliberative public sphere.",
      "Citizens intentionally avoid any news source that challenges their beliefs."
    ],
    correctIndex: 0,
    explanation: "The middle sentence holds the main conclusion ('therefore'), backed by the democratic requirement before it and the limitation of algorithmic feeds after it."
  },
  {
    id: "AC-085",
    topic: "Ecology & Agriculture",
    difficulty: "Hard",
    passage: "Because honeybees are managed livestock species whose populations can be bred and trucked across the country, saving commercial honeybees does nothing to halt the steep decline of thousands of wild native bee species that pollinate non-crop wildflowers. Conservation campaigns focused solely on honeybee hives miss the real pollinator crisis.",
    options: [
      "Conservation campaigns focused solely on honeybee hives miss the real pollinator crisis.",
      "Honeybees are managed livestock species that can be bred and trucked across the country.",
      "Saving commercial honeybees does not halt the decline of wild native bee species.",
      "Wild native bees are responsible for pollinating non-crop wildflowers."
    ],
    correctIndex: 0,
    explanation: "The distinction between livestock honeybees and declining wild bees serves to establish the main critique in the final sentence."
  },

  // ==================== EXPERT TIER (86 - 105) ====================
  {
    id: "AC-086",
    topic: "Jurisprudence",
    difficulty: "Expert",
    passage: "Even where legal rules leave room for interpretation, precedent and doctrinal coherence meaningfully bound judicial outcomes. Legal realists rightly observe that appellate judges are influenced by institutional norms and moral intuitions rather than mechanical deduction from statutes alone. Still, to infer from this that judicial opinions are nothing more than arbitrary political rationalizations confuses the absence of mathematical certainty with the absence of principled constraint.",
    options: [
      "Precedent and doctrinal coherence meaningfully bound judicial outcomes even where legal rules leave room for interpretation.",
      "Appellate judges are influenced by institutional norms and moral intuitions rather than mechanical deduction alone.",
      "Inferring that judicial opinions are arbitrary rationalizations confuses the absence of certainty with the absence of constraint.",
      "Legal realists deny that statutes play any role in appellate court decisions."
    ],
    correctIndex: 0,
    explanation: "The author states the positive main thesis in the opening sentence, grants a premise to legal realists, and diagnoses the flaw in extreme skepticism."
  },
  {
    id: "AC-087",
    topic: "Philosophy of Biology",
    difficulty: "Expert",
    passage: "Critics of genetic research frequently warn that identifying statistical correlations between gene variants and educational attainment encourages fatalistic determinism. Treating high heritability as proof of immutability is, however, a fundamental conceptual error. Heritability estimates measure how much variation within a specific environment is attributable to genetic differences; they say nothing about whether an environmental intervention could raise outcomes across the board—just as high heritability of height did not prevent average human stature from rising with improved nutrition.",
    options: [
      "Treating high heritability as proof of immutability is a fundamental conceptual error.",
      "Heritability estimates measure variation within a specific environment rather than the effect of environmental interventions.",
      "Average human stature rose dramatically with improved nutrition despite high heritability.",
      "Genetic variants have no statistical correlation with educational attainment."
    ],
    correctIndex: 0,
    explanation: "The sharp conceptual conclusion sits in the middle sentence, pivoting from critics' warnings and supported by the technical definition and height analogy that follow."
  },
  {
    id: "AC-088",
    topic: "Monetary Economics",
    difficulty: "Expert",
    passage: "When central banks keep interest rates near zero for prolonged periods to stimulate sluggish investment, asset prices soar, enriching existing owners of equities and real estate while wage growth lags behind. Moreover, ultra-low rates trap capital in unproductive 'zombie' firms that survive only because debt servicing is artificially cheap. Prolonged near-zero interest rate policies thus purchase modest short-term demand at the price of deepened wealth inequality and diminished long-run productivity.",
    options: [
      "Prolonged near-zero interest rate policies purchase modest short-term demand at the price of deepened wealth inequality and diminished long-run productivity.",
      "Near-zero interest rates cause asset prices to soar, enriching existing owners of equities and real estate.",
      "Ultra-low interest rates allow unproductive 'zombie' firms to survive on artificially cheap debt.",
      "Central banks should never lower interest rates during an economic recession."
    ],
    correctIndex: 0,
    explanation: "'Thus' synthesizes both supporting premises into the overarching macroeconomic conclusion in the final sentence."
  },
  {
    id: "AC-089",
    topic: "Epistemology of Science",
    difficulty: "Expert",
    passage: "The empirical success of mature sciences gives us compelling reason to believe their theoretical entities genuinely exist. If scientific realism were false and our best physical theories were merely convenient calculating devices that do not approximately describe unobservable entities like electrons and curved spacetime, then the astonishing predictive precision of quantum electrodynamics and GPS relativistic corrections would be an inexplicable cosmic coincidence.",
    options: [
      "The empirical success of mature sciences gives us compelling reason to believe their theoretical entities genuinely exist.",
      "If scientific realism were false, the predictive precision of quantum electrodynamics would be an inexplicable coincidence.",
      "GPS systems rely on relativistic corrections to maintain accurate positioning.",
      "Mature physical theories provide exact, infallible descriptions of every unobservable entity."
    ],
    correctIndex: 0,
    explanation: "The abductive conclusion for scientific realism opens the passage, supported by the 'No-Miracles' conditional premise in the second sentence."
  },
  {
    id: "AC-090",
    topic: "Ethics & Technology",
    difficulty: "Expert",
    passage: "Defenders of autonomous lethal weapons systems claim that machines, unlike frightened human soldiers, never act out of anger or vengeance and can be programmed to obey international humanitarian law. Autonomous lethal weapons must therefore be banned by international treaty regardless of their purported precision. Delegating life-and-death targeting decisions to algorithms strips moral agency from warfare and creates an accountability vacuum in which neither programmer, commander, nor machine can be held meaningfully responsible for civilian deaths.",
    options: [
      "Autonomous lethal weapons must be banned by international treaty regardless of their purported precision.",
      "Machines never act out of anger or vengeance and can be programmed to follow rules.",
      "Delegating targeting decisions to algorithms creates an accountability vacuum for civilian deaths.",
      "Human soldiers always violate international humanitarian law when frightened."
    ],
    correctIndex: 0,
    explanation: "The treaty ban conclusion occupies the middle sentence ('therefore'), situated between defenders' claim and the moral accountability counter-premise."
  },
  {
    id: "AC-091",
    topic: "Sociology of Knowledge",
    difficulty: "Expert",
    passage: "That a belief originates in a particular cultural or historical context does not by itself settle whether that belief is true or false; after all, modern germ theory and calculus also emerged within specific European historical milieus. Scholars who dismiss universal human rights or scientific objectivity merely by pointing to their Western historical origins commit the genetic fallacy.",
    options: [
      "Scholars who dismiss universal human rights or scientific objectivity merely by pointing to their Western historical origins commit the genetic fallacy.",
      "The cultural or historical origin of a belief does not by itself determine whether it is true or false.",
      "Modern germ theory and calculus emerged within specific European historical milieus.",
      "Universal human rights are accepted identically across all global cultures."
    ],
    correctIndex: 0,
    explanation: "The general logical principle and illustrative example in sentence one provide the foundation for the specific conclusion in the final sentence."
  },
  {
    id: "AC-092",
    topic: "Decision Theory",
    difficulty: "Expert",
    passage: "Human choice under uncertainty systematically violates the axioms of expected utility theory. Imagine a game offering a guaranteed one million dollars versus a lottery yielding five million with 10 percent probability, one million with 89 percent probability, or nothing with 1 percent probability. Most people choose the guaranteed million, yet when the payoffs are modified in a mathematically equivalent way, those same individuals reverse their preference.",
    options: [
      "Human choice under uncertainty systematically violates the axioms of expected utility theory.",
      "Most people prefer a guaranteed one million dollars over a lottery with a 1 percent chance of getting nothing.",
      "Individuals reverse their lottery preferences when payoffs are modified in mathematically equivalent ways.",
      "Expected utility theory is useless for calculating financial investments."
    ],
    correctIndex: 0,
    explanation: "The general conclusion leads the passage, followed by the Allais Paradox setup and preference-reversal evidence."
  },
  {
    id: "AC-093",
    topic: "Environmental Philosophy",
    difficulty: "Expert",
    passage: "Attempts to justify wilderness conservation solely through ecosystem-service accounting—calculating the dollar value of watershed filtration or carbon sequestration—carry a hidden peril. A durable environmental ethic must therefore recognize intrinsic non-economic value in wild ecosystems. Once nature's protection is contingent on outbidding industrial development in a cost-benefit ledger, any habitat whose ecological functions can be replicated more cheaply by concrete infrastructure loses its claim to preservation.",
    options: [
      "A durable environmental ethic must recognize intrinsic non-economic value in wild ecosystems.",
      "Justifying conservation solely through ecosystem-service accounting carries a hidden peril.",
      "Habitats whose functions can be replicated cheaply by concrete lose their protection under cost-benefit rules.",
      "Ecosystem-service accounting never accurately calculates the value of watershed filtration."
    ],
    correctIndex: 0,
    explanation: "The ethical requirement sits in the middle sentence ('therefore'), bridged by the warning before it and the cost-benefit failure mechanism after it."
  },
  {
    id: "AC-094",
    topic: "Political Economy",
    difficulty: "Expert",
    passage: "Resource-rich developing nations frequently experience slower economic growth and weaker democratic institutions than resource-poor peers—a phenomenon known as the 'resource curse.' When state revenues flow effortlessly from state-owned oil or mineral concessions rather than broad-based taxation, rulers feel little need to bargain with citizens or build accountable public administrations. Natural resource windfalls hinder institutional development unless robust transparency mechanisms exist prior to extraction.",
    options: [
      "Natural resource windfalls hinder institutional development unless robust transparency mechanisms exist prior to extraction.",
      "Resource-rich developing nations often experience slower economic growth than resource-poor peers.",
      "When state revenues flow from oil concessions rather than taxation, rulers feel little need to bargain with citizens.",
      "Countries without natural resources always develop strong democratic institutions."
    ],
    correctIndex: 0,
    explanation: "The empirical pattern and causal mechanism combine to establish the conditional conclusion in the final sentence."
  },
  {
    id: "AC-095",
    topic: "Cognitive Linguistics",
    difficulty: "Expert",
    passage: "Habitual linguistic framing demonstrably shapes which spatial and temporal cues humans habitually attend to. Speakers of languages that use absolute cardinal directions ('north' and 'south') rather than egocentric coordinates ('left' and 'right') maintain an extraordinary subconscious compass orientation even inside windowless buildings. That holds true even though language does not imprison thought or prevent speakers from learning new concepts.",
    options: [
      "Habitual linguistic framing demonstrably shapes which spatial and temporal cues humans habitually attend to.",
      "Speakers of languages using cardinal directions maintain compass orientation inside windowless buildings.",
      "Language does not imprison thought or prevent speakers from learning new concepts.",
      "Speakers of English are physically incapable of learning absolute cardinal navigation."
    ],
    correctIndex: 0,
    explanation: "The nuanced conclusion opens the passage, followed by the empirical compass-orientation finding and a brief qualification."
  },
  {
    id: "AC-096",
    topic: "Medical Research Methodology",
    difficulty: "Expert",
    passage: "Observational studies consistently find that moderate wine drinkers suffer lower rates of cardiovascular disease than total abstainers. Without randomized controlled trials, attributing cardiovascular benefits to alcohol itself therefore mistakes socioeconomic confounding for causation. Moderate drinkers tend to have higher incomes, better healthcare access, and healthier diets, whereas the abstainer group includes former heavy drinkers who quit due to ill health.",
    options: [
      "Attributing cardiovascular benefits to alcohol itself based on observational studies mistakes socioeconomic confounding for causation.",
      "Observational studies find lower rates of cardiovascular disease among moderate wine drinkers than abstainers.",
      "The abstainer group in observational studies often includes former heavy drinkers who quit due to illness.",
      "Moderate wine consumption actively damages cardiovascular health."
    ],
    correctIndex: 0,
    explanation: "The methodological conclusion occupies the middle sentence ('therefore'), between the reported correlation and the confounding variables that undercut it."
  },
  {
    id: "AC-097",
    topic: "Aesthetics & Philosophy of Art",
    difficulty: "Expert",
    passage: "A technically indistinguishable forgery of a Vermeer painting may delight an uninformed viewer just as much as the original canvas. Nevertheless, knowing that a work is a forgery transforms our aesthetic experience because an artwork's value resides not merely in its surface retinal properties, but in its authentic place within an artist's creative struggle and historical achievement. Aesthetic appreciation is legitimately inseparable from provenance and artistic authenticity.",
    options: [
      "Aesthetic appreciation is legitimately inseparable from provenance and artistic authenticity.",
      "A technically indistinguishable forgery may delight an uninformed viewer as much as an original.",
      "Knowing that a painting is a forgery alters the viewer's aesthetic experience.",
      "Forgers possess greater technical painting skill than original Renaissance masters."
    ],
    correctIndex: 0,
    explanation: "After conceding perceptual equivalence and explaining why knowledge of forgery matters, the author states the broad philosophical conclusion at the end."
  },
  {
    id: "AC-098",
    topic: "Evolutionary Psychology",
    difficulty: "Expert",
    passage: "Rather than evolving as a general-purpose theorem prover, human cognition appears to have been shaped by natural selection as a suite of domain-specific adaptations for navigating social cooperation. Human reasoning often looks hopelessly flawed when tested on abstract logic puzzles in laboratory settings. Yet those very same individuals excel at detecting cheaters in social exchange agreements.",
    options: [
      "Human cognition appears to have been shaped by natural selection as a suite of domain-specific adaptations for navigating social cooperation.",
      "Humans frequently perform poorly on abstract logic puzzles in laboratory settings.",
      "People excel at detecting cheaters in social exchange agreements.",
      "Natural selection prevented humans from ever learning formal mathematical logic."
    ],
    correctIndex: 0,
    explanation: "The evolutionary hypothesis leads the passage, backed by the contrast between poor abstract logic scores and strong social-cheater detection."
  },
  {
    id: "AC-099",
    topic: "Urban Geography",
    difficulty: "Expert",
    passage: "High-speed rail lines connecting megacities dramatically shrink travel times between urban cores. Policymakers who assume high-speed rail automatically revitalizes struggling regional economies, however, overlook how faster transport can accelerate metropolitan centralization. Such lines often bypass intermediate mid-sized towns or strip them of local headquarters as businesses consolidate in the largest hubs.",
    options: [
      "Policymakers who assume high-speed rail automatically revitalizes struggling regional economies overlook how faster transport can accelerate metropolitan centralization.",
      "High-speed rail lines dramatically shrink travel times between major urban cores.",
      "Businesses frequently consolidate in larger hubs when transport links improve.",
      "High-speed rail projects never produce positive economic returns."
    ],
    correctIndex: 0,
    explanation: "The policy critique sits in the middle sentence, contrasting with the travel-time benefit before it and supported by the consolidation pattern after it."
  },
  {
    id: "AC-100",
    topic: "Philosophy of Law",
    difficulty: "Expert",
    passage: "When a statute's literal wording produces an absurd outcome that no legislature could plausibly have intended—such as penalizing a surgeon for 'drawing blood in the streets' while performing emergency aid—rigid textualism undermines the very democratic authority it claims to honor. Fidelity to legislative supremacy requires interpreting statutory text in light of its manifest statutory purpose.",
    options: [
      "Fidelity to legislative supremacy requires interpreting statutory text in light of its manifest statutory purpose.",
      "Rigid textualism can produce absurd outcomes when applied literally to emergency situations.",
      "No legislature would intentionally penalize a surgeon for rendering emergency aid.",
      "Judges should disregard statutory text whenever they disagree with a law's outcome."
    ],
    correctIndex: 0,
    explanation: "The reductio example and critique of rigid textualism in sentence one establish the positive interpretive principle in the final sentence."
  },
  {
    id: "AC-101",
    topic: "Systems Ecology",
    difficulty: "Expert",
    passage: "Relying on gradual historical trends to predict ecological resilience invites catastrophic surprise. Complex ecosystems such as coral reefs and tropical savannas rarely degrade in smooth, linear increments. Instead, they absorb stress quietly until crossing a critical tipping point, after which they flip abruptly into an impoverished state that resists recovery even when the original stressor is removed.",
    options: [
      "Relying on gradual historical trends to predict ecological resilience invites catastrophic surprise.",
      "Coral reefs and tropical savannas rarely degrade in smooth, linear increments.",
      "Ecosystems that cross a critical tipping point resist recovery even after stressors are removed.",
      "Once a coral reef degrades, it can never be restored under any circumstances."
    ],
    correctIndex: 0,
    explanation: "The predictive warning opens the passage; the non-linear tipping-point dynamics in the remaining sentences justify it."
  },
  {
    id: "AC-102",
    topic: "Ethics of Science",
    difficulty: "Expert",
    passage: "Scientists rightly insist that empirical data should remain free from ideological distortion. The ideal of completely 'value-free' science, however, is neither achievable nor socially responsible. Deciding which research questions deserve scarce public funding, what margin of statistical error is acceptable before approving a new drug, and how risks are distributed across vulnerable populations inevitably involve non-empirical value judgments.",
    options: [
      "The ideal of completely 'value-free' science is neither achievable nor socially responsible.",
      "Scientists insist that empirical data must remain free from ideological distortion.",
      "Deciding which research questions receive public funding involves non-empirical value judgments.",
      "Empirical data should be adjusted to align with prevailing social values."
    ],
    correctIndex: 0,
    explanation: "The philosophical conclusion sits in the middle, pivoting from unbiased data collection and supported by the unavoidable value-laden decisions listed last."
  },
  {
    id: "AC-103",
    topic: "Financial Regulation",
    difficulty: "Expert",
    passage: "Requiring banks to hold higher equity capital buffers slightly raises their weighted cost of funding, which banking lobbyists warn will curtail lending. However, well-capitalized banks are far less likely to trigger taxpayer-funded bailouts or freeze credit during economic downturns. Higher capital requirements strengthen, rather than weaken, the banking sector's capacity to support sustained economic growth.",
    options: [
      "Higher capital requirements strengthen, rather than weaken, the banking sector's capacity to support sustained economic growth.",
      "Higher equity capital buffers slightly raise banks' weighted cost of funding.",
      "Banking lobbyists warn that higher capital requirements will curtail commercial lending.",
      "Well-capitalized banks are less likely to require taxpayer-funded bailouts."
    ],
    correctIndex: 0,
    explanation: "After citing a lobbyist objection and countering with systemic stability evidence, the author states the main conclusion in the final sentence."
  },
  {
    id: "AC-104",
    topic: "Cognitive Science",
    difficulty: "Expert",
    passage: "Unless educational curricula deliberately cultivate foundational mental models alongside digital fluency, ubiquitous cognitive offloading risks producing tool-dependent users unable to evaluate when their digital assistants err. Offloading factual recall to search engines and navigation to GPS apps frees working memory for higher-order synthesis. Yet skills that are never practiced gradually atrophy.",
    options: [
      "Unless educational curricula deliberately cultivate foundational mental models alongside digital fluency, ubiquitous cognitive offloading risks producing tool-dependent users unable to evaluate when their digital assistants err.",
      "Offloading factual recall to search engines frees working memory for higher-order synthesis.",
      "Cognitive skills that are never practiced gradually atrophy over time.",
      "Students should be prohibited from using search engines and GPS applications."
    ],
    correctIndex: 0,
    explanation: "The conditional educational conclusion opens the passage, followed by the working-memory benefit and skill-atrophy trade-off."
  },
  {
    id: "AC-105",
    topic: "Public Policy & Demographics",
    difficulty: "Expert",
    passage: "Falling birthrates in industrialized nations are frequently portrayed as an impending fiscal catastrophe because fewer working-age adults will support a growing retiree population. Demographic pessimism, however, mistakes static dependency ratios for fixed economic destiny. Rising automation productivity, higher female and older-worker labor participation, and healthier aging dramatically expand societies' capacity to generate wealth per worker.",
    options: [
      "Demographic pessimism mistakes static dependency ratios for fixed economic destiny.",
      "Falling birthrates mean fewer working-age adults will support a growing retiree population.",
      "Rising automation productivity and healthier aging expand wealth generation per worker.",
      "Industrialized nations face no fiscal adjustments from aging populations."
    ],
    correctIndex: 0,
    explanation: "The overarching critique sits in the middle sentence, pivoting from the alarmist portrayal before it and supported by countervailing economic factors after it."
  },
  {
    id: "AC-106",
    topic: "Epistemology of Testimony",
    difficulty: "Expert",
    passage: "Strict evidentialists insist that no belief acquired solely from another person's testimony is rationally justified unless the listener independently verifies the speaker's reliability. Yet virtually all of human knowledge—including historical dates, basic geography, and the results of modern physics—rests on networks of unverified expert testimony. Radical epistemic individualism is therefore incompatible with rational life in a complex society.",
    options: [
      "Radical epistemic individualism is incompatible with rational life in a complex society.",
      "Strict evidentialists insist that testimony must be independently verified to justify belief.",
      "Virtually all human knowledge rests on networks of unverified expert testimony.",
      "Speakers rarely lie when conveying established scientific facts."
    ],
    correctIndex: 0,
    explanation: "'Therefore' flags the main conclusion at the end, derived from the strict evidentialist standard and the observation that human knowledge relies pervasively on testimony."
  },
  {
    id: "AC-107",
    topic: "Behavioral Economics",
    difficulty: "Expert",
    passage: "Financial literacy workshops rarely prevent consumers from falling into predatory debt traps. Most high-cost borrowing decisions occur under acute time pressure and cognitive scarcity, conditions that systematically impair deliberate cost-benefit calculation regardless of prior classroom instruction. Structural consumer-protection regulations—such as clear fee caps and mandatory cooling-off periods—are far more effective than educational mandates alone.",
    options: [
      "Structural consumer-protection regulations are far more effective than educational mandates alone.",
      "Financial literacy workshops rarely prevent consumers from falling into predatory debt traps.",
      "Acute time pressure and cognitive scarcity impair deliberate cost-benefit calculation.",
      "Consumers ignore classroom financial instruction because they distrust educators."
    ],
    correctIndex: 0,
    explanation: "The opening observation and cognitive-scarcity mechanism serve as premises supporting the comparative policy conclusion in the final sentence."
  },
  {
    id: "AC-108",
    topic: "Philosophy of History",
    difficulty: "Expert",
    passage: "Evaluating past historical figures exclusively against contemporary moral standards obscures more than it illuminates. Historical actors inhabit conceptual horizons shaped by the institutions and assumptions of their own era; condemning them solely for failing to transcend those horizons encourages smug presentism rather than genuine moral understanding. That does not, however, preclude historians from recognizing cruelty or courage within its historical context.",
    options: [
      "Evaluating past historical figures exclusively against contemporary moral standards obscures more than it illuminates.",
      "Historical actors inhabit conceptual horizons shaped by the institutions of their own era.",
      "Condemning historical actors encourages smug presentism rather than moral understanding.",
      "Historians can never recognize cruelty or courage in past eras."
    ],
    correctIndex: 0,
    explanation: "The main thesis opens the passage, supported by the contextual premise in sentence two and clarified by a brief qualification in sentence three."
  },
  {
    id: "AC-109",
    topic: "Neuroethics",
    difficulty: "Expert",
    passage: "Neuroimaging studies show that unconscious brain activity often precedes a person's conscious awareness of deciding to flex a finger by several hundred milliseconds. Concluding from such experiments that conscious deliberation plays no causal role in human agency, however, overstates what simple motor tasks can reveal. Flexing a finger on cue lacks the long-term reflection, moral reasoning, and value weighting that characterize meaningful human choices.",
    options: [
      "Concluding from neuroimaging motor-task experiments that conscious deliberation plays no causal role in human agency overstates what those tasks can reveal.",
      "Unconscious brain activity often precedes conscious awareness of flexing a finger.",
      "Flexing a finger on cue lacks long-term reflection, moral reasoning, and value weighting.",
      "Conscious deliberation controls every involuntary muscular reflex."
    ],
    correctIndex: 0,
    explanation: "The critique sits in the middle sentence, pivoting from the empirical neuroimaging finding before it and supported by the qualitative distinction after it."
  },
  {
    id: "AC-110",
    topic: "Climate Economics",
    difficulty: "Expert",
    passage: "Pricing carbon emissions via a uniform tax creates a broad incentive to innovate across every sector of the economy—from low-carbon cement to freight logistics—that targeted government subsidies cannot replicate. Because bureaucrats cannot reliably predict which emerging clean technologies will prove most cost-effective a decade from now, market-wide carbon pricing remains an indispensable pillar of decarbonization policy.",
    options: [
      "Market-wide carbon pricing remains an indispensable pillar of decarbonization policy.",
      "A uniform carbon tax creates an innovation incentive across every economic sector.",
      "Targeted government subsidies cannot replicate broad market-wide innovation incentives.",
      "Bureaucrats cannot reliably predict which clean technologies will succeed in a decade."
    ],
    correctIndex: 0,
    explanation: "The innovation breadth of carbon taxes and the 'Because' clause detailing bureaucratic limits both support the final policy conclusion."
  },
  {
    id: "AC-111",
    topic: "Philosophy of Mathematics",
    difficulty: "Expert",
    passage: "Mathematical objects such as prime numbers and infinite sets cannot be observed through microscopes or detected by particle accelerators, leading some empiricists to treat mathematics as a convenient fiction. Yet mathematical truths constrain physical engineering and remain indispensable to our best empirical theories of physics. Indispensability to empirical science gives us strong grounds to take mathematical reality seriously.",
    options: [
      "Indispensability to empirical science gives us strong grounds to take mathematical reality seriously.",
      "Prime numbers and infinite sets cannot be observed through microscopes or accelerators.",
      "Some empiricists treat mathematics as a convenient fiction.",
      "Mathematical truths constrain physical engineering and physical theories."
    ],
    correctIndex: 0,
    explanation: "After noting the empiricist challenge and countering with the indispensability of mathematics in physics ('Yet...'), the author states the main conclusion in the final sentence."
  },
  {
    id: "AC-112",
    topic: "Public Administration",
    difficulty: "Expert",
    passage: "Performance-based funding ties public university appropriations strictly to four-year graduation rates and post-graduation earnings. Far from elevating educational quality, such formulas actively worsen educational equity. Institutions facing strict output penalties respond by rejecting first-generation and lower-income applicants who statistically require additional academic support to finish on schedule.",
    options: [
      "Performance-based funding formulas actively worsen educational equity rather than elevating quality.",
      "Performance-based funding ties university appropriations to graduation rates and earnings.",
      "Universities respond to output penalties by rejecting applicants who need extra academic support.",
      "First-generation students are incapable of graduating within four years."
    ],
    correctIndex: 0,
    explanation: "The evaluative conclusion sits in the middle sentence, flanked by the definition of performance-based funding and the perverse-incentive mechanism."
  },
  {
    id: "AC-113",
    topic: "Social Epistemology",
    difficulty: "Expert",
    passage: "Transparency mandates requiring scientists to publish raw datasets and analysis code are often praised as an unalloyed triumph for open inquiry. Nevertheless, without well-funded independent replication teams to audit those materials, open-data portals risk becoming unread digital landfills that preserve the appearance of rigor while leaving subtle analytical errors undetected.",
    options: [
      "Without independent replication teams to audit published materials, open-data portals risk preserving the appearance of rigor while leaving errors undetected.",
      "Transparency mandates require scientists to publish raw datasets and analysis code.",
      "Open-data portals are universally praised as an unalloyed triumph for science.",
      "Scientists intentionally hide analytical errors inside raw datasets."
    ],
    correctIndex: 0,
    explanation: "The author concedes the praise for transparency, then introduces the main cautionary conclusion following 'Nevertheless.'"
  },
  {
    id: "AC-114",
    topic: "Comparative Politics",
    difficulty: "Expert",
    passage: "Plurality ('winner-take-all') voting systems systematically discourage the emergence of viable third parties, as voters fear 'wasting' their ballots on candidates unlikely to win a district outright. Electoral reform aimed at fostering multi-party representation cannot succeed through campaign-finance tweaks alone; it requires structural changes such as proportional representation or ranked-choice voting.",
    options: [
      "Electoral reform aimed at fostering multi-party representation requires structural changes rather than campaign-finance tweaks alone.",
      "Plurality voting systems discourage the emergence of viable third parties.",
      "Voters in winner-take-all elections fear wasting ballots on unlikely candidates.",
      "Campaign-finance reforms have zero impact on electoral outcomes."
    ],
    correctIndex: 0,
    explanation: "The strategic-voting dynamic induced by plurality rules (sentence one) serves as the premise for the structural-reform conclusion (sentence two)."
  },
  {
    id: "AC-115",
    topic: "Ethics of Medicine",
    difficulty: "Expert",
    passage: "Placebo-controlled trials are widely regarded as the gold standard for demonstrating clinical efficacy. Where a proven, life-saving treatment already exists for a serious condition, however, assigning control-group patients to an inert placebo violates the physician's fundamental duty of care. Active-control trials comparing the new drug against the existing standard of care are the only ethically defensible alternative in such contexts.",
    options: [
      "Active-control trials are the only ethically defensible alternative when a proven, life-saving treatment already exists for a serious condition.",
      "Placebo-controlled trials are widely regarded as the gold standard for clinical efficacy.",
      "Assigning control-group patients to an inert placebo when a proven treatment exists violates the duty of care.",
      "New medications can never be tested ethically against existing therapies."
    ],
    correctIndex: 0,
    explanation: "The ethical conclusion appears in the final sentence, following the standard view and the duty-of-care violation described in sentence two."
  },
  {
    id: "AC-116",
    topic: "Philosophy of Economics",
    difficulty: "Expert",
    passage: "Treating human beings solely as rational utility-maximizers pursuing stable, self-interested preferences yields mathematically tractable models of market behavior. Yet such models fail precisely when policy stakes are highest—during panics, speculative bubbles, and altruistic collective action. Realistic economic modeling must incorporate social norms, bounded rationality, and shifting identity-based motives.",
    options: [
      "Realistic economic modeling must incorporate social norms, bounded rationality, and shifting identity-based motives.",
      "Treating humans as rational utility-maximizers yields mathematically tractable market models.",
      "Standard rational-choice models fail during panics, bubbles, and collective action.",
      "Mathematical tractability is irrelevant to empirical economic research."
    ],
    correctIndex: 0,
    explanation: "After acknowledging tractability and identifying key failure cases ('Yet...'), the author delivers the prescriptive methodological conclusion in the final sentence."
  },
  {
    id: "AC-117",
    topic: "Environmental Law",
    difficulty: "Expert",
    passage: "Assigning legal personhood to natural entities such as rivers and forests strikes some traditional jurists as conceptually bizarre, since ecosystems cannot draft contracts or speak in courtrooms. Yet legal systems already extend personhood to non-human abstractions—most notably corporations—precisely so appointed guardians can defend their collective interests in litigation. Extending similar standing to threatened ecosystems is therefore a coherent evolution of legal doctrine, not a radical break from it.",
    options: [
      "Extending legal standing to threatened ecosystems is a coherent evolution of legal doctrine rather than a radical break from it.",
      "Some jurists find legal personhood for rivers and forests conceptually bizarre.",
      "Ecosystems cannot draft contracts or speak directly in courtrooms.",
      "Legal systems already extend personhood to non-human abstractions like corporations."
    ],
    correctIndex: 0,
    explanation: "'Therefore' signals the main conclusion at the end, resting on the doctrinal analogy with corporate personhood."
  },
  {
    id: "AC-118",
    topic: "History of Technology",
    difficulty: "Expert",
    passage: "Technological determinism—the notion that new inventions single-handedly dictate social structures—misses the reciprocal relationship between tools and institutions. The printing press accelerated scientific literacy in Europe, yet comparable movable-type technologies developed centuries earlier in East Asia operated within vastly different bureaucratic and religious contexts without triggering the same upheaval. Social institutions decisively shape how any technology is adopted and deployed.",
    options: [
      "Social institutions decisively shape how any technology is adopted and deployed.",
      "Technological determinism assumes inventions single-handedly dictate social structures.",
      "The printing press accelerated scientific literacy in early modern Europe.",
      "Movable-type technology existed in East Asia centuries before Europe."
    ],
    correctIndex: 0,
    explanation: "The historical contrast between Europe and East Asia serves as empirical evidence for the concluding thesis rejecting simple technological determinism."
  },
  {
    id: "AC-119",
    topic: "Bioinformatics & Privacy",
    difficulty: "Expert",
    passage: "Direct-to-consumer genetic testing companies promise customers strict anonymity by stripping names and addresses from exported DNA files. De-identification, however, offers an illusion of privacy in the age of genomic databases. Because genetic markers are shared across biological relatives, an anonymous sample can frequently be re-identified within minutes by triangulating distant cousins' public genealogy profiles.",
    options: [
      "De-identification of exported DNA files offers an illusion of privacy in the age of genomic databases.",
      "Genetic testing companies strip names and addresses from exported DNA files.",
      "Genetic markers are shared across biological relatives.",
      "Public genealogy profiles should be deleted by government mandate."
    ],
    correctIndex: 0,
    explanation: "The middle sentence delivers the main conclusion, pivoting from company privacy promises and supported by the familial triangulation mechanism in sentence three."
  },
  {
    id: "AC-120",
    topic: "Legal Philosophy",
    difficulty: "Expert",
    passage: "When a judicial precedent rests on demonstrably false empirical premises or inflicts continuing systemic injustice, blind adherence to stare decisis undermines the legitimacy of the courts rather than preserving it. Predictability and institutional stability matter deeply in law, yet stability purchased at the cost of entrenched error erodes public confidence far more severely than principled overruling.",
    options: [
      "Blind adherence to stare decisis when a precedent rests on false premises or inflicts systemic injustice undermines judicial legitimacy rather than preserving it.",
      "Predictability and institutional stability matter deeply in legal systems.",
      "Stability purchased at the cost of entrenched error erodes public confidence.",
      "Courts should abandon the doctrine of stare decisis in all appellate cases."
    ],
    correctIndex: 0,
    explanation: "The opening sentence states the main conclusion; the second sentence concedes the value of stability and explains why entrenched error is even more damaging."
  }
];

const PROPOSITION_PAIRS_BANK2_TO_5 = [
  // 1-15: Law, Courts & Governance
  { topic: "Contract Law", pPos: "the contract is signed by both parties", pNeg: "the contract is not signed by both parties", qPos: "the agreement is legally binding", qNeg: "the agreement is not legally binding" },
  { topic: "Criminal Procedure", pPos: "the search warrant is valid", pNeg: "the search warrant is invalid", qPos: "the seized evidence is admissible", qNeg: "the seized evidence is inadmissible" },
  { topic: "Corporate Governance", pPos: "the board approves the merger", pNeg: "the board does not approve the merger", qPos: "shareholders receive a special dividend", qNeg: "shareholders do not receive a special dividend" },
  { topic: "Constitutional Law", pPos: "a statute violates due process", pNeg: "a statute does not violate due process", qPos: "the court strikes down the law", qNeg: "the court does not strike down the law" },
  { topic: "Administrative Law", pPos: "the agency publishes a formal notice", pNeg: "the agency does not publish a formal notice", qPos: "the new regulation takes effect", qNeg: "the new regulation does not take effect" },
  { topic: "Civil Litigation", pPos: "the plaintiff files before the deadline", pNeg: "the plaintiff fails to file before the deadline", qPos: "the claim survives dismissal", qNeg: "the claim does not survive dismissal" },
  { topic: "Intellectual Property", pPos: "the invention was publicly disclosed earlier", pNeg: "the invention was not publicly disclosed earlier", qPos: "the patent application is rejected", qNeg: "the patent application is not rejected" },
  { topic: "Municipal Zoning", pPos: "the parcel is zoned for commercial use", pNeg: "the parcel is not zoned for commercial use", qPos: "a retail store may operate there", qNeg: "a retail store may not operate there" },
  { topic: "Election Rules", pPos: "the candidate submits verified signatures", pNeg: "the candidate does not submit verified signatures", qPos: "her name appears on the ballot", qNeg: "her name does not appear on the ballot" },
  { topic: "Tax Compliance", pPos: "the donation goes to a registered charity", pNeg: "the donation does not go to a registered charity", qPos: "the contribution is tax-deductible", qNeg: "the contribution is not tax-deductible" },
  { topic: "Labor Law", pPos: "an employee works over forty hours", pNeg: "an employee does not work over forty hours", qPos: "overtime pay is required", qNeg: "overtime pay is not required" },
  { topic: "Maritime Law", pPos: "the vessel enters territorial waters", pNeg: "the vessel does not enter territorial waters", qPos: "coastal customs rules apply", qNeg: "coastal customs rules do not apply" },
  { topic: "Environmental Regulation", pPos: "emissions exceed the statutory cap", pNeg: "emissions do not exceed the statutory cap", qPos: "the facility pays an automatic fine", qNeg: "the facility does not pay an automatic fine" },
  { topic: "Banking Supervision", pPos: "the bank maintains sufficient reserves", pNeg: "the bank fails to maintain sufficient reserves", qPos: "regulators permit dividend payouts", qNeg: "regulators do not permit dividend payouts" },
  { topic: "Public Procurement", pPos: "the bid arrives after noon", pNeg: "the bid does not arrive after noon", qPos: "the committee disqualifies the proposal", qNeg: "the committee does not disqualify the proposal" },

  // 16-30: Computing, Security & Engineering
  { topic: "Cybersecurity", pPos: "two-factor authentication is enabled", pNeg: "two-factor authentication is disabled", qPos: "the account is protected against stolen passwords", qNeg: "the account is vulnerable to stolen passwords" },
  { topic: "Distributed Systems", pPos: "the primary database node fails", pNeg: "the primary database node remains healthy", qPos: "traffic routes to the standby replica", qNeg: "traffic does not route to the standby replica" },
  { topic: "Software Deployment", pPos: "all automated tests pass", pNeg: "not all automated tests pass", qPos: "the pipeline deploys the release", qNeg: "the pipeline does not deploy the release" },
  { topic: "Network Engineering", pPos: "the firewall blocks inbound port 22", pNeg: "the firewall allows inbound port 22", qPos: "external SSH connections are refused", qNeg: "external SSH connections are accepted" },
  { topic: "Cryptography", pPos: "the private key remains secret", pNeg: "the private key is compromised", qPos: "the digital signature is trustworthy", qNeg: "the digital signature is untrustworthy" },
  { topic: "Aviation Systems", pPos: "cabin pressure drops suddenly", pNeg: "cabin pressure remains stable", qPos: "oxygen masks deploy automatically", qNeg: "oxygen masks remain stowed" },
  { topic: "Electrical Grids", pPos: "grid frequency falls below 59.5 hertz", pNeg: "grid frequency stays at or above 59.5 hertz", qPos: "backup battery banks discharge power", qNeg: "backup battery banks do not discharge power" },
  { topic: "Structural Engineering", pPos: "the bridge concrete cures properly", pNeg: "the bridge concrete fails to cure properly", qPos: "the span supports full freight loads", qNeg: "the span cannot support full freight loads" },
  { topic: "Aerospace", pPos: "the heat shield tiles remain intact", pNeg: "the heat shield tiles are damaged", qPos: "the capsule survives atmospheric reentry", qNeg: "the capsule does not survive atmospheric reentry" },
  { topic: "Semiconductors", pPos: "the cleanroom air is filtered", pNeg: "the cleanroom air is unfiltered", qPos: "silicon wafers avoid dust defects", qNeg: "silicon wafers suffer dust defects" },
  { topic: "Robotics", pPos: "the lidar sensor detects an obstacle", pNeg: "the lidar sensor detects no obstacle", qPos: "the autonomous rover brakes immediately", qNeg: "the autonomous rover continues at cruising speed" },
  { topic: "Cloud Storage", pPos: "encryption at rest is active", pNeg: "encryption at rest is inactive", qPos: "raw disk files are unreadable to intruders", qNeg: "raw disk files are readable to intruders" },
  { topic: "Railway Safety", pPos: "the track signal displays red", pNeg: "the track signal does not display red", qPos: "the train halts before the junction", qNeg: "the train proceeds through the junction" },
  { topic: "Chemical Engineering", pPos: "reactor temperature exceeds 400 degrees", pNeg: "reactor temperature stays below 400 degrees", qPos: "the cooling valves open fully", qNeg: "the cooling valves remain closed" },
  { topic: "Telecommunications", pPos: "the fiber cable is severed", pNeg: "the fiber cable remains intact", qPos: "latency spikes across the region", qNeg: "latency remains normal across the region" },

  // 31-45: Science, Medicine & Ecology
  { topic: "Clinical Trials", pPos: "the trial is double-blind", pNeg: "the trial is not double-blind", qPos: "observer bias is minimized", qNeg: "observer bias is not minimized" },
  { topic: "Pharmacology", pPos: "the patient takes the antibiotic with dairy", pNeg: "the patient avoids dairy when taking the antibiotic", qPos: "absorption in the bloodstream drops", qNeg: "absorption in the bloodstream remains normal" },
  { topic: "Immunology", pPos: "herd immunity exceeds ninety percent", pNeg: "herd immunity falls below ninety percent", qPos: "measles transmission stalls", qNeg: "measles transmission continues" },
  { topic: "Marine Biology", pPos: "ocean temperatures stay above normal", pNeg: "ocean temperatures return to normal", qPos: "corals expel their symbiotic algae", qNeg: "corals retain their symbiotic algae" },
  { topic: "Botany", pPos: "the soil drains quickly", pNeg: "the soil retains excess water", qPos: "lavender roots stay healthy", qNeg: "lavender roots develop rot" },
  { topic: "Meteorology", pPos: "barometric pressure plunges rapidly", pNeg: "barometric pressure remains steady", qPos: "gale-force winds develop offshore", qNeg: "offshore winds remain calm" },
  { topic: "Geology", pPos: "magma contains high silica levels", pNeg: "magma has low silica levels", qPos: "the eruption is explosive", qNeg: "the eruption is effusive rather than explosive" },
  { topic: "Astronomy", pPos: "a star exceeds eight solar masses", pNeg: "a star has fewer than eight solar masses", qPos: "its life ends in a supernova", qNeg: "its life does not end in a supernova" },
  { topic: "Microbiology", pPos: "the agar plate is incubated at 37 degrees", pNeg: "the agar plate is kept at room temperature", qPos: "bacterial colonies multiply rapidly", qNeg: "bacterial colonies grow slowly" },
  { topic: "Forest Ecology", pPos: "beavers build dams along the creek", pNeg: "beavers build no dams along the creek", qPos: "wetland biodiversity increases", qNeg: "wetland biodiversity does not increase" },
  { topic: "Neurology", pPos: "REM sleep is repeatedly disrupted", pNeg: "REM sleep remains uninterrupted", qPos: "memory consolidation suffers", qNeg: "memory consolidation proceeds normally" },
  { topic: "Chemistry", pPos: "a catalyst is added to the mixture", pNeg: "no catalyst is added to the mixture", qPos: "activation energy decreases", qNeg: "activation energy stays unchanged" },
  { topic: "Hydrology", pPos: "winter snowpack is unusually thin", pNeg: "winter snowpack is abundant", qPos: "summer river flows run low", qNeg: "summer river flows remain strong" },
  { topic: "Genetics", pPos: "the mutation occurs in germ cells", pNeg: "the mutation occurs only in somatic cells", qPos: "offspring can inherit the trait", qNeg: "offspring cannot inherit the trait" },
  { topic: "Cardiology", pPos: "resting blood pressure remains elevated", pNeg: "resting blood pressure stays within normal bounds", qPos: "arterial walls thicken over time", qNeg: "arterial walls do not thicken over time" },

  // 46-60: Economics, Academia & Everyday Logic
  { topic: "Macroeconomics", pPos: "the central bank raises benchmark rates", pNeg: "the central bank holds benchmark rates steady", qPos: "commercial borrowing slows down", qNeg: "commercial borrowing does not slow down" },
  { topic: "Supply & Demand", pPos: "harvest yields fall short of forecasts", pNeg: "harvest yields meet or exceed forecasts", qPos: "wholesale grain prices climb", qNeg: "wholesale grain prices do not climb" },
  { topic: "University Admissions", pPos: "the applicant submits official transcripts", pNeg: "the applicant fails to submit official transcripts", qPos: "the committee reviews the file", qNeg: "the committee does not review the file" },
  { topic: "Academic Publishing", pPos: "two peer reviewers recommend acceptance", pNeg: "fewer than two peer reviewers recommend acceptance", qPos: "the journal publishes the manuscript", qNeg: "the journal declines to publish the manuscript" },
  { topic: "Library Policy", pPos: "a book is reserved by another patron", pNeg: "a book is unreserved by other patrons", qPos: "the loan cannot be renewed", qNeg: "the loan can be renewed" },
  { topic: "Museum Conservation", pPos: "gallery humidity stays near fifty percent", pNeg: "gallery humidity fluctuates sharply", qPos: "parchment manuscripts avoid cracking", qNeg: "parchment manuscripts suffer cracking" },
  { topic: "Public Transit", pPos: "express buses have dedicated lanes", pNeg: "express buses share lanes with regular traffic", qPos: "commuters arrive on schedule", qNeg: "commuters experience delays" },
  { topic: "Supply Chain", pPos: "the canal locks close for repairs", pNeg: "the canal locks remain open", qPos: "cargo ships divert around the cape", qNeg: "cargo ships pass directly through the canal" },
  { topic: "Insurance Underwriting", pPos: "the home has working smoke detectors", pNeg: "the home lacks working smoke detectors", qPos: "the owner qualifies for a premium discount", qNeg: "the owner does not qualify for a premium discount" },
  { topic: "Culinary Science", pPos: "the oven is preheated properly", pNeg: "the oven is not preheated properly", qPos: "the sourdough crust blisters evenly", qNeg: "the sourdough crust bakes unevenly" },
  { topic: "Journalism Ethics", pPos: "two independent sources confirm the tip", pNeg: "fewer than two independent sources confirm the tip", qPos: "the editor runs the investigative story", qNeg: "the editor holds the investigative story" },
  { topic: "Project Management", pPos: "the critical path task slips by a week", pNeg: "the critical path task finishes on time", qPos: "the final launch date moves back", qNeg: "the final launch date stays on schedule" },
  { topic: "Horticulture", pPos: "tomatoes receive six hours of direct sun", pNeg: "tomatoes receive fewer than six hours of direct sun", qPos: "the vines produce sweet fruit", qNeg: "the vines produce bland fruit" },
  { topic: "International Trade", pPos: "the tariff exemption expires", pNeg: "the tariff exemption remains in force", qPos: "imported aluminum costs more", qNeg: "imported aluminum stays at current prices" },
  { topic: "Chess Tournament Rules", pPos: "a player touches a piece intentionally", pNeg: "a player touches no piece intentionally", qPos: "she must move that piece if legal", qNeg: "she is free to move any legal piece" }
];

const PROPOSITION_PAIRS_BANK6_EXCLUSIVE = [
  { topic: "Quantum Optics", pPos: "the photon passes through both slits", pNeg: "the photon passes through only one slit", qPos: "an interference pattern appears on the screen", qNeg: "no interference pattern appears on the screen" },
  { topic: "Arctic Climatology", pPos: "summer sea ice retreats early", pNeg: "summer sea ice persists late into the season", qPos: "dark ocean water absorbs more solar heat", qNeg: "ocean water reflects most incoming sunlight" },
  { topic: "Antitrust Litigation", pPos: "the firm holds a dominant market share", pNeg: "the firm lacks a dominant market share", qPos: "exclusive dealing clauses draw scrutiny", qNeg: "exclusive dealing clauses avoid regulatory scrutiny" },
  { topic: "Archival Preservation", pPos: "acidic paper is deacidified promptly", pNeg: "acidic paper is left untreated", qPos: "the pages remain flexible for centuries", qNeg: "the pages become brittle over time" },
  { topic: "Behavioral Economics", pPos: "retirement enrollment is set as the default", pNeg: "retirement enrollment requires active opt-in", qPos: "participation rates exceed eighty percent", qNeg: "participation rates stay below eighty percent" },
  { topic: "Seismology", pPos: "shallow fault lines lock under tectonic stress", pNeg: "shallow fault lines creep smoothly", qPos: "strain accumulates over decades", qNeg: "tectonic strain releases gradually" },
  { topic: "Clinical Oncology", pPos: "the tumor expresses the target biomarker", pNeg: "the tumor lacks the target biomarker", qPos: "patients respond to targeted immunotherapy", qNeg: "patients do not respond to targeted immunotherapy" },
  { topic: "Naval Architecture", pPos: "the hull features a bulbous bow", pNeg: "the hull has a conventional straight bow", qPos: "wave-making drag decreases at cruising speed", qNeg: "wave-making drag remains high at cruising speed" },
  { topic: "Linguistic Typology", pPos: "a language marks evidentiality grammatically", pNeg: "a language lacks grammatical evidentiality", qPos: "speakers specify how they learned each fact", qNeg: "speakers need not specify their information source" },
  { topic: "Agricultural Soil Science", pPos: "mycorrhizal fungi colonize crop roots", pNeg: "mycorrhizal fungi fail to colonize crop roots", qPos: "phosphorus uptake improves markedly", qNeg: "phosphorus uptake remains limited" },
  { topic: "Spacecraft Propulsion", pPos: "xenon propellant is ionized efficiently", pNeg: "xenon propellant is poorly ionized", qPos: "the ion thruster sustains continuous acceleration", qNeg: "the ion thruster cannot sustain acceleration" },
  { topic: "Public Finance", pPos: "municipal bonds fund revenue-generating utilities", pNeg: "municipal bonds fund non-revenue projects", qPos: "user fees cover debt service payments", qNeg: "general tax revenues must cover debt service" },
  { topic: "Acoustic Engineering", pPos: "concert hall walls use diffusive timber panels", pNeg: "concert hall walls are flat and bare", qPos: "flutter echoes are eliminated", qNeg: "flutter echoes persist in the auditorium" },
  { topic: "Epidemiology", pPos: "contact tracing begins within twenty-four hours", pNeg: "contact tracing is delayed past twenty-four hours", qPos: "secondary transmission chains shrink", qNeg: "secondary transmission chains expand" },
  { topic: "Materials Science", pPos: "carbon fibers align along the stress axis", pNeg: "carbon fibers are oriented randomly", qPos: "tensile strength rivals aerospace alloys", qNeg: "tensile strength falls short of aerospace alloys" },
  { topic: "Evidence Law", pPos: "the statement is offered for its truth", pNeg: "the statement is offered solely to show notice", qPos: "the hearsay rule governs admissibility", qNeg: "the hearsay rule does not bar admissibility" },
  { topic: "Glaciology", pPos: "meltwater lubricates the glacier bed", pNeg: "the glacier bed remains frozen dry", qPos: "ice flow accelerates toward the fjord", qNeg: "ice flow moves slowly toward the fjord" },
  { topic: "Distributed Consensus", pPos: "fewer than one-third of nodes are faulty", pNeg: "at least one-third of nodes are faulty", qPos: "the network reaches Byzantine agreement", qNeg: "the network fails to reach Byzantine agreement" },
  { topic: "Botanical Taxonomy", pPos: "the specimen displays parallel leaf venation", pNeg: "the specimen displays netted leaf venation", qPos: "botanists classify it among monocots", qNeg: "botanists do not classify it among monocots" },
  { topic: "Labor Economics", pPos: "occupational licensing barriers are lowered", pNeg: "occupational licensing barriers remain strict", qPos: "interstate worker mobility rises", qNeg: "interstate worker mobility stays low" },
  { topic: "Atmospheric Chemistry", pPos: "stratospheric ozone absorbs ultraviolet radiation", pNeg: "stratospheric ozone is severely depleted", qPos: "surface UV exposure stays within safe bounds", qNeg: "surface UV exposure rises to hazardous levels" },
  { topic: "Cognitive Development", pPos: "toddlers engage in joint attention with caregivers", pNeg: "toddlers rarely engage in joint attention", qPos: "vocabulary acquisition accelerates", qNeg: "vocabulary acquisition progresses slowly" },
  { topic: "Geothermal Energy", pPos: "fractured granite lies near shallow magma", pNeg: "deep bedrock lacks nearby heat anomalies", qPos: "enhanced geothermal wells yield baseload steam", qNeg: "geothermal wells fail to yield commercial steam" },
  { topic: "Bioinformatics", pPos: "sequencing depth exceeds thirty-fold coverage", pNeg: "sequencing depth falls below thirty-fold coverage", qPos: "rare single-nucleotide variants are called reliably", qNeg: "rare variants cannot be distinguished from noise" },
  { topic: "Maritime Insurance", pPos: "the cargo is stowed below the main deck", pNeg: "the cargo is lashed on the open weather deck", qPos: "standard marine policies cover salt-spray damage", qNeg: "standard marine policies exclude salt-spray damage" },
  { topic: "Urban Hydrology", pPos: "permeable pavers replace asphalt parking lots", pNeg: "impervious asphalt covers urban parking lots", qPos: "stormwater infiltrates into urban aquifers", qNeg: "stormwater runs off into storm drains" },
  { topic: "Philosophy of Language", pPos: "a proper name is rigid across possible worlds", pNeg: "a proper name shifts reference across worlds", qPos: "it designates the same individual in every counterfactual", qNeg: "it fails to designate the same individual in every counterfactual" },
  { topic: "Metallurgy", pPos: "high-carbon steel is quenched rapidly in oil", pNeg: "high-carbon steel is cooled slowly in air", qPos: "hard martensite crystals form throughout the blade", qNeg: "softer pearlite structures form instead" },
  { topic: "Behavioral Ecology", pPos: "foraging birds face high predation risk", pNeg: "foraging birds face minimal predation risk", qPos: "they feed in larger vigilance flocks", qNeg: "they disperse into smaller feeding groups" },
  { topic: "International Arbitration", pPos: "both states ratify the bilateral investment treaty", pNeg: "at least one state declines to ratify the treaty", qPos: "the tribunal exercises binding jurisdiction", qNeg: "the tribunal lacks binding jurisdiction" },
  { topic: "Compiler Design", pPos: "a function has no observable side effects", pNeg: "a function mutates shared global state", qPos: "the optimizer safely caches its return value", qNeg: "the optimizer cannot safely cache its return value" },
  { topic: "Limnology", pPos: "agricultural fertilizer washes into the lake", pNeg: "agricultural runoff is diverted from the lake", qPos: "algal blooms deplete dissolved oxygen", qNeg: "dissolved oxygen remains balanced" },
  { topic: "Constitutional Interpretation", pPos: "statutory text is genuinely ambiguous", pNeg: "statutory text is unambiguous on its face", qPos: "courts consult committee reports for context", qNeg: "courts rely strictly on the plain text" },
  { topic: "Veterinary Nutrition", pPos: "feline diets contain adequate taurine", pNeg: "feline diets are deficient in taurine", qPos: "retinal degeneration is prevented", qNeg: "retinal degeneration develops over time" },
  { topic: "Orbital Mechanics", pPos: "a satellite fires thrusters prograde at perigee", pNeg: "a satellite fires no thrusters at perigee", qPos: "its apogee altitude increases", qNeg: "its apogee altitude remains unchanged" },
  { topic: "Forestry Genetics", pPos: "seedlings originate from drought-adapted provenances", pNeg: "seedlings come from wet-climate populations", qPos: "replanted stands survive arid summers", qNeg: "replanted stands suffer heavy summer mortality" },
  { topic: "Securities Regulation", pPos: "an executive possesses material nonpublic data", pNeg: "an executive holds only public information", qPos: "trading shares before disclosure is unlawful", qNeg: "trading shares is permissible under insider rules" },
  { topic: "Acoustics & Music", pPos: "a violin string is bowed near the bridge", pNeg: "a violin string is bowed over the fingerboard", qPos: "upper harmonics gain brightness", qNeg: "the tone stays warm and muted" },
  { topic: "Soil Microbiology", pPos: "anaerobic conditions persist in waterlogged peat", pNeg: "oxygen penetrates drained peat soils", qPos: "organic carbon decomposes very slowly", qNeg: "organic carbon oxidizes rapidly" },
  { topic: "Game Theory & Auctions", pPos: "bidders pay the second-highest bid price", pNeg: "bidders pay their own winning bid price", qPos: "bidding one's true valuation is a dominant strategy", qNeg: "bidders shade their offers below true valuation" },
  { topic: "Ophthalmology", pPos: "intraocular pressure stays within normal limits", pNeg: "intraocular pressure rises chronically", qPos: "optic nerve fibers remain undamaged", qNeg: "optic nerve fibers suffer progressive damage" },
  { topic: "Ceramic Engineering", pPos: "porcelain clay is fired above 1,250 degrees", pNeg: "porcelain clay is fired below 1,100 degrees", qPos: "the body vitrifies into nonporous stoneware", qNeg: "the body remains porous earthenware" },
  { topic: "Public Health Surveillance", pPos: "wastewater viral loads rise for two weeks", pNeg: "wastewater viral loads stay flat or decline", qPos: "hospital admissions increase shortly thereafter", qNeg: "hospital admissions remain stable" },
  { topic: "Algorithmic Complexity", pPos: "the input array is already sorted", pNeg: "the input array is in random order", qPos: "insertion sort finishes in linear time", qNeg: "insertion sort takes quadratic time" },
  { topic: "Estuarine Ecology", pPos: "mangrove forests line the tropical coast", pNeg: "coastal mangrove forests have been cleared", qPos: "tsunami wave energy attenuates substantially", qNeg: "tsunami waves strike the shore at full force" }
];

/**
 * ============================================================================
 * ANALYTIC VS. SYNTHETIC STATEMENTS BANK (120 QUESTIONS + 40 FRESH FOR MIXED)
 * ============================================================================
 * Only two options: ["Analytic", "Synthetic"] with no extra words.
 */
const ANALYTIC_SYNTHETIC_QUESTIONS = [
  // ==================== EASY TIER (1 - 30) ====================
  {
    id: "AS-001",
    topic: "Definitions & Kinship",
    difficulty: "Easy",
    passage: "Every unmarried adult male who has never been married is a bachelor.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "The predicate 'is a bachelor' is already contained in the meaning of 'unmarried adult male.' No empirical observation is needed to verify it, making it a classic analytic statement."
  },
  {
    id: "AS-002",
    topic: "Geography & Earth Science",
    difficulty: "Easy",
    passage: "Mount Everest rises more than 8,800 meters above sea level.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Nothing in the name or concept 'Mount Everest' logically guarantees its height; geographers had to measure the peak empirically, so the statement is synthetic."
  },
  {
    id: "AS-003",
    topic: "Geometry & Definitions",
    difficulty: "Easy",
    passage: "All Euclidean triangles have exactly three straight sides.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "By definition, a triangle is a three-sided polygon. Because the predicate merely unpacks what is already inside the subject concept, the statement is analytic."
  },
  {
    id: "AS-004",
    topic: "Chemistry & Physical Properties",
    difficulty: "Easy",
    passage: "Pure liquid water boils at 100 degrees Celsius at standard atmospheric pressure.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Even though water's boiling point is a familiar physical fact, you cannot deduce 100°C merely by analyzing the word 'water'—it had to be measured experimentally, making it synthetic."
  },
  {
    id: "AS-005",
    topic: "Family Relations",
    difficulty: "Easy",
    passage: "No sibling is an only child.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Being a sibling means having at least one brother or sister, whereas being an only child means having none. The statement is true purely by word meaning (analytic)."
  },
  {
    id: "AS-006",
    topic: "Zoology",
    difficulty: "Easy",
    passage: "Most adult giraffes have a neck exceeding one and a half meters in length.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Whether giraffes have necks over 1.5 meters long is a contingent fact about wildlife biology that requires empirical observation, making the statement synthetic."
  },
  {
    id: "AS-007",
    topic: "Propositional Tautologies",
    difficulty: "Easy",
    passage: "Either it is raining outside right now or it is not raining outside right now.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Any statement of the logical form 'P or not P' (Law of Excluded Middle) is true solely in virtue of its logical structure without checking the world, so it is analytic."
  },
  {
    id: "AS-008",
    topic: "Astronomy",
    difficulty: "Easy",
    passage: "Mars has two small natural moons, Phobos and Deimos.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "The number of moons orbiting Mars is an empirical astronomical fact discovered by Asaph Hall in 1877, not something contained in the definition of Mars (synthetic)."
  },
  {
    id: "AS-009",
    topic: "Legal & Social Definitions",
    difficulty: "Easy",
    passage: "Every widow is a woman whose spouse has died.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "The definition of 'widow' is a woman who has lost her spouse by death. Because the predicate adds no new empirical claim beyond the subject term, it is analytic."
  },
  {
    id: "AS-010",
    topic: "History",
    difficulty: "Easy",
    passage: "The library of Alexandria was located in ancient Egypt.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Where a historical institution stood is a contingent empirical fact known through historical records, not linguistic analysis (synthetic)."
  },
  {
    id: "AS-011",
    topic: "Logical Contradictions",
    difficulty: "Easy",
    passage: "Some square circles have five corners.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Analyticity covers statements whose truth or falsity is settled solely by meaning and logic. Because 'square circle' is self-contradictory, the sentence is analytically false."
  },
  {
    id: "AS-012",
    topic: "Human Anatomy",
    difficulty: "Easy",
    passage: "Adult humans normally possess thirty-two permanent teeth.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Human dental anatomy is an empirical biological fact discovered by examining human skulls and mouths, not a matter of word definition (synthetic)."
  },
  {
    id: "AS-013",
    topic: "Spatial Relations",
    difficulty: "Easy",
    passage: "If Box A is heavier than Box B, then Box B is lighter than Box A.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "The relational meanings of 'heavier than' and 'lighter than' guarantee this conditional without weighing any boxes, making it analytic."
  },
  {
    id: "AS-014",
    topic: "Botany",
    difficulty: "Easy",
    passage: "Oak trees produce acorns rather than pinecones.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Identifying which seeds belong to oak trees relies on empirical botany rather than pure conceptual analysis, so the statement is synthetic."
  },
  {
    id: "AS-015",
    topic: "Time & Calendar Definitions",
    difficulty: "Easy",
    passage: "Every week consists of seven consecutive days.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Unlike a solar year or lunar month, a 'week' is defined by convention as seven days. Thus the statement merely unpacks the definition of 'week' (analytic)."
  },
  {
    id: "AS-016",
    topic: "Economics",
    difficulty: "Easy",
    passage: "Raising interest rates tends to slow down residential mortgage borrowing.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "How homebuyers react to higher borrowing costs is an empirical question studied in economics, not a logical tautology (synthetic)."
  },
  {
    id: "AS-017",
    topic: "Color & Categorization",
    difficulty: "Easy",
    passage: "All crimson scarves are red scarves.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Because crimson is by definition a deep red color, anything that is a crimson scarf is automatically a red scarf by meaning alone (analytic)."
  },
  {
    id: "AS-018",
    topic: "Physics",
    difficulty: "Easy",
    passage: "Light travels through a vacuum at approximately 300,000 kilometers per second.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "The numerical speed of light is a fundamental empirical feature of our universe discovered via physical experiments, making it synthetic."
  },
  {
    id: "AS-019",
    topic: "Medical Terminology",
    difficulty: "Easy",
    passage: "An ophthalmologist is a physician who specializes in eye and vision care.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "The statement defines the word 'ophthalmologist.' Because it is true purely in virtue of vocabulary meaning, it is analytic."
  },
  {
    id: "AS-020",
    topic: "World Geography",
    difficulty: "Easy",
    passage: "The Amazon River empties into the Atlantic Ocean.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Whether the Amazon flows into the Atlantic or Pacific is a matter of Earth's physical topography known through exploration and mapping (synthetic)."
  },
  {
    id: "AS-021",
    topic: "Logical Inference",
    difficulty: "Easy",
    passage: "If all mammals are warm-blooded and all whales are mammals, then all whales are warm-blooded.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Notice that the entire sentence is an 'If... then...' conditional whose consequent follows with logical necessity from its antecedent. Valid logical conditionals are analytic."
  },
  {
    id: "AS-022",
    topic: "Meteorology",
    difficulty: "Easy",
    passage: "Coastal cities typically experience milder winter temperatures than inland cities at the same latitude.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "The heat capacity of ocean water and its effect on coastal climates are empirical meteorological phenomena, making the statement synthetic."
  },
  {
    id: "AS-023",
    topic: "Kinship Definitions",
    difficulty: "Easy",
    passage: "Every maternal aunt is the sister of someone's mother.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Unpacking 'maternal aunt' into 'sister of one's mother' relies purely on kinship definitions, so the statement is analytic."
  },
  {
    id: "AS-024",
    topic: "Chemistry",
    difficulty: "Easy",
    passage: "Pure gold does not rust when exposed to oxygen and moisture.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Gold's low chemical reactivity (nobility) is an empirical fact explained by atomic electron configuration, not word definition (synthetic)."
  },
  {
    id: "AS-025",
    topic: "Polygons & Definitions",
    difficulty: "Easy",
    passage: "Every octagon has eight angles.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "'Octagon' literally means an eight-angled, eight-sided polygon. The statement is true solely by definition (analytic)."
  },
  {
    id: "AS-026",
    topic: "Linguistics",
    difficulty: "Easy",
    passage: "Mandarin Chinese has more native speakers than any other language in the world.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Demographic facts about how many people speak a language depend on empirical population surveys and change over time (synthetic)."
  },
  {
    id: "AS-027",
    topic: "Quantifier Logic",
    difficulty: "Easy",
    passage: "If every swan in the lake is white, then no swan in the lake is non-white.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Because it is an 'If... then...' statement whose consequent is logically equivalent to its antecedent ('All S are P' ↔ 'No S are non-P'), it holds regardless of swan color (analytic)."
  },
  {
    id: "AS-028",
    topic: "Nutrition",
    difficulty: "Easy",
    passage: "Citrus fruits such as oranges and lemons are rich sources of vitamin C.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Biochemists discovered vitamin C in citrus fruits through empirical nutrition experiments, not conceptual definition (synthetic)."
  },
  {
    id: "AS-029",
    topic: "Measurement Conventions",
    difficulty: "Easy",
    passage: "One kilometer equals exactly one thousand meters.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "In the metric system, 'kilometer' is defined as 1,000 meters. The equivalence is true purely by linguistic/unit stipulation (analytic)."
  },
  {
    id: "AS-030",
    topic: "Geology",
    difficulty: "Easy",
    passage: "Diamonds are harder than quartz on the Mohs mineral hardness scale.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Relative mineral hardness depends on crystal lattice bond strengths tested physically in the world, making the claim synthetic."
  },

  // ==================== MEDIUM TIER (31 - 65) ====================
  {
    id: "AS-031",
    topic: "False Analytic Statements",
    difficulty: "Medium",
    passage: "My cousin is a married bachelor.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "A common beginner trap is thinking only TRUE statements can be analytic. In philosophy, any statement whose truth value (true OR false) is determined solely by meaning and logic is analytic; self-contradictions are analytically false."
  },
  {
    id: "AS-032",
    topic: "Universal Empirical Truths",
    difficulty: "Medium",
    passage: "All copper conducts electricity.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Do not confuse 'universal' ('All X are Y') with 'analytic.' Copper is defined by its atomic number (29); the fact that atomic number 29 conducts electricity is an empirical law of physics (synthetic)."
  },
  {
    id: "AS-033",
    topic: "Temporal Logic",
    difficulty: "Medium",
    passage: "No event happens after it has already ended and before it begins.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "The temporal ordering concepts 'begins' and 'ends' logically exclude an event occurring both after its end and before its start, making the statement analytically true."
  },
  {
    id: "AS-034",
    topic: "Biological Classification vs. Empirical Fact",
    difficulty: "Medium",
    passage: "All whales are mammals, yet whales spend their entire lives in the ocean.",
    question: "Is the compound statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "A conjunction containing an empirical claim ('whales spend their entire lives in the ocean') requires empirical verification of the world as a whole, so the statement is synthetic."
  },
  {
    id: "AS-035",
    topic: "Arithmetic & Conceptual Containment",
    difficulty: "Medium",
    passage: "If a basket contains a dozen eggs, then it contains twelve eggs.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Because 'dozen' is defined in English as twelve, substituting 'twelve' for 'a dozen' produces a truth of meaning alone (analytic)."
  },
  {
    id: "AS-036",
    topic: "Scientific Laws vs. Definitions",
    difficulty: "Medium",
    passage: "Every physical object with mass attracts every other physical object with mass.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Newton's law of universal gravitation is a fundamental law of nature, not a tautology of English vocabulary. A universe without gravitational attraction is logically conceivable, so the claim is synthetic."
  },
  {
    id: "AS-037",
    topic: "Set & Subset Relations",
    difficulty: "Medium",
    passage: "Everything that is both a physician and a surgeon is a physician.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Even if you knew nothing about medicine, the logical structure 'All (A and B) are A' is valid for any predicates whatsoever, making the sentence analytic."
  },
  {
    id: "AS-038",
    topic: "Psychology & Neuroscience",
    difficulty: "Medium",
    passage: "Prolonged sleep deprivation impairs human reaction time and working memory.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Controlled sleep studies empirically demonstrated how sleep loss affects cognition; the connection is causal and empirical rather than definitional (synthetic)."
  },
  {
    id: "AS-039",
    topic: "Color Incompatibility",
    difficulty: "Medium",
    passage: "Nothing can be entirely green and entirely red all over at the exact same time.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Color incompatibility ('nothing is all green and all red at once') is a classic philosophical example of a conceptual/analytic truth grounded in the grammar of color terms."
  },
  {
    id: "AS-040",
    topic: "Economics & Accounting",
    difficulty: "Medium",
    passage: "A profitable company's annual revenue exceeds its annual expenses.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "By accounting definition, profit equals revenue minus expenses (with profit > 0). Thus, stating that a profitable firm's revenue exceeds its expenses merely unpacks the definition (analytic)."
  },
  {
    id: "AS-041",
    topic: "Historical Contingency",
    difficulty: "Medium",
    passage: "Either Julius Caesar crossed the Rubicon in 49 BCE or he did not cross the Rubicon in 49 BCE.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "A classic exam trap! Mentioning historical figures does not make a sentence synthetic when the whole statement has the tautological logical form 'P or not P' (analytic)."
  },
  {
    id: "AS-042",
    topic: "Evolutionary Biology",
    difficulty: "Medium",
    passage: "All modern birds evolved from theropod dinosaurs.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Paleontologists established the evolutionary link between theropod dinosaurs and birds through fossil evidence like Archaeopteryx—an empirical discovery (synthetic)."
  },
  {
    id: "AS-043",
    topic: "Deontic & Legal Concepts",
    difficulty: "Medium",
    passage: "If an action is legally obligatory, then it is legally permissible.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "By the conceptual logic of normative terms ('obligatory' vs. 'permissible'), anything you are required to do is necessarily permitted to do (analytic)."
  },
  {
    id: "AS-044",
    topic: "Astronomy & Astrophysics",
    difficulty: "Medium",
    passage: "Every star in the main sequence fuses hydrogen into helium in its core.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Arthur Eddington and Hans Bethe discovered stellar hydrogen fusion empirically using nuclear physics; it is not a mere linguistic tautology (synthetic)."
  },
  {
    id: "AS-045",
    topic: "Epistemology",
    difficulty: "Medium",
    passage: "If Maya knows that Ottawa is the capital of Canada, then Ottawa is the capital of Canada.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Even though 'Ottawa is the capital of Canada' is synthetic on its own, the whole conditional 'If S knows P, then P' is analytic because 'knows' means true justified belief—you cannot know a falsehood."
  },
  {
    id: "AS-046",
    topic: "Chemistry",
    difficulty: "Medium",
    passage: "Table salt dissolves readily in warm water.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Whether sodium chloride dissolves in water depends on electromagnetic interactions between ions and polar water molecules—an empirical fact (synthetic)."
  },
  {
    id: "AS-047",
    topic: "Geometry",
    difficulty: "Medium",
    passage: "Every point on the circumference of a circle is equidistant from its center.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "A circle is defined as the set of all points in a plane at a given distance from a center point. Thus the statement is true purely by definition (analytic)."
  },
  {
    id: "AS-048",
    topic: "Sociology & Demographics",
    difficulty: "Medium",
    passage: "No centenarian is younger than ninety years old.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Since 'centenarian' means a person aged 100 or older, and 100 > 90, being at least 90 is logically contained in the definition (analytic)."
  },
  {
    id: "AS-049",
    topic: "Physiology",
    difficulty: "Medium",
    passage: "Human red blood cells lack a cell nucleus at maturity.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "In fact, bird and reptile red blood cells DO retain nuclei! That mature mammalian red blood cells expel their nuclei is an empirical histological fact (synthetic)."
  },
  {
    id: "AS-050",
    topic: "Predicate Logic",
    difficulty: "Medium",
    passage: "If someone is both a pianist and a composer, then at least one composer is a pianist.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "If there exists an x such that P(x) and C(x), then logically there exists an x such that C(x) and P(x). Because this conditional is logically valid, it is analytic."
  },
  {
    id: "AS-051",
    topic: "Economics",
    difficulty: "Medium",
    passage: "Hyperinflation erodes the purchasing power of fixed-rate savings accounts.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Inflation is defined as a decline in the purchasing power of money (rising price levels). Thus stating that hyperinflation erodes fixed-cash purchasing power unpacks the concept itself (analytic)."
  },
  {
    id: "AS-052",
    topic: "Earth Science",
    difficulty: "Medium",
    passage: "Earth's magnetic poles have reversed polarity multiple times over geological history.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Geophysicists discovered geomagnetic reversals by studying magnetized iron minerals in ancient volcanic rocks—an empirical finding (synthetic)."
  },
  {
    id: "AS-053",
    topic: "Language & Semantics",
    difficulty: "Medium",
    passage: "Every synonym of a word shares approximately the same meaning as that word.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "The word 'synonym' means a word or phrase that means the same as another word. The sentence simply states that definition (analytic)."
  },
  {
    id: "AS-054",
    topic: "Computer Science",
    difficulty: "Medium",
    passage: "Comparison-based sorting algorithms require at least O(n log n) comparisons in the worst case.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Decision-tree lower bounds in algorithm theory are mathematical proofs derived purely from definitions and logic, not physical hardware experiments (analytic)."
  },
  {
    id: "AS-055",
    topic: "Botany & Ecology",
    difficulty: "Medium",
    passage: "Photosynthesis in green plants converts carbon dioxide and water into glucose and oxygen using sunlight.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Chemists and botanists (such as Priestley, Ingenhousz, and Calvin) uncovered the inputs and outputs of photosynthesis empirically, making the statement synthetic."
  },
  {
    id: "AS-056",
    topic: "Conditional Logic",
    difficulty: "Medium",
    passage: "If today is Tuesday, then tomorrow is Wednesday.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "By the lexical definition of the days of the week, Wednesday is the day after Tuesday. The conditional holds true every day of the week by meaning alone (analytic)."
  },
  {
    id: "AS-057",
    topic: "Medicine & Epidemiology",
    difficulty: "Medium",
    passage: "Antibiotics are ineffective against illnesses caused solely by viruses.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "The mechanism of antibiotics (disrupting bacterial cell walls or ribosomes absent in viruses) is an empirical biological fact established through medical science (synthetic)."
  },
  {
    id: "AS-058",
    topic: "Comparative Adjectives",
    difficulty: "Medium",
    passage: "No mountain is taller than itself.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Nothing can exceed itself in any magnitude ('X > X' is logically false). Because 'taller than' means greater in height, the statement is analytically true."
  },
  {
    id: "AS-059",
    topic: "Astronomy",
    difficulty: "Medium",
    passage: "Venus rotates on its axis in the opposite direction to most other planets in the solar system.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Planetary rotation directions are contingent astronomical facts observed empirically, not truths of language (synthetic)."
  },
  {
    id: "AS-060",
    topic: "Legal Concepts",
    difficulty: "Medium",
    passage: "Every unanimous verdict requires the agreement of all voting jurors.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "The word 'unanimous' is defined as fully in agreement. Saying a unanimous verdict requires all jurors to agree merely unpacks the word's meaning (analytic)."
  },
  {
    id: "AS-061",
    topic: "Physics & Thermodynamics",
    difficulty: "Medium",
    passage: "Heat flows spontaneously from warmer objects to cooler objects rather than from cooler to warmer.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Thermodynamic laws describe how energy behaves in physical reality as discovered through experiment and statistical mechanics, making them synthetic."
  },
  {
    id: "AS-062",
    topic: "Family & Lineage",
    difficulty: "Medium",
    passage: "Every ancestor of your paternal grandmother is also one of your ancestors.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "By the meaning of 'ancestor' (a parent or parent of an ancestor, recursively), ancestry is logically transitive without checking genealogy records (analytic)."
  },
  {
    id: "AS-063",
    topic: "Marine Science",
    difficulty: "Medium",
    passage: "Seawater freezes at a lower temperature than freshwater because dissolved salt ions disrupt ice crystal formation.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Both the empirical effect (lower freezing point) and its molecular mechanism (ion interference with crystal lattices) are discovered through physical science (synthetic)."
  },
  {
    id: "AS-064",
    topic: "Modal & Logical Concepts",
    difficulty: "Medium",
    passage: "Whatever is actual is possible.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "In modal logic and ordinary conceptual meaning, 'impossible' means 'cannot be actual.' Therefore, anything actual is necessarily possible by concept alone (analytic)."
  },
  {
    id: "AS-065",
    topic: "Ornithology",
    difficulty: "Medium",
    passage: "Penguins are flightless birds native primarily to the Southern Hemisphere.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Where penguins live and whether they fly are empirical zoological facts known through observation, not mere word definitions (synthetic)."
  },

  // ==================== HARD TIER (66 - 95) ====================
  {
    id: "AS-066",
    topic: "Natural Kind Terms (Kripkean Distinction)",
    difficulty: "Hard",
    passage: "Water is composed of molecules containing two hydrogen atoms and one oxygen atom (H2O).",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "This is Kripke's famous distinction between metaphysical necessity and analyticity: 'Water is H2O' is necessarily true, yet it is SYNTHETIC (a posteriori) because chemists had to discover water's microstructure empirically."
  },
  {
    id: "AS-067",
    topic: "Kant's Synthetic A Priori",
    difficulty: "Hard",
    passage: "In Euclidean geometry, the shortest path between any two distinct points is a straight line segment.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Kant used 'a straight line is the shortest distance between two points' as his flagship example of a synthetic a priori judgment: the concept 'straight' describes direction, not length, yet we know it without physical measurement."
  },
  {
    id: "AS-068",
    topic: "Existential Presupposition Trap",
    difficulty: "Hard",
    passage: "There currently exists at least one unmarried adult male in Sydney.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "A crucial philosophical distinction: universal definitional truths ('All bachelors are unmarried') make no existential claim and are analytic, whereas asserting that at least one such person actually exists in Sydney is an empirical, synthetic statement."
  },
  {
    id: "AS-069",
    topic: "Conceptual Containment & Space",
    difficulty: "Hard",
    passage: "Everything green is extended in space.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "In standard conceptual analysis (discussed by Quine and Putnam), having a surface color conceptually presupposes spatial extension—a spaceless green patch is conceptually impossible (analytic)."
  },
  {
    id: "AS-070",
    topic: "Indexicals & Self-Verifying Utterances",
    difficulty: "Hard",
    passage: "I am here now.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "David Kaplan showed that indexical rules ('I' = speaker, 'here' = location of utterance, 'now' = time of utterance) guarantee that any utterance of 'I am here now' is true by linguistic rule alone (analytic in character)."
  },
  {
    id: "AS-071",
    topic: "Stipulative Definitions in Physics",
    difficulty: "Hard",
    passage: "One meter is the distance traveled by light in a vacuum during 1/299,792,458 of a second.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Once the International Bureau of Weights and Measures fixed the exact numerical value of c by stipulating the meter in terms of light travel time, the sentence became true by unit definition (analytic)."
  },
  {
    id: "AS-072",
    topic: "Proper Names & Rigid Designation",
    difficulty: "Hard",
    passage: "Hesperus (the evening star) is identical to Phosphorus (the morning star).",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Frege's famous puzzle: while 'Hesperus = Hesperus' is analytic, 'Hesperus = Phosphorus' required astronomical observation to discover that both names refer to Venus, making it synthetic (a posteriori)."
  },
  {
    id: "AS-073",
    topic: "Ethical Naturalism & Moore's Open Question",
    difficulty: "Hard",
    passage: "Maximizing total pleasure is morally good.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Moore's Open Question Argument holds that 'good' is not synonymous with any natural property like 'pleasure'; therefore, equating them is a substantive (synthetic) ethical claim rather than an analytic definition."
  },
  {
    id: "AS-074",
    topic: "Arithmetic & Logicism",
    difficulty: "Hard",
    passage: "7 + 5 = 12.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Under modern logicism and formal arithmetic (Frege and Russell), arithmetic equations follow deductively from definitions and logical axioms without empirical observation (analytic, though Kant famously argued it was synthetic a priori)."
  },
  {
    id: "AS-075",
    topic: "Modal Logic & Counterfactuals",
    difficulty: "Hard",
    passage: "If there were no conscious minds anywhere in the universe, no one would believe that 2 + 2 = 4.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "While 2 + 2 = 4 would remain true without minds, *believing* is a mental state that conceptually presupposes a mind. Thus 'no minds → no beliefs' holds by conceptual necessity (analytic)."
  },
  {
    id: "AS-076",
    topic: "Biological Species & Definitions",
    difficulty: "Hard",
    passage: "No domestic cat is a reptile.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Under taxonomic definitions, mammals (class Mammalia) and reptiles (class Reptilia) are disjoint clades; because domestic cats belong to Mammalia by classification, being non-reptilian follows conceptually (analytic)."
  },
  {
    id: "AS-077",
    topic: "Causation & Hume's Fork",
    difficulty: "Hard",
    passage: "Every physical event has a prior sufficient cause.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Hume argued that 'effect' correlates analytically with 'cause,' whereas 'event' does not: an uncaused event is completely free of logical contradiction, making causal determinism a synthetic claim."
  },
  {
    id: "AS-078",
    topic: "Tautological Disjunctions with Empirical Clauses",
    difficulty: "Hard",
    passage: "If Paris is the capital of France, then either Paris is the capital of France or the Moon is made of cheese.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "In propositional logic, 'P → (P ∨ Q)' (Addition) is a tautology true for ANY statements P and Q, even absurd empirical ones. Its truth rests purely on logical form (analytic)."
  },
  {
    id: "AS-079",
    topic: "De Dicto vs. De Re Necessity",
    difficulty: "Hard",
    passage: "The tallest person currently alive is taller than everyone else currently alive.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Read de dicto, 'the tallest X' is defined as the unique X whose height exceeds every other X's height. Unpacking that definite description requires no height measurements (analytic)."
  },
  {
    id: "AS-080",
    topic: "Self-Contradictory Quantifiers",
    difficulty: "Hard",
    passage: "All bachelors are unmarried, yet my next-door neighbor is a married bachelor.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "A conjunction 'P and Q' where Q ('my neighbor is a married bachelor') is self-contradictory can never be true in any world; its falsity is guaranteed by meaning alone (analytically false)."
  },
  {
    id: "AS-081",
    topic: "Philosophy of Science & Thermodynamics",
    difficulty: "Hard",
    passage: "Freezing pure water at sea level releases latent heat into its surroundings.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "That phase transitions from liquid to solid are exothermic (releasing enthalpy of fusion) is an empirical law of physical chemistry, not a mere linguistic tautology (synthetic)."
  },
  {
    id: "AS-082",
    topic: "Lexical Definitions",
    difficulty: "Hard",
    passage: "Every vixen is a female fox.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "'Vixen' is defined in English as a female fox. The sentence is a classic textbook example of a simple analytic truth."
  },
  {
    id: "AS-083",
    topic: "Conventionalism & Time Zones",
    difficulty: "Hard",
    passage: "When it is noon Coordinated Universal Time (UTC), it is 12:00 UTC.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "'Noon' and '12:00' are synonymous, making the conditional an analytic identity."
  },
  {
    id: "AS-084",
    topic: "Mereology (Part-Whole Logic)",
    difficulty: "Hard",
    passage: "No proper part of a wooden table is larger than the entire wooden table itself.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "In mereology and ordinary English, a 'proper part' of X is a part of X that is not identical to the whole X; hence it cannot exceed X in size by conceptual definition (analytic)."
  },
  {
    id: "AS-085",
    topic: "Biological Taxonomy vs. Morphology",
    difficulty: "Hard",
    passage: "All mammals nourish their young with milk secreted from mammary glands.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Linnaeus explicitly coined 'Mammalia' from 'mamma' (breast) to define the class by milk-producing glands (which even platypuses possess!). Thus as a taxonomic class definition it is analytic."
  },
  {
    id: "AS-086",
    topic: "Philosophy of Mind",
    difficulty: "Hard",
    passage: "Human pain experiences correlate with C-fiber and A-delta nociceptor firing in the nervous system.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Even if pain turns out to be identical to neural firing in humans, that psychophysical connection was discovered empirically by neurobiology, not lexical analysis (synthetic)."
  },
  {
    id: "AS-087",
    topic: "Deductive Set Theory",
    difficulty: "Hard",
    passage: "If Set A is a subset of Set B and Set B is a subset of Set A, then Set A and Set B contain the exact same elements.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "By the mathematical definition of 'subset' (every member of A is in B) and 'set identity,' mutual inclusion logically entails identical membership (analytic)."
  },
  {
    id: "AS-088",
    topic: "Pragmatics & Moore's Paradox",
    difficulty: "Hard",
    passage: "It is raining outside, and I do not believe that it is raining outside.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "G. E. Moore's famous insight: 'P and I don't believe P' is pragmatically self-defeating to assert, yet it is NOT a logical contradiction—it is frequently true whenever it rains unbeknownst to you! Hence it is synthetic."
  },
  {
    id: "AS-089",
    topic: "Relativity & Physical Geometry",
    difficulty: "Hard",
    passage: "Massive bodies curve surrounding spacetime, deflecting the path of passing starlight.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Eddington's 1919 eclipse expedition tested Einstein's general relativity empirically; physical spacetime curvature is a synthetic scientific discovery."
  },
  {
    id: "AS-090",
    topic: "Quantifier Scope & Logic",
    difficulty: "Hard",
    passage: "If everyone loves someone, then someone is loved by everyone.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "A classic logic trap! '∀x ∃y Loves(x,y) → ∃y ∀x Loves(x,y)' is NOT logically valid (each person could love only themselves). Because its truth depends on contingent facts about who loves whom, it is synthetic."
  },
  {
    id: "AS-091",
    topic: "Economic Definitions vs. Empirical Laws",
    difficulty: "Hard",
    passage: "Every voluntary monetary exchange involves both a buyer and a seller.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "The concept of a commercial exchange presupposes complementary buyer and seller roles; unpacking those relational concepts requires no empirical market data (analytic)."
  },
  {
    id: "AS-092",
    topic: "Biochemistry",
    difficulty: "Hard",
    passage: "Human DNA encodes genetic instructions using four nucleotide bases: adenine, cytosine, guanine, and thymine.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Chargaff, Franklin, Watson, and Crick uncovered DNA's four-base composition empirically; indeed, RNA substitutes uracil for thymine, showing it is a contingent empirical fact (synthetic)."
  },
  {
    id: "AS-093",
    topic: "Conditional Contraposition",
    difficulty: "Hard",
    passage: "If all emeralds are green, then anything that is not green is not an emerald.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Regardless of whether emeralds are actually green or 'grue,' the conditional 'If (All E are G), then (All non-G are non-E)' is a deductive tautology of logic (analytic)."
  },
  {
    id: "AS-094",
    topic: "Astronomy & Orbital Mechanics",
    difficulty: "Hard",
    passage: "Planets orbiting the Sun sweep out equal areas in equal intervals of time.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Kepler's law of equal areas reflects the conservation of angular momentum under a central force in physical reality—an empirical law of nature (synthetic)."
  },
  {
    id: "AS-095",
    topic: "Philosophy of Language",
    difficulty: "Hard",
    passage: "Every valid deductive argument with true premises has a true conclusion.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "By definition, a deductively valid argument is one in which it is impossible for the premises to be true and the conclusion false. Thus the sentence simply unpacks 'valid' (analytic)."
  },

  // ==================== EXPERT TIER (96 - 120) ====================
  {
    id: "AS-096",
    topic: "Kripke's Contingent A Priori",
    difficulty: "Expert",
    passage: "The standard platinum-iridium meter bar in Paris (at the moment it was used to fix the reference of 'one meter') is one meter long.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Kripke used the Paris meter stick to decouple 'a priori' from 'analytic/necessary': the stipulator knows without further measurement that the stick is 1 meter long at t0, yet the stick might have been longer or shorter had it been heated (contingent/synthetic)."
  },
  {
    id: "AS-097",
    topic: "Logical Equivalence & Modal Laws",
    difficulty: "Expert",
    passage: "If a proposition is necessarily true, then it is not possibly false.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "In modal logic and conceptual semantics, 'necessarily P' (□P) is interdefinable with 'not possibly not-P' (¬◇¬P). The conditional holds purely by logical definition (analytic)."
  },
  {
    id: "AS-098",
    topic: "Gödel's Incompleteness & Formal Systems",
    difficulty: "Expert",
    passage: "No consistent formal system capable of expressing elementary arithmetic can prove its own consistency.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Gödel's Second Incompleteness Theorem is a purely deductive mathematical theorem proved from formal definitions of consistency and arithmetical provability without empirical observation (analytic)."
  },
  {
    id: "AS-099",
    topic: "Putnam's Twin Earth & Natural Kinds",
    difficulty: "Expert",
    passage: "On a distant Twin Earth where a liquid superficially identical to water has the chemical formula XYZ instead of H2O, that liquid is not water.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Putnam's Twin Earth thought experiment shows that 'meanings just ain't in the head': natural kind terms rigidly track underlying empirical microstructure (H2O), making this an a posteriori/synthetic metaphysical truth."
  },
  {
    id: "AS-100",
    topic: "Carnap's Meaning Postulates",
    difficulty: "Expert",
    passage: "For all x, if x is a bachelor, then x is unmarried.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "In Carnap's 'Meaning Postulates' (1952), ∀x(Bachelor(x) → ¬Married(x)) is a canonical analytic truth guaranteed by the semantic rules of English."
  },
  {
    id: "AS-101",
    topic: "Conceptual vs. Empirical Absurdity",
    difficulty: "Expert",
    passage: "My three-year-old child is an adult.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Grice and Strawson highlighted this exact sentence in 'In Defense of a Dogma': being three years old conceptually excludes being an adult, making the sentence analytically false."
  },
  {
    id: "AS-102",
    topic: "Relativity & Physical Geometry",
    difficulty: "Expert",
    passage: "The sum of the interior angles of a physical light-ray triangle spanning intergalactic space equals 180 degrees.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Reichenbach distinguished pure mathematical geometry (analytic consequences of axioms) from physical geometry (synthetic empirical claims once coordinative definitions tie lines to light paths)."
  },
  {
    id: "AS-103",
    topic: "Modal Metaphysics & Essentialism",
    difficulty: "Expert",
    passage: "Gold has atomic number 79.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Like 'Water is H2O,' 'Gold has atomic number 79' expresses an essential microstructural identity discovered empirically (a posteriori/synthetic) rather than by conceptual analysis."
  },
  {
    id: "AS-104",
    topic: "Self-Reference & Token Properties",
    difficulty: "Expert",
    passage: "This very sentence contains exactly eight words.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Counting the words in the displayed sentence ('This'[1] 'very'[2] 'sentence'[3] 'contains'[4] 'exactly'[5] 'eight'[6] 'words.'[7] — actually 7 words, so it is false!) inspects empirical orthographic token properties rather than semantic definitions, making it synthetic."
  },
  {
    id: "AS-105",
    topic: "Optical Conceptual Contraries",
    difficulty: "Expert",
    passage: "No object can be simultaneously completely opaque and completely transparent.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "'Opaque' and 'transparent' are conceptual contraries defined in terms of blocking versus transmitting light; no physical testing is required to know nothing can be completely both (analytic)."
  },
  {
    id: "AS-106",
    topic: "Identity of Indiscernibles",
    difficulty: "Expert",
    passage: "If Entity X and Entity Y are numerically identical (the very same object), then every property possessed by X is also possessed by Y.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Do not confuse the Indiscernibility of Identicals (X = Y → ∀F(Fx ↔ Fy), which is an analytic truth of identity logic) with its controversial converse, the Identity of Indiscernibles."
  },
  {
    id: "AS-107",
    topic: "Arithmetic Definitions",
    difficulty: "Expert",
    passage: "A number is odd if and only if it is an integer that is not evenly divisible by two.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Defining 'odd integer' as an integer not divisible by 2 is a pure stipulative/lexical definition in arithmetic (analytic)."
  },
  {
    id: "AS-108",
    topic: "Philosophy of Biology & Heredity",
    difficulty: "Expert",
    passage: "Every organism that survives to reproduce passes at least some of its heritable traits to its offspring.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Because 'heritable' is defined as capable of transmission from parent to offspring, survival + reproduction + heritability logically entails trait transmission by definition (analytic), whereas whether real terrestrial organisms exhibit heritability is synthetic."
  },
  {
    id: "AS-109",
    topic: "Epistemic Logic",
    difficulty: "Expert",
    passage: "If an agent knows that P, then P is true.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "In ordinary English and formal epistemic logic (Axiom T: Kp → p), 'know' is a success verb that entails truth; people who thought the Earth was flat *believed* it, they did not *know* it (analytic)."
  },
  {
    id: "AS-110",
    topic: "Tarski & Truth-Conditions",
    difficulty: "Expert",
    passage: "The English sentence 'Snow is white' is true if and only if snow is white.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Even if snow turned green tomorrow, BOTH sides of the biconditional would become false, keeping the biconditional itself true! Given English semantics, T-sentences hold purely by meaning (analytic)."
  },
  {
    id: "AS-111",
    topic: "Quantum Mechanics & Empirical Principles",
    difficulty: "Expert",
    passage: "No physical measurement can simultaneously determine both the exact position and the exact momentum of an electron.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Heisenberg's uncertainty relation reflects the non-commuting wave mechanics of physical reality discovered by twentieth-century physics, making it synthetic."
  },
  {
    id: "AS-112",
    topic: "Conditional Excluded Middle",
    difficulty: "Expert",
    passage: "Either all ravens are black or at least one raven is not black.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Because 'Not all R are B' is logically equivalent to 'Some R is not B,' the sentence has the tautological form 'P or not P' and holds in every domain (analytic)."
  },
  {
    id: "AS-113",
    topic: "Philosophy of Time",
    difficulty: "Expert",
    passage: "If Event X occurs simultaneously with Event Y in Reference Frame S, and Event Y occurs simultaneously with Event Z in Reference Frame S, then Event X occurs simultaneously with Event Z in Reference Frame S.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "While Einstein showed that simultaneity is relative *across* different inertial frames (an empirical physical discovery), *within* a single specified frame S, sharing the same time coordinate t is transitive by definition (analytic)."
  },
  {
    id: "AS-114",
    topic: "Logical Consequence & Soundness",
    difficulty: "Expert",
    passage: "Every sound argument is deductively valid.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "By standard logical definition, soundness = validity + true premises. Therefore, being valid is analytically contained in the definition of being sound."
  },
  {
    id: "AS-115",
    topic: "Neuroscience & Consciousness",
    difficulty: "Expert",
    passage: "Damage to Broca's area in the left frontal lobe frequently impairs speech production while leaving language comprehension largely intact.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Anatomical localization of brain functions is an empirical discovery of clinical neurology, not a linguistic tautology (synthetic)."
  },
  {
    id: "AS-116",
    topic: "Game Theory & Nash Equilibrium",
    difficulty: "Expert",
    passage: "Every finite strategic-form game has at least one mixed-strategy Nash equilibrium.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Nash's theorem is a pure mathematical proof derived deductively via fixed-point theorems from the formal definitions of finite payoff matrices and best-response correspondences (analytic)—unlike the empirical question of whether humans actually play Nash equilibria."
  },
  {
    id: "AS-117",
    topic: "Mereological Essentialism & Ship of Theseus",
    difficulty: "Expert",
    passage: "If a wooden ship has none of its original planks remaining, then it is composed entirely of replacement planks.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Notice what the conditional actually says: it does NOT claim the ship is the same ship—it merely says that if zero planks are original, the planks present are non-original (replacement) planks, which is analytic."
  },
  {
    id: "AS-118",
    topic: "Cosmology",
    difficulty: "Expert",
    passage: "Distant galaxies exhibit a redshift proportional to their distance from Earth, indicating cosmic expansion.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Edwin Hubble and Georges Lemaître established cosmic expansion empirically using spectroscopic Doppler shifts, making the claim synthetic."
  },
  {
    id: "AS-119",
    topic: "Deontic Logic & Consistency",
    difficulty: "Expert",
    passage: "No person can simultaneously be morally required to tell the truth and morally required never to tell the truth in the exact same circumstance.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "In standard deontic logic, the D-axiom ('If P is obligatory, then not-P is not obligatory') is a structural conceptual axiom governing obligation operators (analytic)."
  },
  {
    id: "AS-120",
    topic: "Philosophy of Language & Analyticity",
    difficulty: "Expert",
    passage: "Every true analytic statement is true, whereas no self-contradictory statement is true.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Regardless of philosophical debates over borderline cases, 'Every true A is true' and 'No contradiction is true' hold purely by logical form and definition (analytic)."
  }
];

/**
 * 40 Fresh Analytic vs. Synthetic Questions exclusively for Bank 8 (Grand Mixed Mastery)
 * Only two options: ["Analytic", "Synthetic"] with no extra words.
 */
const BANK8_EXCLUSIVE_ANALYTIC_SYNTHETIC = [
  {
    id: "GM-AS-01",
    topic: "Analytic vs. Synthetic • Definitions",
    difficulty: "Easy",
    passage: "Every triangle with three equal-length sides is an equilateral triangle.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "'Equilateral' literally means equal-sided. Unpacking the definition requires no empirical measurement (analytic)."
  },
  {
    id: "GM-AS-02",
    topic: "Analytic vs. Synthetic • Marine Biology",
    difficulty: "Easy",
    passage: "Blue whales are the largest animals known to have ever lived on Earth.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Size comparisons across living and fossil species depend on empirical measurements of the natural world (synthetic)."
  },
  {
    id: "GM-AS-03",
    topic: "Analytic vs. Synthetic • Kinship",
    difficulty: "Easy",
    passage: "Every grandfather is a male parent of someone's parent.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "The predicate merely unpacks the meaning of the word 'grandfather' without making any empirical claim (analytic)."
  },
  {
    id: "GM-AS-04",
    topic: "Analytic vs. Synthetic • Geology",
    difficulty: "Easy",
    passage: "Granite is an intrusive igneous rock composed primarily of quartz, feldspar, and mica.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Mineralogy and rock formation processes are discovered through empirical earth science, making the statement synthetic."
  },
  {
    id: "GM-AS-05",
    topic: "Analytic vs. Synthetic • Logic",
    difficulty: "Easy",
    passage: "If a door is unlocked, then it is not locked.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "'Unlocked' means 'not locked.' Thus 'If X is not locked, then X is not locked' is an analytic tautology."
  },
  {
    id: "GM-AS-06",
    topic: "Analytic vs. Synthetic • Astronomy",
    difficulty: "Easy",
    passage: "Saturn's prominent ring system consists mostly of countless particles of water ice and rocky debris.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "The physical composition of Saturn's rings is an empirical astronomical fact discovered via observation (synthetic)."
  },
  {
    id: "GM-AS-07",
    topic: "Analytic vs. Synthetic • Calendar",
    difficulty: "Easy",
    passage: "Every leap year in the Gregorian calendar has 366 days.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "While Earth's orbital period (365.2422 days) is synthetic, the calendar rule defining a Gregorian leap year as 366 days is stipulative and analytic."
  },
  {
    id: "GM-AS-08",
    topic: "Analytic vs. Synthetic • Chemistry",
    difficulty: "Easy",
    passage: "Helium is lighter than air at standard room temperature and pressure.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Molecular weights and gas densities are measured empirically in chemistry and physics (synthetic)."
  },
  {
    id: "GM-AS-09",
    topic: "Analytic vs. Synthetic • Vocabulary",
    difficulty: "Easy",
    passage: "No nocturnal animal is active exclusively during daytime hours.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Because 'nocturnal' means active during the night, being active *exclusively* during the day contradicts the term's definition (analytic)."
  },
  {
    id: "GM-AS-10",
    topic: "Analytic vs. Synthetic • Geography",
    difficulty: "Easy",
    passage: "Australia is both a sovereign nation and an island continent.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Geographical boundaries and political status depend on contingent facts about Earth and human history (synthetic)."
  },
  {
    id: "GM-AS-11",
    topic: "Analytic vs. Synthetic • Relational Logic",
    difficulty: "Medium",
    passage: "If Melbourne is south of Sydney, then Sydney is north of Melbourne.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Even without knowing Australian geography, the conditional 'If A is south of B, then B is north of A' holds purely by the meaning of cardinal directions (analytic)."
  },
  {
    id: "GM-AS-12",
    topic: "Analytic vs. Synthetic • Physics",
    difficulty: "Medium",
    passage: "Copper wires exhibit electrical resistance that increases as temperature rises.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "In fact, semiconductors behave the opposite way! How copper's resistivity responds to temperature is an empirical physical law (synthetic)."
  },
  {
    id: "GM-AS-13",
    topic: "Analytic vs. Synthetic • Contradictions",
    difficulty: "Medium",
    passage: "Some omniscient beings are completely ignorant of basic arithmetic.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Because 'omniscient' means all-knowing, asserting that an all-knowing being is ignorant of something is self-contradictory and thus analytically false."
  },
  {
    id: "GM-AS-14",
    topic: "Analytic vs. Synthetic • Botany",
    difficulty: "Medium",
    passage: "Deciduous trees shed their leaves annually before the cold or dry season.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Unlike naming a specific species ('Oaks shed their leaves,' which is synthetic), 'Deciduous trees shed their leaves' simply unpacks the botanical definition of 'deciduous' (analytic)."
  },
  {
    id: "GM-AS-15",
    topic: "Analytic vs. Synthetic • Medicine",
    difficulty: "Medium",
    passage: "Chronic vitamin D deficiency impairs calcium absorption and weakens bone mineralization.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Endocrinologists and nutritionists established the link between vitamin D, calcium uptake, and rickets/osteomalacia through empirical research (synthetic)."
  },
  {
    id: "GM-AS-16",
    topic: "Analytic vs. Synthetic • Quantifiers",
    difficulty: "Medium",
    passage: "No prime number greater than two is divisible by two.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "If a number > 2 were divisible by 2, it would have a divisor other than 1 and itself, violating the mathematical definition of 'prime' (analytic)."
  },
  {
    id: "GM-AS-17",
    topic: "Analytic vs. Synthetic • Economics",
    difficulty: "Medium",
    passage: "In a pure monopoly, a single seller controls the entire market supply of a good with no close substitutes.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Unpacking the economic term 'pure monopoly' into 'single seller with no close substitutes' is pure conceptual definition (analytic)."
  },
  {
    id: "GM-AS-18",
    topic: "Analytic vs. Synthetic • History",
    difficulty: "Medium",
    passage: "The printing press with movable metal type was introduced in Europe by Johannes Gutenberg in the fifteenth century.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Historical facts about inventions, dates, and inventors are contingent empirical truths known from historical evidence (synthetic)."
  },
  {
    id: "GM-AS-19",
    topic: "Analytic vs. Synthetic • Set Inclusion",
    difficulty: "Medium",
    passage: "Every member of the intersection of Set X and Set Y belongs to Set X.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "By set-theoretic definition, x ∈ (X ∩ Y) means (x ∈ X and x ∈ Y), which logically entails x ∈ X (analytic)."
  },
  {
    id: "GM-AS-20",
    topic: "Analytic vs. Synthetic • Seismology",
    difficulty: "Medium",
    passage: "Seismic S-waves (shear waves) cannot travel through Earth's liquid outer core.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Inge Lehmann and Richard Oldham inferred Earth's internal core structure from empirical seismograph recordings around the globe (synthetic)."
  },
  {
    id: "GM-AS-21",
    topic: "Analytic vs. Synthetic • Necessity vs. Analyticity",
    difficulty: "Hard",
    passage: "Table salt is sodium chloride (NaCl).",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Just like 'Water is H2O,' 'Salt is NaCl' is a necessary truth about a chemical substance discovered empirically (a posteriori/synthetic), not an analytic tautology."
  },
  {
    id: "GM-AS-22",
    topic: "Analytic vs. Synthetic • Existential Claims",
    difficulty: "Hard",
    passage: "At least one triangle is currently drawn on a chalkboard somewhere in London.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Geometric definitions ('All triangles have three sides') are analytic, but asserting that an actual physical triangle exists in a specific city is an empirical existential claim (synthetic)."
  },
  {
    id: "GM-AS-23",
    topic: "Analytic vs. Synthetic • Epistemology",
    difficulty: "Hard",
    passage: "Nobody can remember an event that has never occurred.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Like 'know,' 'remember' conceptually entails that the remembered event actually took place; apparent memories of non-events are *misrememberings* or false beliefs (analytic)."
  },
  {
    id: "GM-AS-24",
    topic: "Analytic vs. Synthetic • Propositional Tautologies",
    difficulty: "Hard",
    passage: "If penguins can fly and pigs can fly, then penguins can fly.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "In propositional logic, '(P ∧ Q) → P' is a tautology true under every truth assignment—even when both P and Q are empirically false (analytic)."
  },
  {
    id: "GM-AS-25",
    topic: "Analytic vs. Synthetic • Color & Geometry",
    difficulty: "Hard",
    passage: "Every visible surface has some color or other (including black, white, or gray).",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "To be visually perceived as a surface requires visual contrast/color appearance; a surface completely devoid of any color value is visually inconceivable (analytic)."
  },
  {
    id: "GM-AS-26",
    topic: "Analytic vs. Synthetic • Quantifier Fallacies",
    difficulty: "Hard",
    passage: "If every citizen has a birthday, then there is one calendar day that is every citizen's birthday.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "If there were only one citizen, the conditional would be true; with millions of citizens born on different days, it is false. Because its truth depends on contingent population facts rather than logic, it is synthetic."
  },
  {
    id: "GM-AS-27",
    topic: "Analytic vs. Synthetic • Thermodynamics",
    difficulty: "Hard",
    passage: "No perpetual motion machine of the first kind can create energy out of nothing.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Joule, Helmholtz, and Mayer established energy conservation empirically; in fact, in expanding cosmological spacetimes global energy conservation is subtle, confirming it is a physical law rather than a linguistic tautology (synthetic)."
  },
  {
    id: "GM-AS-28",
    topic: "Analytic vs. Synthetic • Legal Concepts",
    difficulty: "Hard",
    passage: "No valid contract can exist without at least one party.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "The concept of a contract presupposes parties bound by obligations; a contract with zero parties is conceptually incoherent (analytic)."
  },
  {
    id: "GM-AS-29",
    topic: "Analytic vs. Synthetic • Optics",
    difficulty: "Hard",
    passage: "White sunlight passing through a glass prism disperses into a spectrum of colors because different wavelengths refract at different angles.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Newton's 1666 prism experiments established empirically that white light is a composite of differently refrangible rays (synthetic)."
  },
  {
    id: "GM-AS-30",
    topic: "Analytic vs. Synthetic • Identity Statements",
    difficulty: "Hard",
    passage: "Mark Twain is Samuel Clemens.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Like 'Hesperus is Phosphorus,' 'Mark Twain is Samuel Clemens' links two coreferential proper names whose shared reference was an empirical biographical fact (synthetic)."
  },
  {
    id: "GM-AS-31",
    topic: "Analytic vs. Synthetic • Arithmetic Definitions",
    difficulty: "Expert",
    passage: "Every prime number has exactly two distinct positive integer divisors.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "In modern arithmetic, 'prime number' is defined as a natural number greater than 1 with exactly two positive divisors (1 and itself). Unpacking that definition is analytic."
  },
  {
    id: "GM-AS-32",
    topic: "Analytic vs. Synthetic • Modal Metaphysics",
    difficulty: "Expert",
    passage: "Elizabeth II was the daughter of King George VI.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Kripke argued for the necessity of origin (metaphysical necessity) while insisting it is known a posteriori (synthetic), further separating necessity from analyticity."
  },
  {
    id: "GM-AS-33",
    topic: "Analytic vs. Synthetic • Pragmatic Paradoxes",
    difficulty: "Expert",
    passage: "Nobody exists.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "While 'I do not exist' cannot be truly uttered by anyone, 'Nobody exists' describes a logically consistent empty world—it is false because of the empirical fact that people exist (synthetic)."
  },
  {
    id: "GM-AS-34",
    topic: "Analytic vs. Synthetic • Logic of Relations",
    difficulty: "Expert",
    passage: "If Relation R is both symmetric and transitive, and there is at least one y such that R(x, y), then R(x, x).",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Notice the subtle proviso 'and there is at least one y such that R(x, y)': with that existential premise, R(x, x) follows deductively from the definitions of symmetry and transitivity (analytic)."
  },
  {
    id: "GM-AS-35",
    topic: "Analytic vs. Synthetic • Philosophy of Physics",
    difficulty: "Expert",
    passage: "In empty Minkowski spacetime free of gravitational fields, light signals follow null geodesics.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Within the formal mathematical model of Minkowski geometry, null geodesics are defined as lightlike worldlines, making this an analytic consequence of the formalism's definitions."
  },
  {
    id: "GM-AS-36",
    topic: "Analytic vs. Synthetic • Epistemic Logic",
    difficulty: "Expert",
    passage: "Believing that P does not entail that P is true.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "The contrast between factive states ('know', 'remember') and non-factive states ('believe', 'hope') is part of the conceptual grammar of mental verbs (analytic)."
  },
  {
    id: "GM-AS-37",
    topic: "Analytic vs. Synthetic • Epistemic Holism",
    difficulty: "Expert",
    passage: "No statement is immune to revision in light of recalcitrant empirical experience—not even logical laws like the Law of Excluded Middle.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Quine's epistemological holism in 'Two Dogmas of Empiricism' is a substantive philosophical thesis about human inquiry and belief revision rather than a dictionary tautology (synthetic)."
  },
  {
    id: "GM-AS-38",
    topic: "Analytic vs. Synthetic • Biochemistry",
    difficulty: "Expert",
    passage: "Enzymes accelerate biochemical reactions by lowering the activation energy barrier without being permanently consumed in the reaction.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 1,
    explanation: "Biochemists uncovered catalytic mechanisms of enzymes through empirical kinetics and structural biology (synthetic)."
  },
  {
    id: "GM-AS-39",
    topic: "Analytic vs. Synthetic • Set Theory & Russell's Paradox",
    difficulty: "Expert",
    passage: "No set can contain every set that does not contain itself without generating a logical contradiction.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Russell's paradox is a pure deductive proof in logic: assuming ∃R ∀x(x ∈ R ↔ x ∉ x) yields R ∈ R ↔ R ∉ R, so its negation is a logical theorem (analytic)."
  },
  {
    id: "GM-AS-40",
    topic: "Analytic vs. Synthetic • Semantics",
    difficulty: "Expert",
    passage: "Every true synthetic statement is true, and its truth depends on how the world actually is rather than solely on word meanings.",
    question: "Is the statement above analytic or synthetic?",
    options: ["Analytic", "Synthetic"],
    correctIndex: 0,
    explanation: "Unpacking the definition of 'synthetic' (truth grounded in worldly fact rather than meaning alone) alongside a logical tautology yields an analytic statement."
  }
];

const BANK6_EXCLUSIVE_CONCLUSIONS = [
  {
    id: "GM-AC-01",
    topic: "Argument Conclusions • Urban Forestry",
    difficulty: "Easy",
    passage: "Mature street trees lower summer neighborhood temperatures by shading asphalt and releasing moisture through transpiration. Municipalities should fund long-term tree maintenance programs in heat-vulnerable neighborhoods.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Municipalities should fund long-term tree maintenance programs in heat-vulnerable neighborhoods.",
      "Mature street trees lower summer neighborhood temperatures through shade and transpiration.",
      "Asphalt absorbs more solar heat than vegetated parklands.",
      "Heat-vulnerable neighborhoods currently have zero mature trees."
    ],
    correctIndex: 0,
    explanation: "The cooling benefits in sentence one serve as premises supporting the funding recommendation in sentence two."
  },
  {
    id: "GM-AC-02",
    topic: "Argument Conclusions • Grid Storage",
    difficulty: "Easy",
    passage: "Grid-scale iron-air batteries use abundant rust and water rather than scarce cobalt or lithium, making them far cheaper for multi-day energy storage. Utilities should deploy iron-air batteries to back up seasonal wind and solar lulls.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Utilities should deploy iron-air batteries to back up seasonal wind and solar lulls.",
      "Grid-scale iron-air batteries use abundant iron and water instead of cobalt.",
      "Lithium-ion batteries are too expensive for electric vehicles.",
      "Wind and solar generation stops completely during winter months."
    ],
    correctIndex: 0,
    explanation: "The cost and material advantages in sentence one justify the utility deployment recommendation in sentence two."
  },
  {
    id: "GM-AC-03",
    topic: "Argument Conclusions • Medical Diagnostics",
    difficulty: "Easy",
    passage: "Point-of-care ultrasound devices connect directly to smartphones and let rural physicians diagnose internal bleeding within minutes without waiting for hospital radiology transfers. Rural clinics should equip primary-care doctors with handheld ultrasound scanners.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Rural clinics should equip primary-care doctors with handheld ultrasound scanners.",
      "Point-of-care ultrasound devices connect directly to smartphones.",
      "Rural physicians can diagnose internal bleeding within minutes using handheld ultrasound.",
      "Hospital radiology departments are obsolete in rural regions."
    ],
    correctIndex: 0,
    explanation: "The diagnostic speed described in sentence one supports the equipment recommendation in sentence two."
  },
  {
    id: "GM-AC-04",
    topic: "Argument Conclusions • Maritime Shipping",
    difficulty: "Easy",
    passage: "Rigid wind-assisted rotor sails can cut cargo ship fuel consumption by up to fifteen percent on open-ocean routes without slowing transit schedules. Commercial shipping lines ought to retrofit bulk carriers with rotor sails.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Commercial shipping lines ought to retrofit bulk carriers with rotor sails.",
      "Rigid rotor sails can cut cargo ship fuel consumption by up to fifteen percent.",
      "Rotor sails do not slow down open-ocean transit schedules.",
      "Bulk carriers burn more fuel than container ships."
    ],
    correctIndex: 0,
    explanation: "The fuel savings without schedule penalties (premise) supports the retrofitting recommendation (conclusion)."
  },
  {
    id: "GM-AC-05",
    topic: "Argument Conclusions • Academic Libraries",
    difficulty: "Easy",
    passage: "Open-access university repositories allow researchers in developing nations to read peer-reviewed findings immediately without paying steep journal subscription fees. Universities should require faculty to deposit accepted manuscripts into open repositories.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Universities should require faculty to deposit accepted manuscripts into open repositories.",
      "Open-access repositories allow researchers to read findings without paying subscription fees.",
      "Academic journal subscriptions have become increasingly expensive.",
      "Faculty members prefer publishing in open-access journals."
    ],
    correctIndex: 0,
    explanation: "The global accessibility benefit in sentence one supports the university policy urged in sentence two."
  },
  {
    id: "GM-AC-06",
    topic: "Argument Conclusions • Public Transit Fare Policy",
    difficulty: "Medium",
    passage: "Critics contend that eliminating bus fares would overwhelm transit agencies with lost ticket revenue. However, fare collection hardware and enforcement consume nearly a third of farebox receipts, and faster all-door boarding reduces bus delays enough to lower fleet operating costs. Fare-free municipal buses are far more fiscally practical than skeptics assume.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Fare-free municipal buses are far more fiscally practical than skeptics assume.",
      "Critics contend that eliminating bus fares would overwhelm transit agencies.",
      "Fare collection hardware and enforcement consume nearly a third of farebox receipts.",
      "All-door boarding reduces bus delays during rush hour."
    ],
    correctIndex: 0,
    explanation: "After presenting an objection and two offsetting financial premises ('However...'), the author states the main conclusion in the final sentence."
  },
  {
    id: "GM-AC-07",
    topic: "Argument Conclusions • Nutrition Science",
    difficulty: "Medium",
    passage: "Because dietary questionnaires rely on participants accurately recalling everything they ate over the past year, nutritional epidemiology suffers from massive measurement error. Headline-grabbing claims that a single food item dramatically raises or lowers cancer risk should therefore be treated with healthy skepticism.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Headline-grabbing claims that a single food item dramatically alters cancer risk should be treated with healthy skepticism.",
      "Dietary questionnaires rely on participants recalling what they ate over the past year.",
      "Nutritional epidemiology suffers from massive measurement error.",
      "Diet has no measurable effect on long-term human health."
    ],
    correctIndex: 0,
    explanation: "Sentence 1 moves from recall bias to measurement error (intermediate conclusion), which supports the main conclusion introduced by 'therefore' in sentence 2."
  },
  {
    id: "GM-AC-08",
    topic: "Argument Conclusions • Museum Curation",
    difficulty: "Medium",
    passage: "Admittedly, extending museum hours into the evening increases utility and staffing expenses. Yet revenue from after-hours ticket sales and café patronage consistently offsets those overhead costs, and working professionals gain access they otherwise lack. Cultural institutions should embrace late-night schedules rather than cling to traditional daytime hours.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Cultural institutions should embrace late-night schedules rather than cling to traditional daytime hours.",
      "Extending museum hours into the evening increases utility and staffing expenses.",
      "After-hours ticket sales and café patronage offset evening overhead costs.",
      "Working professionals never visit museums on weekends."
    ],
    correctIndex: 0,
    explanation: "After conceding higher expenses ('Admittedly...') and presenting revenue and access premises ('Yet...'), the author reaches the policy conclusion in the final sentence."
  },
  {
    id: "GM-AC-09",
    topic: "Argument Conclusions • Soil Conservation",
    difficulty: "Medium",
    passage: "Deep mechanical plowing breaks up underground fungal networks that bind soil aggregates together, leaving cropland vulnerable to wind erosion and moisture loss. No-till farming practices preserve soil structure while cutting tractor diesel expenses.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "No-till farming practices preserve soil structure while cutting tractor diesel expenses.",
      "Deep mechanical plowing breaks up underground fungal networks.",
      "Disrupted soil aggregates leave cropland vulnerable to wind erosion.",
      "Mechanical plowing should be banned by agricultural regulators."
    ],
    correctIndex: 0,
    explanation: "The soil-degrading harms of plowing in sentence one support the comparative conclusion praising no-till farming in sentence two."
  },
  {
    id: "GM-AC-10",
    topic: "Argument Conclusions • Software Architecture",
    difficulty: "Medium",
    passage: "Splitting a small startup's codebase into dozens of microservices before product-market fit forces engineers to spend months debugging network latency and distributed deployments instead of talking to users. Early-stage engineering teams should start with a clean modular monolith.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Early-stage engineering teams should start with a clean modular monolith.",
      "Splitting a small codebase into dozens of microservices creates network latency overhead.",
      "Startups must talk to users to achieve product-market fit.",
      "Microservices are never appropriate even for giant tech companies."
    ],
    correctIndex: 0,
    explanation: "The operational distraction described in sentence one justifies the architectural recommendation in sentence two."
  },
  {
    id: "GM-AC-11",
    topic: "Argument Conclusions • Behavioral Finance",
    difficulty: "Hard",
    passage: "Investors who check their retirement portfolios daily experience sharp emotional distress during routine market dips, prompting them to sell equities at cyclical lows. Checking long-term investment balances only once or twice a year is not neglectful—it is an effective safeguard against self-sabotaging trades.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Checking long-term investment balances only once or twice a year is an effective safeguard against self-sabotaging trades.",
      "Investors who check portfolios daily experience emotional distress during market dips.",
      "Emotional distress prompts investors to sell equities at cyclical lows.",
      "Stock markets never experience prolonged multi-year downturns."
    ],
    correctIndex: 0,
    explanation: "The psychological chain in sentence one supports the evaluative conclusion reframing infrequent portfolio checks in sentence two."
  },
  {
    id: "GM-AC-12",
    topic: "Argument Conclusions • Legal Evidence",
    difficulty: "Hard",
    passage: "Forensic bite-mark comparisons rely on subjective visual matching rather than validated statistical error rates, and skin elasticity distorts dental impressions unpredictably. Courts must exclude bite-mark matching as scientifically unreliable expert testimony.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Courts must exclude bite-mark matching as scientifically unreliable expert testimony.",
      "Forensic bite-mark comparisons lack validated statistical error rates.",
      "Human skin elasticity distorts dental impressions unpredictably.",
      "All forensic pattern-matching techniques are scientifically invalid."
    ],
    correctIndex: 0,
    explanation: "The two methodological flaws in sentence one serve as premises for the evidentiary ruling demanded in sentence two."
  },
  {
    id: "GM-AC-13",
    topic: "Argument Conclusions • Renewable Energy",
    difficulty: "Hard",
    passage: "Curtailing excess midday solar generation when transmission lines reach capacity wastes clean electricity that could otherwise synthesize green hydrogen or charge thermal storage bricks. Grid operators should introduce dynamic negative wholesale pricing during peak solar hours to incentivize industrial demand response.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Grid operators should introduce dynamic negative wholesale pricing during peak solar hours to incentivize industrial demand response.",
      "Curtailing excess midday solar generation wastes clean electricity.",
      "Surplus solar power can synthesize green hydrogen or charge thermal bricks.",
      "Transmission lines are incapable of carrying renewable electricity."
    ],
    correctIndex: 0,
    explanation: "The wasted energy opportunity in sentence one supports the market-design recommendation in sentence two."
  },
  {
    id: "GM-AC-14",
    topic: "Argument Conclusions • Cognitive Psychology",
    difficulty: "Hard",
    passage: "Students who re-read highlighted textbook chapters mistake fluency with familiar phrasing for genuine mastery, whereas self-testing forces active retrieval that exposes knowledge gaps early. Practice testing is far more effective for durable learning than passive review.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Practice testing is far more effective for durable learning than passive review.",
      "Students who re-read highlighted chapters mistake fluency for genuine mastery.",
      "Self-testing forces active retrieval that exposes knowledge gaps.",
      "Highlighting textbooks has zero value during initial reading."
    ],
    correctIndex: 0,
    explanation: "The contrast between fluency illusions and active retrieval in sentence one supports the comparative pedagogical conclusion in sentence two."
  },
  {
    id: "GM-AC-15",
    topic: "Argument Conclusions • Urban Zoning",
    difficulty: "Hard",
    passage: "Strict single-use zoning separates residential neighborhoods from grocery stores, cafés, and offices, forcing residents to drive for even minor daily errands. Legalizing gentle mixed-use neighborhood storefronts reduces car dependency while revitalizing walkable street life.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Legalizing gentle mixed-use neighborhood storefronts reduces car dependency while revitalizing walkable street life.",
      "Strict single-use zoning separates homes from grocery stores and offices.",
      "Residents in single-use zones must drive for minor daily errands.",
      "Private automobiles should be banned from residential neighborhoods."
    ],
    correctIndex: 0,
    explanation: "The car-dependent baseline described in sentence one supports the zoning reform conclusion in sentence two."
  },
  {
    id: "GM-AC-16",
    topic: "Argument Conclusions • Philosophy of Science",
    difficulty: "Expert",
    passage: "When an anomalous astronomical observation contradicts an established gravitational theory, scientists can always rescue the core theory by positing an unseen perturbing planet or adjusting auxiliary assumptions about telescope optics. Experimental tests never falsify an isolated hypothesis in a vacuum; they test an entire interconnected web of theoretical assumptions simultaneously.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Experimental tests never falsify an isolated hypothesis in a vacuum; they test an entire interconnected web of theoretical assumptions simultaneously.",
      "Scientists can rescue an established theory by positing an unseen perturbing planet.",
      "Auxiliary assumptions about telescope optics can be adjusted after an anomaly.",
      "Astronomical observations can never overturn an established gravitational theory."
    ],
    correctIndex: 0,
    explanation: "The astronomical example in sentence one serves as the premise for the Duhem-Quine holism conclusion stated in sentence two."
  },
  {
    id: "GM-AC-17",
    topic: "Argument Conclusions • Institutional Economics",
    difficulty: "Expert",
    passage: "Measuring university research output strictly by publication counts and citation metrics rewards incremental, safe papers while penalizing risky multi-year investigations that might yield foundational breakthroughs. Funding agencies that rely solely on bibliometric scores inadvertently suppress scientific originality.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Funding agencies that rely solely on bibliometric scores inadvertently suppress scientific originality.",
      "Measuring research output by publication counts rewards incremental papers.",
      "Risky multi-year investigations can yield foundational scientific breakthroughs.",
      "Citation metrics should never be recorded by academic databases."
    ],
    correctIndex: 0,
    explanation: "The incentive distortion described in sentence one supports the institutional critique in sentence two."
  },
  {
    id: "GM-AC-18",
    topic: "Argument Conclusions • Bioethics",
    difficulty: "Expert",
    passage: "Obtaining valid informed consent requires that patients genuinely comprehend material risks, yet standard hospital consent forms are written in dense legalese exceeding college reading levels and are often handed to anxious patients minutes before surgery. Treating a signature on an incomprehensible form as genuine ethical authorization confuses bureaucratic liability protection with patient autonomy.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Treating a signature on an incomprehensible form as genuine ethical authorization confuses bureaucratic liability protection with patient autonomy.",
      "Valid informed consent requires that patients genuinely comprehend material risks.",
      "Standard hospital consent forms are written in dense legalese above college reading levels.",
      "Hospitals should stop asking patients to sign surgical consent forms."
    ],
    correctIndex: 0,
    explanation: "The contrast between the normative requirement of comprehension and actual hospital form practices in sentence one establishes the philosophical critique in sentence two."
  },
  {
    id: "GM-AC-19",
    topic: "Argument Conclusions • Monetary History",
    difficulty: "Expert",
    passage: "Proponents of returning to a rigid gold standard argue that tying currency to a physical metal prevents governments from inflating the money supply. Yet gold supplies fluctuate arbitrarily with new mining discoveries and cannot expand to meet liquidity needs during banking panics, turning routine recessions into deflationary depressions. A rigid gold standard sacrifices macroeconomic stability on the altar of mechanical monetary rules.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "A rigid gold standard sacrifices macroeconomic stability on the altar of mechanical monetary rules.",
      "Proponents of a gold standard argue that it prevents governments from inflating the money supply.",
      "Gold supplies fluctuate with mining discoveries and cannot expand during banking panics.",
      "Central banks never mismanage fiat currencies."
    ],
    correctIndex: 0,
    explanation: "After noting the proponents' argument and countering with historical liquidity failures ('Yet...'), the author delivers the main conclusion in the final sentence."
  },
  {
    id: "GM-AC-20",
    topic: "Argument Conclusions • Philosophy of Language",
    difficulty: "Expert",
    passage: "Dictionaries are compiled by lexicographers who catalog how speakers actually use words across literature and journalism, rather than by legislative committees decreeing timeless rules. Appeals to a dictionary definition to settle whether a novel usage is 'legitimate' mistake a descriptive snapshot of past usage for an eternal semantic law.",
    question: "Which one of the following most accurately expresses the main conclusion of the argument?",
    options: [
      "Appeals to a dictionary definition to settle whether a novel usage is legitimate mistake a descriptive snapshot of past usage for an eternal semantic law.",
      "Dictionaries are compiled by lexicographers who catalog how speakers actually use words.",
      "No legislative committee decrees timeless rules for the English language.",
      "Dictionaries are useless for learning the meanings of unfamiliar words."
    ],
    correctIndex: 0,
    explanation: "The lexicographical premise in sentence one supports the conceptual critique of linguistic prescriptivism in sentence two."
  }
];

function capFirst(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function buildSufficientNecessaryQuestions(pairs, prefix, count) {
  const results = [];
  const difficulties = ["Easy", "Medium", "Hard", "Expert"];

  const templates = [
    (pair) => ({
      passage: `If ${pair.pPos}, then ${pair.qPos}.`,
      question: "Which statement is identified in the rule above as a SUFFICIENT condition?",
      options: [
        capFirst(pair.pPos) + ".",
        capFirst(pair.qPos) + ".",
        capFirst(pair.pNeg) + ".",
        capFirst(pair.qNeg) + "."
      ],
      correctIndex: 0,
      explanation: `In "If P, then Q", the antecedent ("${pair.pPos}") is the sufficient condition—whenever it holds, "${pair.qPos}" is guaranteed to follow. "${capFirst(pair.qPos)}" is the necessary condition, not the sufficient one.`
    }),
    (pair) => ({
      passage: `If ${pair.pPos}, then ${pair.qPos}.`,
      question: "Which statement is identified in the rule above as a NECESSARY condition?",
      options: [
        capFirst(pair.qPos) + ".",
        capFirst(pair.pPos) + ".",
        capFirst(pair.qNeg) + ".",
        capFirst(pair.pNeg) + "."
      ],
      correctIndex: 0,
      explanation: `In "If P, then Q", the consequent ("${pair.qPos}") is the necessary condition—it is required whenever "${pair.pPos}" occurs. Beginners often confuse the 'If' clause with the necessary condition.`
    }),
    (pair) => ({
      passage: `${capFirst(pair.pPos)} only if ${pair.qPos}.`,
      question: "Which statement is a NECESSARY condition according to the rule above?",
      options: [
        capFirst(pair.qPos) + ".",
        capFirst(pair.pPos) + ".",
        capFirst(pair.qNeg) + ".",
        capFirst(pair.pNeg) + "."
      ],
      correctIndex: 0,
      explanation: `"Only if" introduces the NECESSARY condition ("${pair.qPos}"). "P only if Q" means "If P, then Q"—so "${pair.qPos}" must hold whenever "${pair.pPos}" holds.`
    }),
    (pair) => ({
      passage: `${capFirst(pair.pPos)} only if ${pair.qPos}.`,
      question: "Which statement is a SUFFICIENT condition according to the rule above?",
      options: [
        capFirst(pair.pPos) + ".",
        capFirst(pair.qPos) + ".",
        capFirst(pair.pNeg) + ".",
        capFirst(pair.qNeg) + "."
      ],
      correctIndex: 0,
      explanation: `Because "P only if Q" translates to "If P, then Q", "${pair.pPos}" is the sufficient condition and "${pair.qPos}" is the necessary condition. A common trap is treating the phrase right after "only if" as sufficient.`
    }),
    (pair) => ({
      passage: `Only if ${pair.qPos} is it true that ${pair.pPos}.`,
      question: "Which statement is a SUFFICIENT condition according to the rule above?",
      options: [
        capFirst(pair.pPos) + ".",
        capFirst(pair.qPos) + ".",
        capFirst(pair.qNeg) + ".",
        capFirst(pair.pNeg) + "."
      ],
      correctIndex: 0,
      explanation: `Even when placed at the front of the sentence, "Only if Q" still marks Q ("${pair.qPos}") as the necessary condition, making "${pair.pPos}" the sufficient condition (If P, then Q).`
    }),
    (pair) => ({
      passage: `${capFirst(pair.qPos)}, provided that ${pair.pPos}.`,
      question: "Which statement is a SUFFICIENT condition in the rule above?",
      options: [
        capFirst(pair.pPos) + ".",
        capFirst(pair.qPos) + ".",
        capFirst(pair.qNeg) + ".",
        capFirst(pair.pNeg) + "."
      ],
      correctIndex: 0,
      explanation: `"Provided that" functions just like "if," introducing the sufficient condition ("${pair.pPos}"). Whenever "${pair.pPos}" is satisfied, "${pair.qPos}" follows.`
    }),
    (pair) => ({
      passage: `Ensuring that ${pair.pPos} requires that ${pair.qPos}.`,
      question: "Which statement is identified as a NECESSARY condition in the rule above?",
      options: [
        capFirst(pair.qPos) + ".",
        capFirst(pair.pPos) + ".",
        capFirst(pair.pNeg) + ".",
        capFirst(pair.qNeg) + "."
      ],
      correctIndex: 0,
      explanation: `"P requires Q" means Q ("${pair.qPos}") is indispensable—i.e., a necessary condition—whenever P ("${pair.pPos}") holds (If P, then Q).`
    }),
    (pair) => ({
      passage: `Whenever ${pair.pPos}, ${pair.qNeg}.`,
      question: "Which statement is a SUFFICIENT condition in the rule above?",
      options: [
        capFirst(pair.pPos) + ".",
        capFirst(pair.qNeg) + ".",
        capFirst(pair.qPos) + ".",
        capFirst(pair.pNeg) + "."
      ],
      correctIndex: 0,
      explanation: `"Whenever" introduces a sufficient condition ("${pair.pPos}"). Any time "${pair.pPos}" happens, it is enough to guarantee that "${pair.qNeg}".`
    }),
    (pair) => ({
      passage: `It cannot happen that ${pair.pPos} unless ${pair.qPos}.`,
      question: "Which statement is a NECESSARY condition for it to be true that " + pair.pPos + "?",
      options: [
        capFirst(pair.qPos) + ".",
        capFirst(pair.qNeg) + ".",
        capFirst(pair.pNeg) + ".",
        capFirst(pair.pPos) + "."
      ],
      correctIndex: 0,
      explanation: `"Cannot have P unless Q" means P cannot occur without Q—so "${pair.qPos}" is a necessary condition for "${pair.pPos}" (If P, then Q).`
    }),
    (pair) => ({
      passage: `${capFirst(pair.pPos)} unless ${pair.qPos}.`,
      question: "Based on the rule above, which condition is SUFFICIENT to guarantee that " + pair.pPos + "?",
      options: [
        capFirst(pair.qNeg) + ".",
        capFirst(pair.qPos) + ".",
        capFirst(pair.pNeg) + ".",
        capFirst(pair.pPos) + "."
      ],
      correctIndex: 0,
      explanation: `"P unless Q" means "If not Q, then P." Therefore, "${pair.qNeg}" is sufficient to guarantee that "${pair.pPos}". Beginners often mistakenly pick "${pair.qPos}".`
    }),
    (pair) => ({
      passage: `${capFirst(pair.pPos)} unless ${pair.qPos}.`,
      question: "If " + pair.pNeg + ", which statement must be true as a NECESSARY condition?",
      options: [
        capFirst(pair.qPos) + ".",
        capFirst(pair.qNeg) + ".",
        capFirst(pair.pPos) + ".",
        capFirst(pair.pNeg) + "."
      ],
      correctIndex: 0,
      explanation: `"P unless Q" translates to "If not P, then Q." Thus, whenever "${pair.pNeg}" holds, "${pair.qPos}" is a necessary condition.`
    }),
    (pair) => ({
      passage: `The fact that ${pair.pNeg} is sufficient to ensure that ${pair.qNeg}.`,
      question: "Which statement is a NECESSARY condition according to the rule above?",
      options: [
        capFirst(pair.qNeg) + ".",
        capFirst(pair.pNeg) + ".",
        capFirst(pair.qPos) + ".",
        capFirst(pair.pPos) + "."
      ],
      correctIndex: 0,
      explanation: `When A ("${pair.pNeg}") is sufficient for B ("${pair.qNeg}"), the rule is "If A, then B," which automatically makes B ("${pair.qNeg}") the necessary condition.`
    })
  ];

  for (let i = 0; i < count; i++) {
    const pair = pairs[i % pairs.length];
    const tpl = templates[i % templates.length](pair);
    const diff = difficulties[Math.floor((i / count) * difficulties.length)];
    results.push({
      id: `${prefix}-${String(i + 1).padStart(3, "0")}`,
      topic: `${pair.topic} • Sufficient & Necessary`,
      difficulty: diff,
      passage: tpl.passage,
      question: tpl.question,
      options: tpl.options,
      correctIndex: tpl.correctIndex,
      explanation: tpl.explanation
    });
  }
  return results;
}

function buildContrapositiveQuestions(pairs, prefix, count) {
  const results = [];
  const difficulties = ["Easy", "Medium", "Hard", "Expert"];

  const modes = [
    (pair) => ({
      passage: `If ${pair.pPos}, then ${pair.qPos}.`,
      correct: `If ${pair.qNeg}, then ${pair.pNeg}.`,
      distractors: [
        `If ${pair.qPos}, then ${pair.pPos}.`,
        `If ${pair.pNeg}, then ${pair.qNeg}.`,
        `If ${pair.qNeg}, then ${pair.pPos}.`
      ],
      explanation: `To form the contrapositive of "If A, then B," reverse both clauses and negate each: "If ${pair.qNeg}, then ${pair.pNeg}." Reversing without negating gives the invalid converse; negating without reversing gives the invalid inverse.`
    }),
    (pair) => ({
      passage: `If ${pair.pPos}, then ${pair.qNeg}.`,
      correct: `If ${pair.qPos}, then ${pair.pNeg}.`,
      distractors: [
        `If ${pair.qNeg}, then ${pair.pPos}.`,
        `If ${pair.pNeg}, then ${pair.qPos}.`,
        `If ${pair.qPos}, then ${pair.pPos}.`
      ],
      explanation: `Reversing and negating both parts of "If ${pair.pPos}, then ${pair.qNeg}" flips "${pair.qNeg}" back to positive ("${pair.qPos}") and negates "${pair.pPos}" ("${pair.pNeg}").`
    }),
    (pair) => ({
      passage: `If ${pair.pNeg}, then ${pair.qPos}.`,
      correct: `If ${pair.qNeg}, then ${pair.pPos}.`,
      distractors: [
        `If ${pair.qPos}, then ${pair.pNeg}.`,
        `If ${pair.pPos}, then ${pair.qNeg}.`,
        `If ${pair.qNeg}, then ${pair.pNeg}.`
      ],
      explanation: `Negating "${pair.qPos}" yields "${pair.qNeg}", and negating "${pair.pNeg}" yields "${pair.pPos}". Reversing their positions produces the equivalent contrapositive.`
    }),
    (pair) => ({
      passage: `If ${pair.pNeg}, then ${pair.qNeg}.`,
      correct: `If ${pair.qPos}, then ${pair.pPos}.`,
      distractors: [
        `If ${pair.qNeg}, then ${pair.pNeg}.`,
        `If ${pair.pPos}, then ${pair.qPos}.`,
        `If ${pair.qPos}, then ${pair.pNeg}.`
      ],
      explanation: `Both clauses in the original statement are negative, so reversing and negating both turns each into its positive counterpart: "If ${pair.qPos}, then ${pair.pPos}."`
    })
  ];

  for (let i = 0; i < count; i++) {
    const pair = pairs[i % pairs.length];
    const m = modes[i % modes.length](pair);
    const diff = difficulties[Math.floor((i / count) * difficulties.length)];
    results.push({
      id: `${prefix}-${String(i + 1).padStart(3, "0")}`,
      topic: `${pair.topic} • Contrapositive`,
      difficulty: diff,
      passage: m.passage,
      question: "Which one of the following statements is the logically equivalent contrapositive of the statement above?",
      options: [m.correct, ...m.distractors],
      correctIndex: 0,
      explanation: m.explanation
    });
  }
  return results;
}

function buildConjDisjQuestions(pairs, prefix, count) {
  const results = [];
  const difficulties = ["Easy", "Medium", "Hard", "Expert"];

  const modes = [
    (pair) => ({
      passage: `Both ${pair.pPos} and ${pair.qPos}.`,
      correct: `It is not the case that either ${pair.pNeg} or ${pair.qNeg}.`,
      distractors: [
        `It is not the case that either ${pair.pPos} or ${pair.qPos}.`,
        `Either ${pair.pNeg} or ${pair.qNeg}.`,
        `It is not the case that either ${pair.pNeg} or ${pair.qPos}.`
      ],
      explanation: `By De Morgan's Law, "A and B" is logically equivalent to denying that either one fails: "It is not the case that either ${pair.pNeg} or ${pair.qNeg}."`
    }),
    (pair) => ({
      passage: `${capFirst(pair.pPos)}, and ${pair.qNeg}.`,
      correct: `It is not the case that either ${pair.pNeg} or ${pair.qPos}.`,
      distractors: [
        `It is not the case that either ${pair.pPos} or ${pair.qNeg}.`,
        `Either ${pair.pNeg} or ${pair.qPos}.`,
        `It is not the case that either ${pair.pNeg} or ${pair.qNeg}.`
      ],
      explanation: `To convert "A and not-B" into an equivalent disjunction, negate the whole disjunction and flip both inner signs: "It is not the case that either ${pair.pNeg} or ${pair.qPos}."`
    }),
    (pair) => ({
      passage: `${capFirst(pair.pNeg)}, and ${pair.qPos}.`,
      correct: `It is not the case that either ${pair.pPos} or ${pair.qNeg}.`,
      distractors: [
        `It is not the case that either ${pair.pNeg} or ${pair.qPos}.`,
        `Either ${pair.pPos} or ${pair.qNeg}.`,
        `It is not the case that either ${pair.pPos} or ${pair.qPos}.`
      ],
      explanation: `By De Morgan's Law, asserting both "${pair.pNeg}" and "${pair.qPos}" is equivalent to denying "Either ${pair.pPos} or ${pair.qNeg}."`
    }),
    (pair) => ({
      passage: `It is not the case that both ${pair.pPos} and ${pair.qPos}.`,
      correct: `Either ${pair.pNeg} or ${pair.qNeg}.`,
      distractors: [
        `Both ${pair.pNeg} and ${pair.qNeg}.`,
        `Either ${pair.pPos} or ${pair.qPos}.`,
        `Either ${pair.pNeg} or ${pair.qPos}.`
      ],
      explanation: `Denying a conjunction ("not both A and B") means at least one of the two parts is false: "Either ${pair.pNeg} or ${pair.qNeg}." Saying "both are false" is too strong.`
    }),
    (pair) => ({
      passage: `It is not the case that both ${pair.pPos} and ${pair.qNeg}.`,
      correct: `Either ${pair.pNeg} or ${pair.qPos}.`,
      distractors: [
        `Both ${pair.pNeg} and ${pair.qPos}.`,
        `Either ${pair.pNeg} or ${pair.qNeg}.`,
        `Either ${pair.pPos} or ${pair.qNeg}.`
      ],
      explanation: `Distributing the outer negation across "and" turns "and" into "or" and flips both inner clauses: "Either ${pair.pNeg} or ${pair.qPos}."`
    }),
    (pair) => ({
      passage: `Either ${pair.pPos} or ${pair.qPos}.`,
      correct: `It is not the case that both ${pair.pNeg} and ${pair.qNeg}.`,
      distractors: [
        `It is not the case that both ${pair.pPos} and ${pair.qPos}.`,
        `Both ${pair.pNeg} and ${pair.qNeg}.`,
        `It is not the case that both ${pair.pNeg} and ${pair.qPos}.`
      ],
      explanation: `"Either A or B" means they cannot both be false simultaneously: "It is not the case that both ${pair.pNeg} and ${pair.qNeg}."`
    }),
    (pair) => ({
      passage: `Either ${pair.pPos} or ${pair.qNeg}.`,
      correct: `It is not the case that both ${pair.pNeg} and ${pair.qPos}.`,
      distractors: [
        `It is not the case that both ${pair.pPos} and ${pair.qNeg}.`,
        `Both ${pair.pNeg} and ${pair.qPos}.`,
        `It is not the case that both ${pair.pNeg} and ${pair.qNeg}.`
      ],
      explanation: `Converting a disjunction into a conjunction requires negating the whole conjunction and negating each component: "It is not the case that both ${pair.pNeg} and ${pair.qPos}."`
    }),
    (pair) => ({
      passage: `It is not the case that either ${pair.pPos} or ${pair.qPos}.`,
      correct: `Both ${pair.pNeg} and ${pair.qNeg}.`,
      distractors: [
        `Either ${pair.pNeg} or ${pair.qNeg}.`,
        `It is not the case that both ${pair.pPos} and ${pair.qPos}.`,
        `Both ${pair.pPos} and ${pair.qNeg}.`
      ],
      explanation: `Denying an "either/or" statement ("neither A nor B") means BOTH parts are false: "Both ${pair.pNeg} and ${pair.qNeg}."`
    })
  ];

  for (let i = 0; i < count; i++) {
    const pair = pairs[i % pairs.length];
    const m = modes[i % modes.length](pair);
    const diff = difficulties[Math.floor((i / count) * difficulties.length)];
    results.push({
      id: `${prefix}-${String(i + 1).padStart(3, "0")}`,
      topic: `${pair.topic} • Conjunction ↔ Disjunction`,
      difficulty: diff,
      passage: m.passage,
      question: "Which statement is logically equivalent to the statement above?",
      options: [m.correct, ...m.distractors],
      correctIndex: 0,
      explanation: m.explanation
    });
  }
  return results;
}

function buildDisjCondQuestions(pairs, prefix, count) {
  const results = [];
  const difficulties = ["Easy", "Medium", "Hard", "Expert"];

  const modes = [
    (pair) => ({
      passage: `Either ${pair.pPos} or ${pair.qPos}.`,
      correct: `If ${pair.pNeg}, then ${pair.qPos}.`,
      distractors: [
        `If ${pair.pPos}, then ${pair.qPos}.`,
        `If ${pair.pPos}, then ${pair.qNeg}.`,
        `If ${pair.pNeg}, then ${pair.qNeg}.`
      ],
      explanation: `"Either A or B" means that if the first alternative fails ("If ${pair.pNeg}"), the second ("${pair.qPos}") must hold.`
    }),
    (pair) => ({
      passage: `Either ${pair.pNeg} or ${pair.qPos}.`,
      correct: `If ${pair.pPos}, then ${pair.qPos}.`,
      distractors: [
        `If ${pair.pNeg}, then ${pair.qPos}.`,
        `If ${pair.qPos}, then ${pair.pPos}.`,
        `If ${pair.pPos}, then ${pair.qNeg}.`
      ],
      explanation: `By Material Implication, "Either not-A or B" is directly equivalent to "If A, then B": "If ${pair.pPos}, then ${pair.qPos}."`
    }),
    (pair) => ({
      passage: `Either ${pair.pPos} or ${pair.qNeg}.`,
      correct: `If ${pair.pNeg}, then ${pair.qNeg}.`,
      distractors: [
        `If ${pair.pPos}, then ${pair.qNeg}.`,
        `If ${pair.pNeg}, then ${pair.qPos}.`,
        `If ${pair.qNeg}, then ${pair.pNeg}.`
      ],
      explanation: `Negating the first disjunct ("${pair.pNeg}") becomes the 'If' condition, while keeping the second disjunct ("${pair.qNeg}") unchanged as the 'then' result.`
    }),
    (pair) => ({
      passage: `Either ${pair.pNeg} or ${pair.qNeg}.`,
      correct: `If ${pair.pPos}, then ${pair.qNeg}.`,
      distractors: [
        `If ${pair.pNeg}, then ${pair.qNeg}.`,
        `If ${pair.pPos}, then ${pair.qPos}.`,
        `If ${pair.qPos}, then ${pair.pNeg}.`
      ],
      explanation: `If "${pair.pNeg}" is ruled out (meaning "${pair.pPos}"), then the remaining disjunct "${pair.qNeg}" must hold.`
    }),
    (pair) => ({
      passage: `If ${pair.pPos}, then ${pair.qPos}.`,
      correct: `Either ${pair.pNeg} or ${pair.qPos}.`,
      distractors: [
        `Either ${pair.pPos} or ${pair.qPos}.`,
        `Either ${pair.pPos} or ${pair.qNeg}.`,
        `Either ${pair.pNeg} or ${pair.qNeg}.`
      ],
      explanation: `"If A, then B" is equivalent to "Either not-A or B": either "${pair.pNeg}," or else "${pair.qPos}."`
    }),
    (pair) => ({
      passage: `If ${pair.pPos}, then ${pair.qNeg}.`,
      correct: `Either ${pair.pNeg} or ${pair.qNeg}.`,
      distractors: [
        `Either ${pair.pPos} or ${pair.qNeg}.`,
        `Either ${pair.pNeg} or ${pair.qPos}.`,
        `Either ${pair.pPos} or ${pair.qPos}.`
      ],
      explanation: `Converting "If A, then not-B" into a disjunction negates the antecedent ("${pair.pNeg}") and keeps the consequent ("${pair.qNeg}").`
    }),
    (pair) => ({
      passage: `If ${pair.pNeg}, then ${pair.qPos}.`,
      correct: `Either ${pair.pPos} or ${pair.qPos}.`,
      distractors: [
        `Either ${pair.pNeg} or ${pair.qPos}.`,
        `Either ${pair.pPos} or ${pair.qNeg}.`,
        `Either ${pair.pNeg} or ${pair.qNeg}.`
      ],
      explanation: `Negating the negative antecedent "${pair.pNeg}" yields "${pair.pPos}," giving the equivalent disjunction "Either ${pair.pPos} or ${pair.qPos}."`
    }),
    (pair) => ({
      passage: `If ${pair.pNeg}, then ${pair.qNeg}.`,
      correct: `Either ${pair.pPos} or ${pair.qNeg}.`,
      distractors: [
        `Either ${pair.pNeg} or ${pair.qNeg}.`,
        `Either ${pair.pPos} or ${pair.qPos}.`,
        `Either ${pair.pNeg} or ${pair.qPos}.`
      ],
      explanation: `Either the antecedent fails ("${pair.pPos}") or the consequent holds ("${pair.qNeg}").`
    })
  ];

  for (let i = 0; i < count; i++) {
    const pair = pairs[i % pairs.length];
    const m = modes[i % modes.length](pair);
    const diff = difficulties[Math.floor((i / count) * difficulties.length)];
    results.push({
      id: `${prefix}-${String(i + 1).padStart(3, "0")}`,
      topic: `${pair.topic} • Disjunction ↔ Conditional`,
      difficulty: diff,
      passage: m.passage,
      question: "Which statement is logically equivalent to the statement above?",
      options: [m.correct, ...m.distractors],
      correctIndex: 0,
      explanation: m.explanation
    });
  }
  return results;
}

function buildCondConjQuestions(pairs, prefix, count) {
  const results = [];
  const difficulties = ["Easy", "Medium", "Hard", "Expert"];

  const modes = [
    (pair) => ({
      passage: `If ${pair.pPos}, then ${pair.qPos}.`,
      correct: `It is not the case that both ${pair.pPos} and ${pair.qNeg}.`,
      distractors: [
        `It is not the case that both ${pair.pPos} and ${pair.qPos}.`,
        `It is not the case that both ${pair.pNeg} and ${pair.qPos}.`,
        `Both ${pair.pPos} and ${pair.qPos}.`
      ],
      explanation: `"If A, then B" rules out the single counterexample where A happens without B: "It is not the case that both ${pair.pPos} and ${pair.qNeg}."`
    }),
    (pair) => ({
      passage: `If ${pair.pPos}, then ${pair.qNeg}.`,
      correct: `It is not the case that both ${pair.pPos} and ${pair.qPos}.`,
      distractors: [
        `It is not the case that both ${pair.pPos} and ${pair.qNeg}.`,
        `It is not the case that both ${pair.pNeg} and ${pair.qNeg}.`,
        `Both ${pair.pPos} and ${pair.qNeg}.`
      ],
      explanation: `Saying "If A, then not-B" means A and B cannot occur together: "It is not the case that both ${pair.pPos} and ${pair.qPos}."`
    }),
    (pair) => ({
      passage: `If ${pair.pNeg}, then ${pair.qPos}.`,
      correct: `It is not the case that both ${pair.pNeg} and ${pair.qNeg}.`,
      distractors: [
        `It is not the case that both ${pair.pNeg} and ${pair.qPos}.`,
        `It is not the case that both ${pair.pPos} and ${pair.qNeg}.`,
        `Both ${pair.pNeg} and ${pair.qPos}.`
      ],
      explanation: `To rewrite a conditional as a negated conjunction, keep the antecedent ("${pair.pNeg}") and negate the consequent ("${pair.qNeg}").`
    }),
    (pair) => ({
      passage: `If ${pair.pNeg}, then ${pair.qNeg}.`,
      correct: `It is not the case that both ${pair.pNeg} and ${pair.qPos}.`,
      distractors: [
        `It is not the case that both ${pair.pNeg} and ${pair.qNeg}.`,
        `It is not the case that both ${pair.pPos} and ${pair.qPos}.`,
        `Both ${pair.pNeg} and ${pair.qNeg}.`
      ],
      explanation: `It is impossible for the antecedent "${pair.pNeg}" to hold while the consequent fails ("${pair.qPos}").`
    }),
    (pair) => ({
      passage: `It is not the case that both ${pair.pPos} and ${pair.qNeg}.`,
      correct: `If ${pair.pPos}, then ${pair.qPos}.`,
      distractors: [
        `If ${pair.pPos}, then ${pair.qNeg}.`,
        `If ${pair.pNeg}, then ${pair.qPos}.`,
        `If ${pair.qPos}, then ${pair.pPos}.`
      ],
      explanation: `Since "${pair.pPos}" cannot occur alongside "${pair.qNeg}," whenever "${pair.pPos}" occurs, "${pair.qPos}" must be true.`
    }),
    (pair) => ({
      passage: `It is not the case that both ${pair.pPos} and ${pair.qPos}.`,
      correct: `If ${pair.pPos}, then ${pair.qNeg}.`,
      distractors: [
        `If ${pair.pPos}, then ${pair.qPos}.`,
        `If ${pair.pNeg}, then ${pair.qNeg}.`,
        `If ${pair.pNeg}, then ${pair.qPos}.`
      ],
      explanation: `Because both cannot be true simultaneously, if "${pair.pPos}" holds, then "${pair.qNeg}" must follow.`
    }),
    (pair) => ({
      passage: `Both ${pair.pPos} and ${pair.qPos}.`,
      correct: `It is not the case that if ${pair.pPos}, then ${pair.qNeg}.`,
      distractors: [
        `If ${pair.pPos}, then ${pair.qPos}.`,
        `It is not the case that if ${pair.pPos}, then ${pair.qPos}.`,
        `If ${pair.pNeg}, then ${pair.qNeg}.`
      ],
      explanation: `An unnegated conjunction "A and B" is equivalent to denying the conditional "If A, then not-B"—because "A and B" is the exact counterexample that falsifies "If A, then not-B."`
    }),
    (pair) => ({
      passage: `${capFirst(pair.pPos)}, and ${pair.qNeg}.`,
      correct: `It is not the case that if ${pair.pPos}, then ${pair.qPos}.`,
      distractors: [
        `If ${pair.pPos}, then ${pair.qNeg}.`,
        `It is not the case that if ${pair.pPos}, then ${pair.qNeg}.`,
        `If ${pair.pNeg}, then ${pair.qPos}.`
      ],
      explanation: `Asserting "A and not-B" states the counterexample that refutes "If A, then B"—so it is equivalent to "It is not the case that if ${pair.pPos}, then ${pair.qPos}."`
    })
  ];

  for (let i = 0; i < count; i++) {
    const pair = pairs[i % pairs.length];
    const m = modes[i % modes.length](pair);
    const diff = difficulties[Math.floor((i / count) * difficulties.length)];
    results.push({
      id: `${prefix}-${String(i + 1).padStart(3, "0")}`,
      topic: `${pair.topic} • Conditional ↔ Conjunction`,
      difficulty: diff,
      passage: m.passage,
      question: "Which statement is logically equivalent to the statement above?",
      options: [m.correct, ...m.distractors],
      correctIndex: 0,
      explanation: m.explanation
    });
  }
  return results;
}

const SUFFICIENT_NECESSARY_QUESTIONS = buildSufficientNecessaryQuestions(PROPOSITION_PAIRS_BANK2_TO_5, "SN", 120);
const CONTRAPOSITIVE_QUESTIONS = buildContrapositiveQuestions(PROPOSITION_PAIRS_BANK2_TO_5, "CP", 120);
const CONJ_DISJ_QUESTIONS = buildConjDisjQuestions(PROPOSITION_PAIRS_BANK2_TO_5, "CD", 120);
const DISJ_COND_QUESTIONS = buildDisjCondQuestions(PROPOSITION_PAIRS_BANK2_TO_5, "DC", 120);
const COND_CONJ_QUESTIONS = buildCondConjQuestions(PROPOSITION_PAIRS_BANK2_TO_5, "CC", 120);

function extractSubjectDomain(topic) {
  if (!topic || !topic.includes("•")) return topic;
  const parts = topic.split("•").map(part => part.trim());
  if (parts[0] === "Analytic vs. Synthetic" || parts[0] === "Argument Conclusions") {
    return parts[1] || parts[0];
  }
  return parts[0];
}

function buildGrandMixedBank() {
  const freshSuffNec = buildSufficientNecessaryQuestions(PROPOSITION_PAIRS_BANK6_EXCLUSIVE, "GM-SN", 40);
  const freshAnalyticSynth = BANK8_EXCLUSIVE_ANALYTIC_SYNTHETIC;
  const freshContra = buildContrapositiveQuestions(PROPOSITION_PAIRS_BANK6_EXCLUSIVE, "GM-CP", 50);
  const freshConjDisj = buildConjDisjQuestions(PROPOSITION_PAIRS_BANK6_EXCLUSIVE, "GM-CD", 50);
  const freshDisjCond = buildDisjCondQuestions(PROPOSITION_PAIRS_BANK6_EXCLUSIVE, "GM-DC", 50);
  const freshCondConj = buildCondConjQuestions(PROPOSITION_PAIRS_BANK6_EXCLUSIVE, "GM-CC", 50);
  const freshConclusions = BANK6_EXCLUSIVE_CONCLUSIONS;

  const buckets = [
    freshSuffNec,
    freshAnalyticSynth,
    freshContra,
    freshConjDisj,
    freshDisjCond,
    freshCondConj,
    freshConclusions
  ];
  const combined = [];
  let index = 0;
  while (combined.length < 300) {
    let addedInPass = false;
    for (const bucket of buckets) {
      if (index < bucket.length) {
        const item = { ...bucket[index] };
        item.id = `GM-${String(combined.length + 1).padStart(3, "0")}`;
        item.topic = extractSubjectDomain(item.topic);
        combined.push(item);
        addedInPass = true;
      }
    }
    if (!addedInPass) break;
    index++;
  }
  return combined;
}

const GRAND_MIXED_QUESTIONS = buildGrandMixedBank();

/**
 * ============================================================================
 * INFORMAL FALLACIES BANK (120 QUESTIONS ACROSS ALL 16 FALLACIES)
 * ============================================================================
 */
const FALLACY_TEMPLATES = [
  {
    name: "Genetic fallacy",
    topic: "Origin & Truth",
    distractors: ["Ad hominem", "Argument from irrelevant authority", "Begging the question"],
    examples: [
      {
        passage: "You can ignore that proposal for bike lanes because it was originally dreamed up by a lobbyist back in the 1990s.",
        explanation: "Dismissing an idea purely because of its origin or history rather than evaluating its current merits commits the genetic fallacy."
      },
      {
        passage: "The belief in universal human rights is invalid since it first gained popularity in eighteenth-century European salons.",
        explanation: "Judging the truth or validity of a belief solely by its historical or cultural origin is the genetic fallacy."
      },
      {
        passage: "That nutrition study must be wrong—it started as a blog post on a wellness website.",
        explanation: "Rejecting a claim strictly on the basis of where it came from rather than inspecting its evidence is the genetic fallacy."
      },
      {
        passage: "We shouldn't trust the new traffic algorithm because it was adapted from old military software.",
        explanation: "Assuming an idea is flawed simply because of its earlier source commits the genetic fallacy."
      },
      {
        passage: "Of course that recipe is superior; it originated in a royal palace kitchen centuries ago.",
        explanation: "The genetic fallacy can also be positive—assuming something is true or better solely because of its prestigious origin."
      },
      {
        passage: "I refuse to accept the metric system because it was invented during a turbulent political revolution.",
        explanation: "Evaluating a system based on the circumstances of its birth rather than its practical merits is the genetic fallacy."
      },
      {
        passage: "That scientific term is meaningless because it was coined by an alchemist who believed in turning lead into gold.",
        explanation: "A concept's historical origin does not determine whether the modern claim or term is valid."
      },
      {
        passage: "This charity's clean-water project shouldn't be supported because the founder's grandfather made his fortune in coal.",
        explanation: "Judging the current project by the origin of its founder's family wealth commits the genetic fallacy."
      }
    ]
  },
  {
    name: "Ad hominem",
    topic: "Personal Attacks",
    distractors: ["Straw man", "Genetic fallacy", "Ad populum"],
    examples: [
      {
        passage: "Don't listen to Senator Patel's argument for cutting corporate taxes—he's been divorced twice and has terrible taste in suits.",
        explanation: "Attacking the arguer's personal life and appearance instead of addressing the tax argument is an ad hominem fallacy."
      },
      {
        passage: "Dr. Lin insists smoking causes lung disease, yet she smokes a pack a day herself. Therefore, her claim is false.",
        explanation: "This is ad hominem tu quoque (appealing to hypocrisy): a speaker's personal inconsistency does not disprove the truth of their claim."
      },
      {
        passage: "Of course Maya defends raising the minimum wage; she works part-time in a café, so she's biased.",
        explanation: "Dismissing an argument solely by pointing to the speaker's personal self-interest or circumstance is circumstantial ad hominem."
      },
      {
        passage: "You're only a first-year university student, so your critique of the city's zoning law can't be right.",
        explanation: "Rejecting an argument based on the speaker's age or status rather than the quality of the reasoning is an ad hominem attack."
      },
      {
        passage: "How can we trust Jordan's math proof when he's always rude to his colleagues?",
        explanation: "Someone's personality or manners have no bearing on the validity of a mathematical proof (ad hominem)."
      },
      {
        passage: "Liam argues that we should drive less to cut emissions, but he flew to Bali last summer, so we should ignore him.",
        explanation: "Calling out hypocrisy does not refute the underlying environmental argument (ad hominem tu quoque)."
      },
      {
        passage: "Chloe's economic forecast is obviously worthless because she's an arrogant elitist.",
        explanation: "Using insults instead of counter-evidence to dismiss a forecast is an abusive ad hominem."
      },
      {
        passage: "We can throw out Officer Grant's traffic safety report because he got a speeding ticket three years ago.",
        explanation: "Pointing to a personal failing does not invalidate the data in the report (ad hominem)."
      }
    ]
  },
  {
    name: "Hasty generalisation",
    topic: "Insufficient Sample",
    distractors: ["False dichotomy", "Post hoc ergo propter hoc", "Slippery slope"],
    examples: [
      {
        passage: "I met two rude tourists from that country yesterday, so everyone from there must be unfriendly.",
        explanation: "Drawing a sweeping conclusion about an entire nation from just two encounters is a hasty generalisation."
      },
      {
        passage: "My cousin ate a raw-food diet for a week and felt great; clearly, raw food cures every chronic illness.",
        explanation: "Generalising from a single short-term anecdote to a universal medical claim commits a hasty generalisation."
      },
      {
        passage: "The first three pages of this textbook had typos. This entire publisher is incompetent.",
        explanation: "Judging an entire publishing house from three pages is jumping to a conclusion on insufficient evidence."
      },
      {
        passage: "Both rainy weekends this month saw slow sales at our bakery, so rain always ruins retail businesses.",
        explanation: "A sample of two weekends is far too small to justify a universal rule about all retail businesses."
      },
      {
        passage: "I tried one electric scooter and the battery died quickly. Electric vehicles are completely unreliable.",
        explanation: "Inferring that all electric vehicles are unreliable from a single scooter is a hasty generalisation."
      },
      {
        passage: "After interviewing three friends who dislike classical music, Leo concluded that nobody under 30 listens to Mozart.",
        explanation: "Three friends form a tiny, unrepresentative sample for a claim about an entire generation."
      },
      {
        passage: "My uncle smoked for fifty years and never got cancer, so smoking doesn't really harm people's health.",
        explanation: "Using a single outlier anecdote to dismiss a population-wide conclusion is a hasty generalisation."
      },
      {
        passage: "Our new intern missed one deadline this morning, proving that young workers have no work ethic.",
        explanation: "Generalising about an entire age group from one person's single mistake commits a hasty generalisation."
      }
    ]
  },
  {
    name: "Argument from irrelevant authority",
    topic: "Misplaced Expertise",
    distractors: ["Ad populum", "Genetic fallacy", "Argument from ignorance"],
    examples: [
      {
        passage: "You should buy this cryptocurrency because a famous pop singer endorsed it on stage last night.",
        explanation: "A pop singer's fame does not make them an authority on financial markets or cryptocurrency."
      },
      {
        passage: "This herbal supplement must cure arthritis—my favorite Olympic sprinter swears by it.",
        explanation: "Athletic excellence is irrelevant to evaluating clinical efficacy in rheumatology."
      },
      {
        passage: "According to an acclaimed film director, quantum mechanics is fundamentally flawed.",
        explanation: "Expertise in cinema does not transfer to theoretical physics (irrelevant authority)."
      },
      {
        passage: "Climate change isn't a serious threat; after all, a retired television meteorologist wrote a blog post saying so.",
        explanation: "Appeal to an authority outside the relevant specialized field of climate science commits this fallacy."
      },
      {
        passage: "We should change the national tax code because an award-winning novelist recommended a flat tax in an interview.",
        explanation: "Literary talent does not confer expertise in macroeconomics or tax policy."
      },
      {
        passage: "My dentist told me that interest rates are guaranteed to drop next quarter, so I'm refinancing today.",
        explanation: "A dentist is an expert on oral health, not central bank monetary policy."
      },
      {
        passage: "This toothpaste is definitely the healthiest brand because an actor playing a doctor in a TV drama recommends it.",
        explanation: "A fictional doctor portrayed by an actor has no genuine medical authority."
      },
      {
        passage: "The Nobel Prize winner in literature says we should abolish vaccines, so they must be dangerous.",
        explanation: "Prestige in one domain (literature) is irrelevant when judging claims in another (immunology)."
      }
    ]
  },
  {
    name: "Argument from ignorance",
    topic: "Absence of Proof",
    distractors: ["Non sequitur", "False dichotomy", "Begging the question"],
    examples: [
      {
        passage: "Nobody has ever proven that ghosts don't exist, so they must be real.",
        explanation: "Claiming a proposition is true simply because it has not been proven false is an argument from ignorance."
      },
      {
        passage: "Scientists haven't found life on Europa yet; therefore, Europa is definitely lifeless.",
        explanation: "Absence of evidence is not conclusive evidence of absence—this is an argument from ignorance."
      },
      {
        passage: "There is no proof that my neighbor didn't steal my bicycle, so he must be the thief.",
        explanation: "Shifting the burden of proof so that lack of exculpatory evidence counts as guilt commits argument from ignorance."
      },
      {
        passage: "No one can disprove that a giant invisible teapot orbits Mars, which shows it is probably there.",
        explanation: "The inability to disprove an unfalsifiable claim does not make it true or probable."
      },
      {
        passage: "Since no customer has ever filed a formal complaint about the software, it must be completely bug-free.",
        explanation: "Assuming something is flawless merely because no counter-evidence has been reported commits argument from ignorance."
      },
      {
        passage: "Astronomers haven't conclusively explained every detail of dark matter yet, so dark matter cannot exist.",
        explanation: "Inferring non-existence from current gaps in knowledge is an argument from ignorance."
      },
      {
        passage: "You can't prove that telepathy is impossible, so I'm right to believe I can read minds.",
        explanation: "Using the lack of a disproof as positive support for a claim is an argument from ignorance."
      },
      {
        passage: "We found no fingerprints at the warehouse, which proves no one entered the building that night.",
        explanation: "Absence of fingerprints does not prove nobody entered (argument from ignorance)."
      }
    ]
  },
  {
    name: "Equivocation",
    topic: "Ambiguous Terms",
    distractors: ["The definist fallacy", "Straw man", "Non sequitur"],
    examples: [
      {
        passage: "A feather is light. What is light cannot be dark. Therefore, a feather cannot be dark.",
        explanation: "The word 'light' shifts meaning from 'low in weight' in premise 1 to 'not dark / bright' in premise 2 (equivocation)."
      },
      {
        passage: "All banks are beside rivers. I keep my savings in a bank. Therefore, my savings are beside a river.",
        explanation: "'Bank' changes meaning from a 'riverbank' to a 'financial institution' mid-argument."
      },
      {
        passage: "Every law requires a lawgiver. The law of gravity is a law. Therefore, gravity requires a lawgiver.",
        explanation: "'Law' shifts between a human legal statute and a descriptive scientific regularity."
      },
      {
        passage: "Only man is rational. No woman is a man. Therefore, no woman is rational.",
        explanation: "'Man' shifts from meaning 'humanity as a whole' to meaning 'adult male.'"
      },
      {
        passage: "I have the right to watch this movie, so it must be the right thing to do.",
        explanation: "'Right' shifts from a legal/moral entitlement to what is ethically advisable or correct."
      },
      {
        passage: "Nothing is better than eternal happiness. A cold sandwich is better than nothing. So a cold sandwich is better than eternal happiness.",
        explanation: "'Nothing' is used as a quantifier ('not anything') in premise 1 and as a noun phrase ('zero food') in premise 2."
      },
      {
        passage: "Fine for parking here? Well, it's fine if you don't mind paying a fine.",
        explanation: "'Fine' shifts between 'acceptable' and 'monetary penalty' (equivocation)."
      },
      {
        passage: "The sign says 'No dogs allowed,' and hot dogs are dogs, so you can't eat lunch in the park.",
        explanation: "Shifting the meaning of 'dog' from a canine animal to a sausage is equivocation."
      }
    ]
  },
  {
    name: "Appeal to adverse consequences",
    topic: "Wishful / Fearful Thinking",
    distractors: ["Slippery slope", "Ad populum", "Argument from ignorance"],
    examples: [
      {
        passage: "The asteroid can't be on a collision course with Earth—if it were, our whole civilisation would be destroyed!",
        explanation: "Concluding a claim is false simply because its truth would have catastrophic consequences is an appeal to adverse consequences."
      },
      {
        passage: "We must believe that the defendant is innocent, because convicting him would ruin his family's reputation.",
        explanation: "Whether someone is guilty or innocent is independent of the unwelcome social consequences of a conviction."
      },
      {
        passage: "Global sea levels cannot possibly be rising that fast; coastal cities would lose billions in property value.",
        explanation: "Rejecting a factual scientific finding because the outcome is undesirable commits the appeal to adverse consequences."
      },
      {
        passage: "Our star striker can't have torn his ACL—if he has, we'll definitely miss the finals.",
        explanation: "The severity of the consequence does not alter whether the medical injury occurred."
      },
      {
        passage: "There must be a life after death, because otherwise life would feel utterly meaningless.",
        explanation: "Inferring the truth of a metaphysical claim from how unpleasant its falsity would feel is an appeal to adverse consequences."
      },
      {
        passage: "The company's audit report can't be accurate; admitting those losses would crash our share price.",
        explanation: "An undesirable financial consequence does not make an accounting report false."
      },
      {
        passage: "Evolution by natural selection must be false, because if humans evolved from earlier apes, people might behave less morally.",
        explanation: "Pointing to feared moral consequences does not refute a biological theory."
      }
    ]
  },
  {
    name: "False dichotomy",
    topic: "Artificial Either/Or",
    distractors: ["Slippery slope", "Straw man", "Hasty generalisation"],
    examples: [
      {
        passage: "Either we ban all private cars immediately, or our cities will choke to death on smog.",
        explanation: "Presenting only two extreme options while ignoring middle grounds (like electric vehicles, congestion pricing, or transit) is a false dichotomy."
      },
      {
        passage: "You're either with our committee's proposal 100%, or you want the whole school to fail.",
        explanation: "This unfairly excludes constructive alternatives or partial agreement (false dichotomy)."
      },
      {
        passage: "We can either cut the defense budget in half or abandon public healthcare altogether.",
        explanation: "Ignoring other budget options, tax revenues, or modest adjustments creates a false either/or choice."
      },
      {
        passage: "If you don't buy a university degree, you'll spend your entire life flipping burgers.",
        explanation: "Overlooking trades, apprenticeships, entrepreneurship, and other career paths is a false dichotomy."
      },
      {
        passage: "Either we give the police unlimited surveillance powers, or crime will spiral completely out of control.",
        explanation: "This ignores balanced oversight, targeted warrants, and community policing (false dichotomy)."
      },
      {
        passage: "Either you love every minute of remote work, or you hate modern technology.",
        explanation: "Ignoring hybrid preferences or nuanced views forces an artificial binary choice."
      },
      {
        passage: "Either we shut down all factories tomorrow, or we accept irreversible ecological collapse.",
        explanation: "Ignoring clean-energy transitions, efficiency standards, and gradual regulation is a false dichotomy."
      }
    ]
  },
  {
    name: "Begging the question",
    topic: "Circular Reasoning",
    distractors: ["Equivocation", "Non sequitur", "The definist fallacy"],
    examples: [
      {
        passage: "The mayor is an honest politician because she always tells the truth.",
        explanation: "'Always tells the truth' merely restates 'is an honest politician' without offering independent evidence (begging the question)."
      },
      {
        passage: "Free will must exist because people have the capacity to make unconstrained choices.",
        explanation: "The premise presupposes the very thing being proved (circular reasoning / begging the question)."
      },
      {
        passage: "This book is completely reliable because it states on page one that every claim inside it is true.",
        explanation: "Assuming a source's truthfulness in order to prove its truthfulness is a classic circle."
      },
      {
        passage: "Unjustified censorship is wrong because it is never right to suppress speech without good reason.",
        explanation: "The premise and conclusion say the exact same thing in slightly different words."
      },
      {
        passage: "Liam is the most talented painter in the class because his artwork is better than everyone else's.",
        explanation: "'His artwork is better than everyone else's' is just a paraphrase of being the most talented painter."
      },
      {
        passage: "The law is fair and just because it was enacted by a fair and just legislature.",
        explanation: "Using the conclusion's evaluative label ('fair and just') as the premise begs the question."
      },
      {
        passage: "We know ghosts are frightening because they scare people whenever they appear.",
        explanation: "'Scare people' restates 'frightening' without giving independent support."
      }
    ]
  },
  {
    name: "Ad populum",
    topic: "Appeal to Popularity",
    distractors: ["Argument from irrelevant authority", "Hasty generalisation", "Genetic fallacy"],
    examples: [
      {
        passage: "Millions of people believe that astrology accurately predicts personality, so there must be something to it.",
        explanation: "The popularity of a belief does not establish its truth (ad populum)."
      },
      {
        passage: "This smartphone must be the best on the market because it's the top-selling model worldwide.",
        explanation: "High sales reflect marketing, price, or popularity—not necessarily superior quality."
      },
      {
        passage: "Everyone in my neighborhood is renovating their kitchen this year, so it's obviously the smartest investment.",
        explanation: "Following the crowd does not prove a financial decision is sound (ad populum)."
      },
      {
        passage: "Over 80% of online voters supported the petition, which proves the policy is economically sound.",
        explanation: "Majority opinion does not automatically guarantee economic validity."
      },
      {
        passage: "You should try this fad diet—every influencer on social media is doing it right now.",
        explanation: "Appealing to bandwagon popularity rather than nutritional evidence commits ad populum."
      },
      {
        passage: "Most people in the fifteenth century thought the Sun orbited the Earth, so they must have been right.",
        explanation: "Widespread consensus in a population does not make a false claim true."
      },
      {
        passage: "This movie won the audience poll on opening night; therefore, it's objectively the greatest film of the decade.",
        explanation: "Equating crowd enthusiasm with objective quality is an appeal to popularity (ad populum)."
      }
    ]
  },
  {
    name: "Straw man",
    topic: "Misrepresentation",
    distractors: ["Ad hominem", "False dichotomy", "Equivocation"],
    examples: [
      {
        passage: "Alex suggested expanding the public park by two blocks. Apparently, Alex wants to bulldoze every apartment building in town.",
        explanation: "Exaggerating a modest proposal into an extreme position in order to knock it down easily is a straw man."
      },
      {
        passage: "When Priya argued for slightly tighter gun licensing checks, her opponent replied, 'Why do you want to leave citizens completely defenseless?'",
        explanation: "Distorting a moderate licensing proposal into leaving people 'defenseless' commits the straw man fallacy."
      },
      {
        passage: "Our coach recommended reducing sugary drinks at team practice. I can't believe he expects us to starve ourselves!",
        explanation: "Misrepresenting a drink suggestion as 'starving' the team creates a straw man."
      },
      {
        passage: "Professor Hayes noted that standardised tests have some limitations. Critics promptly accused her of opposing all academic standards.",
        explanation: "Equating criticism of one test format with rejecting all standards is a straw man."
      },
      {
        passage: "Noah thinks we should delay the highway expansion for an environmental review, which just shows he wants us stuck in traffic forever.",
        explanation: "Distorting a request for a review into wanting permanent gridlock is a straw man."
      },
      {
        passage: "After Elena proposed a modest carbon tax, her rival declared, 'Elena wants to shut down the entire economy tomorrow!'",
        explanation: "Attacking an absurdly exaggerated caricature of the opponent's policy is a straw man."
      },
      {
        passage: "Sam said he prefers dogs over cats, so clearly he hates all animals that aren't dogs.",
        explanation: "Misrepresenting a mild preference as hatred of all other animals commits the straw man fallacy."
      }
    ]
  },
  {
    name: "The definist fallacy",
    topic: "Loaded / Persuasive Definitions",
    distractors: ["Equivocation", "Begging the question", "Straw man"],
    examples: [
      {
        passage: "By definition, 'true freedom' means obeying every law of the state, so citizens are freest when the government regulates everything.",
        explanation: "Redefining a value-laden term ('freedom') to force a controversial conclusion wins the debate by stipulation rather than argument (the definist fallacy)."
      },
      {
        passage: "Anyone who disagrees with our curriculum is an 'anti-education extremist,' so we shouldn't allow debate on the proposal.",
        explanation: "Defining opponents out of reasonable discourse using a loaded, question-begging label is the definist fallacy."
      },
      {
        passage: "A 'real scientist' never questions the consensus; therefore, every researcher who publishes an anomalous result isn't a real scientist.",
        explanation: "Artificially narrowing the definition of 'scientist' to exclude inconvenient cases commits the definist fallacy."
      },
      {
        passage: "Taxes are simply 'legalised theft,' and theft is always immoral, so all taxation is immoral.",
        explanation: "Smuggling a moral condemnation directly into a persuasive redefinition of 'taxation' is the definist fallacy."
      },
      {
        passage: "Since 'progress' simply means adopting newer technology, any town that keeps its historic buildings is against progress.",
        explanation: "Restricting the meaning of 'progress' to one favored dimension unfairly loads the conclusion."
      },
      {
        passage: "A 'genuine artwork' must be painted with oil on canvas; hence digital illustrations aren't art at all.",
        explanation: "Stipulating a narrow, self-serving definition to dismiss an entire medium is the definist fallacy."
      },
      {
        passage: "We define 'healthy food' as anything grown without synthetic sprays, which proves organic cookies are healthier than conventional broccoli.",
        explanation: "An overly narrow stipulative definition forces an absurd comparative conclusion (the definist fallacy)."
      }
    ]
  },
  {
    name: "Post hoc ergo propter hoc",
    topic: "Sequence ≠ Cause",
    distractors: ["Confusion of correlation and causation", "Hasty generalisation", "Slippery slope"],
    examples: [
      {
        passage: "I wore my lucky blue socks today and our team won the championship, so the socks caused the victory.",
        explanation: "Because event B followed event A in time does not mean A caused B (post hoc ergo propter hoc)."
      },
      {
        passage: "A black cat crossed the street right before my tire punctured; clearly, the cat ruined my car.",
        explanation: "Inferring causation purely from chronological order is the post hoc fallacy."
      },
      {
        passage: "The mayor took office in January and by February a freak blizzard shut down the city. Her policies caused the storm.",
        explanation: "Temporal sequence alone cannot establish a causal link between a political term and weather."
      },
      {
        passage: "Two minutes after I sneezed, the power went out in our entire building. My sneeze must have tripped the grid.",
        explanation: "Event A preceding event B does not prove A caused B (post hoc ergo propter hoc)."
      },
      {
        passage: "Ever since the new library opened last autumn, local bird populations declined. Therefore, building the library drove the birds away.",
        explanation: "Assuming the earlier event caused the later one without ruling out other factors is a post hoc error."
      },
      {
        passage: "I drank chamomile tea right before my fever broke naturally, which proves chamomile tea cured my flu.",
        explanation: "Recovery happening after taking a remedy does not by itself prove the remedy caused recovery."
      },
      {
        passage: "The rooster crowed and then the sun rose; obviously, the rooster's crow pulls the sun into the sky.",
        explanation: "The classic textbook example of post hoc ergo propter hoc: sequence mistaken for causation."
      }
    ]
  },
  {
    name: "Non sequitur",
    topic: "Disconnected Conclusion",
    distractors: ["Equivocation", "Begging the question", "Ad hominem"],
    examples: [
      {
        passage: "My neighbor loves classical piano music. Therefore, she will make an excellent city treasurer.",
        explanation: "The conclusion simply does not follow from the premise—musical taste has no logical link to financial governance (non sequitur)."
      },
      {
        passage: "Today is Thursday, so the stock market is guaranteed to climb by 5%.",
        explanation: "The day of the week provides no logical support for a specific market surge (non sequitur)."
      },
      {
        passage: "The café painted its front door bright yellow last week; clearly, their espresso beans are ethically sourced.",
        explanation: "Paint color has zero logical connection to coffee supply-chain ethics (non sequitur)."
      },
      {
        passage: "Sarah owns three dogs, which proves she passed her chemistry exam with top marks.",
        explanation: "Dog ownership does not logically entail exam performance."
      },
      {
        passage: "Mount Kilimanjaro is in Tanzania, so we should order pizza for dinner tonight.",
        explanation: "A classic non sequitur: the premise is completely irrelevant to the conclusion."
      },
      {
        passage: "This laptop has a sleek silver casing; therefore, its battery lasts 24 hours.",
        explanation: "External casing color does not logically imply battery life."
      },
      {
        passage: "Over a million people visit Paris each year. Consequently, I need to buy new running shoes.",
        explanation: "The premise about tourism bears no logical relation to buying shoes (non sequitur)."
      }
    ]
  },
  {
    name: "Slippery slope",
    topic: "Unwarranted Chain Reaction",
    distractors: ["False dichotomy", "Appeal to adverse consequences", "Post hoc ergo propter hoc"],
    examples: [
      {
        passage: "If we allow students to retake one quiz, soon they'll demand to retake every exam, grades will become meaningless, and the entire education system will collapse.",
        explanation: "Predicting a dramatic chain reaction of escalating disasters from one small step without showing each step is likely is a slippery slope fallacy."
      },
      {
        passage: "If the city bans plastic straws, next they'll ban coffee cups, then plates, and eventually we won't be allowed to eat in restaurants at all.",
        explanation: "Assuming one minor policy inevitably cascades into extreme bans without justification commits the slippery slope fallacy."
      },
      {
        passage: "If you let your puppy sleep on the sofa tonight, tomorrow he'll take over your bed, and by next month he'll be running the whole house.",
        explanation: "Jumping from a single minor concession to an extreme final outcome without evidence of inevitability is a slippery slope."
      },
      {
        passage: "If we permit a single new coffee shop in this historic district, towering skyscrapers will soon replace every park.",
        explanation: "Failing to justify why one small change would inevitably trigger massive overdevelopment is a slippery slope fallacy."
      },
      {
        passage: "If I skip my morning jog today, I'll stop exercising completely, lose all my fitness, and end up in hospital.",
        explanation: "Catastrophising one skipped workout into an inevitable medical collapse commits the slippery slope fallacy."
      },
      {
        passage: "If Congress raises the minimum wage by $1, businesses will automate overnight, unemployment will hit 50%, and society will crumble.",
        explanation: "Asserting an extreme domino effect without supporting evidence for each link is a slippery slope."
      },
      {
        passage: "If we let librarians remove one outdated pamphlet, soon every classic novel will be banned and free thought will vanish.",
        explanation: "Equating routine curation with the total collapse of free expression is a slippery slope."
      }
    ]
  },
  {
    name: "Confusion of correlation and causation",
    topic: "Confounding Variables",
    distractors: ["Post hoc ergo propter hoc", "Hasty generalisation", "Non sequitur"],
    examples: [
      {
        passage: "Cities with more ice cream sales also have higher rates of drowning; therefore, eating ice cream causes drowning.",
        explanation: "Both ice cream sales and drowning rise in summer heat—a third confounding variable (hot weather) drives both."
      },
      {
        passage: "Students who own expensive laptops tend to earn higher grades, so buying a pricier laptop directly boosts intelligence.",
        explanation: "Household income and educational resources correlate with both laptop cost and grades, confounding simple causation."
      },
      {
        passage: "Towns with more firefighters stationed downtown suffer greater fire damage; clearly, firefighters cause fire damage.",
        explanation: "Reverse causation / confounding: larger fires attract more firefighters, not the other way around."
      },
      {
        passage: "People who carry umbrellas are statistically more likely to slip on the pavement, so umbrellas must make shoes slippery.",
        explanation: "Rainy weather is the common cause behind both carrying umbrellas and slippery pavements."
      },
      {
        passage: "Regions with more storks nesting on chimneys record higher birth rates, proving storks deliver babies.",
        explanation: "Larger rural areas and populations correlate with both nesting storks and total births—correlation does not imply causation."
      },
      {
        passage: "Patients who visit the hospital frequently have higher mortality rates than people who rarely go, so hospitals must cause illness.",
        explanation: "People who are already seriously ill visit hospitals more often (reverse causation / confounding)."
      },
      {
        passage: "As shoe size increases in elementary school children, reading comprehension improves; therefore, bigger feet cause better reading.",
        explanation: "Age is the lurking third variable driving both physical growth and reading ability."
      }
    ]
  }
];

function buildFallaciesQuestions(count) {
  const results = [];
  const difficulties = ["Easy", "Medium", "Hard", "Expert"];
  let qIndex = 0;

  for (let pass = 0; pass < 8; pass++) {
    for (const f of FALLACY_TEMPLATES) {
      if (qIndex >= count) break;
      const ex = f.examples[pass % f.examples.length];
      const diff = difficulties[Math.floor((qIndex / count) * difficulties.length)];
      results.push({
        id: `FL-${String(qIndex + 1).padStart(3, "0")}`,
        topic: `${f.topic} • Informal Fallacies`,
        difficulty: diff,
        passage: ex.passage,
        question: "Which informal fallacy is most clearly illustrated in the passage above?",
        options: [f.name, ...f.distractors],
        correctIndex: 0,
        explanation: ex.explanation
      });
      qIndex++;
    }
    if (qIndex >= count) break;
  }
  return results;
}

const FALLACIES_QUESTIONS = buildFallaciesQuestions(120);

const QUESTION_BANKS = {
  "identifying-conclusions": {
    id: "identifying-conclusions",
    badge: "Bank 1 • Argument Structure",
    title: "Identifying Argument Conclusions",
    shortTitle: "Argument Conclusions",
    rulePreview: "Main Conclusion vs. Premises & Sub-Conclusions",
    description: "Distinguish the main conclusion from supporting premises, intermediate sub-conclusions, counter-argument concessions, and background context.",
    promptInstruction: "Which one of the following most accurately expresses the main conclusion of the argument?",
    questions: CONCLUSIONS_QUESTIONS
  },
  "sufficient-necessary": {
    id: "sufficient-necessary",
    badge: "Bank 2 • Conditional Roles",
    title: "Sufficient & Necessary Conditions",
    shortTitle: "Sufficient & Necessary",
    rulePreview: "If Sufficient, then Necessary  |  Only If / Unless / Requires",
    description: "Identify the sufficient or necessary condition across 'If... then...', 'Only if', 'Unless', 'Requires', 'Whenever', 'Provided that', and negative statements.",
    promptInstruction: "Which one of the following accurately identifies the requested condition?",
    questions: SUFFICIENT_NECESSARY_QUESTIONS
  },
  "analytic-synthetic": {
    id: "analytic-synthetic",
    badge: "Bank 3 • Epistemology & Meaning",
    title: "Analytic vs. Synthetic Statements",
    shortTitle: "Analytic vs. Synthetic",
    rulePreview: "Analytic (True by Meaning & Logic)  vs.  Synthetic (True by Empirical Fact)",
    description: "Classify statements simply as Analytic or Synthetic, with detailed explanations after every answer.",
    promptInstruction: "Is the statement above analytic or synthetic?",
    questions: ANALYTIC_SYNTHETIC_QUESTIONS
  },
  "identifying-contrapositive": {
    id: "identifying-contrapositive",
    badge: "Bank 4 • Conditional Equivalence",
    title: "Identifying the Contrapositive",
    shortTitle: "Contrapositives",
    rulePreview: "If A then B  ⇔  If not B then not A",
    description: "Convert everyday English conditionals into their logically equivalent contrapositives across all four positive and negative combinations.",
    promptInstruction: "Which one of the following statements is the logically equivalent contrapositive of the statement above?",
    questions: CONTRAPOSITIVE_QUESTIONS
  },
  "conjunction-disjunction": {
    id: "conjunction-disjunction",
    badge: "Bank 5 • De Morgan's Laws",
    title: "Conjunction ↔ Disjunction",
    shortTitle: "Conjunction ↔ Disjunction",
    rulePreview: "A & B ⇔ not (not A or not B)  |  not (A & B) ⇔ not A or not B",
    description: "Convert both ways between natural-English conjunctions and disjunctions across all positive, negative, and negated-compound varieties.",
    promptInstruction: "Which statement is logically equivalent to the statement above?",
    questions: CONJ_DISJ_QUESTIONS
  },
  "disjunction-conditional": {
    id: "disjunction-conditional",
    badge: "Bank 6 • Material Implication",
    title: "Disjunction ↔ Conditional",
    shortTitle: "Disjunction ↔ Conditional",
    rulePreview: "Either A or B  ⇔  If not A, then B",
    description: "Convert both ways between everyday English disjunctions ('Either... or...') and conditionals ('If..., then...') across every positive and negative combination.",
    promptInstruction: "Which statement is logically equivalent to the statement above?",
    questions: DISJ_COND_QUESTIONS
  },
  "conditional-conjunction": {
    id: "conditional-conjunction",
    badge: "Bank 7 • Conditional / Conjunction",
    title: "Conditional ↔ Conjunction",
    shortTitle: "Conditional ↔ Conjunction",
    rulePreview: "If A then B  ⇔  It is not the case that both A and not B",
    description: "Convert both ways between natural-English conditionals and conjunctions, covering negated conjunctions, unnegated conjunctions, and all polarity combinations.",
    promptInstruction: "Which statement is logically equivalent to the statement above?",
    questions: COND_CONJ_QUESTIONS
  },
  "identifying-fallacies": {
    id: "identifying-fallacies",
    badge: "Bank 8 • Informal Fallacies",
    title: "Identifying Informal Fallacies",
    shortTitle: "Informal Fallacies",
    rulePreview: "16 Classic Fallacies • Ad Hominem, Straw Man, Slippery Slope & More",
    description: "Identify all 16 core informal fallacies in everyday arguments, including genetic fallacy, equivocation, definist fallacy, post hoc, and correlation vs. causation.",
    promptInstruction: "Which informal fallacy is most clearly illustrated in the passage above?",
    questions: FALLACIES_QUESTIONS
  },
  "grand-mixed-mastery": {
    id: "grand-mixed-mastery",
    badge: "Bank 9 • 300 Fresh Mixed Questions",
    title: "Grand Master Mode",
    shortTitle: "Grand Mixed Challenge",
    rulePreview: "All Question Types • 100% Fresh Stimuli",
    description: "Are you a true Critical Reasoning Grand Master?",
    promptInstruction: "Select the single best answer based on the logical rule or question asked.",
    questions: GRAND_MIXED_QUESTIONS
  }
};

const BANK_ORDER = [
  "identifying-conclusions",
  "sufficient-necessary",
  "analytic-synthetic",
  "identifying-contrapositive",
  "conjunction-disjunction",
  "disjunction-conditional",
  "conditional-conjunction",
  "identifying-fallacies",
  "grand-mixed-mastery"
];

