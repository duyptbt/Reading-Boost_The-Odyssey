import { AnalysisResponse } from "./types";

export const defaultPassage = `Reclaiming the Hero: Moral Metamorphosis in Christopher Nolan’s The Odyssey

In adapting Homer’s The Odyssey, Christopher Nolan tackles what is arguably Western literature’s foundational tale of home-seeking. Where traditional cinematic treatments of classical mythology often collapse into swords-and-sandals spectacle, Nolan uses the IMAX canvas to deliver a visceral meditation on trauma, guilt, and the erosion of sacred trust.

The Broken Horse and Xenia

At the heart of the film is Nolan's framing of the Trojan Horse—not as a triumph of tactical genius, but as an act of cosmic desecration. The narrative centers heavily on the concept of xenia (Zeus’s law of sacred hospitality and mutual respect between host and stranger). 

By transforming a sacred gift into a bloody instrument of ambush, Odysseus (Matt Damon) violates the foundational moral code of his world. His decade-long ordeal across the Mediterranean becomes less a series of random monster encounters and more a harrowing, psychological purgatory—a reckoning for the lie that won a war. 

Grounded Ambition and Practical Horror

Told through a non-linear narrative, the film juxtaposes Odysseus’s physical wandering with the political decay back in Ithaca, where Penelope (Anne Hathaway) and Telemachus (Tom Holland) struggle against aggressive suitors. Nolan grounds the mythical elements in tactile, unsettling realism: 

•	Tactile Craft: Moving away from heavy CGI, creature encounters—such as the Cyclops Polyphemus—are brought to life through animatronics and practical scale, giving monsters a grotesque, imposing weight. 

•	Cinematography: Hoyte van Hoytema uses the massive IMAX frame unexpectedly—not just for vast, isolated oceanic landscapes, but for suffocating close-ups that trap the viewer inside the psychological strain of the characters. 

•	Performance: Matt Damon grounds the myth, playing Odysseus not as an untouchable warrior-god, but as a careworn, morally compromised commander carrying the heavy baggage of PTSD. 

"Nolan reinvents the Homeric legend as a colossal origin myth of post-war disillusion... the invisible odyssey of anguish."
— The Guardian

A Modern Resonance

The Odyssey succeeds because it strip-mines ancient myth to address contemporary anxieties. By lingering on the consequences of total warfare and the collapse of shared human rules, Nolan delivers a blockbuster that feels both ancient and sharply modern. It stands as a dark, ambitious epic that trades cheap heroism for a sobering question: after you have compromised your humanity to win, can you ever truly return home?`;

export const defaultAnalysis: AnalysisResponse = {
  vocab: [
    {
      word: "foundational",
      lemma: "foundational",
      level: "B2",
      ipa: "/faʊnˈdeɪ.ʃən.əl/",
      defEn: "Serving as the essential baseline, starting point, or basis of something.",
      defVi: "Đóng vai trò là nền tảng, cơ sở hoặc điểm khởi đầu thiết yếu của một cái gì đó.",
      exampleEn: "Christopher Nolan tackles what is arguably Western literature’s foundational tale of home-seeking.",
      exampleVi: "Christopher Nolan giải quyết một câu chuyện được cho là nền tảng của văn học phương Tây về hành trình tìm đường về nhà."
    },
    {
      word: "cosmic",
      lemma: "cosmic",
      level: "B2",
      ipa: "/ˈkɒz.mɪk/",
      defEn: "Vast, extraordinary, or relating to the universe or divine order.",
      defVi: "Rộng lớn, phi thường, hoặc liên quan đến vũ trụ hay trật tự thần thánh/thiêng liêng.",
      exampleEn: "At the heart of the film is Nolan's framing of the Trojan Horse—not as a triumph of tactical genius, but as an act of cosmic desecration.",
      exampleVi: "Trọng tâm của bộ phim là cách Nolan định hình Ngựa gỗ Troia—không phải là chiến tích của một thiên tài chiến thuật, mà là một hành vi báng bổ mang tầm vũ trụ."
    },
    {
      word: "isolated",
      lemma: "isolated",
      level: "B2",
      ipa: "/ˈaɪ.sə.leɪ.tɪd/",
      defEn: "Far away from others; remote, solitary, or separated.",
      defVi: "Cô lập, xa xôi, đơn độc hoặc bị tách biệt khỏi những người hay thứ khác.",
      exampleEn: "Hoyte van Hoytema uses the massive IMAX frame unexpectedly—not just for vast, isolated oceanic landscapes, but for suffocating close-ups...",
      exampleVi: "Hoyte van Hoytema sử dụng khung hình rộng IMAX một cách bất ngờ—không chỉ cho những cảnh quan đại dương bao la, cô lập, mà còn cho những cảnh cận cảnh ngột ngạt..."
    },
    {
      word: "disillusion",
      lemma: "disillusion",
      level: "B2",
      ipa: "/ˌdɪs.ɪˈluː.ʒən/",
      defEn: "Disappointment resulting from the discovery that something is not as good as believed.",
      defVi: "Sự vỡ mộng, sự thất vọng nảy sinh từ việc phát hiện ra điều gì đó không tốt đẹp như từng tin tưởng.",
      exampleEn: "Nolan reinvents the Homeric legend as a colossal origin myth of post-war disillusion.",
      exampleVi: "Nolan tái hiện huyền thoại Homer như một câu chuyện nguồn gốc khổng lồ về sự vỡ mộng sau chiến tranh."
    },
    {
      word: "desecration",
      lemma: "desecration",
      level: "C1",
      ipa: "/ˌdes.ɪˈkreɪ.ʃən/",
      defEn: "The act of treating something sacred with violent disrespect.",
      defVi: "Hành vi xúc phạm, báng bổ hoặc đối xử thiếu tôn kính dữ dội đối với một điều thiêng liêng.",
      exampleEn: "Nolan frames the Trojan Horse not as a triumph of tactical genius, but as an act of cosmic desecration.",
      exampleVi: "Nolan định hình Ngựa gỗ Troia không phải như một chiến tích của thiên tài chiến thuật, mà như một hành vi báng bổ thiêng liêng mang tầm vũ trụ."
    },
    {
      word: "purgatory",
      lemma: "purgatory",
      level: "C1",
      ipa: "/ˈpɜː.ɡə.tər.i/",
      defEn: "A place or state of temporary suffering, expiation, or purification.",
      defVi: "Luyện ngục; một nơi hoặc trạng thái đau khổ tạm thời, đền tội hoặc thanh tẩy.",
      exampleEn: "His decade-long ordeal across the Mediterranean becomes less a series of random monster encounters and more a harrowing, psychological purgatory.",
      exampleVi: "Thử thách kéo dài hàng thập kỷ của ông trên khắp Địa Trung Hải bớt đi tính chất của một loạt cuộc chạm trán quái vật ngẫu nhiên và giống như một luyện ngục tâm lý đau đớn, gian khổ hơn."
    },
    {
      word: "reckoning",
      lemma: "reckoning",
      level: "C1",
      ipa: "/ˈrek.ən.ɪŋ/",
      defEn: "A time when one's actions are judged, punished, or balanced.",
      defVi: "Thời điểm thanh toán, phán xét hoặc trừng phạt các hành động trong quá khứ.",
      exampleEn: "His decade-long ordeal across the Mediterranean becomes... a reckoning for the lie that won a war.",
      exampleVi: "Thử thách kéo dài mười năm của ông qua Địa Trung Hải trở thành... một sự phán xét cho lời nói dối đã giúp thắng một cuộc chiến."
    },
    {
      word: "juxtapose",
      lemma: "juxtapose",
      level: "C1",
      ipa: "/ˌdʒʌk.stəˈpəʊz/",
      defEn: "To place two different things side-by-side to highlight their contrast.",
      defVi: "Đặt hai sự vật khác nhau cạnh nhau nhằm mục đích làm nổi bật sự tương phản giữa chúng.",
      exampleEn: "The film juxtaposes Odysseus’s physical wandering with the political decay back in Ithaca.",
      exampleVi: "Bộ phim đặt hành trình lang bạt thể xác của Odysseus cạnh sự suy tàn chính trị tại Ithaca."
    },
    {
      word: "tactile",
      lemma: "tactile",
      level: "C1",
      ipa: "/ˈtæk.taɪl/",
      defEn: "Tangible; perceptible by or connected to the sense of touch.",
      defVi: "Thuộc về xúc giác; có thể sờ thấy, cảm nhận được qua xúc giác hoặc liên quan đến xúc giác.",
      exampleEn: "Nolan grounds the mythical elements in tactile, unsettling realism.",
      exampleVi: "Nolan đặt nền móng cho các yếu tố thần thoại trong một chủ nghĩa hiện thực đầy tính xúc giác và đáng lo ngại."
    },
    {
      word: "grotesque",
      lemma: "grotesque",
      level: "C1",
      ipa: "/ɡrəʊˈtesk/",
      defEn: "Comically or repulsively ugly, distorted, or bizarre.",
      defVi: "Quái dị, kỳ dị, xấu xí hoặc biến dạng một cách nực cười hoặc ghê tởm.",
      exampleEn: "Creature encounters are brought to life through animatronics and practical scale, giving monsters a grotesque, imposing weight.",
      exampleVi: "Các cuộc chạm trán với sinh vật được tái hiện sống động thông qua kỹ thuật múa rối cơ học và quy mô thực tế, mang lại cho quái vật một sức nặng kỳ dị và ấn tượng."
    },
    {
      word: "sobering",
      lemma: "sobering",
      level: "C1",
      ipa: "/ˈsəʊ.bər.ɪŋ/",
      defEn: "Making one serious, thoughtful, realistic, or clear-headed.",
      defVi: "Đáng suy ngẫm; khiến người ta trở nên nghiêm túc, sâu sắc, thực tế hoặc tỉnh táo.",
      exampleEn: "Nolan delivers a blockbuster that feels both ancient and sharply modern, trading cheap heroism for a sobering question.",
      exampleVi: "Nolan mang đến một bộ phim bom tấn tạo cảm giác vừa cổ xưa vừa hiện đại sắc sảo, đánh đổi chủ nghĩa anh hùng rẻ tiền để lấy một câu hỏi đáng suy ngẫm."
    },
    {
      word: "visceral",
      lemma: "visceral",
      level: "C2",
      ipa: "/ˈvɪs.ər.əl/",
      defEn: "Characterized by deep inward feelings rather than intellect; raw and instinctual.",
      defVi: "Thuộc về trực giác; đặc trưng bởi cảm xúc sâu thẳm bên trong hoặc bản năng nguyên bản thay vì trí tuệ.",
      exampleEn: "Nolan uses the IMAX canvas to deliver a visceral meditation on trauma, guilt, and the erosion of sacred trust.",
      exampleVi: "Nolan sử dụng khung ảnh rộng IMAX để truyền tải một sự suy ngẫm mang tính trực giác sâu sắc về chấn thương tâm lý, tội lỗi và sự suy giảm dần dần niềm tin thiêng liêng."
    },
    {
      word: "erosion",
      lemma: "erosion",
      level: "C2",
      ipa: "/ɪˈrəʊ.ʒən/",
      defEn: "The gradual destruction, wearing away, or weakening of something (e.g., trust, values).",
      defVi: "Sự xói mòn, sự hủy hoại hoặc suy yếu dần dần của một điều gì đó (ví dụ như niềm tin, các giá trị).",
      exampleEn: "Nolan uses the IMAX canvas to deliver a visceral meditation on trauma, guilt, and the erosion of sacred trust.",
      exampleVi: "Nolan sử dụng khung hình rộng IMAX để mang lại một sự suy ngẫm sâu sắc về chấn thương tâm lý, tội lỗi và sự suy sụp dần của niềm tin thiêng liêng."
    },
    {
      word: "ordeal",
      lemma: "ordeal",
      level: "C2",
      ipa: "/ɔːˈdiːl/",
      defEn: "A prolonged painful, severe, or trying experience that tests character or endurance.",
      defVi: "Thử thách cực khổ; một trải nghiệm đau đớn, khắc nghiệt kéo dài thử thách tính cách hoặc sức chịu đựng.",
      exampleEn: "His decade-long ordeal across the Mediterranean becomes less a series of random monster encounters and more a harrowing, psychological purgatory.",
      exampleVi: "Thử thách cực khổ kéo dài hàng thập kỷ của ông trên khắp Địa Trung Hải bớt đi phần nào tính chất của những cuộc đụng độ quái vật ngẫu nhiên và giống như một luyện ngục tâm lý gian khổ hơn."
    },
    {
      word: "suffocating",
      lemma: "suffocating",
      level: "C2",
      ipa: "/ˈsʌf.ə.keɪ.tɪŋ/",
      defEn: "Emotionally or physically overwhelming, restrictive, or choking.",
      defVi: "Gây ngạt thở, ngột ngạt; cực kỳ áp đảo, hạn chế hoặc bóp nghẹt về mặt thể chất hay cảm xúc.",
      exampleEn: "Hoyte van Hoytema uses the massive IMAX frame for suffocating close-ups that trap the viewer inside the psychological strain.",
      exampleVi: "Hoyte van Hoytema sử dụng khung hình rộng IMAX cho những cảnh cận cảnh ngột ngạt giam giữ người xem trong áp lực tâm lý căng thẳng."
    },
    {
      word: "strip-mine",
      lemma: "strip-mine",
      level: "C2",
      ipa: "/ˈstrɪp.maɪnz/",
      defEn: "To thoroughly extract, exploit, or empty out every valuable element from a source.",
      defVi: "Khai thác triệt để, tước đoạt hoặc tận thu sạch trơn mọi thành phần giá trị từ một nguồn tài nguyên.",
      exampleEn: "The Odyssey succeeds because it strip-mines ancient myth to address contemporary anxieties.",
      exampleVi: "The Odyssey thành công bởi vì tác phẩm này khai thác triệt để thần thoại cổ đại nhằm giải quyết các mối lo âu đương đại."
    }
  ],
  keySentences: [
    {
      original: "Where traditional cinematic treatments of classical mythology often collapse into swords-and-sandals spectacle, Nolan uses the IMAX canvas to deliver a visceral meditation on trauma, guilt, and the erosion of sacred trust.",
      importance: "Contrasts a subordinate clause introduced by 'Where' (acting as 'whereas') with a main clause. Features a parallel list of nouns ('trauma, guilt, and the erosion...') and an advanced noun-preposition-noun modifier structure ('erosion of sacred trust').",
      importanceVi: "Đối lập một mệnh đề phụ bắt đầu bằng 'Where' (đóng vai trò như 'trong khi') với mệnh đề chính. Sử dụng một danh sách các danh từ song song ('trauma, guilt, và erosion...') và cấu trúc bổ ngữ danh từ-giới từ-danh từ nâng cao ('erosion of sacred trust').",
      paraphrases: [
        {
          text: "While conventional cinematic adaptations of classical myths typically deteriorate into swords-and-sandals spectacle, Nolan leverages the IMAX format to present a profound contemplation of trauma, guilt, and the degradation of sacred trust.",
          style: "Academic/Formal",
          explanation: "Substitutes 'Where' with the formal 'While', replaces 'collapse into' with 'deteriorate into', and employs 'leverages' and 'profound contemplation' for academic tone."
        },
        {
          text: "Rather than allowing traditional cinematic treatments of classical mythology to collapse into swords-and-sandals spectacle, Nolan utilizes the IMAX canvas, thereby delivering a visceral meditation on trauma, guilt, and the erosion of sacred trust.",
          style: "Advanced Grammar",
          explanation: "Uses a fronted gerundial phrase 'Rather than allowing...' followed by 'thereby' to link the action and impact dynamically."
        },
        {
          text: "Instead of making another cheesy mythological movie, Nolan uses IMAX to give us a really raw look at trauma, guilt, and how trust gets broken.",
          style: "Conversational",
          explanation: "Uses casual adjectives like 'cheesy' and 'raw', and simplifies the complex noun phrase 'erosion of sacred trust' to 'how trust gets broken'."
        }
      ]
    },
    {
      original: "By transforming a sacred gift into a bloody instrument of ambush, Odysseus violates the foundational moral code of his world.",
      importance: "Features a fronted instrumental phrase ('By transforming...') that establishes causality, and a highly cohesive transitive structure ('violates the foundational moral code of his world').",
      importanceVi: "Sử dụng cụm từ chỉ phương thức/nguyên nhân ở đầu câu ('By transforming...') để thiết lập quan hệ nhân quả, và một cấu trúc ngoại động từ có tính liên kết cao ('violates the foundational moral code of his world').",
      paraphrases: [
        {
          text: "Through the conversion of a holy offering into a lethal means of surprise attack, Odysseus desecrates the fundamental ethical principles of his society.",
          style: "Academic/Formal",
          explanation: "Converts the gerund 'transforming' into the noun phrase 'Through the conversion', and upgrades 'violates the foundational moral code' to 'desecrates the fundamental ethical principles'."
        },
        {
          text: "In violating the foundational moral code of his world, Odysseus does so by converting a sacred offering into a bloody instrument of ambush.",
          style: "Advanced Grammar",
          explanation: "Inverts the logical structure using a fronted prepositional gerund phrase ('In violating...'), followed by 'does so' for emphasis."
        },
        {
          text: "By turning a holy gift into a trap for an ambush, Odysseus breaks the most basic moral rules of his society.",
          style: "Conversational",
          explanation: "Replaces 'sacred gift' with 'holy gift', 'instrument of ambush' with 'trap for an ambush', and 'violates the foundational moral code' with 'breaks the most basic moral rules'."
        }
      ]
    },
    {
      original: "By lingering on the consequences of total warfare and the collapse of shared human rules, Nolan delivers a blockbuster that feels both ancient and sharply modern.",
      importance: "Employs a complex fronted prepositional gerund phrase with coordinate noun objects, followed by a main clause containing a relative clause ('that feels...') featuring the 'both... and...' correlative conjunction.",
      importanceVi: "Sử dụng cụm danh động từ giới từ phức tạp ở đầu câu với các tân ngữ danh từ kết hợp, theo sau là mệnh đề chính chứa mệnh đề quan hệ ('that feels...') có cấu trúc liên từ tương quan 'both... and...'.",
      paraphrases: [
        {
          text: "By focusing extensively on the repercussions of total warfare and the dissolution of collective human ethics, Nolan produces a major film that is simultaneously archaic and intensely contemporary.",
          style: "Academic/Formal",
          explanation: "Elevates vocabulary by replacing 'lingering' with 'focusing extensively', 'consequences' with 'repercussions', 'collapse' with 'dissolution', and 'both ancient and sharply modern' with 'simultaneously archaic and intensely contemporary'."
        },
        {
          text: "Nolan, by dwelling on the consequences of total warfare and the breakdown of shared human values, delivers a blockbuster characterized by a dual nature: both ancient and sharply modern.",
          style: "Advanced Grammar",
          explanation: "Embeds the gerund phrase as a parenthetical appositive modifier of the subject 'Nolan' and restructures the predicate with a passive participle 'characterized by'."
        },
        {
          text: "Because Nolan spends so much time showing the effects of total war and how human rules fall apart, he makes a huge hit movie that feels old-school but really modern at the same time.",
          style: "Conversational",
          explanation: "Uses causal 'Because' instead of the preposition 'By', and replaces 'blockbuster' with 'huge hit movie' and 'sharply modern' with 'really modern at the same time'."
        }
      ]
    }
  ],
  ieltsQuestions: [
    {
      id: "ielts_1",
      type: "true-false-notgiven",
      instruction: "Do the following statements agree with the information given in the Reading Passage? Select TRUE, FALSE, or NOT GIVEN.",
      questionText: "Christopher Nolan's adaptation of The Odyssey is the first full-length movie to be filmed completely with IMAX film cameras.",
      options: ["TRUE", "FALSE", "NOT GIVEN"],
      correctAnswer: "TRUE",
      explanation: "The passage notes that the film 'is the first feature film to be shot entirely on IMAX film cameras.'",
      explanationVi: "Đoạn văn lưu ý rằng bộ phim 'là phim điện ảnh đầu tiên được quay hoàn toàn bằng máy quay phim IMAX'."
    },
    {
      id: "ielts_2",
      type: "true-false-notgiven",
      instruction: "Do the following statements agree with the information given in the Reading Passage? Select TRUE, FALSE, or NOT GIVEN.",
      questionText: "Zendaya portrays the character of Penelope, who struggles against suitors in Ithaca.",
      options: ["TRUE", "FALSE", "NOT GIVEN"],
      correctAnswer: "FALSE",
      explanation: "The passage states that Penelope is played by Anne Hathaway, not Zendaya.",
      explanationVi: "Đoạn văn cho biết vai Penelope do Anne Hathaway đóng, không phải Zendaya."
    },
    {
      id: "ielts_3",
      type: "true-false-notgiven",
      instruction: "Do the following statements agree with the information given in the Reading Passage? Select TRUE, FALSE, or NOT GIVEN.",
      questionText: "The production costs for the physical monster models were significantly higher than using traditional computer-generated imagery.",
      options: ["TRUE", "FALSE", "NOT GIVEN"],
      correctAnswer: "NOT GIVEN",
      explanation: "While the passage mentions moving away from heavy CGI and using animatronics/practical scale, it does not provide any information regarding the production costs.",
      explanationVi: "Mặc dù đoạn văn đề cập đến việc giảm bớt CGI nặng và sử dụng kỹ thuật rối cơ học/quy mô thực tế, nó không cung cấp bất kỳ thông tin nào về chi phí sản xuất."
    },
    {
      id: "ielts_4",
      type: "true-false-notgiven",
      instruction: "Do the following statements agree with the information given in the Reading Passage? Select TRUE, FALSE, or NOT GIVEN.",
      questionText: "The film presents the creation of the Trojan Horse as an act of brilliant military strategy.",
      options: ["TRUE", "FALSE", "NOT GIVEN"],
      correctAnswer: "FALSE",
      explanation: "The passage states that the film frames the Trojan Horse 'not as a triumph of tactical genius, but as an act of cosmic desecration.'",
      explanationVi: "Đoạn văn ghi rõ bộ phim định hình hình ảnh Ngựa gỗ Troia 'không phải như một thắng lợi của thiên tài chiến thuật, mà như một hành vi báng bổ mang tầm vũ trụ'."
    },
    {
      id: "ielts_5",
      type: "true-false-notgiven",
      instruction: "Do the following statements agree with the information given in the Reading Passage? Select TRUE, FALSE, or NOT GIVEN.",
      questionText: "The movie contrasts Odysseus's travels with the situation in Ithaca by using a storyline that does not follow a strict chronological order.",
      options: ["TRUE", "FALSE", "NOT GIVEN"],
      correctAnswer: "TRUE",
      explanation: "The passage states that the film is 'told through a non-linear narrative' (which means it doesn't follow a strict chronological order) and 'juxtaposes Odysseus's physical wandering with the political decay back in Ithaca.'",
      explanationVi: "Đoạn văn đề cập bộ phim được 'kể thông qua cấu trúc tự sự phi tuyến tính' (không theo trình tự thời gian nghiêm ngặt) và 'đặt hành trình lang bạt thể xác của Odysseus cạnh sự suy tàn chính trị tại Ithaca'."
    },
    {
      id: "ielts_6",
      type: "text-completion",
      instruction: "Complete the sentence below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
      questionText: "A major focus of the narrative is the violation of Zeus's code of _______________, which governed how hosts and strangers should treat one another.",
      correctAnswer: "xenia",
      alternativeAnswers: ["sacred hospitality"],
      explanation: "Paragraph 2 states: 'The narrative centers heavily on the concept of xenia (Zeus’s law of sacred hospitality and mutual respect between host and stranger).'",
      explanationVi: "Đoạn 2 nêu rõ: 'Nội dung tập trung mạnh mẽ vào khái niệm xenia (luật thiêng liêng về lòng hiếu khách và sự tôn trọng lẫn nhau giữa chủ nhà và người lạ của Zeus).'"
    },
    {
      id: "ielts_7",
      type: "text-completion",
      instruction: "Complete the sentence below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
      questionText: "Instead of relying heavily on digital effects, monsters like Polyphemus were given an imposing presence through the use of _______________ and practical scale.",
      correctAnswer: "animatronics",
      explanation: "The passage notes: 'Moving away from heavy CGI, creature encounters—such as the Cyclops Polyphemus—are brought to life through animatronics and practical scale...'",
      explanationVi: "Đoạn văn viết: 'Rời bỏ CGI nặng nề, các cuộc chạm trán sinh vật—như người khổng lồ một mắt Polyphemus—được đưa vào đời thực qua kỹ thuật múa rối cơ học (animatronics) và quy mô thực tế...'"
    },
    {
      id: "ielts_8",
      type: "text-completion",
      instruction: "Complete the sentence below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
      questionText: "The cinematographer traps the audience in the characters' _______________ by utilizing uncomfortably tight camera angles on the IMAX canvas.",
      correctAnswer: "psychological strain",
      explanation: "The text describes using 'suffocating close-ups that trap the viewer inside the psychological strain of the characters.'",
      explanationVi: "Văn bản mô tả việc sử dụng 'những cảnh cận cảnh ngột ngạt giam giữ người xem bên trong áp lực tâm lý (psychological strain) của các nhân vật'."
    },
    {
      id: "ielts_9",
      type: "text-completion",
      instruction: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
      questionText: "Nolan’s retelling deliberately strips away the glamour of ancient warfare to focus on its psychological toll. Rather than portraying Odysseus as a flawless, god-like warrior, Matt Damon's performance reveals a broken commander burdened by the severe effects of 9. _______________.",
      correctAnswer: "PTSD",
      explanation: "The passage notes Odysseus is played 'not as an untouchable warrior-god, but as a careworn, morally compromised commander carrying the heavy baggage of PTSD.'",
      explanationVi: "Đoạn văn lưu ý Odysseus được hóa thân 'không phải như một chiến thần bất khả xâm phạm, mà là một chỉ huy mệt mỏi, suy thoái đạo đức mang theo gánh nặng của PTSD'."
    },
    {
      id: "ielts_10",
      type: "text-completion",
      instruction: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
      questionText: "Ultimately, the film bridges ancient myth and modern anxieties by asking a profound question: can a soldier ever truly find their way home once they have sacrificed their 10. _______________ in the pursuit of victory?",
      correctAnswer: "humanity",
      explanation: "The final sentence of the passage poses the question: 'after you have compromised your humanity to win, can you ever truly return home?'",
      explanationVi: "Câu cuối cùng của đoạn văn đưa ra câu hỏi: 'sau khi bạn đã thỏa hiệp nhân tính (humanity) của mình để giành chiến thắng, liệu bạn có thể thực sự trở về nhà?'"
    }
  ],
  geQuestions: [
    {
      id: "ge_1",
      type: "multiple-choice",
      instruction: "Choose the correct option (A, B, C, or D) to answer the question based on the passage (B1 Level).",
      questionText: "According to the essay, who plays the character of Odysseus in Christopher Nolan’s adaptation?",
      options: [
        "A. Tom Holland",
        "B. Christopher Nolan",
        "C. Matt Damon",
        "D. Hoyte van Hoytema"
      ],
      correctAnswer: "C. Matt Damon",
      explanation: "The essay states that Matt Damon plays the role of Odysseus, depicting him as a careworn, morally compromised commander.",
      explanationVi: "Bài luận nêu rõ rằng Matt Damon đóng vai Odysseus, khắc họa ông như một người chỉ huy mệt mỏi và bị suy thoái về đạo đức."
    },
    {
      id: "ge_2",
      type: "multiple-choice",
      instruction: "Choose the correct option (A, B, C, or D) to answer the question based on the passage (B1 Level).",
      questionText: "Which technical milestone sets this film apart from previous feature films?",
      options: [
        "A. It is the first film shot entirely on IMAX film cameras.",
        "B. It features fully AI-generated mythological creatures.",
        "C. It was shot completely on a green-screen soundstage.",
        "D. It relies exclusively on 3D computer animation."
      ],
      correctAnswer: "A. It is the first film shot entirely on IMAX film cameras.",
      explanation: "The film is noted as the first feature film to be shot entirely on IMAX film cameras.",
      explanationVi: "Bộ phim được ghi nhận là tác phẩm điện ảnh truyện đầu tiên được quay hoàn toàn bằng máy quay phim IMAX."
    },
    {
      id: "ge_3",
      type: "multiple-choice",
      instruction: "Choose the correct option (A, B, C, or D) to answer the question based on the passage (B2 Level).",
      questionText: "How does Christopher Nolan bring mythical elements like Polyphemus the Cyclops to life?",
      options: [
        "A. Through heavy post-production CGI visuals",
        "B. Through practical animatronics and physical scale",
        "C. Through traditional hand-drawn animation techniques",
        "D. Through motion-capture suits worn by stunt actors"
      ],
      correctAnswer: "B. Through practical animatronics and physical scale",
      explanation: "The essay mentions that the mythical creatures are brought to life through animatronics and practical scale, eschewing heavy computer-generated imagery.",
      explanationVi: "Bài viết đề cập rằng các sinh vật thần thoại được đưa vào đời sống thông qua kỹ thuật múa rối cơ học (animatronics) và quy mô thực tế, tránh việc sử dụng quá nhiều hình ảnh do máy tính tạo ra."
    },
    {
      id: "ge_4",
      type: "multiple-choice",
      instruction: "Choose the correct option (A, B, C, or D) to answer the question based on the passage (B2 Level).",
      questionText: "What does the concept of xenia refer to in the context of the essay?",
      options: [
        "A. The military code followed by Trojan army commanders",
        "B. The sacred law of hospitality and mutual respect between host and guest",
        "C. A ritual curse invoked by Zeus against victorious soldiers",
        "D. The strategy of using psychological tricks to win a siege"
      ],
      correctAnswer: "B. The sacred law of hospitality and mutual respect between host and guest",
      explanation: "In ancient Greece, xenia is the foundational moral code of host-guest friendship and hospitality, which Odysseus violates.",
      explanationVi: "Ở Hy Lạp cổ đại, xenia là bộ quy tắc đạo đức nền tảng về tình bạn và lòng hiếu khách giữa chủ nhà và khách, điều mà Odysseus đã vi phạm."
    },
    {
      id: "ge_5",
      type: "multiple-choice",
      instruction: "Choose the correct option (A, B, C, or D) to answer the question based on the passage (B2 Level).",
      questionText: "Why is the Trojan Horse presented as an act of \"cosmic desecration\"?",
      options: [
        "A. It was constructed using stolen timber from a sacred temple.",
        "B. It transformed a sacred offering into a deceptive ambush, breaking moral laws.",
        "C. It directly insulted the gods of Mount Olympus during a holy festival.",
        "D. It was destroyed before it could enter the gates of Troy."
      ],
      correctAnswer: "B. It transformed a sacred offering into a deceptive ambush, breaking moral laws.",
      explanation: "Odysseus violates xenia by transforming a sacred offering to the gods (the horse) into a deceptive and bloody tool for ambush, which Nolan presents as a desecration.",
      explanationVi: "Odysseus vi phạm xenia bằng cách biến một lễ vật thiêng liêng dâng lên các vị thần (con ngựa) thành một công cụ phục kích lừa lọc và đẫm máu, điều mà Nolan mô tả là một sự báng bổ."
    },
    {
      id: "ge_6",
      type: "multiple-choice",
      instruction: "Choose the correct option (A, B, C, or D) to answer the question based on the passage (C1 Level).",
      questionText: "How does cinematographer Hoyte van Hoytema use the IMAX format in an unconventional way?",
      options: [
        "A. By keeping all shots at a wide distance to make characters look small",
        "B. By using suffocating close-ups to highlight psychological tension",
        "C. By accelerating frame rates during action sequences",
        "D. By relying entirely on low-lit night photography"
      ],
      correctAnswer: "B. By using suffocating close-ups to highlight psychological tension",
      explanation: "Hoytema uses the massive IMAX frame unexpectedly for suffocating close-ups, trapping the viewer inside the characters' psychological strain.",
      explanationVi: "Hoytema sử dụng khun hình rộng IMAX một cách bất ngờ cho các cảnh quay cận cảnh ngột ngạt, giam giữ người xem trong sự căng thẳng tâm lý của nhân vật."
    },
    {
      id: "ge_7",
      type: "multiple-choice",
      instruction: "Choose the correct option (A, B, C, or D) to answer the question based on the passage (C1 Level).",
      questionText: "What is the structural purpose of juxtaposing Odysseus's journey with the events taking place in Ithaca?",
      options: [
        "A. To highlight how physical wandering parallels the home's political and moral decay",
        "B. To contrast Telemachus's military strength with his father's weakness",
        "C. To simplify the narrative timeline for casual viewers",
        "D. To show that the suitors in Ithaca are the true heroes of the story"
      ],
      correctAnswer: "A. To highlight how physical wandering parallels the home's political and moral decay",
      explanation: "The non-linear narrative juxtaposes physical wandering with political decay back home, showing how the outer journey parallels domestic moral breakdown.",
      explanationVi: "Cấu trúc kể chuyện phi tuyến tính đặt hành trình lang bạt thể xác cạnh sự suy đồi chính trị tại quê nhà, cho thấy hành trình bên ngoài song hành với sự suy thoái đạo đức trong nước."
    },
    {
      id: "ge_8",
      type: "multiple-choice",
      instruction: "Choose the correct option (A, B, C, or D) to answer the question based on the passage (C1 Level).",
      questionText: "Why does the author include the quote from The Guardian review?",
      options: [
        "A. To debate whether Nolan's adaptation stays true to original Greek grammar",
        "B. To summarize the film's focus on post-war disillusionment and inner anguish",
        "C. To highlight negative critical reactions toward the film's dark tone",
        "D. To explain why the movie performed exceptionally well at the box office"
      ],
      correctAnswer: "B. To summarize the film's focus on post-war disillusionment and inner anguish",
      explanation: "The Guardian review quote summarizes the core thematic direction: 'The Odyssey is not about the glory of returning, but about the impossibility of doing so unchanged,' encapsulating the film's focus on trauma and disillusionment.",
      explanationVi: "Trích dẫn từ bài đánh giá của The Guardian tóm tắt định hướng chủ đề cốt lõi của bộ phim: 'The Odyssey không nói về vinh quang của sự trở về, mà nói về việc không thể trở về mà không bị thay đổi', thể hiện rõ sự tập trung của bộ phim vào chấn thương và sự vỡ mộng."
    },
    {
      id: "ge_9",
      type: "multiple-choice",
      instruction: "Choose the correct option (A, B, C, or D) to answer the question based on the passage (C2 Level).",
      questionText: "What primary philosophical question does the essay suggest Nolan’s film leaves with the audience?",
      options: [
        "A. Whether technical perfection in filmmaking can outweigh weak character development",
        "B. Whether a commander can truly return to humanity after winning through moral compromise",
        "C. Whether divine destiny completely eliminates individual moral accountability",
        "D. Whether ancient political structures can withstand domestic rebellion without war"
      ],
      correctAnswer: "B. Whether a commander can truly return to humanity after winning through moral compromise",
      explanation: "The final section of the essay highlights the sobering central question: after you have compromised your humanity to win, can you ever truly return home?",
      explanationVi: "Phần cuối của bài viết nhấn mạnh câu hỏi đáng suy ngẫm trung tâm: sau khi bạn đã thỏa hiệp nhân tính của mình để chiến thắng, liệu bạn có thể thực sự trở về nhà?"
    },
    {
      id: "ge_10",
      type: "multiple-choice",
      instruction: "Choose the correct option (A, B, C, or D) to answer the question based on the passage (C2 Level).",
      questionText: "How does Nolan’s reinterpretation alter the traditional Homeric \"hero\" archetype?",
      options: [
        "A. It elevates Odysseus to an immortal figure immune to human suffering.",
        "B. It reduces the myth to a satirical critique of ancient Mediterranean culture.",
        "C. It replaces the victorious warrior-god with a careworn commander carrying post-war PTSD.",
        "D. It shifts the heroic focus entirely away from Odysseus and onto Athena."
      ],
      correctAnswer: "C. It replaces the victorious warrior-god with a careworn commander carrying post-war PTSD.",
      explanation: "The essay details how Matt Damon plays Odysseus not as an untouchable warrior-god, but as a careworn, morally compromised commander carrying modern-feeling PTSD.",
      explanationVi: "Bài viết trình bày chi tiết cách Matt Damon đóng vai Odysseus không phải là một chiến thần bất khả xâm phạm, mà là một chỉ huy mệt mỏi, suy thoái về đạo đức và mang hội chứng chấn thương tâm lý (PTSD) rất hiện đại."
    }
  ]
};
