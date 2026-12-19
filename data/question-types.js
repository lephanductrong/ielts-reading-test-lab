// Danh mục chuẩn các dạng bài IELTS Academic Reading
// Dùng cho việc chấm điểm, thống kê dạng bài thường sai và đưa ra lời khuyên kĩ năng.

window.IELTS_QUESTION_TYPES = {
  matching_information: {
    id: 'matching_information',
    code: 'MI',
    nameVi: 'Nối thông tin với đoạn văn',
    nameEn: 'Matching Information',
    category: 'Matching',
    coreSkills: ['Scanning', 'Paraphrasing', 'Đọc chi tiết (Detail Reading)'],
    commonTraps: [
      'Đọc lướt rồi chọn đoạn có chứa từ khóa giống hệt thay vì từ đồng nghĩa (distractor).',
      'Bỏ sót những đoạn được dùng lại nhiều hơn 1 lần (NB: You may use any letter more than once).',
      'Nhầm lẫn giữa ý chính của đoạn (Main Idea) và chi tiết cụ thể nằm rải rác trong đoạn.'
    ],
    tips: [
      'Làm dạng bài này SAU các dạng theo thứ tự đoạn văn (T/F/NG, Completion) để đã nắm sẵn bố cục bài.',
      'Gạch chân từ khóa mang tính định danh (tên riêng, năm, số liệu, khái niệm đặc biệt) và nghĩ trước từ đồng nghĩa có thể xuất hiện.',
      'Ghi chú ngắn 3–5 từ bên cạnh mỗi đoạn văn khi đọc lần đầu để dễ quay lại đối chiếu.',
      'Chú ý các cụm từ chỉ chức năng thông tin như: "a reason why...", "an example of...", "a comparison between...", "a reference to...".'
    ],
    recommendedDrill: 'Luyện đọc nhanh 1 đoạn văn và tóm tắt chức năng của từng câu (ví dụ: nêu nguyên nhân, đưa ví dụ, phản biện, kết quả).'
  },
  matching_headings: {
    id: 'matching_headings',
    code: 'MH',
    nameVi: 'Nối tiêu đề cho đoạn văn',
    nameEn: 'Matching Headings',
    category: 'Matching',
    coreSkills: ['Skimming', 'Nắm ý chính (Main Idea)', 'Phân biệt ý chính & chi tiết'],
    commonTraps: [
      'Chọn tiêu đề chỉ vì nó lặp lại một từ vựng nổi bật trong đoạn (chi tiết phụ).',
      'Không đọc cả câu chủ đề lẫn câu kết đoạn (nhiều đoạn đặt ý chính ở cuối).',
      'Nhầm giữa hai tiêu đề có nội dung gần giống nhau.'
    ],
    tips: [
      'Đọc danh sách tiêu đề trước, gạch chân từ khóa tạo sự khác biệt giữa các tiêu đề.',
      'Đọc câu đầu, câu thứ hai và câu cuối của đoạn trước; nếu chưa rõ mới đọc lướt phần giữa.',
      'Tự đặt một tiêu đề bằng tiếng Việt/Anh trước khi nhìn danh sách để tránh bị dẫn dắt.',
      'Làm xong đoạn nào gạch bỏ tiêu đề đó, nhưng đánh dấu nghi vấn nếu chưa chắc 100%.'
    ],
    recommendedDrill: 'Luyện tóm tắt mỗi đoạn văn trong 1 câu ngắn (tối đa 10 từ) rồi mới đối chiếu với đáp án.'
  },
  matching_features: {
    id: 'matching_features',
    code: 'MF',
    nameVi: 'Nối đặc điểm / nhà nghiên cứu',
    nameEn: 'Matching Features',
    category: 'Matching',
    coreSkills: ['Scanning', 'Paraphrasing', 'Xác định quan điểm / phát ngôn'],
    commonTraps: [
      'Chỉ tìm lần xuất hiện đầu tiên của tên người/tổ chức mà bỏ qua các lần nhắc lại ở đoạn sau.',
      'Gán nhầm quan điểm của người khác hoặc câu phản biện ngay cạnh tên nhà nghiên cứu.',
      'Không để ý quy định một tên có thể được dùng nhiều lần hoặc không dùng lần nào.'
    ],
    tips: [
      'Scan toàn bộ bài để khoanh tròn TẤT CẢ vị trí xuất hiện của từng tên riêng trong danh sách.',
      'Bắt đầu từ tên xuất hiện ít lần nhất để loại trừ nhanh.',
      'Đọc kỹ động từ tường thuật đi kèm: argue, claim, suggest, warn, conclude, doubt, discover.',
      'Chú ý đại từ thay thế (he, she, they, the team, this theory) trỏ về tên vừa nhắc ở câu trước.'
    ],
    recommendedDrill: 'Đọc các bài báo khoa học ngắn, gạch chân tất cả tên nhà nghiên cứu và nối với đúng kết luận của họ.'
  },
  matching_sentence_endings: {
    id: 'matching_sentence_endings',
    code: 'MSE',
    nameVi: 'Nối vế hoàn thành câu',
    nameEn: 'Matching Sentence Endings',
    category: 'Matching',
    coreSkills: ['Ngữ pháp (Grammar Fit)', 'Paraphrasing', 'Đọc chi tiết (Detail Reading)'],
    commonTraps: [
      'Chọn vế sau hợp nghĩa chung chung nhưng sai ngữ pháp hoặc sai mối quan hệ nguyên nhân – kết quả.',
      'Dùng các vế kết thúc là câu hoàn toàn đúng trong bài nhưng không khớp với vế đầu của câu hỏi.',
      'Không để ý câu hỏi thường đi theo thứ tự thông tin trong bài đọc.'
    ],
    tips: [
      'Đọc phần đầu câu hỏi trước, dự đoán ý và cấu trúc ngữ pháp cần nối.',
      'Dùng loại trừ ngữ pháp (số ít/nhiều, giới từ, thì động từ, mệnh đề quan hệ) để thu hẹp đáp án.',
      'Luôn kiểm tra lại trong bài đọc — các câu hỏi dạng này gần như luôn theo đúng thứ tự bài.',
      'Tập trung vào từ nối logic như because, although, unless, so that, compared to.'
    ],
    recommendedDrill: 'Trước khi đọc đáp án, hãy che phần A–H lại và tự hoàn thành câu dựa trên bài đọc.'
  },
  true_false_not_given: {
    id: 'true_false_not_given',
    code: 'TFNG',
    nameVi: 'Xác định Đúng / Sai / Không đề cập',
    nameEn: 'True / False / Not Given',
    category: 'Identifying Information',
    coreSkills: ['Đọc chi tiết (Detail Reading)', 'Phân tích logic', 'Tránh suy diễn (No Assumption)'],
    commonTraps: [
      'Nhầm lẫn giữa FALSE (mâu thuẫn trực tiếp) và NOT GIVEN (không có đủ thông tin để kết luận).',
      'Suy diễn dựa trên kiến thức nền ngoài bài đọc thay vì bám sát văn bản.',
      'Bỏ qua các từ tuyệt đối hóa/giới hạn mức độ: all, only, always, never, most, some, mainly.'
    ],
    tips: [
      'Tự hỏi: "Nếu tôi nói câu này ngược lại, bài đọc có chứng minh nó sai không?" — Nếu CÓ là FALSE, nếu KHÔNG có gì đề cập là NOT GIVEN.',
      'Khoanh tròn các từ chỉ mức độ, so sánh (more than, less than, the most, at least) và thì động từ.',
      'Ghi nhớ: Câu hỏi T/F/NG gần như luôn xuất hiện theo thứ tự trong bài đọc.',
      'Chia câu hỏi thành 2–3 mệnh đề nhỏ (chủ ngữ – động từ – tân ngữ/điều kiện) và kiểm tra từng phần.'
    ],
    recommendedDrill: 'Với mỗi câu sai dạng T/F/NG, hãy viết ra chính xác cụm từ trong bài chứng minh True/False hoặc lý do vì sao là Not Given.'
  },
  yes_no_not_given: {
    id: 'yes_no_not_given',
    code: 'YNNG',
    nameVi: 'Xác định Quan điểm tác giả (Yes / No / Not Given)',
    nameEn: 'Yes / No / Not Given',
    category: 'Identifying Views',
    coreSkills: ['Hiểu thái độ & quan điểm (Tone & View)', 'Paraphrasing', 'Phân tích logic'],
    commonTraps: [
      'Nhầm quan điểm của người được trích dẫn trong bài với quan điểm của chính tác giả.',
      'Nhầm giữa dữ kiện khách quan (Fact) và thái độ đánh giá của tác giả (Opinion).',
      'Suy diễn khi tác giả chỉ nhắc đến chủ đề nhưng không bày tỏ đồng ý hay phản đối.'
    ],
    tips: [
      'Chú ý từ vựng thể hiện thái độ: unfortunately, surprisingly, clearly, arguably, flawed, essential.',
      'Kiểm tra xem câu văn nói "tác giả nghĩ" hay "nhiều người nghĩ / ông X cho rằng".',
      'Áp dụng cùng quy tắc phân biệt NO vs NOT GIVEN như FALSE vs NOT GIVEN.',
      'Ghi đúng chữ YES / NO / NOT GIVEN (không nhầm sang TRUE / FALSE).'
    ],
    recommendedDrill: 'Luyện đọc các bài xã luận/bình luận tiếng Anh và phân biệt rõ câu nêu dữ kiện (Fact) với câu nêu quan điểm (Opinion).'
  },
  multiple_choice: {
    id: 'multiple_choice',
    code: 'MCQ',
    nameVi: 'Trắc nghiệm 1 đáp án (A–D)',
    nameEn: 'Multiple Choice',
    category: 'Multiple Choice',
    coreSkills: ['Đọc hiểu sâu (Deep Comprehension)', 'Loại trừ đáp án nhiễu', 'Paraphrasing'],
    commonTraps: [
      'Đáp án nhiễu dùng lại đúng từ trong bài nhưng làm sai lệch nghĩa hoặc đối tượng.',
      'Chọn đáp án "có vẻ đúng" theo logic đời thường nhưng không được nêu trong bài.',
      'Không phân biệt được đâu là đáp án trả lời ĐÚNG trọng tâm câu hỏi.'
    ],
    tips: [
      'Đọc kỹ câu hỏi trước, tìm đúng đoạn chứa thông tin rồi mới đọc kỹ 4 lựa chọn A–D.',
      'Tập thói quen loại trừ 2 đáp án sai rõ ràng trước khi cân nhắc 2 đáp án còn lại.',
      'Cẩn thận với các lựa chọn chứa từ cực đoan (only, completely, never, everyone).',
      'So sánh chính xác điểm khác nhau giữa hai đáp án dễ nhầm nhất.'
    ],
    recommendedDrill: 'Sau khi làm bài, hãy giải thích bằng 1 dòng vì sao 3 đáp án còn lại là SAI.'
  },
  multiple_choice_multi: {
    id: 'multiple_choice_multi',
    code: 'MCQM',
    nameVi: 'Trắc nghiệm nhiều đáp án',
    nameEn: 'Multiple Choice (Multi-select)',
    category: 'Multiple Choice',
    coreSkills: ['Scanning', 'Đọc chi tiết (Detail Reading)', 'Loại trừ đáp án nhiễu'],
    commonTraps: [
      'Chọn thiếu hoặc thừa số lượng đáp án yêu cầu (ví dụ: Choose TWO letters).',
      'Chỉ dừng đọc khi thấy 1 ý đúng mà bỏ sót ý còn lại ở đoạn kế tiếp.',
      'Dính bẫy đáp án có nhắc trong bài nhưng sai chi tiết phụ.'
    ],
    tips: [
      'Đọc kỹ số lượng chữ cái phải chọn và kiểm tra xem đề có tính mỗi chữ cái là 1 câu hỏi không.',
      'Đánh dấu từng lựa chọn: Đúng chắc chắn / Sai chắc chắn / Nghi vấn.',
      'Đọc hết vùng thông tin liên quan trong bài thay vì dừng sớm.'
    ],
    recommendedDrill: 'Luyện lập bảng kiểm chứng (✓ / ✗) cho tất cả 5–7 lựa chọn trước khi chốt đáp án.'
  },
  summary_completion: {
    id: 'summary_completion',
    code: 'SC',
    nameVi: 'Điền từ hoàn thành đoạn tóm tắt',
    nameEn: 'Summary Completion',
    category: 'Completion',
    coreSkills: ['Dự đoán từ loại (Grammar Prediction)', 'Scanning', 'Tuân thủ giới hạn từ (Word Limit)'],
    commonTraps: [
      'Điền quá số từ cho phép (ví dụ đề ghi NO MORE THAN TWO WORDS nhưng điền 3 từ).',
      'Điền sai từ loại (danh từ vs tính từ, số ít vs số nhiều).',
      'Tự ý biến đổi dạng từ lấy trong bài đọc hoặc viết sai chính tả.'
    ],
    tips: [
      'Luôn khoanh tròn giới hạn từ ở đầu yêu cầu: ONE WORD ONLY / NO MORE THAN TWO WORDS / AND/OR A NUMBER.',
      'Xác định từ loại cần điền (danh từ số ít/nhiều, động từ, tính từ, trạng từ) trước khi scan.',
      'Đọc câu tóm tắt hoàn chỉnh sau khi điền để đảm bảo đúng cả ngữ pháp lẫn ngữ nghĩa.',
      'Chép NGUYÊN VĂN từ trong bài đọc và kiểm tra chính tả từng chữ.'
    ],
    recommendedDrill: 'Trước khi đọc bài, hãy đoán từ loại và 1–2 nghĩa có thể điền cho mỗi chỗ trống trong đoạn tóm tắt.'
  },
  summary_completion_bank: {
    id: 'summary_completion_bank',
    code: 'SCB',
    nameVi: 'Hoàn thành tóm tắt bằng danh sách từ',
    nameEn: 'Summary Completion (Word Bank)',
    category: 'Completion',
    coreSkills: ['Paraphrasing', 'Từ đồng nghĩa (Synonyms)', 'Ngữ pháp & Collocation'],
    commonTraps: [
      'Tìm đúng từ gốc trong bài đọc rồi quên chuyển sang từ đồng nghĩa tương ứng trong danh sách A–M.',
      'Chọn từ đúng nghĩa nhưng sai từ loại (ví dụ: danh từ thay vì tính từ).',
      'Không đọc chú ý "You may use any letter more than once" nếu có.'
    ],
    tips: [
      'Phân nhóm nhanh danh sách từ cho sẵn theo từ loại (Danh từ / Động từ / Tính từ / Trạng từ).',
      'Đọc bài để tìm ý gốc trước, sau đó mới đối chiếu danh sách từ để tìm từ đồng nghĩa phù hợp nhất.',
      'Đảm bảo điền CHỮ CÁI (A, B, C...) thay vì gõ nguyên từ nếu đề yêu cầu chọn chữ cái.'
    ],
    recommendedDrill: 'Luyện ghi chú cặp từ đồng nghĩa (word in passage ↔ word in bank) sau mỗi bài đọc để mở rộng vốn paraphrase.'
  },
  sentence_completion: {
    id: 'sentence_completion',
    code: 'SEC',
    nameVi: 'Hoàn thành câu',
    nameEn: 'Sentence Completion',
    category: 'Completion',
    coreSkills: ['Scanning', 'Dự đoán từ loại', 'Tuân thủ giới hạn từ'],
    commonTraps: [
      'Lặp lại từ đã có sẵn ngay trước/sau chỗ trống (ví dụ: "the ___" mà điền "the book").',
      'Vượt quá giới hạn số từ (NO MORE THAN TWO/THREE WORDS).',
      'Gõ sai chính tả hoặc thiếu -s/-es.'
    ],
    tips: [
      'Lưu ý câu hỏi thường đi theo đúng thứ tự bài đọc.',
      'Gạch chân từ khóa ngay sát chỗ trống để xác định cấu trúc ngữ pháp cần khớp.',
      'Chú ý dấu gạch nối (hyphenated words như "one-month") thường được tính là 1 từ trong IELTS.'
    ],
    recommendedDrill: 'Kiểm tra lại toàn bộ câu sau khi điền theo 3 tiêu chí: Đúng nghĩa – Đúng ngữ pháp – Đúng số từ.'
  },
  table_completion: {
    id: 'table_completion',
    code: 'TC',
    nameVi: 'Hoàn thành bảng thông tin',
    nameEn: 'Table Completion',
    category: 'Completion',
    coreSkills: ['Scanning', 'Tổ chức thông tin', 'Tuân thủ giới hạn từ'],
    commonTraps: [
      'Điền nhầm cột hoặc nhầm giai đoạn/đối tượng do không đọc kỹ tiêu đề hàng và cột.',
      'Không để ý dạng từ thống nhất trong cùng một cột (ví dụ: cột toàn danh từ).',
      'Vượt quá số từ cho phép.'
    ],
    tips: [
      'Đọc tiêu đề của tất cả các hàng và cột trước khi bắt đầu tìm thông tin.',
      'Dùng các từ có sẵn trong cùng hàng/cột làm mốc để scan đúng vị trí trong bài.',
      'Để ý độ song song về ngữ pháp với các ô đã điền sẵn trong bảng.'
    ],
    recommendedDrill: 'Luyện lấy thông tin nhanh theo cấu trúc hàng-cột và kiểm tra tính song song của đáp án.'
  },
  flowchart_completion: {
    id: 'flowchart_completion',
    code: 'FC',
    nameVi: 'Hoàn thành sơ đồ quy trình (Flow-chart)',
    nameEn: 'Flow-chart Completion',
    category: 'Completion',
    coreSkills: ['Scanning', 'Hiểu trình tự quy trình', 'Tuân thủ giới hạn từ'],
    commonTraps: [
      'Nhầm thứ tự các bước trước – sau trong quy trình.',
      'Bỏ sót từ nối chỉ trình tự (then, subsequently, before, once, leads to, results in).'
    ],
    tips: [
      'Theo dõi chiều mũi tên để nắm rõ quan hệ nguyên nhân – kết quả và thứ tự thời gian.',
      'Xác định từ loại cần điền ở mỗi ô và scan tập trung vào 1–2 đoạn mô tả quy trình.',
      'Kiểm tra xem thông tin trong sơ đồ có đi theo thứ tự bài đọc hay đảo nhẹ.'
    ],
    recommendedDrill: 'Luyện đọc đoạn mô tả quy trình và tự vẽ lại sơ đồ mũi tên gồm 3–5 bước.'
  },
  diagram_labelling: {
    id: 'diagram_labelling',
    code: 'DL',
    nameVi: 'Ghi nhãn biểu đồ / hình vẽ',
    nameEn: 'Diagram Label Completion',
    category: 'Completion',
    coreSkills: ['Scanning', 'Hiểu mô tả không gian', 'Tuân thủ giới hạn từ'],
    commonTraps: [
      'Bỏ qua các từ chỉ vị trí (above, beneath, inside, outer, surrounding, connected to).',
      'Không xác định đúng đoạn văn duy nhất mô tả chi tiết cấu tạo vật thể/quy trình.'
    ],
    tips: [
      'Quan sát kỹ hình vẽ và các nhãn đã có sẵn để hình dung bộ phận đang hỏi.',
      'Scan tìm đoạn văn mô tả cấu trúc vật lý hoặc cách vận hành của thiết bị.',
      'Chú ý các danh từ chỉ bộ phận thường gặp và giữ nguyên chính tả từ bài đọc.'
    ],
    recommendedDrill: 'Học các cụm từ mô tả vị trí không gian (attached to, suspended from, at the base of, adjacent to).'
  },
  short_answer: {
    id: 'short_answer',
    code: 'SA',
    nameVi: 'Trả lời câu hỏi ngắn',
    nameEn: 'Short-answer Questions',
    category: 'Short Answer',
    coreSkills: ['Scanning', 'Nhận diện từ để hỏi (Wh-words)', 'Tuân thủ giới hạn từ'],
    commonTraps: [
      'Trả lời lệch trọng tâm từ để hỏi (ví dụ: hỏi "How" nhưng trả lời "Where").',
      'Viết cả câu dài vượt quá giới hạn từ.'
    ],
    tips: [
      'Khoanh tròn từ để hỏi (Who, What, Where, When, Why, How many, What type of).',
      'Ghi câu trả lời ngắn gọn đúng số từ tối đa, không thêm mạo từ thừa nếu không cần thiết.'
    ],
    recommendedDrill: 'Đọc câu hỏi và ghi chú nhanh loại thông tin cần tìm (người / nơi chốn / năm / số lượng / lý do).'
  }
};
