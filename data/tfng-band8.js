/* IELTS Reading Band 8: True/False/Not Given Practice Data
   15 practice sets (95 questions) + Band 8 strategy, 7 traps & 5-step process */
window.IELTS_TFNG_BAND8 = {
  title: 'IELTS Reading band 8: luyện True/False/Not Given',
  subtitle: 'Chiến thuật Band 8 • Dec 21, 2026 • @Na',
  generalInstructions: 'Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.',
  guide: {
    introTitle: 'Chiến thuật True/False/Not Given cho band 8',
    intro: 'Với dạng True/False/Not Given, đa số lỗi không nằm ở từ vựng mà ở chỗ nhầm FALSE với NOT GIVEN. Phần này tập trung sửa đúng điểm đó.',
    definitions: [
      {
        label: 'TRUE',
        color: 'success',
        text: 'câu hỏi nói cùng một ý với bài, thường được diễn đạt bằng từ khác (paraphrase).'
      },
      {
        label: 'FALSE',
        color: 'danger',
        text: 'bài nói điều ngược lại, hoặc có thông tin mâu thuẫn trực tiếp với câu hỏi.'
      },
      {
        label: 'NOT GIVEN',
        color: 'warning',
        text: 'bài không cho đủ thông tin để khẳng định hay bác bỏ câu hỏi.'
      }
    ],
    keyQuestion: 'Câu hỏi mà học sinh nên tự hỏi mỗi lần: “Bài có nói điều NGƯỢC LẠI không?” Nếu có, đó là FALSE. Nếu bài im lặng hoặc chỉ nói một phần, đó là NOT GIVEN. Đừng hỏi “bài có nói điều này không”, vì câu đó không phân biệt được FALSE và NOT GIVEN.',
    traps: [
      {
        num: 1,
        title: 'Dùng hiểu biết thực tế',
        detail: 'Câu hỏi có thể đúng ngoài đời nhưng bài không nhắc tới, nên vẫn là NOT GIVEN.'
      },
      {
        num: 2,
        title: 'Từ chỉ mức độ và tần suất',
        detail: 'all, most, some, only, always, often, never. Bài viết “often”, câu hỏi viết “always” thì thường là FALSE. Bài viết “a large proportion”, câu hỏi viết “most” thì là NOT GIVEN, vì “một tỷ lệ lớn” chưa chắc đã quá 50%.'
      },
      {
        num: 3,
        title: 'So sánh không có trong bài',
        detail: 'Bài nói về A và B nhưng không so sánh chúng, còn câu hỏi nói “A more than B”, vậy là NOT GIVEN.'
      },
      {
        num: 4,
        title: 'Nguyên nhân - kết quả tự suy ra',
        detail: 'Hai việc xảy ra cùng lúc không có nghĩa bài nói việc này gây ra việc kia.'
      },
      {
        num: 5,
        title: 'Chữ “first”, năm tháng, con số',
        detail: 'Câu hỏi có “the first”, “the largest”, “the only” thì phải tìm được đúng từ đó (hoặc ý tương đương) trong bài.'
      },
      {
        num: 6,
        title: 'Ý kiến và sự thật',
        detail: 'Bài viết “some researchers believe” hoặc “most likely”, câu hỏi viết như một điều chắc chắn (“it is certain”, “all scientists agree”) thì là FALSE.'
      },
      {
        num: 7,
        title: 'Khớp từ khóa nhưng lệch một chi tiết',
        detail: 'Đúng chủ đề, đúng từ, nhưng sai chủ thể, sai thời gian hoặc sai đối tượng. Đây là lý do phải đọc cả câu chứ không dừng ở từ khóa.'
      }
    ],
    steps: [
      'Gạch chân từ khóa khó bị paraphrase (tên riêng, năm, số liệu) và khoanh tròn từ “nguy hiểm” (only, all, first, more than, because, always).',
      'Scan tìm vị trí. Câu hỏi TFNG đi theo thứ tự của bài, nên câu 3 nằm giữa câu 2 và câu 4.',
      'Đọc kỹ 2–3 câu quanh vị trí tìm được, không đọc lướt.',
      'So từng phần: chủ thể, hành động, mức độ, thời gian. Lệch một phần là đủ để không phải TRUE.',
      'Sau khoảng 90 giây vẫn không tìm thấy thông tin, tạm chọn NOT GIVEN, đánh dấu và đi tiếp.'
    ],
    usage: [
      'Đề 1–5 ở mức cơ bản, đề 6–10 trung bình, đề 11–15 khó hơn với nhiều bẫy về ý kiến và mức độ.',
      'Mỗi đề nên làm trong 6–8 phút để quen áp lực thời gian.',
      'Với mỗi câu, yêu cầu học sinh chép lại câu bằng chứng trong bài. Với NOT GIVEN, học sinh ghi “bài chỉ nói..., không nói...”. Bước này chậm lúc đầu nhưng là cách nhanh nhất để hết nhầm FALSE với NOT GIVEN.',
      'Khi chữa bài, xếp mỗi câu sai vào một trong bảy bẫy ở trên. Sau vài đề, học sinh sẽ thấy mình hay sai ở 1–2 bẫy cố định và chỉ cần sửa đúng chỗ đó.'
    ]
  },
  sets: [
    {
      id: 'tfng-1',
      num: 1,
      title: 'The history of the pencil',
      level: 'basic',
      levelLabel: 'Cơ bản',
      suggestedMinutes: 7,
      paragraphs: [
        'In the mid-sixteenth century, a large deposit of graphite was discovered near Borrowdale in the English Lake District. Local shepherds reportedly used the soft, dark material to mark their sheep, and it was not long before people realised it could also be used for writing. Because the graphite was too brittle to hold on its own, early users wrapped sticks of it in string or sheepskin.',
        'The Borrowdale deposit was unusually pure, and for many years England enjoyed something close to a monopoly on high-quality pencils. Graphite became so valuable that the mine was guarded, and stealing from it was eventually made a serious crime.',
        'Other countries had to find alternatives. In 1795, the French engineer Nicolas-Jacques Conté developed a method of mixing powdered graphite with clay and firing the mixture in a kiln. This process had two advantages: it made use of lower-grade graphite, and by changing the proportion of clay, manufacturers could control how hard or soft the pencil was. The basic technique is still used today.',
        'The familiar yellow colour came much later. According to a popular account, some of the best graphite in the late nineteenth century came from China, and a few American manufacturers painted their pencils yellow, a colour associated with Chinese royalty, to suggest quality. The idea caught on, and yellow remains the most common colour for pencils in North America.'
      ],
      questions: [
        {
          num: 1,
          statement: 'Early pencils consisted of graphite with no covering.',
          answer: 'FALSE',
          explanation: 'Bài nói người dùng quấn than chì bằng “string or sheepskin”, tức là có lớp bọc.',
          trap: 7
        },
        {
          num: 2,
          statement: 'Taking graphite from the Borrowdale mine was at one point treated as a serious offence.',
          answer: 'TRUE',
          explanation: '“stealing from it was eventually made a serious crime” = serious offence.',
          trap: null
        },
        {
          num: 3,
          statement: 'Conté’s method only worked with very pure graphite.',
          answer: 'FALSE',
          explanation: 'Phương pháp của Conté “made use of lower-grade graphite”, ngược với “only very pure”.',
          trap: 2
        },
        {
          num: 4,
          statement: 'Conté’s process allowed the hardness of a pencil to be adjusted.',
          answer: 'TRUE',
          explanation: 'Thay đổi tỷ lệ đất sét để “control how hard or soft the pencil was”.',
          trap: null
        },
        {
          num: 5,
          statement: 'Yellow pencils were more expensive than other pencils in the nineteenth century.',
          answer: 'NOT GIVEN',
          explanation: 'Bài nói màu vàng gợi chất lượng, không nhắc tới giá.',
          trap: 3
        },
        {
          num: 6,
          statement: 'Yellow is the most widely used pencil colour in Europe.',
          answer: 'NOT GIVEN',
          explanation: 'Bài chỉ nói về North America, không nói về châu Âu.',
          trap: 7
        }
      ]
    },
    {
      id: 'tfng-2',
      num: 2,
      title: 'Bees in the city',
      level: 'basic',
      levelLabel: 'Cơ bản',
      suggestedMinutes: 7,
      paragraphs: [
        'Over the past two decades, beehives have appeared on rooftops in cities such as London, Paris and New York. Supporters argue that urban beekeeping helps to reverse the decline of bee populations, and many companies have installed hives on their office buildings as part of their environmental commitments.',
        'However, some ecologists are less enthusiastic. Honeybees are a single, domesticated species, and most of the bees in decline are wild species, such as bumblebees and solitary bees. One study in London found that the number of hives in the city more than doubled between 2008 and 2013, while the amount of flowering plants available to bees did not increase at the same rate. The researchers warned that too many honeybees could compete with wild bees for limited food.',
        'Urban beekeepers point out that cities can offer bees certain advantages. Gardens, parks and roadside verges often contain a greater variety of plants than intensively farmed countryside, where large areas may be planted with a single crop, and city bees may be exposed to fewer agricultural pesticides. Honey produced in cities is sometimes found to be of high quality, although it can contain traces of pollutants.',
        'Most experts agree that planting more flowers is a more effective way to help wild bees than adding new hives.'
      ],
      questions: [
        {
          num: 1,
          statement: 'Some businesses keep bees on their buildings to show they care about the environment.',
          answer: 'TRUE',
          explanation: '“as part of their environmental commitments”.',
          trap: null
        },
        {
          num: 2,
          statement: 'Most of the bee species that are declining are not honeybees.',
          answer: 'TRUE',
          explanation: '“most of the bees in decline are wild species”, không phải honeybee.',
          trap: null
        },
        {
          num: 3,
          statement: 'In London, the supply of flowers grew faster than the number of hives between 2008 and 2013.',
          answer: 'FALSE',
          explanation: 'Số tổ ong tăng gấp đôi, còn hoa “did not increase at the same rate”.',
          trap: 7
        },
        {
          num: 4,
          statement: 'Wild bees in London have already decreased because of competition from honeybees.',
          answer: 'NOT GIVEN',
          explanation: 'Các nhà nghiên cứu chỉ cảnh báo “could compete”, không nói ong hoang đã giảm vì lý do này.',
          trap: 4
        },
        {
          num: 5,
          statement: 'Farmland usually offers bees a wider range of plants than urban areas.',
          answer: 'FALSE',
          explanation: 'Vườn và công viên trong thành phố có “a greater variety of plants” so với vùng canh tác thâm canh.',
          trap: null
        },
        {
          num: 6,
          statement: 'City honey sells for a higher price than honey from the countryside.',
          answer: 'NOT GIVEN',
          explanation: 'Bài nói chất lượng mật, không nói giá bán.',
          trap: 3
        }
      ]
    },
    {
      id: 'tfng-3',
      num: 3,
      title: 'Sleep and memory',
      level: 'basic',
      levelLabel: 'Cơ bản',
      suggestedMinutes: 7,
      paragraphs: [
        'Scientists have long suspected that sleep plays an important role in memory, but only in recent decades have experiments begun to show how. One widely studied idea is that during deep sleep, the brain ‘replays’ information gathered during the day, transferring it from the hippocampus, a region involved in forming new memories, to the cortex, where it can be stored for longer.',
        'In a typical experiment, volunteers learn a list of word pairs in the evening and are tested the next morning. Those who sleep normally tend to remember more than those who are kept awake for the same period. Interestingly, the benefit appears even after a short daytime nap, provided the nap includes some deep sleep.',
        'Not all types of memory seem to be affected in the same way. Facts and events appear to benefit mostly from deep sleep, while some researchers believe that skills, such as playing a musical instrument, are strengthened during a lighter stage of sleep. This claim, however, remains controversial.',
        'Lack of sleep before learning also matters. Students who stay up all night before an exam may find it harder to take in new information the following day, because a tired brain is less able to form memories in the first place. Despite this, surveys suggest that a large proportion of university students regularly sacrifice sleep during exam periods.'
      ],
      questions: [
        {
          num: 1,
          statement: 'The connection between sleep and memory was unknown until recent decades.',
          answer: 'FALSE',
          explanation: '“Scientists have long suspected”: mối liên hệ đã được nghi ngờ từ lâu, chỉ cách thức mới được làm rõ gần đây.',
          trap: 7
        },
        {
          num: 2,
          statement: 'Deep sleep is believed to help move information from the hippocampus to the cortex.',
          answer: 'TRUE',
          explanation: '“transferring it from the hippocampus ... to the cortex”.',
          trap: null
        },
        {
          num: 3,
          statement: 'A nap can improve memory only if it lasts at least an hour.',
          answer: 'NOT GIVEN',
          explanation: 'Điều kiện bài nêu là giấc ngắn có deep sleep, không nói gì về độ dài một tiếng.',
          trap: 5
        },
        {
          num: 4,
          statement: 'All scientists agree that musical skills improve during light sleep.',
          answer: 'FALSE',
          explanation: '“some researchers believe ... This claim, however, remains controversial”, tức là không phải ai cũng đồng ý.',
          trap: 6
        },
        {
          num: 5,
          statement: 'Being tired reduces the brain’s ability to create new memories.',
          answer: 'TRUE',
          explanation: '“a tired brain is less able to form memories”.',
          trap: null
        },
        {
          num: 6,
          statement: 'Most university students sleep less during exam periods.',
          answer: 'NOT GIVEN',
          explanation: '“a large proportion” chưa chắc là “most” (hơn 50%).',
          trap: 2
        }
      ]
    },
    {
      id: 'tfng-4',
      num: 4,
      title: 'Mangrove forests',
      level: 'basic',
      levelLabel: 'Cơ bản',
      suggestedMinutes: 7,
      paragraphs: [
        'Mangroves are trees and shrubs that grow along tropical and subtropical coastlines, in places where few other plants can survive. Their roots are regularly covered by salt water, and many species have developed special ways of dealing with this. Some filter out most of the salt as water enters their roots, while others get rid of it through their leaves.',
        'Mangrove forests provide a number of benefits to people living nearby. Their dense root systems slow down waves and reduce coastal erosion, and they can offer some protection against storm surges. They also serve as nurseries for many species of fish, which shelter among the roots when young before moving out to sea. As a result, local fishing communities often depend on healthy mangroves. In addition, mangroves store large amounts of carbon, much of it in the waterlogged soil beneath them, where it may remain for centuries.',
        'Despite these benefits, large areas of mangrove forest were cleared during the second half of the twentieth century, mainly to make way for shrimp farms, rice fields and coastal development. In recent years, many countries have launched replanting programmes. Results have been mixed: in some projects a high proportion of young trees died because they were planted in places where mangroves had never naturally grown.'
      ],
      questions: [
        {
          num: 1,
          statement: 'Mangroves are found only in tropical regions.',
          answer: 'FALSE',
          explanation: 'Bài viết “tropical and subtropical”, nên không phải “only tropical”.',
          trap: 2
        },
        {
          num: 2,
          statement: 'All mangrove species remove salt in the same way.',
          answer: 'FALSE',
          explanation: 'Một số loài lọc muối ở rễ, số khác thải qua lá: hai cách khác nhau.',
          trap: 2
        },
        {
          num: 3,
          statement: 'Mangroves can help reduce coastal erosion.',
          answer: 'TRUE',
          explanation: '“reduce coastal erosion”.',
          trap: null
        },
        {
          num: 4,
          statement: 'Young fish use mangrove roots for shelter.',
          answer: 'TRUE',
          explanation: 'Cá con “shelter among the roots when young”.',
          trap: null
        },
        {
          num: 5,
          statement: 'Shrimp farming was the single largest cause of mangrove loss in the twentieth century.',
          answer: 'NOT GIVEN',
          explanation: 'Bài liệt kê ba nguyên nhân nhưng không xếp hạng cái nào lớn nhất.',
          trap: 5
        },
        {
          num: 6,
          statement: 'Some replanting projects failed because trees were planted in unsuitable locations.',
          answer: 'TRUE',
          explanation: 'Cây chết vì trồng ở nơi “mangroves had never naturally grown” = unsuitable locations.',
          trap: null
        }
      ]
    },
    {
      id: 'tfng-5',
      num: 5,
      title: 'The early bicycle',
      level: 'basic',
      levelLabel: 'Cơ bản',
      suggestedMinutes: 7,
      paragraphs: [
        'The first machine that could be described as a bicycle was built in 1817 by Karl von Drais, a German inventor. Known as the ‘running machine’, it had two wheels but no pedals; riders pushed themselves along with their feet. It enjoyed a brief period of popularity among wealthy young men, but it was difficult to steer, and several cities banned it from pavements.',
        'Pedals were added to the front wheel in the 1860s, most likely in France. Because each turn of the pedals produced only one turn of the wheel, makers soon realised that a larger front wheel would allow riders to travel further with each push. This led to the ‘high-wheeler’ of the 1870s, whose front wheel could be well over a metre in diameter. It was fast but dangerous, and falls over the handlebars were common.',
        'The design that most closely resembles modern bicycles, the ‘safety bicycle’, appeared in the 1880s. It had two wheels of similar size and a chain that drove the rear wheel. Combined with the air-filled rubber tyre, patented by John Boyd Dunlop in 1888, it made cycling more comfortable and attracted a much wider range of riders, including many women.'
      ],
      questions: [
        {
          num: 1,
          statement: 'Von Drais’s machine was moved forward by the rider’s feet pushing against the ground.',
          answer: 'TRUE',
          explanation: 'Không có bàn đạp, “riders pushed themselves along with their feet”.',
          trap: null
        },
        {
          num: 2,
          statement: 'Von Drais made a large profit from his invention.',
          answer: 'NOT GIVEN',
          explanation: 'Bài không nhắc lợi nhuận của von Drais.',
          trap: 1
        },
        {
          num: 3,
          statement: 'It is certain that pedals were first added to bicycles in France.',
          answer: 'FALSE',
          explanation: '“most likely in France” chỉ là khả năng cao, không phải “certain”.',
          trap: 6
        },
        {
          num: 4,
          statement: 'Falls from the high-wheeler were rare.',
          answer: 'FALSE',
          explanation: '“falls over the handlebars were common”.',
          trap: null
        },
        {
          num: 5,
          statement: 'Women were among the new groups of people who took up cycling after the safety bicycle appeared.',
          answer: 'TRUE',
          explanation: 'Xe safety bicycle thu hút “a much wider range of riders, including many women”.',
          trap: null
        },
        {
          num: 6,
          statement: 'Dunlop’s tyre was first used on racing bicycles.',
          answer: 'NOT GIVEN',
          explanation: 'Bài chỉ nói Dunlop đăng ký bằng sáng chế năm 1888, không nói lốp dùng đầu tiên cho xe đua.',
          trap: 5
        }
      ]
    },
    {
      id: 'tfng-6',
      num: 6,
      title: 'Roman concrete',
      level: 'medium',
      levelLabel: 'Trung bình',
      suggestedMinutes: 7,
      paragraphs: [
        'Many Roman structures, including harbour walls that have stood in seawater for two thousand years, are still in remarkably good condition. Modern concrete, by contrast, often begins to crack and crumble within a few decades, particularly in marine environments. This difference has led researchers to look closely at how the Romans made their concrete.',
        'Roman builders mixed lime with volcanic ash, much of it taken from the area around the Bay of Naples. When seawater seeped into harbour structures made from this mixture, it reacted with the ash to form new minerals, which filled small cracks and actually made the material stronger over time.',
        'More recently, scientists studying samples from a Roman site found small white lumps of lime scattered through the concrete. These had previously been dismissed as evidence of poor mixing. The researchers suggest instead that they were the result of mixing the lime while it was still hot, and that they may have allowed the concrete to repair itself: when water entered a crack, it dissolved some of the lime, which then hardened again and sealed the gap.',
        'Some engineers believe these findings could help produce more durable and environmentally friendly building materials. Others note that Roman concrete was considerably weaker than modern concrete when first set, and would be unsuitable for tall buildings and other structures that must carry heavy loads.'
      ],
      questions: [
        {
          num: 1,
          statement: 'Modern concrete tends to last longer in seawater than Roman concrete.',
          answer: 'FALSE',
          explanation: 'Bê tông hiện đại nứt trong vài thập kỷ, “particularly in marine environments”, còn tường cảng La Mã đứng 2.000 năm.',
          trap: null
        },
        {
          num: 2,
          statement: 'The Romans used volcanic ash from a single location only.',
          answer: 'FALSE',
          explanation: '“much of it” từ vùng Bay of Naples, nghĩa là không phải tất cả đều từ một nơi.',
          trap: 2
        },
        {
          num: 3,
          statement: 'Roman builders understood the chemical reaction between seawater and volcanic ash.',
          answer: 'NOT GIVEN',
          explanation: 'Bài mô tả phản ứng hóa học nhưng không nói người La Mã có hiểu nó hay không.',
          trap: 1
        },
        {
          num: 4,
          statement: 'The white lumps in the concrete were once thought to be a sign of careless work.',
          answer: 'TRUE',
          explanation: '“dismissed as evidence of poor mixing” = careless work.',
          trap: null
        },
        {
          num: 5,
          statement: 'According to the researchers, the lumps could help close cracks when water got into the concrete.',
          answer: 'TRUE',
          explanation: 'Vôi tan ra rồi cứng lại, “sealed the gap”.',
          trap: null
        },
        {
          num: 6,
          statement: 'Roman concrete would be a suitable material for modern skyscrapers.',
          answer: 'FALSE',
          explanation: '“unsuitable for tall buildings”.',
          trap: null
        }
      ]
    },
    {
      id: 'tfng-7',
      num: 7,
      title: 'Endangered languages',
      level: 'medium',
      levelLabel: 'Trung bình',
      suggestedMinutes: 7,
      paragraphs: [
        'Of the roughly 7,000 languages spoken in the world today, linguists estimate that around 40 per cent are endangered. A language is usually considered endangered when children stop learning it as their first language at home. Once this happens, the number of speakers tends to fall steadily as older generations die.',
        'Language loss rarely happens because a community chooses to abandon its language. More often, it is the result of economic and social pressure. Parents may believe that their children will have better job prospects if they speak a national or global language, and schools may teach only in the dominant language.',
        'The loss of a language can mean the loss of knowledge. Many indigenous languages contain detailed vocabulary for local plants, animals and weather patterns, some of which has never been recorded in writing.',
        'There have been some notable attempts to revive languages. Hebrew, which for centuries was used mainly in religious and written contexts, became the everyday language of millions in the twentieth century. In Wales and New Zealand, schools in which children are taught entirely in Welsh and Māori have helped increase the number of young speakers. Nonetheless, linguists caution that such successes depend on long-term government support and on the enthusiasm of the community itself.'
      ],
      questions: [
        {
          num: 1,
          statement: 'More than half of the world’s languages are currently endangered.',
          answer: 'FALSE',
          explanation: 'Khoảng 40%, không phải hơn một nửa.',
          trap: 5
        },
        {
          num: 2,
          statement: 'A language is generally seen as endangered when it is no longer passed on to children at home.',
          answer: 'TRUE',
          explanation: '“when children stop learning it as their first language at home”.',
          trap: null
        },
        {
          num: 3,
          statement: 'Teachers often punish children for speaking minority languages at school.',
          answer: 'NOT GIVEN',
          explanation: 'Bài chỉ nói trường có thể dạy bằng ngôn ngữ chính, không nói giáo viên phạt học sinh.',
          trap: 1
        },
        {
          num: 4,
          statement: 'Some indigenous knowledge about the natural world exists only in spoken form.',
          answer: 'TRUE',
          explanation: 'Một phần từ vựng “has never been recorded in writing”.',
          trap: null
        },
        {
          num: 5,
          statement: 'Hebrew had completely disappeared before it was revived.',
          answer: 'FALSE',
          explanation: 'Tiếng Hebrew vẫn được dùng “in religious and written contexts”, nên chưa biến mất hoàn toàn.',
          trap: 1
        },
        {
          num: 6,
          statement: 'Welsh-medium schools have been more successful than Māori-medium schools.',
          answer: 'NOT GIVEN',
          explanation: 'Bài nêu cả hai là thành công nhưng không so sánh.',
          trap: 3
        }
      ]
    },
    {
      id: 'tfng-8',
      num: 8,
      title: 'Vertical farming',
      level: 'medium',
      levelLabel: 'Trung bình',
      suggestedMinutes: 7,
      paragraphs: [
        'Vertical farms grow crops indoors, in stacked layers, often in converted warehouses close to cities. Plants are usually grown without soil, their roots supplied with water containing nutrients, and LED lights replace sunlight. Because conditions can be controlled precisely, crops can be harvested all year round, and pesticides are rarely needed.',
        'Supporters claim that vertical farming uses up to 95 per cent less water than conventional agriculture and that, since it can be located near consumers, it reduces the distance food has to travel. However, the industry faces a major obstacle: electricity. Lighting, heating and cooling account for a large share of running costs, and several well-funded vertical farming companies in Europe and the United States have gone out of business in recent years, partly because of rising energy prices.',
        'At present, vertical farms grow mainly leafy greens and herbs, which grow quickly and can be sold at relatively high prices. Staple crops such as wheat and rice are rarely grown this way, as the cost of the electricity needed would make them far more expensive than crops grown in fields.',
        'Some analysts believe vertical farming will become more competitive as renewable energy becomes cheaper, but few expect it to replace traditional agriculture.'
      ],
      questions: [
        {
          num: 1,
          statement: 'Vertical farms typically rely on artificial light rather than sunlight.',
          answer: 'TRUE',
          explanation: '“LED lights replace sunlight”.',
          trap: null
        },
        {
          num: 2,
          statement: 'Crops in vertical farms can only be harvested in certain seasons.',
          answer: 'FALSE',
          explanation: '“harvested all year round”.',
          trap: null
        },
        {
          num: 3,
          statement: 'Supporters’ claims about water use have been confirmed by independent studies.',
          answer: 'NOT GIVEN',
          explanation: 'Đây là lời “supporters claim”, bài không nói có nghiên cứu độc lập xác nhận hay bác bỏ.',
          trap: 6
        },
        {
          num: 4,
          statement: 'Energy costs contributed to the failure of some vertical farming businesses.',
          answer: 'TRUE',
          explanation: 'Các công ty phá sản “partly because of rising energy prices”.',
          trap: null
        },
        {
          num: 5,
          statement: 'Leafy greens are grown in vertical farms partly because they can be sold at a good price.',
          answer: 'TRUE',
          explanation: 'Rau lá “can be sold at relatively high prices”.',
          trap: null
        },
        {
          num: 6,
          statement: 'Most analysts expect vertical farming to take the place of traditional farming.',
          answer: 'FALSE',
          explanation: '“few expect it to replace traditional agriculture”.',
          trap: 2
        }
      ]
    },
    {
      id: 'tfng-9',
      num: 9,
      title: 'The honeyguide',
      level: 'medium',
      levelLabel: 'Trung bình',
      suggestedMinutes: 7,
      paragraphs: [
        'In parts of sub-Saharan Africa, people and a wild bird cooperate to find honey. The greater honeyguide feeds on beeswax, but it cannot easily break into bees’ nests, which are often hidden inside trees. Human honey-hunters, on the other hand, can open the nests but may struggle to find them.',
        'When a honeyguide wants to lead a person to a nest, it approaches with a distinctive chattering call and flies from tree to tree in the direction of the nest. Once the honey-hunters have opened the nest, often using smoke to calm the bees, and removed the honey, the bird eats the wax that is left behind.',
        'Research in Mozambique has shown that this relationship is a two-way conversation. Honey-hunters of the Yao people use a special trilling sound to call honeyguides. In experiments, birds responded to this sound far more often than to other human sounds, and they were more likely to lead people to nests. In Tanzania, Hadza honey-hunters use a different, whistled call, suggesting that the signals are learned locally rather than being the same everywhere.',
        'Unfortunately, the practice is declining in many areas as people buy sugar and commercially produced honey instead.'
      ],
      questions: [
        {
          num: 1,
          statement: 'Honeyguides eat honey as their main food.',
          answer: 'FALSE',
          explanation: 'Chim ăn sáp ong (beeswax), không phải mật.',
          trap: 7
        },
        {
          num: 2,
          statement: 'Honeyguides lead people by flying towards the nest in stages.',
          answer: 'TRUE',
          explanation: '“flies from tree to tree in the direction of the nest” = in stages.',
          trap: null
        },
        {
          num: 3,
          statement: 'Honey-hunters always use smoke when opening nests.',
          answer: 'FALSE',
          explanation: 'Bài viết “often using smoke”, không phải “always”.',
          trap: 2
        },
        {
          num: 4,
          statement: 'In the Mozambique experiments, birds reacted more to the Yao call than to other human sounds.',
          answer: 'TRUE',
          explanation: 'Chim phản ứng “far more often than to other human sounds”.',
          trap: null
        },
        {
          num: 5,
          statement: 'The Hadza call attracts honeyguides more successfully than the Yao call.',
          answer: 'NOT GIVEN',
          explanation: 'Bài chỉ nói hai tiếng gọi khác nhau, không so sánh hiệu quả.',
          trap: 3
        },
        {
          num: 6,
          statement: 'Honeyguides have stopped guiding people in areas where honey-hunting has declined.',
          answer: 'NOT GIVEN',
          explanation: 'Bài nói tập tục đang mai một ở phía con người, không nói gì về hành vi của chim.',
          trap: 4
        }
      ]
    },
    {
      id: 'tfng-10',
      num: 10,
      title: 'Standing desks',
      level: 'medium',
      levelLabel: 'Trung bình',
      suggestedMinutes: 7,
      paragraphs: [
        'Office workers in many countries spend more than half of their waking hours sitting down. Over the past fifteen years, a growing body of research has linked long periods of sitting with a higher risk of heart disease, type 2 diabetes and early death. In response, standing desks have become a common sight in offices.',
        'However, the evidence that standing desks improve health is limited. Studies show that people who are given a standing desk do reduce their sitting time, typically by around one hour per day at first, but this effect often becomes smaller after several months as the novelty wears off. Moreover, standing still for long periods has its own risks, including back pain and problems with the veins in the legs.',
        'Many researchers now argue that the key is not standing instead of sitting but movement. Short walks, taking the stairs and changing position regularly appear to be more beneficial than simply standing. One study of office workers found that those who took a brief walk every 30 minutes had lower blood sugar levels after meals than those who sat continuously.',
        'Employers who want to improve staff health may therefore need to do more than buy new furniture; they may also need to change workplace habits, for example by holding walking meetings.'
      ],
      questions: [
        {
          num: 1,
          statement: 'Research has connected sitting for long periods with several health problems.',
          answer: 'TRUE',
          explanation: 'Ngồi lâu liên quan đến bệnh tim, tiểu đường type 2 và tử vong sớm.',
          trap: null
        },
        {
          num: 2,
          statement: 'There is strong evidence that standing desks make workers healthier.',
          answer: 'FALSE',
          explanation: '“the evidence ... is limited” mâu thuẫn với “strong evidence”.',
          trap: 2
        },
        {
          num: 3,
          statement: 'The reduction in sitting time from standing desks usually increases over time.',
          answer: 'FALSE',
          explanation: 'Hiệu quả “becomes smaller after several months”.',
          trap: null
        },
        {
          num: 4,
          statement: 'Standing for long periods can cause health problems.',
          answer: 'TRUE',
          explanation: '“back pain and problems with the veins in the legs”.',
          trap: null
        },
        {
          num: 5,
          statement: 'Walking every 30 minutes helped office workers lose weight.',
          answer: 'NOT GIVEN',
          explanation: 'Nghiên cứu đo đường huyết (blood sugar), không đo cân nặng.',
          trap: 7
        },
        {
          num: 6,
          statement: 'Standing desks are more expensive than ordinary desks.',
          answer: 'NOT GIVEN',
          explanation: 'Bài không nhắc giá bàn.',
          trap: 1
        }
      ]
    },
    {
      id: 'tfng-11',
      num: 11,
      title: 'The Mpemba effect',
      level: 'hard',
      levelLabel: 'Khó',
      suggestedMinutes: 8,
      paragraphs: [
        'The idea that hot water can freeze faster than cold water sounds absurd, yet it has been reported for centuries. Aristotle mentioned it, as did Francis Bacon and René Descartes. The effect is now named after Erasto Mpemba, a Tanzanian schoolboy who in 1963 noticed that a hot ice-cream mixture froze before a cooler one. When he asked his teacher about it, he was told he must be confused, but a visiting physics professor, Denis Osborne, later carried out experiments with him, and the two published their results in 1969.',
        'Since then, numerous explanations have been proposed. Hot water evaporates more quickly, so a hot sample may lose mass and therefore have less water to freeze. Dissolved gases, which are less soluble in hot water, might alter how freezing occurs. Convection currents inside the container may also play a role, as may the way the container rests on the surface of the freezer.',
        'The difficulty is that the effect itself is hard to reproduce. Small differences in the shape of the container, the type of freezer, or even how ‘freezing’ is defined (the appearance of the first ice crystals or the complete solidification of the water) can change the result. A careful study published in 2016 found no evidence of the effect when these variables were controlled, and its authors suggested that earlier positive results could be explained by errors in measurement.',
        'Not everyone accepts this conclusion. Some physicists argue that the effect is real but only appears under particular conditions, and related behaviour has been observed in certain other physical systems. For now, the question remains open, and the Mpemba effect continues to be a popular subject for school science projects precisely because the answer is not settled.'
      ],
      questions: [
        {
          num: 1,
          statement: 'The phenomenon was first noticed by Mpemba.',
          answer: 'FALSE',
          explanation: 'Aristotle, Bacon và Descartes đã nhắc tới hiện tượng này từ trước. Hiệu ứng chỉ được đặt theo tên Mpemba.',
          trap: 5
        },
        {
          num: 2,
          statement: 'Mpemba’s teacher initially doubted his observation.',
          answer: 'TRUE',
          explanation: 'Giáo viên nói cậu “must be confused”.',
          trap: null
        },
        {
          num: 3,
          statement: 'Osborne was the first scientist to test the effect in a laboratory.',
          answer: 'NOT GIVEN',
          explanation: 'Bài không nói Osborne là người đầu tiên, cũng không nói thí nghiệm làm trong phòng lab.',
          trap: 5
        },
        {
          num: 4,
          statement: 'Hot water contains more dissolved gas than cold water.',
          answer: 'FALSE',
          explanation: 'Khí hòa tan “less soluble in hot water”, nên nước nóng chứa ít khí hơn.',
          trap: 7
        },
        {
          num: 5,
          statement: 'The way freezing is defined can affect whether the effect is observed.',
          answer: 'TRUE',
          explanation: 'Cách định nghĩa “freezing” là một trong những yếu tố “can change the result”.',
          trap: null
        },
        {
          num: 6,
          statement: 'The 2016 study settled the debate about the Mpemba effect.',
          answer: 'FALSE',
          explanation: '“Not everyone accepts this conclusion ... the question remains open”.',
          trap: 6
        },
        {
          num: 7,
          statement: 'Physicists who believe the effect is real disagree about which explanation is correct.',
          answer: 'NOT GIVEN',
          explanation: 'Bài nói có nhà vật lý tin hiệu ứng có thật, nhưng không nói họ bất đồng về cách giải thích.',
          trap: 4
        }
      ]
    },
    {
      id: 'tfng-12',
      num: 12,
      title: 'The QWERTY keyboard',
      level: 'hard',
      levelLabel: 'Khó',
      suggestedMinutes: 8,
      paragraphs: [
        'The arrangement of letters found on most English-language keyboards, known as QWERTY after the first six letters of the top row, dates back to the typewriters of the 1870s. It is commonly said that the inventor, Christopher Latham Sholes, designed the layout deliberately to slow typists down so that the metal arms of the machine would not jam. This explanation, though widely repeated, is not well supported. Sholes went through many different arrangements over several years, and some historians argue that the layout was shaped largely by the needs of telegraph operators, who were among the earliest users of the machine.',
        'What is clear is that QWERTY spread because of commercial success rather than proven efficiency. In 1873 Sholes sold the rights to the manufacturer Remington, whose machines became popular, and once typists had been trained on one layout, there was little reason for offices to switch.',
        'Alternatives have been proposed. The best known is the Dvorak layout, patented in 1936, which places the most commonly used letters on the middle row. Its supporters claimed it allowed much faster typing, and some early studies seemed to confirm this. However, several of these studies were carried out by Dvorak himself, and later independent research found the advantage to be small.',
        'Economists have used the story of QWERTY as an example of ‘path dependence’: the idea that an early, perhaps accidental, choice can become locked in, even if better options later appear. Critics of this interpretation reply that if Dvorak offered only a modest improvement, the decision to keep QWERTY may simply have been sensible, given the cost of retraining millions of typists.'
      ],
      questions: [
        {
          num: 1,
          statement: 'There is strong evidence that QWERTY was designed to reduce typing speed.',
          answer: 'FALSE',
          explanation: 'Cách giải thích này “is not well supported”.',
          trap: 6
        },
        {
          num: 2,
          statement: 'Sholes tried a number of keyboard arrangements before settling on QWERTY.',
          answer: 'TRUE',
          explanation: '“went through many different arrangements over several years”.',
          trap: null
        },
        {
          num: 3,
          statement: 'Telegraph operators were the first group to buy Remington typewriters in large numbers.',
          answer: 'NOT GIVEN',
          explanation: '“among the earliest users” không đồng nghĩa với nhóm đầu tiên mua số lượng lớn máy Remington.',
          trap: 5
        },
        {
          num: 4,
          statement: 'QWERTY became dominant mainly because it was shown to be the most efficient layout.',
          answer: 'FALSE',
          explanation: '“commercial success rather than proven efficiency”.',
          trap: null
        },
        {
          num: 5,
          statement: 'Dvorak himself was involved in some of the research that supported his layout.',
          answer: 'TRUE',
          explanation: '“several of these studies were carried out by Dvorak himself”.',
          trap: null
        },
        {
          num: 6,
          statement: 'Independent studies found that Dvorak typists were significantly faster.',
          answer: 'FALSE',
          explanation: 'Nghiên cứu độc lập thấy lợi thế “small”, không phải “significantly”.',
          trap: 2
        },
        {
          num: 7,
          statement: 'The writer believes that keeping QWERTY was a mistake.',
          answer: 'NOT GIVEN',
          explanation: 'Tác giả trình bày cả quan điểm của các nhà kinh tế lẫn người phản biện, không nêu ý kiến riêng.',
          trap: 6
        }
      ]
    },
    {
      id: 'tfng-13',
      num: 13,
      title: 'Urban heat islands',
      level: 'hard',
      levelLabel: 'Khó',
      suggestedMinutes: 8,
      paragraphs: [
        'On a hot summer evening, the centre of a large city can be several degrees warmer than the surrounding countryside. This phenomenon, known as the urban heat island, occurs because materials such as concrete and asphalt absorb heat during the day and release it slowly at night, while the lack of vegetation means less cooling through evaporation. Heat produced by vehicles, air-conditioning units and industry adds to the problem.',
        'The consequences are not merely a matter of comfort. During heatwaves, deaths tend to rise more sharply in cities than in rural areas, and the elderly and people living in poorly ventilated housing are particularly vulnerable. Higher temperatures also increase demand for air-conditioning, which in turn releases more heat into the streets outside.',
        'City authorities have experimented with a range of responses. Planting trees is among the most popular, since trees provide shade and release moisture. Some cities, including Los Angeles, have coated streets with light-coloured materials that reflect more sunlight. Early trials reported lower surface temperatures, but some researchers have pointed out that reflected light can raise the temperature felt by pedestrians, so the overall benefit is still being assessed. ‘Green roofs’, covered with plants, can cool individual buildings, though their effect on the temperature of a whole neighbourhood is thought to be modest.',
        'Experts generally agree that no single measure is sufficient, and that the most effective strategies combine several approaches, adapted to the climate and layout of each city.'
      ],
      questions: [
        {
          num: 1,
          statement: 'Concrete and asphalt lose heat quickly after sunset.',
          answer: 'FALSE',
          explanation: 'Chúng “release it slowly at night”.',
          trap: null
        },
        {
          num: 2,
          statement: 'Air-conditioning can make the urban heat island effect worse.',
          answer: 'TRUE',
          explanation: 'Nhiệt từ điều hòa “adds to the problem” và thải thêm nhiệt ra đường.',
          trap: null
        },
        {
          num: 3,
          statement: 'Most heat-related deaths in cities are among elderly people.',
          answer: 'NOT GIVEN',
          explanation: 'Người già “particularly vulnerable”, nhưng bài không nói họ chiếm phần lớn số ca tử vong.',
          trap: 2
        },
        {
          num: 4,
          statement: 'Los Angeles was the first city to use reflective street coatings.',
          answer: 'NOT GIVEN',
          explanation: 'Los Angeles chỉ là một ví dụ (“including”), không phải thành phố đầu tiên.',
          trap: 5
        },
        {
          num: 5,
          statement: 'Reflective coatings have been shown to make streets feel cooler for people walking on them.',
          answer: 'FALSE',
          explanation: 'Ánh sáng phản xạ “can raise the temperature felt by pedestrians”.',
          trap: 7
        },
        {
          num: 6,
          statement: 'Green roofs are believed to have a large impact on neighbourhood temperatures.',
          answer: 'FALSE',
          explanation: 'Tác động lên cả khu phố “is thought to be modest”.',
          trap: 2
        },
        {
          num: 7,
          statement: 'Experts think cities should use a combination of measures.',
          answer: 'TRUE',
          explanation: '“the most effective strategies combine several approaches”.',
          trap: null
        }
      ]
    },
    {
      id: 'tfng-14',
      num: 14,
      title: 'Reading on paper and on screens',
      level: 'hard',
      levelLabel: 'Khó',
      suggestedMinutes: 8,
      paragraphs: [
        'As more reading moves from paper to screens, researchers have asked whether the medium affects how well people understand what they read. A review of studies published between 2000 and 2017, covering more than 170,000 participants, found that readers generally understood information texts slightly better on paper than on screens. Interestingly, this advantage did not appear for narrative texts such as stories.',
        'The gap also seemed to be widening over time rather than narrowing. This surprised some researchers, who had expected that younger generations, having grown up with digital devices, would read just as well on screens. One proposed explanation is that people associate screens with quick, shallow activities such as checking messages, and therefore read less carefully. Supporting this idea, several studies found that the paper advantage was larger when readers were under time pressure.',
        'Readers also tend to be overconfident about their understanding when reading on screens. In some experiments, participants who read digitally predicted they would perform better on a comprehension test than they actually did, while paper readers’ predictions were more accurate.',
        'None of this means that screens should be avoided. Digital texts offer advantages such as searchability, adjustable text size and immediate access to large amounts of material. Several researchers suggest that the solution lies in teaching students strategies for reading deeply on screens, rather than in returning to paper.'
      ],
      questions: [
        {
          num: 1,
          statement: 'The review found that screen readers understood all types of text less well than paper readers.',
          answer: 'FALSE',
          explanation: 'Lợi thế của giấy “did not appear for narrative texts”.',
          trap: 2
        },
        {
          num: 2,
          statement: 'Some researchers had not expected the difference between paper and screens to grow.',
          answer: 'TRUE',
          explanation: 'Việc khoảng cách ngày càng lớn “surprised some researchers”.',
          trap: null
        },
        {
          num: 3,
          statement: 'Young people read less carefully on screens than older people do.',
          answer: 'NOT GIVEN',
          explanation: 'Bài không so sánh người trẻ với người lớn tuổi.',
          trap: 3
        },
        {
          num: 4,
          statement: 'The advantage of paper was greater when readers had limited time.',
          answer: 'TRUE',
          explanation: '“larger when readers were under time pressure”.',
          trap: null
        },
        {
          num: 5,
          statement: 'Paper readers were better at judging how well they had understood a text.',
          answer: 'TRUE',
          explanation: 'Dự đoán của người đọc giấy “were more accurate”.',
          trap: null
        },
        {
          num: 6,
          statement: 'Researchers recommend that schools return to printed textbooks.',
          answer: 'FALSE',
          explanation: 'Giải pháp là dạy kỹ năng đọc trên màn hình “rather than ... returning to paper”.',
          trap: null
        },
        {
          num: 7,
          statement: 'Digital texts are cheaper to produce than printed ones.',
          answer: 'NOT GIVEN',
          explanation: 'Bài liệt kê ưu điểm của bản số nhưng không nhắc chi phí.',
          trap: 1
        }
      ]
    },
    {
      id: 'tfng-15',
      num: 15,
      title: 'Octopus intelligence',
      level: 'hard',
      levelLabel: 'Khó',
      suggestedMinutes: 8,
      paragraphs: [
        'Octopuses are often described as the most intelligent invertebrates. In laboratory studies they have learned to unscrew jar lids, find their way through mazes and recognise individual human keepers, sometimes reacting differently to people who have treated them unkindly. Some species have been observed carrying coconut shells across the sea floor and using them as shelters, behaviour that some researchers regard as a form of tool use.',
        'What makes octopus intelligence especially interesting is that it evolved quite separately from that of mammals and birds. The last common ancestor of octopuses and humans, which lived more than 500 million years ago, was probably a simple worm-like creature. Octopus brains are also organised very differently: roughly two-thirds of their neurons are located not in the central brain but in the arms, which can carry out some actions with a degree of independence.',
        'This intelligence is puzzling in another way. Animals that develop complex learning abilities are usually long-lived and social, as is the case with primates, dolphins and crows. Most octopuses, by contrast, live for only one or two years and spend most of that time alone. One theory is that the loss of a protective shell during evolution forced their ancestors to rely on flexible behaviour to escape predators and find food.',
        'Growing awareness of these abilities has influenced policy. In 2022 the United Kingdom recognised octopuses as sentient beings in law, following a government-commissioned review of the evidence. Proposals to farm octopuses commercially have also drawn strong criticism from scientists and animal-welfare groups.'
      ],
      questions: [
        {
          num: 1,
          statement: 'Octopuses can behave differently towards different people.',
          answer: 'TRUE',
          explanation: '“reacting differently to people who have treated them unkindly”.',
          trap: null
        },
        {
          num: 2,
          statement: 'All researchers agree that carrying coconut shells counts as tool use.',
          answer: 'FALSE',
          explanation: 'Chỉ “some researchers regard” đây là dùng công cụ.',
          trap: 6
        },
        {
          num: 3,
          statement: 'Octopuses and mammals inherited their intelligence from a shared intelligent ancestor.',
          answer: 'FALSE',
          explanation: 'Trí thông minh “evolved quite separately”, tổ tiên chung chỉ là sinh vật giống giun đơn giản.',
          trap: 4
        },
        {
          num: 4,
          statement: 'Most of an octopus’s neurons are found outside its central brain.',
          answer: 'TRUE',
          explanation: 'Khoảng hai phần ba nơ-ron nằm ở các xúc tu.',
          trap: null
        },
        {
          num: 5,
          statement: 'Octopuses that live in groups learn faster than solitary ones.',
          answer: 'NOT GIVEN',
          explanation: 'Bài nói bạch tuộc phần lớn sống một mình, không so sánh con sống theo bầy với con sống đơn độc.',
          trap: 3
        },
        {
          num: 6,
          statement: 'The UK’s legal decision was based partly on a review of scientific evidence.',
          answer: 'TRUE',
          explanation: '“following a government-commissioned review of the evidence”.',
          trap: null
        },
        {
          num: 7,
          statement: 'Octopus farming has been banned in several countries.',
          answer: 'NOT GIVEN',
          explanation: 'Bài chỉ nói đề xuất nuôi bị chỉ trích, không nói nước nào đã cấm.',
          trap: 4
        }
      ]
    }
  ]
};
