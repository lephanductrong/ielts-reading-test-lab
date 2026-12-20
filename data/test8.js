window.IELTS_TESTS = window.IELTS_TESTS || [];

window.IELTS_TESTS.push({
  id: 'test-8',
  number: 8,
  title: 'IELTS Reading Test 8',
  source: 'IELTS Reading (Academic) Actual Tests (June–September 2021)',
  durationMinutes: 60,
  totalQuestions: 40,
  sections: [
    {
      id: 't8-s1',
      number: 1,
      title: 'Can We Believe Our Own Eyes?',
      subtitle: 'Types of optical illusions — physiological and cognitive — and how the brain interprets visual reality.',
      questionRange: '1–13',
      recommendedMinutes: 20,
      paragraphs: [
        { label: 'A', text: 'An optical illusion refers to a visually perceived image that is deceptive or misleading in that information transmitted from the eye to the brain is processed in a way that the related assumption or deduction does not represent the true physical reality. Our perceptions of what we think we see can be influenced by a number of external factors; ‘illusions’ can be classified into two main categories these being ‘physiological illusions’ and ‘cognitive’ illusions, the latter category can then be divided again into four sub-types.' },
        { label: 'B', text: 'Physiological illusions occur as a result of excessive stimulation of the eyes and brain which leads to a temporary state of confusion and mixed messages. For example, after exposure to extremely vivid lights, the eyes may need time to adapt and immediately after the stimulus, we may see things that would not be the norm. In the same way a contingent perceptual after-effect may be experienced after staring at a particular colour and the receptors in the brain may process subsequent colours inaccurately until overload has passed.' },
        { label: 'C', text: 'Cognitive illusions, on the other hand, are said to arise not as a result of neurone activity as with the aforementioned category, but due to assumptions we may consciously make based on our knowledge and experience of the world. The four categories of cognitive illusion are ‘ambiguous’ illusions, ‘distorting’ illusions, ‘paradox’ illusions and ‘fictional’ illusions. Inclusion of ‘fictional’ illusions into the cognitive group is somewhat misleading; however, as this type of illusion is unique in that it is only seen by an individual in a given situation and exists in no tangible form. A fictional illusion is in reality a hallucination which arises as a result of drug use or a brain condition such as schizophrenia.' },
        { label: 'D', text: 'Ambiguous illusions are pictures or objects which are structured in such a way that alternative perceptions of their structure are possible. Different individuals may instantly perceive the object or picture in a different way than another and, in fact, the same individual is often able to see and interpret the image or object in more than one form. A classic example of an ambiguous illusion is the Necker cube. This cube is a standard line drawing which our visual senses generally interpret as a three dimensional box. When the lines of the box cross, the picture intentionally does not define which is in front and which is behind. However, when individuals view the box, it is the automatic response of the mind to interpret what is seen. Generally our thought process patterns work in the way that we view objects from above; for this reason, when most people look at the Necker Cube they will interpret the lower left face as being the front of the box, the base of the front face being parallel to the floor as their thought processes convert the image to three dimensions. However, it is also possible to interpret the image differently in that the front of the box could also be seen to be in a different position.' },
        { label: 'E', text: 'The Necker Cube made contributions to researchers’ understanding of the human visual system, providing evidence that the brain is a neural network with two distinct and interchangeable states. It has also been used in epistemology – the study of knowledge – as evidence to disprove the theory upheld by ‘direct realism’ that the way the human mind perceives the world is the way the world actually is. To illustrate, with the Necker cube we are generally able to see one or both versions of a three dimensional cube, when in fact only a two dimensional drawing comprised of 12 lines exists.' },
        { label: 'F', text: 'Distorting illusions affect an individual’s ability to judge size, length, or curvature; the Muller-Lyer illusion which consists of three lines with arrow-like endings is a prime example. In this illusion the middle arrow has both arrow ends pointing out, while the line above it has arrow ends pointing in and the third and final line possesses one inward pointing and one outward pointing arrow end. Most respondents from certain backgrounds generally respond that the middle arrow is the longest (though all are in fact the same). However, cultural backgrounds affect perceptions related to this illusion; international research having shown that non-Western subjects, particularly those generally not exposed to rectangular shaped buildings and door frames in their day to day life, are less likely to misinterpret the true length of the three drawings.' },
        { label: 'G', text: 'Paradox illusions encourage the mind to believe that we are seeing something we know to be impossible. The Penrose Stairs and the Penrose Triangle, developed by Lionel Penrose are examples of models created to illustrate this phenomenon. Many naturally occurring optical illusions also exist. Throughout the world there are a number of locations where objects can be perceived to roll uphill; our cognitive and pre-learned knowledge inform us that this is impossible; however information received by the visual senses of observers creates conflict. These areas are often known as ‘gravity hills’ or ‘magnetic hills’ and are often popular with tourists; the mystical properties of the area often promoted vigorously to add mystique or claimed to arise as a result of the special properties and magnetic influence of the area’s land.' },
        { label: 'H', text: 'The scientific explanation for such phenomenon is that such areas are set on slightly sloping ground without a visible horizon against which to establish perspective. In addition, surrounding points of reference we would generally expect to be perpendicular, such as trees, are in fact on a slope. The interpretation of what observers believe they are experiencing is therefore confused, downward slopes may be perceived to be horizontal or tilting upwards and cars with hand brakes released on such ground appear to roll upwards when in fact they are rolling, as gravity dictates, in a downhill direction. While our innate sense of balance under normal situations helps us determine the inclination of the ground, interference from the visual stimuli as outlined above and lack of reference from points on the horizon can override this ability in such situations, especially if the gradient is gentle.' }
      ],
      groups: [
        {
          id: 't8-s1-g1',
          range: '1–3',
          type: 'short_answer',
          title: 'Questions 1–3',
          instructions: 'Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.',
          inputKind: 'text',
          wordLimit: 3,
          questions: [
            { num: 1, prompt: 'What type of illusion is a result of interference with neurone activity?', answer: 'Physiological', acceptedAnswers: ['physiological', 'physiological illusions', 'physiological illusion'], explanation: 'Đoạn B–C: ảo giác sinh lý (physiological illusions) bắt nguồn từ hoạt động của tế bào thần kinh (neurone activity).' },
            { num: 2, prompt: 'Which two factors influence the way we process information on a cognitive level?', answer: 'Knowledge and experience', acceptedAnswers: ['knowledge and experience', 'knowledge, experience'], explanation: 'Đoạn C: "based on our knowledge and experience of the world."' },
            { num: 3, prompt: 'Which theory holds that individuals see only the true reality of a situation?', answer: 'Direct realism', acceptedAnswers: ['direct realism'], explanation: 'Đoạn E: "the theory upheld by ‘direct realism’ that the way the human mind perceives the world is the way the world actually is."' }
          ]
        },
        {
          id: 't8-s1-g2',
          range: '4–8',
          type: 'matching_features',
          title: 'Questions 4–8',
          instructions: 'Classify the following as relating to A–D below.',
          inputKind: 'radio',
          options: [
            { key: 'A', text: 'Fictional illusions' },
            { key: 'B', text: 'Paradox illusions' },
            { key: 'C', text: 'Distorting illusions' },
            { key: 'D', text: 'Ambiguous illusions' }
          ],
          questions: [
            { num: 4, prompt: 'may be perceived differently by individuals of diverse ethnic origin', answer: 'C', explanation: 'Đoạn F: người không thuộc phương Tây ít hiểu sai ảo giác Muller-Lyer (distorting illusion) hơn.' },
            { num: 5, prompt: 'may override our natural ability to make rational judgement', answer: 'B', explanation: 'Đoạn G–H: ảo giác nghịch lý (paradox) khiến mắt lấn át khả năng cảm nhận thăng bằng và lý trí.' },
            { num: 6, prompt: 'may be interpreted differently even by the same subject', answer: 'D', explanation: 'Đoạn D: "the same individual is often able to see and interpret the image or object in more than one form."' },
            { num: 7, prompt: 'may result due to chemical stimulation', answer: 'A', explanation: 'Đoạn C: ảo giác tưởng tượng (fictional/hallucination) xảy ra do sử dụng chất kích thích (drug use).' },
            { num: 8, prompt: 'has been used to question the validity of arguments in a different field', answer: 'D', explanation: 'Đoạn E: khối lập phương Necker (ambiguous illusion) được dùng trong nhận thức luận (epistemology) để bác bỏ direct realism.' }
          ]
        },
        {
          id: 't8-s1-g3',
          range: '9–13',
          type: 'multiple_choice',
          title: 'Questions 9–13',
          instructions: 'Choose the correct letter, A, B, C or D.',
          inputKind: 'radio',
          diagramCaption: 'Necker Cube (Q10) & Muller-Lyer Illusion Diagrams (Q11)',
          diagramSvg: `<svg viewBox="0 0 640 240" width="100%" style="max-width:640px;display:block;margin:8px auto;" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
            <text x="160" y="18" text-anchor="middle" font-weight="700" fill="#1e293b">Q10: Necker Cube (Front Face?)</text>
            <g transform="translate(25,28)">
              <rect x="0" y="25" width="52" height="52" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
              <polygon points="0,25 22,5 74,5 52,25" fill="none" stroke="#0f172a" stroke-width="1.2"/>
              <line x1="74" y1="5" x2="74" y2="57" stroke="#0f172a" stroke-width="1.2"/>
              <line x1="52" y1="77" x2="74" y2="57" stroke="#0f172a" stroke-width="1.2"/>
              <line x1="22" y1="5" x2="22" y2="57" stroke="#0f172a" stroke-dasharray="2,2"/>
              <line x1="0" y1="77" x2="22" y2="57" stroke="#0f172a" stroke-dasharray="2,2"/>
              <line x1="22" y1="57" x2="74" y2="57" stroke="#0f172a" stroke-dasharray="2,2"/>
              <text x="26" y="55" text-anchor="middle" font-weight="700" fill="#0f172a">A</text>
            </g>
            <g transform="translate(120,28)">
              <rect x="22" y="5" width="52" height="52" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
              <rect x="0" y="25" width="52" height="52" fill="none" stroke="#0f172a" stroke-width="1.2"/>
              <line x1="0" y1="25" x2="22" y2="5" stroke="#0f172a" stroke-width="1.2"/>
              <line x1="52" y1="25" x2="74" y2="5" stroke="#0f172a" stroke-width="1.2"/>
              <line x1="52" y1="77" x2="74" y2="57" stroke="#0f172a" stroke-width="1.2"/>
              <text x="58" y="35" text-anchor="middle" font-weight="700" fill="#0f172a">B</text>
            </g>
            <g transform="translate(215,28)">
              <rect x="0" y="25" width="52" height="52" fill="none" stroke="#0f172a" stroke-width="1.2"/>
              <polygon points="0,77 22,57 74,57 52,77" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
              <polygon points="0,25 22,5 74,5 52,25" fill="none" stroke="#0f172a" stroke-width="1.2"/>
              <line x1="74" y1="5" x2="74" y2="57" stroke="#0f172a" stroke-width="1.2"/>
              <line x1="22" y1="5" x2="22" y2="57" stroke="#0f172a" stroke-dasharray="2,2"/>
              <text x="36" y="71" text-anchor="middle" font-weight="700" fill="#0f172a">C</text>
            </g>
            <text x="475" y="18" text-anchor="middle" font-weight="700" fill="#1e293b">Q11: Muller-Lyer Illusion</text>
            <g transform="translate(335,28)">
              <rect x="0" y="0" width="88" height="82" fill="#f8fafc" stroke="#94a3b8"/>
              <text x="8" y="14" font-weight="700">A</text>
              <line x1="20" y1="22" x2="68" y2="22" stroke="#0f172a" stroke-width="1.8"/>
              <polyline points="28,15 20,22 28,29" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <polyline points="60,15 68,22 60,29" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <line x1="20" y1="45" x2="68" y2="45" stroke="#0f172a" stroke-width="1.8"/>
              <polyline points="28,38 20,45 28,52" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <polyline points="76,38 68,45 76,52" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <line x1="20" y1="68" x2="68" y2="68" stroke="#0f172a" stroke-width="1.8"/>
              <polyline points="12,61 20,68 12,75" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <polyline points="76,61 68,68 76,75" fill="none" stroke="#0f172a" stroke-width="1.6"/>
            </g>
            <g transform="translate(432,28)">
              <rect x="0" y="0" width="88" height="82" fill="#f8fafc" stroke="#94a3b8"/>
              <text x="8" y="14" font-weight="700">B</text>
              <line x1="20" y1="22" x2="68" y2="22" stroke="#0f172a" stroke-width="1.8"/>
              <polyline points="28,15 20,22 28,29" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <polyline points="60,15 68,22 60,29" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <line x1="20" y1="45" x2="68" y2="45" stroke="#0f172a" stroke-width="1.8"/>
              <polyline points="12,38 20,45 12,52" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <polyline points="76,38 68,45 76,52" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <line x1="20" y1="68" x2="68" y2="68" stroke="#0f172a" stroke-width="1.8"/>
              <polyline points="28,61 20,68 28,75" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <polyline points="76,61 68,68 76,75" fill="none" stroke="#0f172a" stroke-width="1.6"/>
            </g>
            <g transform="translate(529,28)">
              <rect x="0" y="0" width="88" height="82" fill="#f8fafc" stroke="#94a3b8"/>
              <text x="8" y="14" font-weight="700">C</text>
              <line x1="20" y1="22" x2="68" y2="22" stroke="#0f172a" stroke-width="1.8"/>
              <polyline points="28,15 20,22 28,29" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <polyline points="76,15 68,22 76,29" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <line x1="20" y1="45" x2="68" y2="45" stroke="#0f172a" stroke-width="1.8"/>
              <polyline points="12,38 20,45 12,52" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <polyline points="76,38 68,45 76,52" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <line x1="20" y1="68" x2="68" y2="68" stroke="#0f172a" stroke-width="1.8"/>
              <polyline points="28,61 20,68 28,75" fill="none" stroke="#0f172a" stroke-width="1.6"/>
              <polyline points="60,61 68,68 60,75" fill="none" stroke="#0f172a" stroke-width="1.6"/>
            </g>
            <text x="320" y="145" text-anchor="middle" fill="#475569" font-size="10">Gợi ý đọc hình Q10: mặt trước bên trái phía dưới (lower left face). Q11: đường trên mũi tên hướng vào (in), giữa hướng ra (out), dưới 1 vào 1 ra.</text>
          </svg>`,
          questions: [
            {
              num: 9,
              prompt: 'Fictional illusions',
              options: [
                { key: 'A', text: 'may eventually lead to schizophrenia.' },
                { key: 'B', text: 'are the only type which are completely subjective.' },
                { key: 'C', text: 'are very similar to paradox illusions.' },
                { key: 'D', text: 'are typical of cognitive illusions.' }
              ],
              answer: 'B',
              explanation: 'Đoạn C: "only seen by an individual in a given situation and exists in no tangible form."'
            },
            {
              num: 10,
              prompt: 'According to ambiguous illusion theory, which face of the Necker Cube is interpreted to be the front of the box due to the general tendency to view objects from above?',
              options: [
                { key: 'A', text: 'Diagram A (lower left face shaded)' },
                { key: 'B', text: 'Diagram B (upper right face shaded)' },
                { key: 'C', text: 'Diagram C (bottom face shaded)' }
              ],
              answer: 'A',
              explanation: 'Đoạn D: "most people look at the Necker Cube they will interpret the lower left face as being the front of the box".'
            },
            {
              num: 11,
              prompt: 'Which diagram represents the Muller-Lyer illusion?',
              options: [
                { key: 'A', text: 'Diagram A' },
                { key: 'B', text: 'Diagram B' },
                { key: 'C', text: 'Diagram C' }
              ],
              answer: 'B',
              explanation: 'Đoạn F: đường giữa có hai đầu mũi tên hướng ra (pointing out), đường trên hướng vào (pointing in), đường thứ ba 1 vào 1 ra.'
            },
            {
              num: 12,
              prompt: 'The Penrose Stairs are an example of a model which',
              options: [
                { key: 'A', text: 'can persuade the viewer they are seeing something infeasible.' },
                { key: 'B', text: 'has disproven established theories on knowledge.' },
                { key: 'C', text: 'is a naturally occurring paradox illusion.' },
                { key: 'D', text: 'can be seen in a number of international locations.' }
              ],
              answer: 'A',
              explanation: 'Đoạn G: "encourage the mind to believe that we are seeing something we know to be impossible."'
            },
            {
              num: 13,
              prompt: 'Occurrences on ‘gravity’ or ‘magnetic’ hills result due to',
              options: [
                { key: 'A', text: 'the mineral content of soil in the area.' },
                { key: 'B', text: 'factors currently unexplained from a scientific perspective.' },
                { key: 'C', text: 'misleading natural points of reference.' },
                { key: 'D', text: 'rising slopes being misinterpreted as on a decline.' }
              ],
              answer: 'C',
              explanation: 'Đoạn H: không có đường chân trời rõ ràng và các điểm mốc như cây cối bị nghiêng.'
            }
          ]
        }
      ]
    },
    {
      id: 't8-s2',
      number: 2,
      title: 'Children’s Literature',
      subtitle: 'The historical shift in writing for children from instruction and morality to entertainment and shared readership.',
      questionRange: '14–26',
      recommendedMinutes: 20,
      paragraphs: [
        { label: 'A', text: 'Stories and poems aimed at children have an exceedingly long history: lullabies, for example, were sung in Roman times, and a few nursery games and rhymes are almost as ancient. Yet so far as written-down literature is concerned, while there were stories in print before 1700 that children often seized on when they had the chance, such as translations of Aesop’s fables, fairy-stories and popular ballads and romances, these were not aimed at young people in particular. Since the only genuinely child-oriented literature at this time would have been a few instructional works to help with reading and general knowledge, plus the odd Puritanical tract as an aid to morality, the only course for keen child readers was to read adult literature. This still occurs today, especially with adult thrillers or romances that include more exciting, graphic detail than is normally found in the literature for younger readers.' },
        { label: 'B', text: 'By the middle of the 18th century there were enough eager child readers, and enough parents glad to cater to this interest, for publishers to specialize in children’s books whose first aim was pleasure rather than education or morality. In Britain, a London merchant named Thomas Boreham produced Cajanus, The Swedish Giant in 1742, while the more famous John Newbery published A Little Pretty Pocket Book in 1744. Its contents – rhymes, stories, children’s games plus a free gift (‘A ball and a pincushion’) – in many ways anticipated the similar lucky-dip contents of children’s annuals this century. It is a tribute to Newbery’s flair that he hit upon a winning formula quite so quickly, to be pirated almost immediately in America.' },
        { label: 'C', text: 'Such pleasing levity was not to last. Influenced by Rousseau, whose Emile (1762) decreed that all books for children save Robinson Crusoe were a dangerous diversion, contemporary critics saw to it that children’s literature should be instructive and uplifting. Prominent among such voices was Mrs. Sarah Trimmer, whose magazine The Guardian of Education (1802) carried the first regular reviews of children’s books. It was she who condemned fairy-tales for their violence and general absurdity; her own stories, Fabulous Histories (1786) described talking animals who were always models of sense and decorum.' },
        { label: 'D', text: 'So the moral story for children was always threatened from within, given the way children have of drawing out entertainment from the sternest moralist. But the greatest blow to the improving children’s book was to come from an unlikely source indeed: early 19th-century interest in folklore. Both nursery rhymes, selected by James Orchard Halliwell for a folklore society in 1842, and collection of fairy-stories by the scholarly Grimm brothers, swiftly translated into English in 1823, soon rocketed to popularity with the young, quickly leading to new editions, each one more child-centered than the last. From now on younger children could expect stories written for their particular interest and with the needs of their own limited experience of life kept well to the fore. What eventually determined the reading of older children was often not the availability of special children’s literature as such but access to books that contained characters, such as young people or animals, with whom they could more easily empathize, or action, such as exploring or fighting, that made few demands on adult maturity or understanding.' },
        { label: 'E', text: 'The final apotheosis of literary childhood as something to be protected from unpleasant reality came with the arrival in the late 1930s of child-centered best-sellers intent on entertainment at its most escapist. In Britain novelists such as Enid Blyton and Richmal Crompton described children who were always free to have the most unlikely adventures, secure in the knowledge that nothing bad could ever happen to them in the end. The fact that war broke out again during her books’ greatest popularity fails to register at all in the self-enclosed world inhabited by Enid Blyton’s young characters. Reaction against such dream-worlds was inevitable after World War II, coinciding with the growth of paperback sales, children’s libraries and a new spirit of moral and social concern. Urged on by committed publishers and progressive librarians, writers slowly began to explore new areas of interest while also shifting the settings of their plots from the middle-class world to which their chiefly adult patrons had always previously belonged.' },
        { label: 'F', text: 'Critical emphasis, during this development, has been divided. For some, the most important task was to rid children’s books of the social prejudice and exclusiveness no longer found acceptable. Others concentrated more on the positive achievements of contemporary children’s literature. That writers of these works are now often recommended to the attentions of adult as well as child readers echoes the 19th-century belief that children’s literature can be shared by the generations, rather than being a defensive barrier between childhood and the necessary growth towards adult understanding.' }
      ],
      groups: [
        {
          id: 't8-s2-g1',
          range: '14–18',
          type: 'table_completion',
          title: 'Questions 14–18',
          instructions: 'Complete the table below. Choose NO MORE THAN TWO WORDS from Reading Passage 2 for each answer.',
          inputKind: 'text',
          wordLimit: 2,
          tableCaption: 'Development of Children’s Literature',
          tableHeaders: ['DATE', 'FEATURES', 'AIM', 'EXAMPLE'],
          tableRows: [
            ['Before 1700', 'Not aimed at young children', 'Education and morality', 'Puritanical tract'],
            ['By the middle of 18th century', 'Collection of {{14}} and games', 'Read for pleasure', 'A Little Pretty Pocket Book (exported to {{15}})'],
            ['Early 19th century', 'Growing interest in {{16}}', 'To be more children-centered', 'Nursery rhymes and {{17}}'],
            ['Late 1930s', 'Stories of harm-free {{18}}', 'Entertainment', 'Enid Blyton and Richmal Crompton’s novels']
          ],
          questions: [
            { num: 14, prompt: 'Collection of ___ and games', answer: 'rhymes, stories', acceptedAnswers: ['rhymes, stories', 'rhymes and stories', 'rhymes stories'], explanation: 'Đoạn B: "rhymes, stories, children’s games".' },
            { num: 15, prompt: 'exported to ___', answer: 'America', acceptedAnswers: ['america'], explanation: 'Đoạn B: "to be pirated almost immediately in America."' },
            { num: 16, prompt: 'Growing interest in ___', answer: 'folklore', acceptedAnswers: ['folklore'], explanation: 'Đoạn D: "early 19th-century interest in folklore."' },
            { num: 17, prompt: 'Nursery rhymes and ___', answer: 'fairy-stories', acceptedAnswers: ['fairy-stories', 'fairy-tale', 'fairy-tale stories', 'fairy tales', 'fairy story'], explanation: 'Đoạn D: "Both nursery rhymes... and collection of fairy-stories".' },
            { num: 18, prompt: 'Stories of harm-free ___', answer: 'adventures', acceptedAnswers: ['adventures', 'adventure'], explanation: 'Đoạn E: "the most unlikely adventures, secure in the knowledge that nothing bad could ever happen to them".' }
          ]
        },
        {
          id: 't8-s2-g2',
          range: '19–21',
          type: 'matching_features',
          title: 'Questions 19–21',
          instructions: 'Look at the following people and the list of statements below. Match each person with the correct statement, A–E.',
          inputKind: 'select',
          options: [
            { key: 'A', text: 'Wrote criticisms of children’s literature' },
            { key: 'B', text: 'Used animals to demonstrate the absurdity of fairy tales' },
            { key: 'C', text: 'Was not a writer originally' },
            { key: 'D', text: 'Translated a book into English' },
            { key: 'E', text: 'Didn’t write in the English language' }
          ],
          questions: [
            { num: 19, prompt: 'Thomas Boreham', answer: 'C', explanation: 'Đoạn B: "a London merchant named Thomas Boreham".' },
            { num: 20, prompt: 'Mrs. Sarah Trimmer', answer: 'A', explanation: 'Đoạn C: bà phê phán truyện cổ tích trong tạp chí The Guardian of Education.' },
            { num: 21, prompt: 'Grimm Brothers', answer: 'E', explanation: 'Đoạn D: truyện của anh em Grimm được dịch sang tiếng Anh năm 1823 (không viết bằng tiếng Anh).' }
          ]
        },
        {
          id: 't8-s2-g3',
          range: '22–26',
          type: 'true_false_not_given',
          title: 'Questions 22–26',
          instructions: 'Do the following statements agree with the information given in Reading Passage 2? Write TRUE, FALSE or NOT GIVEN.',
          inputKind: 'radio',
          options: [
            { key: 'TRUE', text: 'TRUE' },
            { key: 'FALSE', text: 'FALSE' },
            { key: 'NOT GIVEN', text: 'NOT GIVEN' }
          ],
          questions: [
            { num: 22, prompt: 'Children didn’t start to read books until 1700.', answer: 'FALSE', explanation: 'Đoạn A: trước 1700 trẻ em đã đọc sách người lớn và truyện ngụ ngôn.' },
            { num: 23, prompt: 'Sarah Trimmer believed that children’s books should set good examples.', answer: 'TRUE', explanation: 'Đoạn C: các câu chuyện của bà dùng động vật làm tấm gương chuẩn mực.' },
            { num: 24, prompt: 'Parents were concerned about the violence in children’s books.', answer: 'NOT GIVEN', explanation: 'Bài chỉ nêu bà Trimmer lên án bạo lực, không nói phụ huynh lo ngại.' },
            { num: 25, prompt: 'An interest in the folklore changed the direction of the development of children’s books.', answer: 'TRUE', explanation: 'Đoạn D: hứng thú với văn hóa dân gian giáng đòn lớn vào dòng sách đạo đức và khiến sách hướng tới trẻ em hơn.' },
            { num: 26, prompt: 'Today children’s book writers believe their works should appeal to both children and adults.', answer: 'TRUE', explanation: 'Đoạn F: các tác phẩm hiện nay thường được khuyến khích cho cả người lớn lẫn trẻ em đọc.' }
          ]
        }
      ]
    },
    {
      id: 't8-s3',
      number: 3,
      title: 'Soviet’s New Working Week',
      subtitle: 'Historian investigates how Stalin changed the calendar to keep the Soviet people continually at work.',
      questionRange: '27–40',
      recommendedMinutes: 20,
      paragraphs: [
        { label: 'A', text: '“There are no fortresses that Bolsheviks cannot storm”. With these words, Stalin expressed the dynamic self-confidence of the Soviet Union’s Five Year Plan: weak and backward Russia was to turn overnight into a powerful modern industrial country. Between 1928 and 1932, production of coal, iron and steel increased at a fantastic rate, and new industrial cities sprang up, along with the world’s biggest dam. Everyone’s life was affected, as collectivised farming drove millions from the land to swell the industrial proletariat. Private enterprise disappeared in city and country, leaving the State supreme under the dictatorship of Stalin. Unlimited enthusiasm was the mood of the day, with the Communists believing that iron will and hard-working manpower alone would bring about a new world.' },
        { label: 'B', text: 'Enthusiasm spread to time itself, in the desire to make the state a huge efficient machine, where not a moment would be wasted, especially in the workplace. Lenin had already been intrigued by the ideas of the American Frederick Winslow Taylor (1856–1915), whose time-motion studies had discovered ways of stream-lining effort so that every worker could produce the maximum. The Bolsheviks were also great admirers of Henry Ford’s assembly line mass production and of his Fordson tractors that were imported by the thousands. The engineers who came with them to train their users helped spread what became a real cult of Ford. Emulating and surpassing such capitalist models formed part of the training of the new Soviet Man, a heroic figure whose unlimited capacity for work would benefit everyone in the dynamic new society. All this culminated in the Plan, which has been characterized as the triumph of the machine, where workers would become supremely efficient robot-like creatures.' },
        { label: 'C', text: 'Yet this was Communism whose goals had always included improving the lives of the proletariat. One major step in that direction was the sudden announcement in 1927 that reduced the working day from eight to seven hours. In January 1929, all industries were ordered to adopt the shorter day by the end of the Plan. Workers were also to have an extra hour off on the eve of Sundays and holidays. Typically though, the state took away more than it gave, for this was part of a scheme to increase production by establishing a three-shift system. This meant that the factories were open day and night and that many had to work at highly undesirable hours.' },
        { label: 'D', text: 'Hardly had that policy been announced, though, then Yuri Larin, who had been a close associate of Lenin and architect of his radical economic policy, came up with an idea for even greater efficiency. Workers were free and plants were closed on Sundays. Why not abolish that wasted day by instituting a continuous workweek so that the machines could operate to their full capacity every day of the week? When Larin presented his ideas to the Congress of Soviets in May 1929, no one paid much attention. Soon after, though, he got the ear of Stalin, who approved. Suddenly, in June, the Soviet press was filled with articles praising the new scheme. In August, the Council of Peoples’ Commissars ordered that the continuous workweek be brought into immediate effect, during the height of enthusiasm for the Plan, whose goals the new schedule seemed guaranteed to forward.' },
        { label: 'E', text: 'The idea seemed simple enough but turned out to be very complicated in practice. Obviously, the workers couldn’t be made to work seven days a week, nor should their total work hours be increased. The solution was ingenious: a new five-day week would have the workers on the job for four days, with the fifth day free; holidays would be reduced from ten to five, and the extra hour off on the eve of rest days would be abolished. Staggering the rest-days between groups of workers meant that each worker would spend the same number of hours on the job, but the factories would be working a full 360 days a year instead of 300. The 360 divided neatly into 72 five-day weeks. Workers in each establishment (at first factories, then stores and offices) were divided into five groups, each assigned a colour which appeared on the new Uninterrupted Work Week calendars distributed all over the country. Colour-coding was a valuable mnemonic device since workers might have trouble remembering what their day off was going to be, for it would change every week. A glance at the colour on the calendar would reveal the free day, and allow workers to plan their activities. This system, however, did not apply to construction or seasonal occupations, which followed a six-day week, or to factories or mines which had to close regularly for maintenance: they also had a six-day week, whether interrupted (with the same day off for everyone) or continuous. In all cases, though, Sunday was treated like any other day.' },
        { label: 'F', text: 'Official propaganda touted the material and cultural benefits of the new scheme. Workers would get more rest; production and employment would increase (for more workers would be needed to keep the factories running continuously); the standard of living would improve. Leisure time would be more rationally employed, for cultural activities (theatre, clubs, sports) would no longer have to be crammed into a weekend, but could flourish every day, with their facilities far less crowded. Shopping would be easier for the same reasons. Ignorance and superstition, as represented by organized religion, would suffer a mortal blow, since 80 per cent of the workers would be on the job on any given Sunday. The only objection concerned the family, where normally more than one member was working: well, the Soviets insisted, the narrow family was far less important than the vast common good and besides, arrangements could be made for husband and wife to share a common schedule. In fact, the regime had long wanted to weaken or sideline the two greatest potential threats to its total dominance: organised religion and the nuclear family. Religion succumbed, but the family, as even Stalin finally had to admit, proved much more resistant.' },
        { label: 'G', text: 'The continuous work week, hailed as a Utopia where time itself was conquered and the sluggish Sunday abolished forever, spread like an epidemic. According to official figures, 63 per cent of industrial workers were so employed by April 1930; in June, all industry was ordered to convert during the next year. The fad reached its peak in October when it affected 73 per cent of workers. In fact, many managers simply claimed that their factories had gone over to the new week, without actually applying it. Conforming to the demands of the Plan was important; practical matters could wait. By then, though, problems were becoming obvious. Most serious (though never officially admitted), the workers hated it. Coordination of family schedules was virtually impossible and usually ignored, so husbands and wives only saw each other before or after work; rest days were empty without any loved ones to share them – even friends were likely to be on a different schedule. Confusion reigned: the new plan was introduced haphazardly, with some factories operating five-, six- and seven-day weeks at the same time, and the workers often not getting their rest days at all.' },
        { label: 'H', text: 'The Soviet government might have ignored all that (it didn’t depend on public approval), but the new week was far from having the vaunted effect on production. With the complicated rotation system, the work teams necessarily found themselves doing different kinds of work in successive weeks. Machines, no longer consistently in the hands of people who knew how to tend them, were often poorly maintained or even broken. Workers lost a sense of responsibility for the special tasks they had normally performed.' },
        { label: 'I', text: 'As a result, the new week started to lose ground. Stalin’s speech of June 1931, which criticised the “depersonalised labor” its too hasty application had brought, marked the beginning of the end. In November, the government ordered the widespread adoption of the six-day week, which had its own calendar, with regular breaks on the 6th, 12th, 18th, 24th, and 30th, with Sunday usually as a working day. By July 1935, only 26 per cent of workers still followed the continuous schedule, and the six-day week was soon on its way out. Finally, in 1940, as part of the general reversion to more traditional methods, both the continuous five-day week and the novel six-day week were abandoned, and Sunday returned as the universal day of rest. A bold but typically ill-conceived experiment was at an end.' }
      ],
      groups: [
        {
          id: 't8-s3-g1',
          range: '27–34',
          type: 'matching_headings',
          title: 'Questions 27–34',
          instructions: 'Choose the correct heading for each paragraph (A, B, D–I) from the list of headings below (i–xii). (Example: Paragraph C = v)',
          inputKind: 'select',
          options: [
            { key: 'i', text: 'Benefits of the new scheme and its resistance' },
            { key: 'ii', text: 'Making use of the once wasted weekends' },
            { key: 'iii', text: 'Cutting work hours for better efficiency' },
            { key: 'iv', text: 'Optimism of the great future' },
            { key: 'v', text: 'Negative effects on the production itself' },
            { key: 'vi', text: 'Soviet Union’s five-year plan' },
            { key: 'vii', text: 'The abolishment of the new work-week scheme' },
            { key: 'viii', text: 'The Ford model' },
            { key: 'ix', text: 'Reaction from factory workers and their families' },
            { key: 'x', text: 'The color-coding scheme' },
            { key: 'xi', text: 'Establishing a three-shift system' },
            { key: 'xii', text: 'Foreign inspiration' }
          ],
          questions: [
            { num: 27, prompt: 'Paragraph A', answer: 'iv', explanation: 'Đoạn A: tinh thần lạc quan và nhiệt huyết vô hạn về Kế hoạch 5 năm. (Theo đáp án sách: iv)' },
            { num: 28, prompt: 'Paragraph B', answer: 'xii', explanation: 'Đoạn B: học hỏi từ các mô hình phương Tây (Frederick Winslow Taylor và Henry Ford).' },
            { num: 29, prompt: 'Paragraph D', answer: 'ii', explanation: 'Đoạn D: bãi bỏ ngày Chủ nhật "lãng phí" để nhà máy chạy liên tục.' },
            { num: 30, prompt: 'Paragraph E', answer: 'x', explanation: 'Đoạn E: hệ thống lịch mã hóa màu sắc (colour-coding) cho 5 nhóm công nhân.' },
            { num: 31, prompt: 'Paragraph F', answer: 'i', explanation: 'Đoạn F: tuyên truyền lợi ích và sự kháng cự từ thiết chế gia đình.' },
            { num: 32, prompt: 'Paragraph G', answer: 'ix', explanation: 'Đoạn G: công nhân căm ghét lịch mới và gia đình không thể sắp xếp thời gian bên nhau.' },
            { num: 33, prompt: 'Paragraph H', answer: 'v', explanation: 'Đoạn H: tác động tiêu cực tới sản xuất (máy móc hỏng, mất tinh thần trách nhiệm).' },
            { num: 34, prompt: 'Paragraph I', answer: 'vii', explanation: 'Đoạn I: bãi bỏ tuần làm việc mới vào năm 1940 và quay lại ngày nghỉ Chủ nhật.' }
          ]
        },
        {
          id: 't8-s3-g2',
          range: '35–37',
          type: 'multiple_choice',
          title: 'Questions 35–37',
          instructions: 'Choose the correct letter, A, B, C or D.',
          inputKind: 'radio',
          questions: [
            {
              num: 35,
              prompt: 'According to paragraph A, the Soviet’s five-year plan was a success because',
              options: [
                { key: 'A', text: 'Bolsheviks built a strong fortress.' },
                { key: 'B', text: 'Russia was weak and backward.' },
                { key: 'C', text: 'industrial production increased.' },
                { key: 'D', text: 'Stalin was confident about the Soviet’s potential.' }
              ],
              answer: 'C',
              explanation: 'Đoạn A: "production of coal, iron and steel increased at a fantastic rate".'
            },
            {
              num: 36,
              prompt: 'Daily working hours were cut from eight to seven to',
              options: [
                { key: 'A', text: 'improve the lives of all people' },
                { key: 'B', text: 'boost industrial productivity.' },
                { key: 'C', text: 'get rid of undesirable work hours.' },
                { key: 'D', text: 'change the already established three-shift work system.' }
              ],
              answer: 'B',
              explanation: 'Đoạn C: thực chất nhằm tăng sản lượng bằng cách thiết lập hệ thống 3 ca.'
            },
            {
              num: 37,
              prompt: 'Many factory managers claimed to have complied with the demands of the new work week because',
              options: [
                { key: 'A', text: 'they were pressurized by the state to do so.' },
                { key: 'B', text: 'they believed there would not be any practical problems.' },
                { key: 'C', text: 'they were able to apply it.' },
                { key: 'D', text: 'workers hated the new plan.' }
              ],
              answer: 'A',
              explanation: 'Đoạn G: "Conforming to the demands of the Plan was important; practical matters could wait."'
            }
          ]
        },
        {
          id: 't8-s3-g3',
          range: '38–40',
          type: 'short_answer',
          title: 'Questions 38–40',
          instructions: 'Answer the questions below using NO MORE THAN TWO WORDS from the passage for each answer.',
          inputKind: 'text',
          wordLimit: 2,
          questions: [
            { num: 38, prompt: 'Whose ideas of continuous work week did Stalin approve and help to implement?', answer: 'Yuri Larin', acceptedAnswers: ['yuri larin'], explanation: 'Đoạn D: Yuri Larin trình bày ý tưởng và được Stalin phê duyệt.' },
            { num: 39, prompt: 'What method was used to help workers to remember the rotation of their off days?', answer: 'Colour-coding', acceptedAnswers: ['colour-coding', 'colour', 'color-coding', 'color'], explanation: 'Đoạn E: "Colour-coding was a valuable mnemonic device".' },
            { num: 40, prompt: 'What was the most resistant force to the new work week scheme?', answer: 'Family', acceptedAnswers: ['family', 'the family', 'nuclear family'], explanation: 'Đoạn F: "the family, as even Stalin finally had to admit, proved much more resistant."' }
          ]
        }
      ]
    }
  ]
});
