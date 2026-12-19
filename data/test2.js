window.IELTS_TESTS = window.IELTS_TESTS || [];

window.IELTS_TESTS.push({
  id: 'test-2',
  number: 2,
  title: 'IELTS Reading Test 2',
  source: 'IELTS Reading (Academic) Actual Tests (June–September 2021)',
  durationMinutes: 60,
  totalQuestions: 40,
  sections: [
    {
      id: 't2-s1',
      number: 1,
      title: 'Synaesthesia',
      subtitle: 'An interesting neurological phenomenon loosely translated as “senses coming together”.',
      questionRange: '1–13',
      recommendedMinutes: 20,
      paragraphs: [
        {
          label: 'A',
          text: 'Imagine a page with a square box in the middle. The box is lined with rows of the number 5, repeated over and over. All of the 5s are identical in size, font and colour, and equally distributed across the box. There is, however, a trick: among those 5s, hiding in plain sight is a single, capital letter S. Almost the same in shape, it is impossible to spot without straining your eyes for a good few minutes. Unless that is, you are a grapheme–colour synaesthete—a person who sees each letter and number in different colours. With all the 5s painted in one colour and the rogue S painted in another, a grapheme–colour synaesthete will usually only need a split second to identify the latter.'
        },
        {
          label: 'B',
          text: 'Synaesthesia, loosely translated as “senses coming together” from the Greek words syn (“with”) and aesthesis (“sensation”), is an interesting neurological phenomenon that causes different senses to be combined. This might mean that words have a particular taste (for example, the word “door” might taste like bacon), or that certain smells produce a particular colour. It might also mean that each letter and number has its own personality—the letter A might be perky, the letter B might be shy and self-conscious, etc. Some synaesthetes might even experience other people’s sensations, for example feeling pain in their chest when they witness a film character gets shot. The possibilities are endless: even though synaesthesia is believed to affect less than 5% of the general population, at least 60 different combinations of senses have been reported so far. What all these sensory associations have in common is that they are all involuntary and impossible to repress and that they usually remain quite stable over time.'
        },
        {
          label: 'C',
          text: 'Synaesthesia was first documented in the early 19th century by German physician Georg Sachs, who dedicated two pages of his dissertation to his own experience with the condition. It wasn’t, however, until the mid-1990s that empirical research proved its existence when Professor Simon Baron-Cohen and his colleagues used fMRIs on six synaesthetes and discovered that the parts of the brain associated with vision were active during auditory stimulation, even though the subjects were blindfolded.'
        },
        {
          label: 'D',
          text: 'What makes synaesthesia a particularly interesting condition is that it isn’t an illness at all. If anything, synaesthetes often report feeling sorry for the rest of the population, as they don’t have the opportunity to experience the world in a multisensory fashion like they do. Very few drawbacks have been described, usually minimal: for instance, some words might have an unpleasant taste (imagine the word “hello” tasting like spoilt milk), while some synaesthetes find it distressing when they encounter people with names which don’t reflect their personality (imagine meeting a very interesting person named “Lee”, when the letter E has a dull or hideous colour for you—or vice versa). Overall, however, synaesthesia is widely considered more of a blessing than a curse and it is often linked to intelligence and creativity, with celebrities such as Lady Gaga and Pharrell Williams claiming to have it.'
        },
        {
          label: 'E',
          text: 'Another fascinating side of synaesthesia is the way it could potentially benefit future generations. In a 2013 study, Dr Witthof and Dr Winawer discovered that grapheme–colour synaesthetes who had never met each other before experienced strikingly similar pairings between graphemes and colours—pairings which were later traced back to a popular set of Fisher-Price magnets that ten out of eleven participants distinctly remembered possessing as children. This was particularly peculiar as synaesthesia is predominantly considered to be a hereditary condition, and the findings suggested that a synaesthete’s environment might play a determining role in establishing synaesthetic associations. If that was true, researchers asked, then might it not be possible that synaesthesia can actually be taught?'
        },
        {
          label: 'F',
          text: 'As it turns out, the benefits of teaching synaesthesia would be tremendous. According to research conducted by Dr Clare Jonas at the University of East London, teaching people to create grapheme–colour associations the same way as a synaesthete may have the possibility to improve cognitive function and memory. As she put it, “one possibility is guarding against cognitive decline in older people—using synaesthesia in the creation of mnemonics to remember things such as shopping lists.” To that end, researchers in the Netherlands have already begun developing a web browser plug-in that will change the colours of certain letters. Rothen and his colleagues corroborate the theory: in a paper published in 2011, they suggest that synaesthesia might be more than a hereditary condition, as the non-synaesthetic subjects of their study were able to mimic synaesthetic associations long after leaving the lab.'
        },
        {
          label: 'G',
          text: 'There is obviously still a long way to go before we can fully understand synaesthesia and what causes it. Once we do, however, it might not be too long before we find out how to teach non-synaesthetes how to imitate its symptoms in a way that induces the same benefits 4.4% of the world’s population currently enjoy.'
        }
      ],
      groups: [
        {
          id: 't2-s1-g1',
          range: '1–7',
          type: 'matching_information',
          title: 'Questions 1–7',
          instructions: 'Which paragraph contains the following information? Write the correct letter, A–G, in boxes 1–7.',
          inputKind: 'select',
          options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
          questions: [
            { num: 1, prompt: 'Some of the disadvantages related to synaesthesia', answer: 'D', explanation: 'Đoạn D đề cập "Very few drawbacks have been described" (như từ có mùi vị khó chịu hoặc tên không khớp màu).' },
            { num: 2, prompt: 'what scientists think about synaesthesia’s real-life usefulness', answer: 'F', explanation: 'Đoạn F nêu lợi ích thực tế: cải thiện trí nhớ, chống suy giảm nhận thức ở người già, plug-in trình duyệt.' },
            { num: 3, prompt: 'a prediction for the future of synaesthesia', answer: 'G', explanation: 'Đoạn G dự đoán: "it might not be too long before we find out how to teach non-synaesthetes..."' },
            { num: 4, prompt: 'an example of how grapheme–colour synaesthesia works', answer: 'A', explanation: 'Đoạn A đưa ví dụ tìm chữ S giữa các số 5.' },
            { num: 5, prompt: 'a brief history of synaesthesia', answer: 'C', explanation: 'Đoạn C kể lịch sử từ đầu thế kỷ 19 (Georg Sachs) đến giữa thập niên 1990 (Simon Baron-Cohen).' },
            { num: 6, prompt: 'some of the various different types of synaesthesia', answer: 'B', explanation: 'Đoạn B liệt kê các dạng: từ có vị, mùi có màu, chữ có tính cách, cảm nhận đau của người khác.' },
            { num: 7, prompt: 'information about a study that suggests synaesthetic symptoms aren’t arbitrary', answer: 'E', explanation: 'Đoạn E nêu nghiên cứu năm 2013 cho thấy các cặp chữ–màu giống nhau bắt nguồn từ bộ nam châm Fisher-Price thời thơ ấu.' }
          ]
        },
        {
          id: 't2-s1-g2',
          range: '8–11',
          type: 'true_false_not_given',
          title: 'Questions 8–11',
          instructions: 'Do the following statements agree with the information given in Reading Passage 1? Write TRUE, FALSE, or NOT GIVEN.',
          inputKind: 'radio',
          questions: [
            { num: 8, prompt: 'There are 60 different types of synaesthesia.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', explanation: 'Đoạn B: "at least 60 different combinations of senses" (ít nhất 60, không phải chính xác là 60).' },
            { num: 9, prompt: 'Before Professor Simon Baron-Cohen’s research, synaesthesia was thought to be a myth.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', explanation: 'Đoạn C chỉ nói nghiên cứu của Baron-Cohen chứng minh sự tồn tại của nó bằng thực nghiệm, không nói trước đó người ta coi là huyền thoại.' },
            { num: 10, prompt: 'A lot of celebrities are affected by synaesthesia.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', explanation: 'Đoạn D chỉ nêu hai người nổi tiếng (Lady Gaga, Pharrell Williams) "claiming to have it", không khẳng định "a lot of".' },
            { num: 11, prompt: 'Most scientists believe that synaesthesia runs in families.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', explanation: 'Đoạn E: "synaesthesia is predominantly considered to be a hereditary condition" (di truyền trong gia đình).' }
          ]
        },
        {
          id: 't2-s1-g3',
          range: '12–13',
          type: 'summary_completion',
          title: 'Questions 12–13',
          instructions: 'Complete the summary. Choose ONE WORD ONLY from the passage for each answer.',
          inputKind: 'text',
          wordLimit: 1,
          summaryTemplate: 'Synaesthesia is a unique neurological condition that causes different senses to get mixed. Recent research has suggested that teaching synaesthesia to non-synaesthetes can enhance {{12}} and guard against the deterioration of cognitive {{13}}.',
          questions: [
            { num: 12, prompt: 'enhance _____', answer: 'Memory', acceptedAnswers: ['memory'], explanation: 'Đoạn F: "...may have the possibility to improve cognitive function and memory."' },
            { num: 13, prompt: 'deterioration of cognitive _____', answer: 'Functions', acceptedAnswers: ['functions', 'function'], explanation: 'Đoạn F: "...improve cognitive function and memory." (Đáp án sách ghi "Functions"; ứng dụng chấp nhận cả "function".)' }
          ]
        }
      ]
    },
    {
      id: 't2-s2',
      number: 2,
      title: 'The History of Pencil',
      subtitle: 'From the discovery of graphite in Borrowdale in 1564 to outer space and the digital age.',
      questionRange: '14–26',
      recommendedMinutes: 20,
      paragraphs: [
        {
          label: 'A',
          text: 'The beginning of the story of pencils started with lightning. Graphite, the main material for producing pencils, was discovered in 1564 in Borrowdale in England when lightning struck a local tree during a thunderstorm. Local people found out that the black substance spotted at the root of the unlucky tree was different from burning ash of wood. It was soft, thus left marks everywhere. Chemistry was barely out of its infancy at the time, so people mistook it for lead, equally black but much heavier. It was soon put to use by locals in marking their sheep for signs of ownership and calculation.'
        },
        {
          label: 'B',
          text: 'Britain turns out to be the major country where mines of graphite can be detected and developed. Even so, the first pencil was invented elsewhere. As graphite is soft, it requires some form of encasement. In Italy, graphite sticks were initially wrapped in string or sheepskin for stability, becoming perhaps the very first pencil in the world. Then around 1560, an Italian couple made what are likely the first blueprints for the modern, wood-encased carpentry pencil. Their version was a flat, oval, more compact type of pencil. Their concept involved the hollowing out of a stick of juniper wood. Shortly thereafter in 1662, a superior technique was discovered by German people: two wooden halves were carved, a graphite stick inserted, and the halves then glued together—essentially the same method in use to this day. The news of the usefulness of these early pencils spread far and wide, attracting the attention of artists all over the known world.'
        },
        {
          label: 'C',
          text: 'Although the graphite core in pencils is still referred to as lead, modern pencils do not contain lead as the “lead” of the pencil is actually a mix of finely ground graphite and clay powders. This mixture is important because the amount of clay content added to the graphite depends on intended pencil hardness, and the amount of time spent on grinding the mixture determines the quality of the lead. The more clay you put in, the higher hardness the core has. Many pencils across the world, and almost all in Europe, are graded on the European system. This system of naming uses B for black and H for hard; a pencil’s grade is described by a sequence of successive Hs or Bs such as BB and BBB for successively softer leads, and HH and HHH for successively harder ones. Then the standard writing pencil is graded HB.'
        },
        {
          label: 'D',
          text: 'In England, pencils continued to be made from whole sawn graphite. But with the mass production of pencils, they are getting drastically more popular in many countries with each passing decade. As demand rises, appetite for graphite soars. According to the United States Geological Survey (USGS), world production of natural graphite in 2012 was 1,100,000 tonnes, of which the major exporters are: China, India, Brazil, North Korea and Canada. When the value of graphite was realised, the mines were taken over by the government and guarded. One of its chief uses during the reign of Elizabeth I in the second half of the 16th century was as moulds for the manufacture of cannon balls. Graphite was transported from Keswick to London in armed stagecoaches. In 1751 an Act of Parliament was passed making it an offence to steal or receive “wad”. This crime was punishable by hard labour or transportation.'
        },
        {
          label: 'E',
          text: 'That the United States did not use pencils in outer space till they spent $1000 to make a pencil to use in zero gravity conditions is in fact a fiction. It is widely known that astronauts in Russia used grease pencils, which don’t have breakage problems. But it is also a fact that their counterparts in the United States used pencils in outer space before the real zero gravity pencil was invented. They preferred mechanical pencils, which produced fine lines, much clearer than the smudgy lines left by the grease pencils that Russians favoured. But the lead tips of these mechanical pencils broke often. That bit of graphite floating around the space capsule could get into someone’s eye, or even find its way into machinery or electronics causing a short or other problems. But despite the fact that the Americans did invent the zero gravity pencil later, they stuck to mechanical pencils for many years.'
        },
        {
          label: 'F',
          text: 'Against the backcloth of a digitalized world, the prospect of pencils seems bleak. In reality, it does not. The application of pencils has by now become so widespread that they can be seen everywhere, such as classrooms, meeting rooms and art rooms, etc. A spectrum of users are likely to continue to use it into the future: students to do math work, artists to draw on sketch pads, waiters or waitresses to mark on order boards, make-up professionals to apply to faces, and architects to produce blueprints. The possibilities seem limitless.'
        }
      ],
      groups: [
        {
          id: 't2-s2-g1',
          range: '14–19',
          type: 'sentence_completion',
          title: 'Questions 14–19',
          instructions: 'Complete the sentences below. Choose ONE WORD ONLY from the passage for each answer.',
          inputKind: 'text',
          wordLimit: 1,
          questions: [
            { num: 14, prompt: 'Graphite was found under a _____ in Borrowdale.', answer: 'Tree', acceptedAnswers: ['tree'], explanation: 'Đoạn A: "...spotted at the root of the unlucky tree..."' },
            { num: 15, prompt: 'Ancient people used graphite to sign possession and number of _____.', answer: 'Sheep', acceptedAnswers: ['sheep'], explanation: 'Đoạn A: "...marking their sheep for signs of ownership and calculation."' },
            { num: 16, prompt: 'The first pencil was graphite wrapped in _____ or animal skin.', answer: 'String', acceptedAnswers: ['string'], explanation: 'Đoạn B: "...wrapped in string or sheepskin for stability..."' },
            { num: 17, prompt: 'In the eighteenth century, the _____ protected the mines when the value of graphite was realized.', answer: 'Government', acceptedAnswers: ['government'], explanation: 'Đoạn D: "...the mines were taken over by the government and guarded."' },
            { num: 18, prompt: 'During the reign of Elizabeth I, people were condemnable if they _____ or received the “wad”.', answer: 'Steal', acceptedAnswers: ['steal', 'stole'], explanation: 'Đoạn D: "...making it an offence to steal or receive “wad”."' },
            { num: 19, prompt: 'Russian astronauts preferred _____ pencils to write in outer space.', answer: 'Grease', acceptedAnswers: ['grease'], explanation: 'Đoạn E: "...astronauts in Russia used grease pencils..."' }
          ]
        },
        {
          id: 't2-s2-g2',
          range: '20–26',
          type: 'true_false_not_given',
          title: 'Questions 20–26',
          instructions: 'Do the following statements agree with the information given in Reading Passage 2? Write TRUE, FALSE, or NOT GIVEN.',
          inputKind: 'radio',
          questions: [
            { num: 20, prompt: 'Italy is probably the first country in the whole world to make pencils.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', explanation: 'Đoạn B: Ở Ý, than chì được quấn dây/da cừu, "becoming perhaps the very first pencil in the world."' },
            { num: 21, prompt: 'Germany used various kinds of wood to make pencils.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', explanation: 'Đoạn B chỉ nói người Đức khắc hai nửa gỗ, không nói dùng nhiều loại gỗ khác nhau.' },
            { num: 22, prompt: 'Graphite makes a pencil harder and sharper.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', explanation: 'Đoạn C: "The more clay you put in, the higher hardness the core has." (Đất sét mới làm lõi cứng hơn, không phải than chì).' },
            { num: 23, prompt: 'Pencils are not produced any more since the reign of Elizabeth.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', explanation: 'Đoạn D & F: Bút chì vẫn được sản xuất hàng loạt và dùng khắp nơi ngày nay.' },
            { num: 24, prompt: 'Pencil was used during the first American space expedition.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', explanation: 'Đoạn E không đề cập cụ thể đến chuyến bay đầu tiên (first expedition).' },
            { num: 25, prompt: 'American astronauts did not replace mechanical pencils immediately after the zero gravity pencils were invented.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', explanation: 'Đoạn E: "...despite the fact that the Americans did invent the zero gravity pencil later, they stuck to mechanical pencils for many years."' },
            { num: 26, prompt: 'Pencils are unlikely to be used in the future.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', explanation: 'Đoạn F: "A spectrum of users are likely to continue to use it into the future..."' }
          ]
        }
      ]
    },
    {
      id: 't2-s3',
      number: 3,
      title: 'Stealth Forces in Weight Loss',
      subtitle: 'The field of weight loss is like the ancient fable about the blind men and the elephant.',
      questionRange: '27–40',
      recommendedMinutes: 20,
      paragraphs: [
        {
          label: 'A',
          text: 'The various findings by public-health experts, physicians, psychologists, geneticists, molecular biologists, and nutritionists are about as similar as an elephant’s tusk is to its tail. Some say obesity is largely predetermined by our genes and biology; others attribute it to an overabundance of fries, soda, and screen-sucking; still others think we’re fat because of viral infection, insulin, or the metabolic conditions we encountered in the womb. “Everyone subscribes to their own little theory,” says Robert Berkowitz, medical director of the Center for Weight and Eating Disorders at the University of Pennsylvania School of Medicine. We’re programmed to hang onto the fat we have, and some people are predisposed to create and carry more fat than others. Diet and exercise help, but in the end the solution will inevitably be more complicated than pushing away the plate and going for a walk. “It’s not as simple as ‘You’re fat because you’re lazy’,” says Nikhil Dhurandhar, an associate professor at Pennington Biomedical Research Center in Baton Rouge. “Willpower is not a prerogative of thin people. It’s distributed equally.”'
        },
        {
          label: 'B',
          text: 'Science may still be years away from giving us a miracle formula for fat-loss. Hormone leptin is a crucial player in the brain’s weight-management circuitry. Some people produce too little leptin; others become desensitised to it. And when obese people lose weight, their leptin levels plummet along with their metabolism. The body becomes more efficient at using fuel and conserving fat, which makes it tough to keep the weight off. Obese dieters’ bodies go into a state of chronic hunger, a feeling Rudolph Leibel, an obesity researcher at Columbia University, compares to thirst. “Some people might be able to tolerate chronic thirst, but the majority couldn’t stand it,” says Leibel. “Is that a behavioural problem—a lack of willpower? I don’t think so.”'
        },
        {
          label: 'C',
          text: 'The government has long espoused moderate daily exercise—of the evening-walk or take-the-stairs variety—but that may not do much to budge the needle on the scale. A 150-pound person burns only 150 calories on a half-hour walk, the equivalent of two apples. It’s good for the heart, less so for the gut. “Radical changes are necessary,” says Deirdre Barrett, a psychologist at Harvard Medical School and author of Waistland. “People don’t lose weight by choosing the small fries or taking a little walk every other day.” Barrett suggests taking a cue from the members of the National Weight Control Registry (NWCR), a self-selected group of more than 5,000 successful weight-losers who have shed an average 66 pounds and kept it off 5.5 years. Some registry members lost weight using low-carb diets; some went low-fat; others eliminated refined foods. Some did it on their own; others relied on counselling. That said, not everyone can lose 66 pounds and not everyone needs to. The goal shouldn’t be getting thin, but getting healthy. It’s enough to whittle your weight down to the low end of your set range, says Jeffrey Friedman, a geneticist at Rockefeller University. Losing even 10 pounds vastly decreases your risk of diabetes, heart disease, and high blood pressure. The point is to not give up just because you don’t look like a swimsuit model.'
        },
        {
          label: 'D',
          text: 'The negotiation between your genes and the environment begins on day one. Your optimal weight, writ by genes, appears to get edited early on by conditions even before birth, inside the womb. If a woman has high blood-sugar levels while she’s pregnant, her children are more likely to be overweight or obese, according to a study of almost 10,000 mother-child pairs. Maternal diabetes may influence a child’s obesity risk through a process called metabolic imprinting, says Teresa Hillier, an endocrinologist with Kaiser Permanente’s Center for Health Research and the study’s lead author. The implication is clear: weight may be established very early on, and obesity largely passed from mother to child. Numerous studies in both animals and humans have shown that a mother’s obesity directly increases her child’s risk for weight gain. The best advice for moms-to-be: get fit before you get pregnant. You’ll reduce your risk of complications during pregnancy and increase your chances of having a normal-weight child.'
        },
        {
          label: 'E',
          text: 'It’s the $64,000 question: Which diets work? It got people wondering: isn’t there a better way to diet? A study seemed to offer an answer. The paper compared two groups of adults: those who, after eating, secreted high levels of insulin, a hormone that sweeps blood sugar out of the bloodstream and promotes its storage as fat, and those who secreted less. Within each group, half were put on a low-fat diet and half on a low-glycemic-load diet. On average, the low-insulin-secreting group fared the same on both diets, losing nearly 10 pounds in the first six months—but they gained about half of it back by the end of the 18-month study. The high-insulin group didn’t do as well on the low-fat plan, losing about 4.5 pounds, and gaining back more than half by the end. But the most successful were the high-insulin-secretors on the low-glycemic-load diet. They lost nearly 13 pounds and kept it off.'
        },
        {
          label: 'F',
          text: 'What if your fat is caused not by diet or genes, but by germs—say, a virus? It sounds like a sci-fi horror movie, but research suggests some dimension of the obesity epidemic may be attributable to infection by common viruses, says Dhurandhar. The idea of “infectobesity” came to him 20 years ago when he was a young doctor treating obesity in Bombay. He discovered that a local avian virus, SMAM-1, caused chickens to die, sickened with organ damage but also, strangely, with lots of abdominal fat. In experiments, Dhurandhar found that SMAM-1-infected chickens became obese on the same diet as uninfected ones, which stayed svelte.'
        },
        {
          label: 'G',
          text: 'He later moved to the U.S. and onto a bona fide human virus, adenovirus 36 (AD-36). In the lab, every species of animal Dhurandhar infected with the virus became obese—chickens got fat, mice got fat, even rhesus monkeys at the zoo that picked up the virus from the environment suddenly gained 15 percent of their body weight upon exposure. In his latest studies, Dhurandhar has isolated a gene that, when blocked from expressing itself, seems to turn off the virus’s fattening power. Stem cells extracted from fat cells and then exposed to AD-36 reliably blossom into fat cells—but when stem cells are exposed to an AD-36 virus with the key gene inhibited, the stem cells don’t differentiate. The gene appears to be necessary and sufficient to trigger AD-36-related obesity, and the goal is to use the research to create a sort of obesity vaccine.'
        }
      ],
      groups: [
        {
          id: 't2-s3-g1',
          range: '27–31',
          type: 'matching_information',
          title: 'Questions 27–31',
          instructions: 'Reading Passage 3 has seven paragraphs, A–G. Which paragraph contains the following information? Write the correct letter, A–G. NB: You may use any letter more than once.',
          inputKind: 'select',
          options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
          questions: [
            { num: 27, prompt: 'evaluation on the effect of weight loss on different kinds of diets', answer: 'E', explanation: 'Đoạn E so sánh hiệu quả của low-fat diet và low-glycemic-load diet trên hai nhóm tiết insulin.' },
            { num: 28, prompt: 'an example of a research which includes the relatives of the participants', answer: 'D', explanation: 'Đoạn D nhắc đến nghiên cứu gần 10.000 cặp mẹ–con (mother-child pairs).' },
            { num: 29, prompt: 'an example of a group of people who did not regain weight immediately after weight loss', answer: 'C', explanation: 'Đoạn C nhắc đến hơn 5.000 thành viên NWCR giảm trung bình 66 pound và giữ được trong 5,5 năm.' },
            { num: 30, prompt: 'long-term hunger may appear to be acceptable to some of the participants during the period of losing weight program', answer: 'B', explanation: 'Đoạn B: "Some people might be able to tolerate chronic thirst, but the majority couldn’t stand it."' },
            { num: 31, prompt: 'a continuous experiment may lead to a practical application besides diet or hereditary resort', answer: 'G', explanation: 'Đoạn G: Nghiên cứu virus AD-36 nhằm mục tiêu tạo ra vắc-xin phòng béo phì ("obesity vaccine").' }
          ]
        },
        {
          id: 't2-s3-g2',
          range: '32–36',
          type: 'matching_features',
          title: 'Questions 32–36',
          instructions: 'Match each finding with the correct researcher, A–F. Write the correct letter, A–F. NB: You may use any letter more than once.',
          inputKind: 'select',
          options: ['A', 'B', 'C', 'D', 'E', 'F'],
          wordBank: [
            { key: 'A', text: 'Robert Berkowitz' },
            { key: 'B', text: 'Rudolph Leibel' },
            { key: 'C', text: 'Nikhil Dhurandhar' },
            { key: 'D', text: 'Deirdre Barrett' },
            { key: 'E', text: 'Jeffrey Friedman' },
            { key: 'F', text: 'Teresa Hillier' }
          ],
          questions: [
            { num: 32, prompt: 'A person’s weight is determined by the interaction of his/her DNA and the environment.', answer: 'F', explanation: 'Đoạn D (Teresa Hillier): "The negotiation between your genes and the environment begins on day one."' },
            { num: 33, prompt: 'Pregnant mothers who are overweight may risk their fetus in gaining weight.', answer: 'F', explanation: 'Đoạn D (Teresa Hillier): Mẹ tiểu đường thai kỳ/béo phì làm tăng nguy cơ béo phì ở con.' },
            { num: 34, prompt: 'The aim of losing weight should be keeping healthy rather than being attractive.', answer: 'E', explanation: 'Đoạn C (Jeffrey Friedman): "The goal shouldn’t be getting thin, but getting healthy."' },
            { num: 35, prompt: 'Small changes in lifestyle will not help in reducing much weight.', answer: 'D', explanation: 'Đoạn C (Deirdre Barrett): "Radical changes are necessary... People don’t lose weight by choosing the small fries or taking a little walk..."' },
            { num: 36, prompt: 'Researchers can be divided into different groups with their own point of view about weight loss.', answer: 'A', explanation: 'Đoạn A (Robert Berkowitz): "Everyone subscribes to their own little theory."' }
          ]
        },
        {
          id: 't2-s3-g3',
          range: '37–40',
          type: 'summary_completion',
          title: 'Questions 37–40',
          instructions: 'Complete the summary below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.',
          inputKind: 'text',
          wordLimit: 2,
          summaryTemplate: 'In Bombay Clinic, a young doctor who came up with the concept “infectobesity” believed that obesity is caused by a kind of virus. For years, he conducted experiments on {{37}}. Finally, later as he moved to America, he identified a new virus named {{38}} which proved to be a significant breakthrough in inducing more weight. Although there seems no way to eliminate the virus till now, a kind of {{39}} can be separated so as to block the effectiveness of the virus. In the future, the doctor is aiming at developing a new {{40}} which might effectively combat against the virus.',
          questions: [
            { num: 37, prompt: 'conducted experiments on _____', answer: 'Chickens', acceptedAnswers: ['chickens', 'chicken'], explanation: 'Đoạn F: "Dhurandhar found that SMAM-1-infected chickens became obese..."' },
            { num: 38, prompt: 'new virus named _____', answer: 'Adenovirus 36 / AD-36', acceptedAnswers: ['adenovirus 36', 'adenovirus36', 'ad-36', 'ad36'], explanation: 'Đoạn G: "...a bona fide human virus, adenovirus 36 (AD-36)."' },
            { num: 39, prompt: 'a kind of _____ can be separated', answer: 'Gene', acceptedAnswers: ['gene'], explanation: 'Đoạn G: "Dhurandhar has isolated a gene that, when blocked from expressing itself..."' },
            { num: 40, prompt: 'developing a new _____', answer: 'Vaccine', acceptedAnswers: ['vaccine'], explanation: 'Đoạn G: "...create a sort of obesity vaccine."' }
          ]
        }
      ]
    }
  ]
});
