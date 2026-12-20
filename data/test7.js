window.IELTS_TESTS = window.IELTS_TESTS || [];

window.IELTS_TESTS.push({
  id: 'test-7',
  number: 7,
  title: 'IELTS Reading Test 7',
  source: 'IELTS Reading (Academic) Actual Tests (June–September 2021)',
  durationMinutes: 60,
  totalQuestions: 40,
  sections: [
    {
      id: 't7-s1',
      number: 1,
      title: 'Architecture – Reaching for the Sky',
      subtitle: 'The evolution of architectural styles and skyscraper engineering from the 18th century to the present.',
      questionRange: '1–12',
      recommendedMinutes: 20,
      paragraphs: [
        { label: '1', text: 'Architecture is the art and science of designing buildings and structures. A building reflects the scientific and technological achievements of the age as well as the ideas and aspirations of the designer and client. The appearance of individual buildings, however, is often controversial.' },
        { label: '2', text: 'The use of an architectural style cannot be said to start or finish on a specific date. Neither is it possible to say exactly what characterises a particular movement. But the origins of what is now generally known as modern architecture can be traced back to the social and technological changes of the 18th and 19th centuries.' },
        { label: '3', text: 'Instead of using timber, stone and traditional building techniques, architects began to explore ways of creating buildings by using the latest technology and materials such as steel, glass and concrete-strengthened steel bars, known as reinforced concrete. Technological advances also helped bring about the decline of rural industries and an increase in urban populations as people moved to the towns to work in the new factories. Such rapid and uncontrolled growth helped to turn parts of cities into slums.' },
        { label: '4', text: 'By the 1920s architects throughout Europe were reacting against the conditions created by industrialisation. A new style of architecture emerged to reflect more idealistic notions for the future. It was made possible by new materials and construction techniques and was known as Modernism.' },
        { label: '5', text: 'By the 1930s many buildings emerging from this movement were designed in the International Style. This was largely characterised by the bold use of new materials and simple, geometric forms, often with white walls supported by stilt-like pillars. These were stripped of unnecessary decoration that would detract from their primary purpose — to be used or lived in.' },
        { label: '6', text: 'Walter Gropius, Charles Jeanneret (better known as Le Corbusier) and Ludwig Mies van der Rohe were among the most influential of the many architects who contributed to the development of Modernism in the first half of the century. But the economic depression of the 1930s and the second world war (1939–45) prevented their ideas from being widely realised until the economic conditions improved and war-torn cities had to be rebuilt. By the 1950s, the International Style had developed into a universal approach to building, which standardised the appearance of new buildings in cities across the world.' },
        { label: '7', text: 'Unfortunately, this Modernist interest in geometric simplicity and function became exploited for profit. The rediscovery of quick-and-easy-to-handle reinforced concrete and an improved ability to prefabricate building sections meant that builders could meet the budgets of commissioning authorities and handle a renewed demand for development quickly and cheaply. But this led to many badly designed buildings, which discredited the original aims of Modernism.' },
        { label: '8', text: 'Influenced by Le Corbusier’s ideas on town planning, every large British city built multi-storey housing estates in the 1960s. Mass-produced, low-cost high-rises seemed to offer a solution to the problem of housing a growing inner-city population. But far from meeting human needs, the new estates often proved to be windswept deserts lacking essential social facilities and services. Many of these buildings were poorly designed and constructed and have since been demolished.' },
        { label: '9', text: 'By the 1970s, a new respect for the place of buildings within the existing townscape arose. Preserving historic buildings or keeping only their facades (or fronts) grew common. Architects also began to make more use of building styles and materials that were traditional to the area. The architectural style usually referred to as High Tech was also emerging. It celebrated scientific and engineering achievements by openly parading the sophisticated techniques used in construction. Such buildings are commonly made of metal and glass; examples are Stansted airport and the Lloyd’s building in London.' },
        { label: '10', text: 'Disillusionment at the failure of many of the poor imitations of Modernist architecture led to interest in various styles and ideas from the past and present. By the 1980s the coexistence of different styles of architecture in the same building became known as Post Modern. Other architects looked back to the classical tradition. The trend in architecture now favours smaller scale building design that reflects a growing public awareness of environmental issues such as energy efficiency. Like the Modernists, people today recognise that a well designed environment improves the quality of life but is not necessarily achieved by adopting one well defined style of architecture.' },
        { label: '11', text: 'Twentieth century architecture will mainly be remembered for its tall buildings. They have been made possible by the development of light steel frames and safe passenger lifts. They originated in the US over a century ago to help meet the demand for more economical use of land. As construction techniques improved, the skyscraper became a reality.' }
      ],
      groups: [
        {
          id: 't7-s1-g1',
          range: '1–7',
          type: 'table_completion',
          title: 'Questions 1–7',
          instructions: 'Complete the table below using information from Reading Passage 1. Write NO MORE THAN THREE WORDS for each answer.',
          inputKind: 'text',
          wordLimit: 3,
          tableCaption: 'Architectural Periods and Characteristics',
          tableHeaders: ['Period', 'Style of Period', 'Building Materials', 'Characteristics'],
          tableRows: [
            ['Before 18th century', 'Traditional (example)', '{{1}}', ''],
            ['1920s', 'introduction of {{2}}', 'steel, glass and concrete', 'exploration of latest technology'],
            ['1930s–1950s', '{{3}}', '', 'geometric forms'],
            ['1960s', 'decline of Modernism', 'pre-fabricated sections', '{{4}}'],
            ['1970s', 'end of Modernist era', 'traditional materials', '{{5}} of historic buildings'],
            ['1970s', 'beginning of {{6}} era', 'metal and glass', 'sophisticated techniques paraded'],
            ['1980s', 'Postmodernism', '', '{{7}}']
          ],
          questions: [
            { num: 1, prompt: 'Building materials before 18th century', answer: 'Timber and stone', acceptedAnswers: ['timber and stone', 'timber, stone'], explanation: 'Đoạn 3: "Instead of using timber, stone and traditional building techniques".' },
            { num: 2, prompt: 'Style introduced in 1920s', answer: 'Modernism', acceptedAnswers: ['modernism'], explanation: 'Đoạn 4: "was known as Modernism."' },
            { num: 3, prompt: 'Style in 1930s–1950s', answer: 'International Style', acceptedAnswers: ['international style'], explanation: 'Đoạn 5: "designed in the International Style."' },
            { num: 4, prompt: 'Characteristics in 1960s', answer: 'Multi-storey housing', acceptedAnswers: ['multi-storey housing', 'multistorey housing', 'multi-storey housing estates'], explanation: 'Đoạn 8: "built multi-storey housing estates in the 1960s."' },
            { num: 5, prompt: 'Treatment of historic buildings in 1970s', answer: 'Preservation', acceptedAnswers: ['preservation', 'preserving'], explanation: 'Đoạn 9: "Preserving historic buildings or keeping only their facades".' },
            { num: 6, prompt: 'New era beginning in 1970s', answer: 'High Tech', acceptedAnswers: ['high tech', 'hi-tech', 'high-tech'], explanation: 'Đoạn 9: "The architectural style usually referred to as High Tech was also emerging."' },
            { num: 7, prompt: 'Characteristics of Postmodernism in 1980s', answer: 'Coexistence of styles', acceptedAnswers: ['coexistence of styles', 'co-existence style', 'coexistence of different styles', 'different styles'], explanation: 'Đoạn 10: "the coexistence of different styles of architecture in the same building".' }
          ]
        },
        {
          id: 't7-s1-g2',
          range: '8–12',
          type: 'matching_sentence_endings',
          title: 'Questions 8–12',
          instructions: 'Match each Cause (8–12) in List A with its Effect (A–H) in List B. NB There are more effects than you will need.',
          inputKind: 'select',
          options: [
            { key: 'A', text: 'The quality of life is improved.' },
            { key: 'B', text: 'Architecture reflects the age.' },
            { key: 'C', text: 'A number of these have been knocked down.' },
            { key: 'D', text: 'Light steel frames and lifts are developed.' },
            { key: 'E', text: 'Historical buildings are preserved.' },
            { key: 'F', text: 'All decoration is removed.' },
            { key: 'G', text: 'Parts of cities become slums.' },
            { key: 'H', text: 'Modernist ideas cannot be put into practice until the second half of the 20th century.' }
          ],
          questions: [
            { num: 8, prompt: 'A rapid movement of people from rural areas to cities is triggered by technological advance.', answer: 'G', explanation: 'Đoạn 3: tăng dân số đô thị nhanh chóng biến nhiều khu vực thành khu ổ chuột (slums).' },
            { num: 9, prompt: 'Buildings become simple and functional.', answer: 'F', explanation: 'Đoạn 5: "stripped of unnecessary decoration".' },
            { num: 10, prompt: 'An economic depression and the second world war hit Europe.', answer: 'H', explanation: 'Đoạn 6: ngăn cản ý tưởng Hiện đại hóa được thực hiện rộng rãi cho tới nửa sau thế kỷ 20.' },
            { num: 11, prompt: 'Multi-storey housing estates are built according to contemporary ideas on town planning.', answer: 'C', explanation: 'Đoạn 8: nhiều tòa nhà đã bị phá bỏ (have since been demolished).' },
            { num: 12, prompt: 'Less land must be used for building.', answer: 'D', explanation: 'Đoạn 11: phát triển khung thép nhẹ và thang máy an toàn để tiết kiệm đất.' }
          ]
        }
      ]
    },
    {
      id: 't7-s2',
      number: 2,
      title: 'Monte Testaccio',
      subtitle: 'How Rome’s ancient mountain of broken olive-oil jars helps archaeologists understand the imperial economy.',
      questionRange: '13–26',
      recommendedMinutes: 20,
      paragraphs: [
        { label: 'A', text: 'In the middle of Rome’s trendiest neighborhood, surrounded by sushi restaurants and nightclubs with names like Rodeo Steakhouse and Love Story, sits the ancient world’s biggest garbage dump—a 150-foot-tall mountain of discarded Roman amphoras, the shipping drums of the ancient world. It takes about 20 minutes to walk around Monte Testaccio, from the Latin testa and Italian cocci, both meaning “potsherd.” But despite its size—almost a mile in circumference—it’s easy to walk by and not really notice unless you are headed for some excellent pizza at Velavevodetto, a restaurant literally stuck into the mountain’s side. Most local residents don’t know what’s underneath the grass, dust, and scattering of trees. Monte Testaccio looks like a big hill, and in Rome people are accustomed to hills.' },
        { label: 'B', text: 'Although a garbage dump may lack the attraction of the Forum or Colosseum, I have come to Rome to meet the team excavating Monte Testaccio and to learn how scholars are using its evidence to understand the ancient Roman economy. As the modern global economy depends on light sweet crude, so too the ancient Romans depended on oil—olive oil. And for more than 250 years, from at least the first century A.D., an enormous number of amphoras filled with olive oil came by ship from the Roman provinces into the city itself, where they were unloaded, emptied, and then taken to Monte Testaccio and thrown away. In the absence of written records or literature on the subject, studying these amphoras is the best way to answer some of the most vexing questions concerning the Roman economy—How did it operate? How much control did the emperor exert over it? Which sectors were supported by the state and which operated in a free market environment or in the private sector?' },
        { label: 'C', text: 'Monte Testaccio stands near the Tiber River in what was ancient Rome’s commercial district. Many types of imported foodstuffs, including oil, were brought into the city and then stored for later distribution in the large warehouses that lined the river. “So, professor, just how many amphoras are there?” I ask José Remesal of the University of Barcelona, co-director of the Monte Testaccio excavations. It’s the same question that must occur to everyone who visits the site when they realize that the crunching sounds their footfalls make are not from walking on fallen leaves, but on pieces of amphoras. (Don’t worry, even the small pieces are very sturdy.) Remesal replies in his deep baritone, “Something like 25 million complete ones. Of course, it’s difficult to be exact,” he adds with a typical Mediterranean shrug. I, for one, find it hard to believe that the whole mountain is made of amphoras without any soil or rubble. Seeing the incredulous look on my face as I peer down into a 10-foot-deep trench, Remesal says, “Yes, it’s really only amphoras.” I can’t imagine another site in the world where archaeologists find so much—about a ton of pottery every day. On most Mediterranean excavations, pottery washing is an activity reserved for blisteringly hot afternoons when digging is impossible. Here, it is the only activity for most of Remesal’s team, an international group of specialists and students from Spain and the United States. During each year’s two-week field season, they wash and sort thousands of amphora handles, bodies, shoulders, necks, and tops, counting and cataloguing, and always looking for stamped names, painted names, and numbers that tell each amphora’s story.' },
        { label: 'D', text: 'Although scholars worked at Monte Testaccio beginning in the late 19th century, it’s only within the past 30 years that they have embraced the role amphoras can play in understanding the nature of the Roman imperial economy. According to Remesal, the main challenge archaeologists and economic historians face is the lack of “serial documentation,” that is, documents for consecutive years that reflect a true chronology. This is what makes Monte Testaccio a unique record of Roman commerce and provides a vast amount of datable evidence in a clear and unambiguous sequence. “There’s no other place where you can study economic history, food production and distribution, and how the state controlled the transport of a product,” Remesal says. “It’s really remarkable.”' }
      ],
      groups: [
        {
          id: 't7-s2-g1',
          range: '13–16',
          type: 'matching_information',
          title: 'Questions 13–16',
          instructions: 'Reading Passage 2 has four paragraphs A–D. Which paragraph contains the following information? Write the correct letter, A–D.',
          inputKind: 'select',
          options: ['A', 'B', 'C', 'D'],
          questions: [
            { num: 13, prompt: 'Questions about the Roman economy', answer: 'B', explanation: 'Đoạn B đặt ra loạt câu hỏi về cách nền kinh tế La Mã vận hành.' },
            { num: 14, prompt: 'A unique feature', answer: 'D', explanation: 'Đoạn D: "unique record of Roman commerce" với dữ liệu theo trình tự thời gian rõ ràng.' },
            { num: 15, prompt: 'Description of the dump', answer: 'A', explanation: 'Đoạn A miêu tả hình dáng và kích thước của bãi rác Monte Testaccio.' },
            { num: 16, prompt: 'Dialogue with a professor', answer: 'C', explanation: 'Đoạn C ghi lại cuộc trò chuyện với giáo sư José Remesal.' }
          ]
        },
        {
          id: 't7-s2-g2',
          range: '17–21',
          type: 'true_false_not_given',
          title: 'Questions 17–21',
          instructions: 'Do the following statements agree with the information given in Reading Passage 2? Write TRUE, FALSE or NOT GIVEN.',
          inputKind: 'radio',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'],
          questions: [
            { num: 17, prompt: 'The world’s biggest garbage dump is surrounded by restaurants and nightclubs.', answer: 'TRUE', explanation: 'Đoạn A: "surrounded by sushi restaurants and nightclubs".' },
            { num: 18, prompt: 'The garbage dump is as popular as the Colosseum in Rome.', answer: 'FALSE', explanation: 'Đoạn B: "may lack the attraction of the Forum or Colosseum".' },
            { num: 19, prompt: 'Ancient Roman economy depended on oil.', answer: 'TRUE', explanation: 'Đoạn B: "the ancient Romans depended on oil—olive oil."' },
            { num: 20, prompt: 'There is no information on how many amphoras are there.', answer: 'FALSE', explanation: 'Đoạn C: Remesal ước tính khoảng 25 triệu chiếc nguyên vẹn.' },
            { num: 21, prompt: 'Remesal says that Monte Testaccio is a great place to study economics.', answer: 'TRUE', explanation: 'Đoạn D: "no other place where you can study economic history..."' }
          ]
        },
        {
          id: 't7-s2-g3',
          range: '22–26',
          type: 'sentence_completion',
          title: 'Questions 22–26',
          instructions: 'Complete the sentences below. Write NO MORE THAN THREE WORDS from the passage for each answer.',
          inputKind: 'text',
          wordLimit: 3,
          questions: [
            { num: 22, prompt: 'It is unknown for ___ what’s underneath the grass, dust, and scattering of trees.', answer: 'Most local residents', acceptedAnswers: ['most local residents', 'local residents'], explanation: 'Đoạn A: "Most local residents don’t know what’s underneath".' },
            { num: 23, prompt: 'Monte Testaccio stands near ancient Rome’s ___.', answer: 'Commercial district', acceptedAnswers: ['commercial district', 'commercial districts'], explanation: 'Đoạn C: "in what was ancient Rome’s commercial district."' },
            { num: 24, prompt: 'The author finds it hard to believe that the whole mountain is made of ___ without any soil or rubble.', answer: 'Amphoras', acceptedAnswers: ['amphoras'], explanation: 'Đoạn C: "hard to believe that the whole mountain is made of amphoras".' },
            { num: 25, prompt: 'Remesal’s team washes and sorts thousands of amphoras during each year’s two-week ___.', answer: 'Field season', acceptedAnswers: ['field season'], explanation: 'Đoạn C: "During each year’s two-week field season".' },
            { num: 26, prompt: '___ started working at Monte Testaccio in the late 19th century.', answer: 'Scholars', acceptedAnswers: ['scholars'], explanation: 'Đoạn D: "Although scholars worked at Monte Testaccio beginning in the late 19th century".' }
          ]
        }
      ]
    },
    {
      id: 't7-s3',
      number: 3,
      title: 'Mystery in Easter Island!',
      subtitle: 'Re-examining the origins of the moai statues and the true cause of Easter Island’s collapse.',
      questionRange: '27–40',
      recommendedMinutes: 20,
      paragraphs: [
        { label: 'A', text: 'One of the world’s most famous yet least visited archaeological sites, Easter Island is a small, hilly, now treeless island of volcanic origin. Located in the Pacific Ocean at 27 degrees south of the equator and some 2,200 miles (3,600 kilometers) off the coast of Chile, it is considered to be the world’s most remote inhabited island. The island is, technically speaking, a single massive volcano rising over ten thousand feet from the Pacific Ocean floor. The island received its most well-known current name, Easter Island, from the Dutch sea captain Jacob Roggeveen who became the first European to visit on Easter Sunday, April 5, 1722.' },
        { label: 'B', text: 'In the early 1950s, the Norwegian explorer Thor Heyerdahl popularized the idea that the island had been originally settled by advanced societies of Indians from the coast of South America. Extensive archaeological, ethnographic and linguistic research has conclusively shown this hypothesis to be inaccurate. It is now recognized that the original inhabitants of Easter Island are of Polynesian stock (DNA extracts from skeletons have confirmed this), that they most probably came from the Marquesas or Society islands, and that they arrived as early as 318 AD (carbon dating of reeds from a grave confirms this). At the time of their arrival, much of the island was forested, was teeming with land birds, and was perhaps the most productive breeding site for seabirds in the Polynesia region. Because of the plentiful bird, fish and plant food sources, the human population grew and gave rise to a rich religious and artistic culture.' },
        { label: 'C', text: 'That culture’s most famous features are its enormous stone statues called moai, at least 288 of which once stood upon massive stone platforms called ahu. There are some 250 of these ahu platforms spaced approximately one-half mile apart and creating an almost unbroken line around the perimeter of the island. Another 600 moai statues, in various stages of completion, are scattered around the island, either in quarries or along ancient roads between the quarries and the coastal areas where the statues were most often erected. Nearly all the moai are carved from the tough stone of the Rano Raraku volcano. The average statue is 14 feet and 6 inches tall and weighs 14 tons. Some moai were as large as 33 feet and weighed more than 80 tons. Depending upon the size of the statues, it has been estimated that between 50 and 150 people were needed to drag them across the countryside on sledges and rollers made from the island’s trees.' },
        { label: 'D', text: 'Scholars are unable to definitively explain the function and use of the moai statues. It is assumed that their carving and erection derived from an idea rooted in similar practices found elsewhere in Polynesia but which evolved in a unique way on Easter Island. Archaeological and iconographic analysis indicates that the statue cult was based on an ideology of male, lineage-based authority incorporating anthropomorphic symbolism. The statues were thus symbols of authority and power, both religious and political. But they were not only symbols. To the people who erected and used them, they were actual repositories of sacred spirit. Carved stone and wooden objects in ancient Polynesian religions, when properly fashioned and ritually prepared, were believed to be charged by a magical spiritual essence called mana. The ahu platforms of Easter Island were the sanctuaries of the people, and the moai statues were the ritually charged sacred objects of those sanctuaries.' },
        { label: 'E', text: 'Besides its more well-known name, Easter Island is also known as Te-Pito-O-Te-Henuab, meaning ‘The Navel of the World’, and as Mata-Ki-Te-Rani, meaning ‘Eyes Looking at Heaven’. These ancient names and a host of mythological details ignored by mainstream archaeologists point to the possibility that the remote island may once have been a geodetic marker and the site of an astronomical observatory of a long-forgotten civilization. In his book, Heaven’s Mirror, Graham Hancock suggests that Easter Island may once have been a significant scientific outpost of this antediluvian civilization and that its location had extreme importance in a planet-spanning, mathematically precise grid of sacred sites. Two other alternative scholars, Christopher Knight and Robert Lomas, have extensively studied the location and possible function of these geodetic markers. In their fascinating book, Uriel’s Machine, they suggest that one purpose of the geodetic markers was as part of a global network of sophisticated astronomical observatories dedicated to predicting and preparing for future comet impacts and crustal displacement cataclysms.' },
        { label: 'F', text: 'In the latter years of the 20th century and the first years of the 21st century, various writers and scientists have advanced theories regarding the rapid decline of Easter Island’s magnificent civilization around the time of the first European contact. Principal among these theories, and now shown to be inaccurate, is that postulated by Jared Diamond in his book Collapse: How Societies Choose to Fail or Survive. Basically, these theories state that a few centuries after Easter Island’s initial colonization the resource needs of the growing population had begun to outpace the island’s capacity to renew itself ecologically. By the 1400s the forests had been entirely cut, the rich ground cover had eroded away, the springs had dried up, and the vast flocks of birds coming to roost on the island had disappeared. With no logs to build canoes for offshore fishing, with depleted bird and wildlife food sources, and with declining crop yields because of the erosion of good soil, the nutritional intake of the people plummeted. First famine, then cannibalism, set in. Because the island could no longer feed the chiefs, bureaucrats and priests who kept the complex society running, the resulting chaos triggered a social and cultural collapse. By 1700 the population dropped to between one-quarter and one-tenth of its former number, and many of the statues were toppled during supposed “clan wars” of the 1600 and 1700s.' },
        { label: 'G', text: 'The faulty notions presented in these theories began with the racist assumptions of Thor Heyerdahl and have been perpetuated by writers, such as Jared Diamond, who do not have sufficient archaeological and historical understanding of the actual events which occurred on Easter Island. The real truth regarding the tremendous social devastation which occurred on Easter Island is that it was a direct consequence of the inhumane behaviour of many of the first European visitors, particularly the slavers who raped and murdered the islanders, introduced smallpox and other diseases, and brutally removed the natives to mainland South America.' }
      ],
      groups: [
        {
          id: 't7-s3-g1',
          range: '27–30',
          type: 'matching_headings',
          title: 'Questions 27–30',
          instructions: 'Choose the correct heading for paragraphs B, D, E and G from the list of headings below. Write the correct number, i–xi. (Example: A = iv, C = i)',
          inputKind: 'select',
          options: [
            { key: 'i', text: 'The famous moai' },
            { key: 'ii', text: 'The statues represented symbols of combined purposes' },
            { key: 'iii', text: 'The ancient spots which indicate scientific application' },
            { key: 'iv', text: 'The story of the name' },
            { key: 'v', text: 'Early immigrants, rise and prosperity' },
            { key: 'vi', text: 'The geology of Easter Island' },
            { key: 'vii', text: 'The beginning of Thor Heyerdahl’s discovery' },
            { key: 'viii', text: 'The countering explanation to the misconceptions politically manipulated' },
            { key: 'ix', text: 'Symbols of authority and power' },
            { key: 'x', text: 'The Navel of the World' },
            { key: 'xi', text: 'The Norwegian Invaders’ legacy' }
          ],
          questions: [
            { num: 27, prompt: 'Paragraph B', answer: 'v', explanation: 'Đoạn B nói về cư dân đầu tiên và sự phát triển thịnh vượng.' },
            { num: 28, prompt: 'Paragraph D', answer: 'ii', explanation: 'Đoạn D: tượng moai mang cả ý nghĩa tôn giáo lẫn chính trị.' },
            { num: 29, prompt: 'Paragraph E', answer: 'iii', explanation: 'Đoạn E nêu giả thuyết đảo Phục Sinh là đài quan sát thiên văn cổ.' },
            { num: 30, prompt: 'Paragraph G', answer: 'viii', explanation: 'Đoạn G phản bác các quan niệm sai lầm và nêu nguyên nhân thực sự từ thực dân châu Âu.' }
          ]
        },
        {
          id: 't7-s3-g2',
          range: '31–36',
          type: 'true_false_not_given',
          title: 'Questions 31–36',
          instructions: 'Do the following statements agree with the information given in Reading Passage 3? Write TRUE, FALSE or NOT GIVEN.',
          inputKind: 'radio',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'],
          questions: [
            { num: 31, prompt: 'The first inhabitants of Easter Island are Polynesian, from the Marquesas or Society islands.', answer: 'NOT GIVEN', explanation: 'Đoạn B dùng "most probably came from", nên đáp án sách là NOT GIVEN (tuy vẫn có cơ sở DNA xác nhận gốc Polynesia).' },
            { num: 32, prompt: 'Construction of some moai statues on the island was not finished.', answer: 'TRUE', explanation: 'Đoạn C: "Another 600 moai statues, in various stages of completion".' },
            { num: 33, prompt: 'The moai can be found not only on Easter Island but also elsewhere in Polynesia.', answer: 'FALSE', explanation: 'Đoạn D nói tập tục dựng tượng tiến hóa theo cách duy nhất (unique way) trên đảo Phục Sinh.' },
            { num: 34, prompt: 'Most archaeologists recognised the religious and astronomical functions for an ancient society.', answer: 'FALSE', explanation: 'Đoạn E: các chi tiết này bị "ignored by mainstream archaeologists".' },
            { num: 35, prompt: 'The structures of Easter Island work as an astronomical outpost for extraterrestrial visitors.', answer: 'NOT GIVEN', explanation: 'Bài không nhắc tới người ngoài hành tinh.' },
            { num: 36, prompt: 'The theory that depleted natural resources led to the fall of Easter Island actually has a distorted perspective.', answer: 'TRUE', explanation: 'Đoạn F & G gọi đây là "inaccurate" và "faulty notions".' }
          ]
        },
        {
          id: 't7-s3-g3',
          range: '37–40',
          type: 'summary_completion',
          title: 'Questions 37–40',
          instructions: 'Complete the following summary using NO MORE THAN THREE WORDS from the Reading Passage for each answer.',
          inputKind: 'text',
          wordLimit: 3,
          summaryTemplate: 'Many theories speculated about Easter Island’s fall around the era of the initial European contact. Some say the resources were depleted by a {{37}}. The erroneous theories began with a root of the {{38}} advanced by some scholars. Early writers did not have adequate {{39}} understandings to comprehend the true nature of events on the island. The social devastation was, in fact, a direct result of {{40}} of the first European visitors.',
          questions: [
            { num: 37, prompt: 'What depleted the resources', answer: 'Growing population', acceptedAnswers: ['growing population'], explanation: 'Đoạn F: "the resource needs of the growing population".' },
            { num: 38, prompt: 'Root of the erroneous theories', answer: 'Racist assumptions', acceptedAnswers: ['racist assumptions', 'racist assumption'], explanation: 'Đoạn G: "began with the racist assumptions of Thor Heyerdahl".' },
            { num: 39, prompt: 'What understandings early writers lacked', answer: 'Archaeological and historical', acceptedAnswers: ['archaeological and historical', 'archeological and historical'], explanation: 'Đoạn G: "sufficient archaeological and historical understanding".' },
            { num: 40, prompt: 'Direct cause of social devastation', answer: 'Inhumane behaviour', acceptedAnswers: ['inhumane behaviour', 'inhuman behaviour', 'inhumane behavior'], explanation: 'Đoạn G: "direct consequence of the inhumane behaviour of many of the first European visitors".' }
          ]
        }
      ]
    }
  ]
});
