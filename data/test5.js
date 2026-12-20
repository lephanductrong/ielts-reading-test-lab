window.IELTS_TESTS = window.IELTS_TESTS || [];

window.IELTS_TESTS.push({
  id: 'test-5',
  number: 5,
  title: 'IELTS Reading Test 5',
  source: 'IELTS Reading (Academic) Actual Tests (June–September 2021)',
  durationMinutes: 60,
  totalQuestions: 40,
  sections: [
    {
      id: 't5-s1',
      number: 1,
      title: 'Keep a Watchful Eye on the Bridges',
      subtitle: 'Microwave sensors and pattern-recognition algorithms could monitor the structural health of bridges continuously.',
      questionRange: '1–13',
      recommendedMinutes: 20,
      paragraphs: [
        {
          label: 'A',
          text: 'Most road and rail bridges are only inspected visually, if at all. Every few months, engineers have to clamber over the structure in an attempt to find problems before the bridge shows obvious signs of damage. Technologies developed at Los Alamos National Laboratory, New Mexico, and Texas A&M University may replace these surveys with microwave sensors that constantly monitor the condition of bridges.'
        },
        {
          label: 'B',
          text: '“The device uses microwaves to measure the distance between the sensor and the bridge, much like radar does,” says Albert Migliori, a Los Alamos physicist. “Any load on the bridge – such as traffic – induces displacements, which change that distance as the bridge moves up and down.” By monitoring these movements over several minutes, the researchers can find out how the bridge resonates. Changes in its behaviour can give an early warning of damage.'
        },
        {
          label: 'C',
          text: 'The Interstate 40 bridge over the Rio Grande river in Albuquerque provided the researchers with a rare opportunity to test their ideas. Chuck Farrar, an engineer at Los Alamos, explains: “The New Mexico authorities decided to raze this bridge and replace it. We were able to mount instruments on it, test it under various load conditions and even inflict damage just before it was demolished.” In the 1960s and 1970s, 2,500 similar bridges were built in the US. They have two steel girders supporting the load in each section. Highway experts know that this design is “fracture critical” because a failure in either girder would cause the bridge to fail.'
        },
        {
          label: 'D',
          text: 'After setting up the microwave dish on the ground below the bridge, the Los Alamos team installed conventional accelerometers at several points along the span to measure its motion. They then tested the bridge while traffic roared across it and while subjecting it to pounding from a “shaker”, which delivered precise punches to a specific point on the road.'
        },
        {
          label: 'E',
          text: '“We then created damage that we hoped would simulate fatigue cracks that can occur in steel girders,” says Farrar. They first cut a slot about 60 centimetres long in the middle of one girder. They then extended the cut until it reached the bottom of the girder and finally they cut across the flange – the bottom of the girder’s “I” shape.'
        },
        {
          label: 'F',
          text: 'The initial, crude analysis of the bridge’s behaviour, based on the frequency at which the bridge resonates, did not indicate that anything was wrong until the flange was damaged. But later the data were reanalysed with algorithms that took into account changes in the mode shapes of the structure – shapes that the structure takes on when excited at a particular frequency. These more sophisticated algorithms, which were developed by Norris Stubbs at Texas A&M University, successfully identified and located the damage caused by the initial cut.'
        },
        {
          label: 'G',
          text: '“When any structure vibrates, the energy is distributed throughout with some points not moving, while others vibrate strongly at various frequencies,” says Stubbs. “My algorithms use pattern recognition to detect changes in the distribution of this energy.” NASA already uses Stubbs’ method to check the behaviour of the body flap that slows space shuttles down after they land.'
        },
        {
          label: 'H',
          text: 'A commercial system based on the Los Alamos hardware is now available, complete with the Stubbs algorithms, from the Quatro Corporation in Albuquerque for about $100,000. Tim Darling, another Los Alamos physicist working on the microwave interferometer with Migliori, says that as the electronics become cheaper, a microwave inspection system will eventually be applied to most large bridges in the US. “In a decade I would like to see a battery or solar-powered package mounted under each bridge, scanning it every day to detect changes,” he says.'
        }
      ],
      groups: [
        {
          id: 't5-s1-g1',
          range: '1–4',
          type: 'multiple_choice',
          title: 'Questions 1–4',
          instructions: 'Choose the correct letter, A, B, C or D.',
          inputKind: 'radio',
          questions: [
            {
              num: 1,
              prompt: 'How did the traditional way to prevent damage to bridges work before the invention of the new monitoring system?',
              options: [
                { key: 'A', text: 'Bridges have to be tested in every movement on two points.' },
                { key: 'B', text: 'Bridges have to be closely monitored by microwave devices.' },
                { key: 'C', text: 'Bridges have already been monitored by sensors.' },
                { key: 'D', text: 'Bridges have to be frequently inspected by professional workers with naked eyes.' }
              ],
              answer: 'D',
              explanation: 'Đoạn A: "Most road and rail bridges are only inspected visually, if at all."'
            },
            {
              num: 2,
              prompt: 'How do the new microwave monitors find out the problems of bridges?',
              options: [
                { key: 'A', text: 'by changing the distance between the positions of devices' },
                { key: 'B', text: 'by controlling the traffic flow on the bridges' },
                { key: 'C', text: 'by monitoring the distance caused by traffic between two points' },
                { key: 'D', text: 'by displacement of the several critical parts in the bridges' }
              ],
              answer: 'C',
              explanation: 'Đoạn B: thiết bị đo khoảng cách giữa cảm biến và cầu khi tải trọng giao thông làm cầu dịch chuyển.'
            },
            {
              num: 3,
              prompt: 'Why did the expert believe there is a problem for the design called “fracture critical”?',
              options: [
                { key: 'A', text: 'Engineers failed to apply the newly developed construction materials.' },
                { key: 'B', text: 'There was not enough finance to repair the bridges.' },
                { key: 'C', text: 'The supporting parts of the bridges may crack and cause the bridge to fail.' },
                { key: 'D', text: 'There were bigger traffic load conditions than the designers had anticipated.' }
              ],
              answer: 'C',
              explanation: 'Đoạn C: "a failure in either girder would cause the bridge to fail."'
            },
            {
              num: 4,
              prompt: 'The defect was not recognized by a basic method in the beginning',
              options: [
                { key: 'A', text: 'until the mid of faces of bridges has fractured.' },
                { key: 'B', text: 'until the damage appears along and down to the flanges.' },
                { key: 'C', text: 'until the points on the road have been punched.' },
                { key: 'D', text: 'until the frequency of resonates appears disordered.' }
              ],
              answer: 'B',
              explanation: 'Đoạn F: phân tích sơ khai "did not indicate that anything was wrong until the flange was damaged."'
            }
          ]
        },
        {
          id: 't5-s1-g2',
          range: '5–8',
          type: 'diagram_labelling',
          title: 'Questions 5–8',
          instructions: 'Fill in the blanks in the diagram labels. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
          inputKind: 'text',
          wordLimit: 2,
          diagramSvg: '<svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bridge monitoring diagram"><line x1="30" y1="95" x2="340" y2="35" stroke="#334155" stroke-width="10"/><line x1="30" y1="108" x2="340" y2="48" stroke="#64748b" stroke-width="4"/><rect x="130" y="72" width="8" height="8" fill="#0ea5e9"/><rect x="165" y="65" width="8" height="8" fill="#0ea5e9"/><rect x="200" y="58" width="8" height="8" fill="#0ea5e9"/><text x="235" y="32" font-size="12" font-weight="700" fill="#1e293b">6. Sensors on span</text><line x1="206" y1="58" x2="232" y2="34" stroke="#1e293b" stroke-width="1.2"/><text x="252" y="88" font-size="12" font-weight="700" fill="#1e293b">7. Supporting beams</text><line x1="220" y1="74" x2="248" y2="84" stroke="#1e293b" stroke-width="1.2"/><path d="M210 155 Q245 120 265 155" fill="none" stroke="#334155" stroke-width="2.5"/><text x="150" y="182" font-size="12" font-weight="700" fill="#1e293b">5. Ground radar device</text><line x1="230" y1="150" x2="210" y2="168" stroke="#1e293b" stroke-width="1.2"/><rect x="65" y="95" width="12" height="55" fill="#94a3b8"/><rect x="52" y="148" width="38" height="8" fill="#475569"/><text x="16" y="182" font-size="12" font-weight="700" fill="#1e293b">8. Bottom of girder</text><line x1="72" y1="156" x2="62" y2="168" stroke="#1e293b" stroke-width="1.2"/></svg>',
          questions: [
            { num: 5, prompt: 'Ground device below the bridge emitting microwaves', answer: 'Microwave dish', acceptedAnswers: ['microwave dish', 'microwave sensor'], explanation: 'Đoạn D: "setting up the microwave dish on the ground below the bridge".' },
            { num: 6, prompt: 'Conventional sensors installed along the span', answer: 'Accelerometers', acceptedAnswers: ['accelerometers'], explanation: 'Đoạn D: "installed conventional accelerometers at several points along the span".' },
            { num: 7, prompt: 'Two main beams supporting the load', answer: 'Steel girders', acceptedAnswers: ['steel girders', 'girders'], explanation: 'Đoạn C: "They have two steel girders supporting the load in each section."' },
            { num: 8, prompt: 'Bottom part of the girder’s “I” shape', answer: 'Flange', acceptedAnswers: ['flange'], explanation: 'Đoạn E: "the flange – the bottom of the girder’s I shape."' }
          ]
        },
        {
          id: 't5-s1-g3',
          range: '9–13',
          type: 'matching_information',
          title: 'Questions 9–13',
          instructions: 'The reading passage has eight paragraphs, A–H. Which paragraph contains the following information? Write the correct letter, A–H, in boxes 9–13.',
          inputKind: 'select',
          options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
          questions: [
            { num: 9, prompt: 'how the researchers got a great chance to test bridges', answer: 'C', explanation: 'Đoạn C: cầu Interstate 40 sắp bị phá dỡ tạo cơ hội hiếm có để thử nghiệm.' },
            { num: 10, prompt: 'a ten-year positive change for microwave device', answer: 'H', explanation: 'Đoạn H: "In a decade I would like to see a battery or solar-powered package mounted under each bridge".' },
            { num: 11, prompt: 'the chance they got an honourable contract', answer: 'G', explanation: 'Đoạn G: NASA đã dùng phương pháp của Stubbs để kiểm tra tàu con thoi.' },
            { num: 12, prompt: 'explanation of the mechanism for the new microwave monitoring to work', answer: 'B', explanation: 'Đoạn B giải thích cơ chế đo khoảng cách bằng vi sóng như radar.' },
            { num: 13, prompt: 'how the damage is deliberately created by the researchers', answer: 'E', explanation: 'Đoạn E mô tả nhóm nghiên cứu cắt rãnh dài 60 cm vào dầm thép để giả lập vết nứt mỏi.' }
          ]
        }
      ]
    },
    {
      id: 't5-s2',
      number: 2,
      title: 'Coral Reefs',
      subtitle: 'Distribution, economic value, threats, and conservation of the rainforests of the sea.',
      questionRange: '14–26',
      recommendedMinutes: 20,
      paragraphs: [
        {
          label: 'A',
          text: 'Coral reefs are underwater structures made from calcium carbonate secreted by corals. Coral reefs are estimated to cover 284,300 km2, just under 0.1% of the oceans’ surface area, about half the area of France. The Indo-Pacific region accounts for 91.9% of this total area. Southeast Asia accounts for 32.3% of that figure, while the Pacific including Australia accounts for 40.8%. Atlantic and Caribbean coral reefs account for 7.6%. Yet often called “rainforests of the sea”, coral reefs form some of the most diverse ecosystems on Earth. They provide a home for 25% of all marine species, including fish, mollusks, worms, crustaceans, echinoderms, sponges, tunicates and other cnidarians. Paradoxically, coral reefs flourish even though they are surrounded by ocean waters that provide few nutrients. They are most commonly found at shallow depths in tropical waters, but deep water and cold water corals also exist on smaller scales in other areas. Although corals exist both in temperate and tropical waters, shallow-water reefs form only in a zone extending from 30°N to 30°S of the equator. Deepwater coral can exist at greater depths and colder temperatures at much higher latitudes, as far north as Norway. Coral reefs are rare along the American and African west coasts. This is due primarily to upwelling and strong cold coastal currents that reduce water temperatures in these areas (respectively the Peru, Benguela and Canary streams). Corals are seldom found along the coastline of South Asia from the eastern tip of India (Madras) to the Bangladesh and Myanmar borders. They are also rare along the coast around northeastern South America and Bangladesh due to the freshwater released from the Amazon and Ganges Rivers, respectively.'
        },
        {
          label: 'B',
          text: 'Coral reefs deliver ecosystem services to tourism, fisheries and coastline protection. The global economic value of coral reefs has been estimated at as much as US$375 billion per year. Coral reefs protect shorelines by absorbing wave energy, and many small islands would not exist without their reef to protect them.'
        },
        {
          label: 'C',
          text: 'The value of reefs in biodiverse regions can be even higher. In parts of Indonesia and the Caribbean where tourism is the main use, reefs are estimated to be worth US$1 million per square kilometer, based on the cost of maintaining sandy beaches and the value of attracting snorkelers and scuba divers. Meanwhile, a recent study of the Great Barrier Reef in Australia found that the reef is worth more to the country as an intact ecosystem than an extractive reserve for fishing. Each year more than 1.8 million tourists visit the reef, spending an estimated AU$4.3 billion (Australian dollars) on reef-related industries from diving to boat rental to posh island resort stays. In the Caribbean, says UNEP, the net annual benefits from diver tourism were US$2 billion in 2000 with US$625 million spent directly on diving on reefs. Further, reef tourism is an important source of employment, especially for some of the world’s poorest people. UNEP says that of the estimated 30 million small-scale fishers in the developing world, most are dependent to a greater or lesser extent on coral reefs. In the Philippines, for example, more than one million small-scale fishers depend directly on coral reefs for their livelihoods. The report estimates that reef fisheries were worth between $15,000 and $150,000 per square kilometer a year, while fish caught for aquariums were worth $500 a kilogram against $6 for fish caught as food. The aquarium fish export industry supports around 50,000 people and generates some US$5.5 million a year in Sri Lanka alone.'
        },
        {
          label: 'D',
          text: 'Unfortunately, coral reefs are dying around the world. In particular, coral mining, agricultural and urban runoff, pollution (organic and inorganic), disease, and the digging of canals and access into islands and bays are localized threats to coral ecosystems. Broader threats are sea temperature rise, sea-level rise and pH changes from ocean acidification, all associated with greenhouse gas emissions. Some current fishing practices are destructive and unsustainable. These include cyanide fishing, overfishing and blast fishing. Although cyanide fishing supplies live reef fish for the tropical aquarium market, most fish caught using this method are sold in restaurants, primarily in Asia, where live fish are prized for their freshness. To catch fish with cyanide, fishers dive down to the reef and squirt cyanide in coral crevices and on the fast-moving fish, to stun the fish making them easy to catch. Overfishing is another leading cause for coral reef degradation. Often, too many fish are taken from one reef to sustain a population in that area. Poor fishing practices, such as banging on the reef with sticks (muro-ami), destroy coral formations that normally function as fish habitat. In some instances, people fish with explosives (blast fishing), which blast apart the surrounding coral.'
        },
        {
          label: 'E',
          text: 'Tourist resorts that empty their sewage directly into the water surrounding coral reefs contribute to coral reef degradation. Wastes kept in poorly maintained septic tanks can also leak into surrounding groundwater, eventually seeping out to the reefs. Careless boating, diving, snorkeling and fishing can also damage coral reefs. Whenever people grab, kick, and walk on, or stir up sediment in the reefs, they contribute to coral reef destruction. Corals are also harmed or killed when people drop anchors on them or when people collect coral.'
        },
        {
          label: 'F',
          text: 'To find answers for these problems, scientists and researchers study the various factors that impact reefs. The list includes the ocean’s role as a carbon dioxide sink, atmospheric changes, ultraviolet light, ocean acidification, viruses, impacts of dust storms carrying agents to far-flung reefs, pollutants, algal blooms and others. Reefs are threatened well beyond coastal areas. General estimates show approximately 10% of the world’s coral reefs are dead. About 60% of the world’s reefs are at risk due to destructive, human-related activities. The threat to the health of reefs is particularly strong in Southeast Asia, where 80% of reefs are endangered.'
        },
        {
          label: 'G',
          text: 'In Australia, the Great Barrier Reef is protected by the Great Barrier Reef Marine Park Authority and is the subject of much legislation, including a biodiversity action plan. Inhabitants of Ahus Island, Manus Province, Papua New Guinea, have followed a generations-old practice of restricting fishing in six areas of their reef lagoon. Their cultural traditions allow line fishing, but not net or spearfishing. The result is both the biomass and individual fish sizes are significantly larger in these areas than in places where fishing is unrestricted.'
        }
      ],
      groups: [
        {
          id: 't5-s2-g1',
          range: '14–19',
          type: 'matching_information',
          title: 'Questions 14–19',
          instructions: 'The reading passage has seven paragraphs A–G. Which paragraph contains the following information? Write the correct letter A–G. NB You may use any letter more than once.',
          inputKind: 'select',
          options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
          questions: [
            { num: 14, prompt: 'Geographical location of the world’s coral reefs', answer: 'A', explanation: 'Đoạn A trình bày phân bố địa lý của các rạn san hô trên thế giới.' },
            { num: 15, prompt: 'How coral reefs benefit the economy locally', answer: 'C', explanation: 'Đoạn C nêu lợi ích kinh tế địa phương ở Indonesia, Caribe, Úc, Philippines và Sri Lanka.' },
            { num: 16, prompt: 'The statistics of coral reefs’ economic significance', answer: 'C', explanation: 'Đoạn C đưa ra nhiều số liệu chi tiết về giá trị du lịch và thủy sản của rạn san hô.' },
            { num: 17, prompt: 'The listed reasons for the declining number of coral reefs', answer: 'D', explanation: 'Đoạn D liệt kê các mối đe dọa cục bộ, toàn cầu và phương pháp đánh bắt hủy diệt.' },
            { num: 18, prompt: 'Physical approach to the coral reef by people', answer: 'E', explanation: 'Đoạn E: khách du lịch nắm, đá, dẫm lên rạn san hô hoặc thả neo trực tiếp.' },
            { num: 19, prompt: 'Unsustainable fishing methods are applied in regions of the world', answer: 'D', explanation: 'Đoạn D nhắc tới đánh cá bằng xyanua, đánh bắt quá mức, muro-ami và chất nổ.' }
          ]
        },
        {
          id: 't5-s2-g2',
          range: '20–25',
          type: 'true_false_not_given',
          title: 'Questions 20–25',
          instructions: 'Do the following statements agree with the information given in Reading Passage 2? Write TRUE, FALSE or NOT GIVEN.',
          inputKind: 'radio',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'],
          questions: [
            { num: 20, prompt: 'Coral reefs provide habitat to a variety of marine life.', answer: 'TRUE', explanation: 'Đoạn A: "provide a home for 25% of all marine species".' },
            { num: 21, prompt: 'Coral reefs are distributed around the ocean disproportionally.', answer: 'TRUE', explanation: 'Đoạn A: Ấn Độ-Thái Bình Dương chiếm tới 91.9%, trong khi Đại Tây Dương & Caribe chỉ 7.6%.' },
            { num: 22, prompt: 'Coral reefs are increasingly important for scientific purposes.', answer: 'NOT GIVEN', explanation: 'Bài đọc nói các nhà khoa học nghiên cứu nguyên nhân đe dọa san hô, không nói san hô ngày càng quan trọng cho mục đích khoa học.' },
            { num: 23, prompt: 'Coral reefs are greatly exchanged among and exported to other countries.', answer: 'NOT GIVEN', explanation: 'Bài chỉ đề cập xuất khẩu cá cảnh (aquarium fish), không nói xuất khẩu rạn san hô.' },
            { num: 24, prompt: 'Reef tourism is of economic essence generally for some poor people.', answer: 'TRUE', explanation: 'Đoạn C: "reef tourism is an important source of employment, especially for some of the world’s poorest people."' },
            { num: 25, prompt: 'As with other fishing businesses, coral fishery is not suitable for women and children.', answer: 'NOT GIVEN', explanation: 'Bài đọc không đề cập đến phụ nữ hay trẻ em trong nghề đánh bắt san hô.' }
          ]
        },
        {
          id: 't5-s2-g3',
          range: '26',
          type: 'multiple_choice',
          title: 'Question 26',
          instructions: 'Choose the correct letter, A, B, C or D.',
          inputKind: 'radio',
          questions: [
            {
              num: 26,
              prompt: 'What is the main purpose of this passage?',
              options: [
                { key: 'A', text: 'Demonstrate how coral reefs grow in the ocean' },
                { key: 'B', text: 'To tell that coral reefs are widely used as a scientific project' },
                { key: 'C', text: 'Present the general benefits and an alarming situation of coral reefs' },
                { key: 'D', text: 'To show the vital efforts made to protect the coral reef in Australia' }
              ],
              answer: 'C',
              explanation: 'Toàn bài trình bày lợi ích sinh thái/kinh tế của rạn san hô và thực trạng đáng báo động đang bị hủy hoại.'
            }
          ]
        }
      ]
    },
    {
      id: 't5-s3',
      number: 3,
      title: 'The Future of Fish',
      subtitle: 'Why marine reserves should be a first resort, not a final resort, in fisheries management.',
      questionRange: '27–40',
      recommendedMinutes: 20,
      paragraphs: [
        {
          label: 'A',
          text: 'The face of the ocean has changed completely since the first commercial fishers cast their nets and hooks over a thousand years ago. Fisheries intensified over the centuries, but even by the nineteenth century it was still felt, justifiably, that the plentiful resources of the sea were for the most part beyond the reach of fishing, and so there was little need to restrict fishing or create protected areas. The twentieth century heralded an escalation in fishing intensity that is unprecedented in the history of the oceans, and modern fishing technologies leave fish no place to hide. Today, the only refuges from fishing are those we deliberately create. Unhappily, the sea trails far behind the land in terms of the area and the quality of protection given. For centuries, as fishing and commerce have expanded, we have held onto the notion that the sea is different from the land. We still view it as a place where people and nations should be free to come and go at will, as well as somewhere that should be free for us to exploit. Perhaps this is why we have been so reluctant to protect the sea. On land, protected areas have proliferated as human populations have grown. Here, compared to the sea, we have made greater headway in our struggle to maintain the richness and variety of wildlife and landscape. Twelve percent of the world’s land is now contained in protected areas, whereas the corresponding figure for the sea is but three-fifths of one percent. Worse still, most marine protected areas allow some fishing to continue. Areas off-limits to all exploitation cover something like one five-thousandth of the total area of the world’s seas.'
        },
        {
          label: 'B',
          text: 'Today, we are belatedly coming to realise that ‘natural refuges’ from fishing have played a critical role in sustaining fisheries, and maintaining healthy and diverse marine ecosystems. This does not mean that marine reserves can rebuild fisheries on their own – other management measures are also required for that. However, places that are off-limits to fishing constitute the last and most important part of our package of reform for fisheries management. They underpin and enhance all our other efforts. There are limits to protection though.'
        },
        {
          label: 'C',
          text: 'Reserves cannot bring back what has died out. We can never resurrect globally extinct species, and restoring locally extinct animals may require reintroductions from elsewhere, if natural dispersal from remaining populations is insufficient. We are also seeing, in cases such as northern cod in Canada, that fishing can shift marine ecosystems into different states, where different mixes of species prevail. In many cases, these species are less desirable, since the prime fishing targets have gone or are much reduced in numbers, and changes may be difficult to reverse, even with a complete moratorium on fishing. The Mediterranean sailed by Ulysses, the legendary king of ancient Greece, supported abundant monk seals, loggerhead turtles and porpoises. Their disappearance through hunting and overfishing has totally restructured food webs, and recovery is likely to be much harder to achieve than their destruction was. This means that the sooner we act to protect marine life, the more certain will be our success.'
        },
        {
          label: 'D',
          text: 'To some people, creating marine reserves is an admission of failure. According to their logic, reserves should not be necessary if we have done our work properly in managing the uses we make of the sea. Many fisheries managers are still wedded to the idea that one day their models will work, and politicians will listen to their advice. Just give the approach time, and success will be theirs. How much time have we got? This approach has been tried and refined for the last 50 years. There have been few successes with which to feather the managers’ caps, but a growing litany of failure. The Common Fisheries Policy, the European Union’s instrument for the management of fisheries and aquaculture, exemplifies the worst pitfalls: flawed models, flawed advice, watered-down recommendations from government bureaucrats and then the disregard of much of this advice by politicians. When it all went wrong, as it inevitably had to, Europe sent its boats to other countries in order to obtain fish for far less than they were actually worth. We are squandering the wealth of oceans. If we don’t break out of this cycle of failure, humanity will lose a key source of protein, and much more besides. Disrupting natural ecosystem processes, such as water purification, nutrient cycling, and carbon storage, could have ramifications for human life itself. We can go a long way to avoiding this catastrophic mistake with simple common sense management. Marine reserves lie at the heart of the reform. But they will not be sufficient if they are implemented only here and there to shore up the crumbling edifice of the ‘rational fisheries management’ envisioned by scientists in the 1940s and 1950s. They have to be placed centre stage as a fundamental underpinning for everything we do in the oceans. Reserves are a first resort, not a final resort when all else fails.'
        }
      ],
      groups: [
        {
          id: 't5-s3-g1',
          range: '27–31',
          type: 'yes_no_not_given',
          title: 'Questions 27–31',
          instructions: 'Do the following statements agree with the views of the writer in Reading Passage 3? Write YES, NO or NOT GIVEN.',
          inputKind: 'radio',
          options: ['YES', 'NO', 'NOT GIVEN'],
          questions: [
            { num: 27, prompt: 'It is more than a thousand years since people started to catch fish for commercial use.', answer: 'YES', explanation: 'Đoạn A: "since the first commercial fishers cast their nets and hooks over a thousand years ago."' },
            { num: 28, prompt: 'In general, open access to the oceans is still regarded as desirable.', answer: 'YES', explanation: 'Đoạn A: "We still view it as a place where people and nations should be free to come and go at will".' },
            { num: 29, prompt: 'Sea fishing is now completely banned in the majority of protected areas.', answer: 'NO', explanation: 'Đoạn A: "most marine protected areas allow some fishing to continue."' },
            { num: 30, prompt: 'People should be encouraged to reduce the amount of fish they eat.', answer: 'NOT GIVEN', explanation: 'Tác giả không kêu gọi giảm lượng cá tiêu thụ.' },
            { num: 31, prompt: 'The re-introduction of certain mammals to the Mediterranean is a straightforward task.', answer: 'NO', explanation: 'Đoạn C: "recovery is likely to be much harder to achieve than their destruction was."' }
          ]
        },
        {
          id: 't5-s3-g2',
          range: '32–34',
          type: 'multiple_choice',
          title: 'Questions 32–34',
          instructions: 'Choose the correct letter, A, B, C or D.',
          inputKind: 'radio',
          questions: [
            {
              num: 32,
              prompt: 'What does the writer mean with the question, “How much time have we got?” in paragraph D?',
              options: [
                { key: 'A', text: 'Fisheries policies are currently based on uncertain estimates.' },
                { key: 'B', text: 'Accurate predictions will allow governments to plan properly.' },
                { key: 'C', text: 'Fisheries managers should provide clearer information.' },
                { key: 'D', text: 'Action to protect fish stocks is urgently needed.' }
              ],
              answer: 'D',
              explanation: 'Câu hỏi tu từ nhấn mạnh thời gian không còn nhiều và cần hành động khẩn cấp.'
            },
            {
              num: 33,
              prompt: 'What is the writer’s comment on the Common Fisheries Policy?',
              options: [
                { key: 'A', text: 'Measures that it advocated were hastily implemented.' },
                { key: 'B', text: 'Officials exaggerated some of its recommendations.' },
                { key: 'C', text: 'It was based on predictions which were inaccurate.' },
                { key: 'D', text: 'The policy makers acquired a good reputation.' }
              ],
              answer: 'C',
              explanation: 'Đoạn D: "exemplifies the worst pitfalls: flawed models, flawed advice".'
            },
            {
              num: 34,
              prompt: 'What is the writer’s conclusion concerning the decline of marine resources?',
              options: [
                { key: 'A', text: 'The means of avoiding the worst outcomes needs to be prioritised.' },
                { key: 'B', text: 'Measures already taken to avoid a crisis are probably sufficient.' },
                { key: 'C', text: 'The situation is now so severe that there is no likely solution.' },
                { key: 'D', text: 'It is no longer clear which measures would be most effective.' }
              ],
              answer: 'A',
              explanation: 'Đoạn D kết luận: khu bảo tồn biển phải được đặt ở vị trí trung tâm ("first resort").'
            }
          ]
        },
        {
          id: 't5-s3-g3',
          range: '35–40',
          type: 'summary_completion_bank',
          title: 'Questions 35–40',
          instructions: 'Complete the summary using the list of words/phrases, A–J, below.',
          inputKind: 'select',
          wordBank: [
            { key: 'A', text: 'action' },
            { key: 'B', text: 'controls' },
            { key: 'C', text: 'failure' },
            { key: 'D', text: 'fish catches' },
            { key: 'E', text: 'fish processing' },
            { key: 'F', text: 'fishing techniques' },
            { key: 'G', text: 'large boats' },
            { key: 'H', text: 'marine reserves' },
            { key: 'I', text: 'the land' },
            { key: 'J', text: 'the past' }
          ],
          options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'],
          summaryTemplate: 'Up till the twentieth century the world’s supply of fish was sufficient for its needs. It was unnecessary to introduce {{35}} of any kind, because large areas of the oceans were inaccessible. However, as {{36}} improved, this situation changed, and in the middle of the twentieth century, policies were introduced to regulate {{37}}. These policies have not succeeded. Today, by comparison with {{38}}, the oceans have very little legal protection. Despite the doubts that many officials have about the concept of {{39}}, these should be at the heart of any action taken. The consequences of further {{40}} are very serious, and may even affect our continuing existence.',
          questions: [
            { num: 35, prompt: 'Unnecessary to introduce ___ of any kind', answer: 'B', explanation: 'Đoạn A: "there was little need to restrict fishing" → controls.' },
            { num: 36, prompt: 'However, as ___ improved', answer: 'F', explanation: 'Đoạn A: "modern fishing technologies leave fish no place to hide" → fishing techniques.' },
            { num: 37, prompt: 'Policies were introduced to regulate ___', answer: 'D', explanation: 'Các chính sách nhằm kiểm soát sản lượng đánh bắt (fish catches).' },
            { num: 38, prompt: 'By comparison with ___, the oceans have very little legal protection', answer: 'I', explanation: 'Đoạn A: "the sea trails far behind the land in terms of protection" → the land.' },
            { num: 39, prompt: 'Doubts that many officials have about the concept of ___', answer: 'H', explanation: 'Đoạn D: "Marine reserves lie at the heart of the reform."' },
            { num: 40, prompt: 'The consequences of further ___ are very serious', answer: 'C', explanation: 'Đoạn D: "If we don’t break out of this cycle of failure..." → failure.' }
          ]
        }
      ]
    }
  ]
});
