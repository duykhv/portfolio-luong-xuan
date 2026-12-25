/* Dữ liệu sáu bài tập, lấy từ báo cáo của Bế Lương Xuân */
const BAI = [
  {
    n: 1, tu: 'order.', ten: 'Thao tác cơ bản với tệp tin và thư mục', trang: 5, hat: 'the',
    nho: ['A file you cannot find', 'is a file you do not have.', 'Name it. Place it. Keep it.'],
    mau: ['#01273a', '#0f5a70', '#5fa9ab', '#e6b26a'],
    tom: 'Mười hai thao tác trên MacBook: tạo, đổi tên, sao chép, di chuyển, xoá và khôi phục tệp trong Finder.',
    muc: 'Thành thạo các thao tác nền tảng với tệp và thư mục trên macOS, biết phím tắt tương ứng và hiểu tệp đi đâu sau mỗi lệnh.',
    san: 'Báo cáo 5 trang, mỗi bước có ảnh chụp màn hình và phần khoanh vẽ chỉ chỗ bấm.',
    rut: 'Sao chép để lại bản gốc, di chuyển thì không. Và Thùng rác chỉ cứu được mình khi chưa bấm Empty Trash.'
  },
  {
    n: 2, tu: 'Curiosity', ten: 'Tìm kiếm và đánh giá thông tin học thuật', trang: 4, hat: 'sao',
    nho: ['Not every bright thing', 'in the sky is a star.', 'Look longer.'],
    mau: ['#010e1d', '#12385a', '#5d86a6', '#e9c48f'],
    tom: 'Tìm mười nguồn về AI tạo sinh trong học tiếng Anh, rồi chấm từng nguồn theo năm tiêu chí.',
    muc: 'Tìm được tài liệu học thuật đáng tin về đề tài “Ứng dụng trí tuệ nhân tạo tạo sinh trong học tập và nghiên cứu Ngôn ngữ và Văn hoá Anh”, và có thước đo để nói vì sao đáng tin.',
    san: 'Báo cáo 4 trang: bảng chấm điểm mười nguồn, phần phân tích từng nhóm và danh mục tài liệu theo chuẩn Harvard.',
    rut: 'Một câu trả lời trôi chảy không đồng nghĩa với một câu trả lời đúng. Độ tin cậy phải nhìn từ nhiều phía, không chỉ từ mức độ phổ biến.'
  },
  {
    n: 3, tu: 'Ask better', ten: 'Viết prompt hiệu quả cho các tác vụ học tập', trang: 8, hat: 'phan',
    nho: ['Ask small, get small.', 'Say who, how, and why,', 'then ask again.'],
    mau: ['#0f6bcb', '#66a9ea', '#8fae3c', '#fff3cf'],
    tom: 'Ba tác vụ về ẩn dụ trong tin tức khí hậu, mỗi tác vụ viết prompt ở ba mức để so câu trả lời.',
    muc: 'Dùng ChatGPT cho ba việc học khó của ngành Ngôn ngữ Anh (nhận diện ẩn dụ, giải thích cơ chế, phân tích diễn ngôn) và tìm ra điều gì khiến một prompt cho kết quả tốt hơn.',
    san: 'Báo cáo 8 trang: chín prompt, bảng so sánh kết quả và khung C.R.E.A.T.E. rút ra từ thực nghiệm.',
    rut: 'Prompt tốt không dài hơn mà rõ hơn: ai trả lời, theo phương pháp nào, từng bước ra sao, kết quả trình bày thế nào.'
  },
  {
    n: 4, tu: 'Together', ten: 'Công cụ hợp tác trực tuyến cho dự án nhóm', trang: 8, hat: 'la',
    nho: ['Three chairs, three timetables,', 'one shared page.', 'Leave a comment. Stay a while.'],
    mau: ['#5b7da2', '#a9bfd6', '#dfe6ee', '#c79a4b'],
    tom: 'Một tuần làm dự án nhóm ba người với Messenger, Google Docs và Google Drive.',
    muc: 'Thiết lập và dùng bộ công cụ trực tuyến để ba người cùng làm dự án “Ứng dụng AI và công nghệ số trong học tập ngoại ngữ”, và ghi lại phần việc của riêng mình.',
    san: 'Báo cáo cá nhân 8 trang: cách dùng từng công cụ, nhật ký công việc, ba thách thức và cách gỡ.',
    rut: 'Công cụ chỉ lo được phần trao đổi và lưu trữ. Phần còn lại là trách nhiệm và việc chủ động báo nhau.'
  },
  {
    n: 5, tu: 'Metaphor', ten: 'Dùng AI tạo sinh hỗ trợ sáng tạo nội dung', trang: 8, hat: 'canh',
    nho: ['Time is money.', 'Argument is war.', 'What else do we say', 'without noticing?'],
    mau: ['#2a62a8', '#86a9d6', '#f2c3a4', '#6b8f4e'],
    tom: 'Một infographic A4 giải thích ẩn dụ ý niệm trong thành ngữ tiếng Anh, làm cùng ba công cụ AI.',
    muc: 'Biến thuyết Ẩn dụ Ý niệm của Lakoff và Johnson, vốn trừu tượng, thành một tấm infographic mà sinh viên Ngôn ngữ Anh đọc là hình dung được.',
    san: 'Một infographic khổ A4 gồm bốn khối, kèm báo cáo 8 trang đối chiếu bản nháp của AI với bản cuối.',
    rut: 'Bản nháp của AI nhiều chữ mà thiếu sơ đồ. Phần làm nên sản phẩm là phần mình cắt, xếp lại và thêm ví dụ.'
  },
  {
    n: 6, tu: 'Integrity', ten: 'Sử dụng AI hiệu quả và có trách nhiệm', trang: 5, hat: 'bui',
    nho: ['A feather on one side,', 'a book on the other.', 'Honesty keeps them level.'],
    mau: ['#517f93', '#a6c0b4', '#f3d08c', '#6d5a3c'],
    tom: 'Thử để AI sửa bài viết tiếng Anh và trích dẫn APA, rồi kiểm lại từng chỗ nó sai.',
    muc: 'Tìm ranh giới giữa nhờ AI hỗ trợ và để AI làm thay khi biên tập văn bản học thuật tiếng Anh, rồi viết thành bộ nguyên tắc cho chính mình.',
    san: 'Báo cáo 5 trang: đối chiếu chính sách ba trường, nhật ký kiểm chứng, phân tích ba rủi ro, bộ sáu nguyên tắc và một infographic.',
    rut: 'AI được góp ý, còn người ký tên là mình. Nên mình phải kiểm được mọi thứ mình nộp.'
  }
];

/* Trang rút từ cuốn sách: ví dụ trong infographic Bài 5 */
const CUM = [
  ['TIME IS MONEY', 'spend time', 'tiêu tốn thời gian'], ['ARGUMENT IS WAR', 'defend one’s position', 'bảo vệ lập trường'], ['LIFE IS A JOURNEY', 'be at a crossroads', 'đứng trước ngã rẽ'],
  ['TIME IS MONEY', 'invest time', 'đầu tư thời gian'], ['ARGUMENT IS WAR', 'attack an argument', 'tấn công lập luận'], ['LIFE IS A JOURNEY', 'reach a milestone', 'đạt cột mốc quan trọng'],
  ['TIME IS MONEY', 'run out of time', 'hết thời gian'], ['ARGUMENT IS WAR', 'win a debate', 'giành chiến thắng trong tranh luận'], ['LIFE IS A JOURNEY', 'go through a rough patch', 'vượt qua giai đoạn khó khăn']
];

/* Bài 1: trạng thái cây thư mục sau từng bước. Thư mục: [tên, con]; '+' mới, '~' đổi */
const BUOC = [
  ['Mở Finder', 'Bấm biểu tượng Finder trên thanh Dock, hoặc dùng tổ hợp phím để chuyển ứng dụng.', '⌘ Tab', null, []],
  ['Vào Documents', 'Chọn Documents ở cột bên trái của Finder.', '', [], []],
  ['Tạo thư mục', 'Chuột phải vào khoảng trống, chọn New Folder, đặt tên rồi nhấn Return.', '', [['+ThucHanh_BeLuongXuan', []]], []],
  ['Mở thư mục', 'Nhấp đúp vào thư mục vừa tạo. Bên trong còn trống.', '', [['~ThucHanh_BeLuongXuan', []]], []],
  ['Tạo GhiChu.txt', 'macOS không có New Text Document như Windows, nên mở TextEdit từ Spotlight, chọn Format, Make Plain Text rồi lưu.', '⌘ Space', [['ThucHanh_BeLuongXuan', ['+GhiChu.txt']]], []],
  ['Đổi tên tệp', 'Chuột phải vào tệp, chọn Rename, gõ tên mới rồi Return.', '', [['ThucHanh_BeLuongXuan', ['~GhiChuQuanTrong.txt']]], []],
  ['Tạo thư mục con', 'Tạo nhanh thư mục TaiLieu bằng phím tắt.', '⇧ ⌘ N', [['ThucHanh_BeLuongXuan', ['GhiChuQuanTrong.txt', ['+TaiLieu', []]]]], []],
  ['Sao chép tệp', 'Chép tệp, mở TaiLieu rồi dán. Tệp gốc vẫn ở chỗ cũ.', '⌘ C, ⌘ V', [['ThucHanh_BeLuongXuan', ['GhiChuQuanTrong.txt', ['TaiLieu', ['+GhiChuQuanTrong.txt']]]]], []],
  ['Di chuyển tệp', 'Tạo DiChuyen.txt, chép nó rồi dán kèm phím Option. Tệp rời hẳn chỗ cũ sang TaiLieu.', '⌘ C, ⌥ ⌘ V', [['ThucHanh_BeLuongXuan', ['GhiChuQuanTrong.txt', ['TaiLieu', ['+DiChuyen.txt', 'GhiChuQuanTrong.txt']]]]], []],
  ['Xoá tệp', 'Chọn GhiChuQuanTrong.txt trong TaiLieu rồi xoá. Tệp chuyển sang Thùng rác, chưa mất hẳn.', '⌘ Delete', [['ThucHanh_BeLuongXuan', ['GhiChuQuanTrong.txt', ['TaiLieu', ['DiChuyen.txt']]]]], ['+GhiChuQuanTrong.txt']],
  ['Xoá vĩnh viễn', 'Chuyển DiChuyen.txt vào Thùng rác rồi chọn Empty Trash. Từ đây không lấy lại được.', '⌘ Delete', [['ThucHanh_BeLuongXuan', ['GhiChuQuanTrong.txt', ['TaiLieu', []]]]], ['xDiChuyen.txt']],
  ['Khôi phục tệp', 'Mở Thùng rác, chuột phải vào tệp rồi chọn Put Back để đưa về chỗ cũ. Việc này phải làm trước khi dọn sạch Thùng rác.', '', [['ThucHanh_BeLuongXuan', ['GhiChuQuanTrong.txt', ['TaiLieu', ['+GhiChuQuanTrong.txt']]]]], []]
];

/* Bài 2 */
const TIEUCHI = ['Tác giả', 'Nơi xuất bản', 'Phương pháp', 'Kiểm chứng', 'Cập nhật'];
const NGUON = [
  ['Song & Song', 2023, 'tn', [5, 5, 5, 5, 4], 'ChatGPT với kỹ năng viết học thuật và động lực học. Có đánh giá trước và sau can thiệp kèm phỏng vấn, nhưng phạm vi người tham gia có hạn.', '10.3389/fpsyg.2023.1260843'],
  ['Guo & Wang', 2024, 'tn', [5, 5, 5, 5, 5], 'ChatGPT hỗ trợ phản hồi bài viết tiếng Anh. Phản hồi của AI vẫn cần đối chiếu với tiêu chí chấm và hướng dẫn của giảng viên.', '10.1007/s10639-023-12146-0'],
  ['Yuan', 2024, 'tn', [5, 5, 5, 5, 5], 'Chatbot AI trong học tiếng Anh ở bậc tiểu học, có nhóm đối chứng. Kết quả cần áp dụng thận trọng cho sinh viên.', '10.1080/10494820.2023.2282112'],
  ['Du & Daniel', 2024, 'tq', [5, 5, 5, 5, 5], 'Tổng quan hệ thống về chatbot luyện nói tiếng Anh. Cho thấy xu hướng và hạn chế chung của cách học này.', '10.1016/j.caeai.2024.100230'],
  ['Li và cộng sự', 2024, 'tq', [5, 5, 5, 5, 5], 'Tổng quan năm đầu tiên các công bố về ChatGPT và giáo dục ngôn ngữ. Lĩnh vực đổi nhanh nên cần bổ sung nghiên cứu mới.', '10.1016/j.caeai.2024.100266'],
  ['Yang & Li', 2024, 'tq', [5, 5, 5, 5, 5], 'Hiện trạng và hàm ý của ChatGPT trong học ngôn ngữ thứ hai. Tổng quan không chứng minh mọi ứng dụng đều hiệu quả.', '10.1016/j.system.2024.103351'],
  ['Balcı', 2024, 'tq', [4, 4, 5, 4, 5], 'Vai trò của ChatGPT trong dạy và học tiếng Anh như ngoại ngữ. Cần xem phạm vi tìm kiếm và tiêu chí chọn bài.', '10.46328/ijces.107'],
  ['Pham & Cao', 2025, 'tq', [4, 4, 5, 4, 5], 'ChatGPT trong dạy và học tiếng Anh tại Việt Nam, sát nhất với bối cảnh của mình.', '10.54855/ijte.25513'],
  ['Holmes, Bialik & Fadel', 2019, 'sh', [5, 4, 4, 5, 3], 'Sách nền tảng về AI trong giáo dục. Khung kiến thức rộng nhưng ra đời trước ChatGPT.', ''],
  ['Miao & Holmes, UNESCO', 2023, 'sh', [5, 5, 4, 5, 4], 'Hướng dẫn của UNESCO về AI tạo sinh trong giáo dục. Là tài liệu chính sách, không phải thí nghiệm đo hiệu quả.', '10.54675/EWZM9535']
];
const LOAI = { tn: 'Thực nghiệm', tq: 'Tổng quan', sh: 'Sách và hướng dẫn' };

/* Bài 3 */
const TACVU = [
  { ten: 'Nhận diện ẩn dụ', p: [
    'Tìm các ẩn dụ về biến đổi khí hậu trong câu: “We are losing the war against global warming and nature is fighting back”.',
    'Bạn là trợ lý học tập môn Ngôn ngữ học nhận thức. Hãy phân tích các biểu hiện ẩn dụ trong đoạn văn báo chí sau theo quy trình MIPVU: “Humanity is waging a suicidal war against nature. Global warming has put our planet in a critical fever, and we must combat emissions.”. Lập bảng gồm 5 cột: Từ ngữ ẩn dụ (Lexical unit), nghĩa ngữ cảnh (Contextual meaning), nghĩa cơ bản trong từ điển (Basic meaning), miền nguồn (Source domain), và miền đích (Target domain). Độ dài khoảng 300 từ.',
    'Đóng vai trò là Chuyên gia Ngôn ngữ học Nhận thức (Cognitive Linguist) chuyên sâu về Thuyết Ẩn dụ Ý niệm (Lakoff & Johnson, 1980) và Phương pháp luận nhận diện ẩn dụ MIPVU (Steen et al., 2010). Hãy thực hiện bóc tách khoa học đối với đoạn ngữ liệu trích từ The Guardian:\n\nNgữ liệu: “The world is sleepwalking into a climate catastrophe. Heatwaves are silently invading our cities, while governments drag their feet in the trenches of fossil fuel subsidies.”\n\nYêu cầu 1 (Quy trình xác định ẩn dụ 4 bước MIPVU): Lập bảng phân tích đối chiếu cho 4 đơn vị từ vựng mục tiêu (“sleepwalking”, “catastrophe”, “invading”, “trenches”): (1) Nghĩa ngữ cảnh cụ thể trong văn bản; (2) Nghĩa cơ bản hữu hình/vật lý đối chiếu theo từ điển Oxford/Macmillan; (3) Sự so sánh đối chiếu giữa hai nghĩa; (4) Kết luận: Có phải là biểu hiện ẩn dụ (Metaphor-related word - MRW) hay không.\n\nYêu cầu 2 (Hệ thống hóa Ẩn dụ Ý niệm gốc): Khái quát hóa các đơn vị từ vựng trên thành 2 cấu trúc ẩn dụ ý niệm cấp cao: “CLIMATE CHANGE IS A MILITARY INVASION” và “CLIMATE INACTION IS AN UNCONSCIOUS STATE”. Phân tích ma trận ánh xạ tương ứng giữa các yếu tố.\n\nRàng buộc: Sử dụng thuật ngữ ngôn ngữ học nhận thức chuẩn xác, không nhầm lẫn giữa ẩn dụ ý niệm với biện pháp tu từ văn chương.'
  ], k: [
    'Chỉ liệt kê từ ngữ theo cảm tính, không tách được nghĩa ngữ cảnh và nghĩa cơ bản, bỏ sót ẩn dụ chìm.',
    'Có bảng năm cột rõ ràng, đúng miền nguồn và miền đích cơ bản, nhưng chưa đối chiếu từ điển chuẩn xác.',
    'Đi đủ bốn bước MIPVU, phân biệt được từ ngữ ẩn dụ với cấu trúc ý niệm cấp cao, có dẫn chứng.'
  ] },
  { ten: 'Giải thích cơ chế', p: [
    'Ẩn dụ chiến tranh và ẩn dụ bệnh tật trong tin tức biến đổi khí hậu khác nhau thế nào?',
    'Hãy so sánh cơ chế hoạt động của Ẩn dụ Chiến tranh (WAR Metaphor: combat, fight, enemies) và Ẩn dụ Y tế/Bệnh tật (HEALTH Metaphor: diagnosis, fever, cure) khi truyền thông về khủng hoảng khí hậu. Trình bày thành 3 mục: (1) Các yếu tố ánh xạ từ miền nguồn sang miền đích; (2) Tác động tâm lý đối với nhận thức của độc giả; (3) Điểm hạn chế của mỗi loại ẩn dụ khi kêu gọi hành động bảo vệ môi trường.',
    'Với vai trò là Giảng viên Phân tích Diễn ngôn và Truyền thông Môi trường (Environmental Discourse Specialist), hãy xây dựng bài phân tích học thuật chuyên sâu về cơ chế Đóng khung nhận thức (Cognitive Framing) và quy luật “Nổi bật - Che khuất” (Highlighting and Hiding) của hai hệ thống ẩn dụ đối lập trong diễn ngôn biến đổi khí hậu:\n\nHệ thống 1 (Ẩn dụ Quân sự - CLIMATE CHANGE IS WAR): Bóc tách các yếu tố được làm nổi bật (tính cấp bách, sự hy sinh, huy động nguồn lực tập thể) và những khía cạnh bị che khuất.\n\nHệ thống 2 (Ẩn dụ Y sinh học - THE EARTH IS A PATIENT): Bóc tách các yếu tố được làm nổi bật (sự tổn thương sinh học, tính quy luật tự nhiên, trách nhiệm chăm sóc) và khía cạnh bị che khuất.\n\nLuận giải ngữ dụng - xã hội: Phân tích vì sao các nhà hoạt động khí hậu trẻ tuổi (như phong trào Fridays for Future) đang dần từ bỏ ẩn dụ chiến tranh để chuyển sang ẩn dụ “công lý thế hệ” và “ngôi nhà chung đang cháy” (OUR HOUSE IS ON FIRE).\n\nYêu cầu: Văn phong lý luận ngôn ngữ học nhận thức sắc bén, lập luận đa chiều, ví dụ trích đoạn báo chí xác thực.'
  ], k: [
    'Chỉ giải thích nghĩa đen, nghĩa bóng thông thường; bỏ qua quy luật nổi bật và che khuất.',
    'So được ưu, nhược điểm của hai loại ẩn dụ, nói về tâm lý độc giả ở mức khái quát.',
    'Lập luận theo Lakoff và Johnson, chỉ ra mỗi ẩn dụ làm nổi điều gì và che đi điều gì.'
  ] },
  { ten: 'Phân tích diễn ngôn', p: [
    'Viết một bài tuyên truyền về biến đổi khí hậu ở Việt Nam dùng ẩn dụ cho hay.',
    'Một tờ báo tiếng Anh quốc tế đăng bài viết về khủng hoảng hạn mặn tại Đồng bằng sông Cửu Long với tiêu đề: “Vietnam struggles in the losing battle against rising seas”. Hãy phân tích sự thiên lệch của khung diễn ngôn chiến tranh bại trận trong bài báo trên và viết lại một thông điệp truyền thông đối ngoại bằng tiếng Anh dài 200 từ, chuyển đổi từ khung “bại trận/bất lực” sang khung “thích ứng chủ động và phục hồi sinh thái”.',
    'Bạn là Chuyên gia Tư vấn Truyền thông Chiến lược Đối ngoại kiêm Nhà nghiên cứu Phân tích Diễn ngôn Phê phán (CDA). Hãy thực hiện Báo cáo Phân tích và Tái cấu trúc Diễn ngôn (Discourse Reframing Memorandum) đối với cách truyền thông phương Tây đưa tin về tính dễ bị tổn thương khí hậu của các quốc gia đang phát triển:\n\nNgữ liệu phê phán: “Developing nations like Vietnam are helpless victims walking into an unavoidable ecological apocalypse, waiting for Western climate aid.”\n\nNhiệm vụ 1 (Phân tích CDA 3 tầng theo mô hình Norman Fairclough): (1) Tầng văn bản; (2) Tầng thực hành diễn ngôn; (3) Tầng thực hành xã hội.\n\nNhiệm vụ 2 (Chiến lược tái đóng khung - Cognitive Reframing): Đề xuất bộ khung ẩn dụ mới: Chuyển dịch từ “NẠN NHÂN THỤ ĐỘNG” sang “NGƯỜI TIÊN PHONG THÍCH ỨNG SINH THÁI”, gắn liền với triết lý “Sống chung với lũ” và nông nghiệp tuần hoàn thuận tự nhiên.\n\nNhiệm vụ 3 (Thông điệp đối ngoại mẫu mực): Soạn thảo đoạn văn bản truyền thông đối ngoại bằng tiếng Anh dài 250 từ cho phái đoàn Việt Nam tại Hội nghị Khí hậu quốc tế, vận dụng các ẩn dụ ý niệm tích cực: “Nature-based harmony”, “Resilience catalyst”, “Green transition partnership”.'
  ], k: [
    'Đoạn tuyên truyền chung chung, lặp lại chính những ẩn dụ chiến tranh tiêu cực.',
    'Nhận ra góc nhìn bi quan của bài báo và viết lại tích cực hơn, nhưng bước tái đóng khung còn mờ.',
    'Phân tích đủ ba tầng của Fairclough, bóc được định kiến quyền lực và viết được văn bản đối ngoại theo khung mới.'
  ] }
];
const CREATE = [
  ['C', 'Context & Role', 'Nói rõ AI đang đóng vai chuyên gia nào và làm việc với thể loại văn bản nào.'],
  ['R', 'Reference & Methodological Scope', 'Neo câu lệnh vào công trình và quy trình cụ thể, như Lakoff & Johnson 1980 hay MIPVU.'],
  ['E', 'Execution & Cognitive Steps', 'Chỉ định từng bước: nhận diện, lập ma trận ánh xạ, đánh giá hiệu ứng đóng khung, giải mã.'],
  ['A', 'Anchoring Dilemma & Framing Tensions', 'Đưa mâu thuẫn vào câu lệnh để AI phải lập luận hai chiều.'],
  ['T&E', 'Target Format & Critical Constraints', 'Yêu cầu dạng bảng hay bản ghi nhớ, và nói rõ điều không được làm.']
];

/* Bài 4 */
const CONGCU = [
  ['Messenger', 'Trao đổi và điều phối', 'Nhận nhiệm vụ, hỏi lại chỗ chưa rõ, báo tiến độ cho nhóm.', 'Nhanh, ghim được thông báo quan trọng, có bình chọn giờ họp.', 'Tin nhắn nhiều dễ trôi, thông báo khác làm mất tập trung.'],
  ['Google Docs', 'Soạn thảo chung', 'Viết phần “Lợi ích và hạn chế của việc ứng dụng AI trong học tập”, nhận góp ý bằng bình luận và chế độ đề xuất.', 'Cùng sửa một tài liệu theo thời gian thực, xem lại được lịch sử phiên bản.', 'Phụ thuộc mạng; không chia mục trước thì dễ sửa đè lên nhau.'],
  ['Google Drive', 'Lưu trữ và chia sẻ', 'Giữ tài liệu tham khảo, bản thảo và sản phẩm trong thư mục chung, đặt quyền xem hoặc sửa.', 'Mọi tệp ở một nơi, mở được từ nhiều thiết bị.', 'Đặt tên không thống nhất thì khó tìm bản mới nhất.']
];
const NHATKY = [
  ['10/11', 'Nhận nhiệm vụ và thống nhất nội dung với nhóm.', 'Messenger'],
  ['11/11', 'Tìm tài liệu, viết bản nháp phần được giao.', 'Google Docs, Drive'],
  ['12/11', 'Sửa và bổ sung theo góp ý của các bạn.', 'Messenger, Docs'],
  ['13/11', 'Rà soát, sắp xếp tệp, hoàn thiện báo cáo cá nhân.', 'Google Docs, Drive']
];
const KHO = [
  ['Ba người, ba thời khoá biểu', 'Bình chọn giờ họp trên Messenger. Ai vắng thì nhận bản tóm tắt sau buổi họp, ai trễ thì báo trước.'],
  ['Trùng ý hoặc sửa nhầm phần của nhau', 'Chia rõ mỗi mục một người chịu trách nhiệm. Muốn đổi phần của bạn khác thì dùng bình luận hoặc đề xuất.'],
  ['Tài liệu lộn xộn, lẫn bản cũ bản mới', 'Một hệ thống thư mục chung, tên tệp gồm nhóm, nội dung và ngày cập nhật. Bản cũ chuyển vào thư mục lưu trữ.']
];

/* Bài 5 */
const ANDU = [
  { ten: 'TIME IS MONEY', vi: 'Thời gian là tiền', ng: 'Tiền bạc', di: 'Thời gian', v: [['spend time', 'tiêu tốn thời gian'], ['invest time', 'đầu tư thời gian'], ['run out of time', 'hết thời gian']] },
  { ten: 'ARGUMENT IS WAR', vi: 'Tranh luận là chiến tranh', ng: 'Chiến tranh', di: 'Tranh luận', v: [['defend one’s position', 'bảo vệ lập trường'], ['attack an argument', 'tấn công lập luận'], ['win a debate', 'giành chiến thắng trong tranh luận']] },
  { ten: 'LIFE IS A JOURNEY', vi: 'Cuộc đời là một hành trình', ng: 'Hành trình', di: 'Cuộc đời', v: [['go through a rough patch', 'vượt qua giai đoạn khó khăn'], ['reach a milestone', 'đạt cột mốc quan trọng'], ['be at a crossroads', 'đứng trước ngã rẽ']] }
];
const BA_AI = [
  ['ChatGPT', 'Lập dàn ý và kịch bản bốn khối nội dung cho infographic.', 'b5-chatgpt'],
  ['Gemini', 'Tra cứu thêm về thành ngữ và đối chiếu thuật ngữ chuyên môn.', 'b5-gemini'],
  ['Grok', 'Tạo hình minh hoạ cho phần tiêu đề và góp ý bố cục.', 'b5-grok']
];
const NHAP_CUOI = [
  ['Mật độ chữ', 'Hơn 70% diện tích là chữ', 'Khoảng 40% chữ, 60% đồ hoạ và sơ đồ'],
  ['Nội dung', 'Lý thuyết đại cương, thiếu ví dụ', 'Bảng ba loại ẩn dụ kèm thành ngữ thật'],
  ['Bố cục', 'Đơn điệu, phối màu ngẫu nhiên', 'Bốn khối rõ ràng, mắt đi theo chữ Z']
];

/* Bài 6 */
const TINH = [
  ['Ghi rõ trong báo cáo công đoạn nào có dùng AI.', 1, 'Minh bạch', 'Khai báo công đoạn dùng AI và trích dẫn chuẩn.'],
  ['Dùng luôn số DOI mà ChatGPT vừa đưa.', 0, 'Kiểm chứng', 'Đối chiếu mọi số liệu, trích dẫn với tài liệu gốc. Ở bài này, ChatGPT đã thêm một DOI không tồn tại.'],
  ['Nhờ AI viết hộ cả bài luận rồi nộp.', 0, 'Tự chủ', 'Giữ quyền kiểm soát cấu trúc, lập luận và tính chính xác.'],
  ['Tải phiếu khảo sát có tên người trả lời lên AI công cộng.', 0, 'Bảo mật', 'Không tải thông tin cá nhân hay tài liệu mật lên AI công cộng.'],
  ['Đọc lại câu chữ AI gợi ý để bỏ định kiến văn hoá.', 1, 'Công bằng', 'Rà soát để loại bỏ định kiến văn hoá và ngôn ngữ.'],
  ['Đưa toàn văn giáo trình có bản quyền lên AI để tóm tắt.', 0, 'Tôn trọng bản quyền', 'Không sao chép hay mô phỏng trái phép tác phẩm gốc. Chỉ đưa đoạn trích ngắn cần xử lý.']
];
const CHINHSACH = [
  ['ĐHQGHN', 'Khuyến khích dùng AI có trách nhiệm, nghiêm cấm đạo văn.', 'Khai báo công cụ đã dùng và tự chịu trách nhiệm về độ chính xác.'],
  ['ĐH Bách khoa Hà Nội', 'Phân cấp quyền dùng AI theo từng học phần và bài thi.', 'Bắt buộc kiểm chứng kết quả, cấm sao chép trực tiếp.'],
  ['ĐH Quốc gia Singapore', 'Phân định rõ phần hỗ trợ ý tưởng và phần tự viết.', 'Giữ nhật ký prompt để giải trình khi giảng viên yêu cầu.']
];

/* Tổng kết */
const KYNANG = [
  ['Giữ tệp có trật tự', 'Đặt tên, phân thư mục, biết tệp đang ở đâu sau mỗi lệnh. Việc nhỏ nhưng bài nào sau đó cũng cần.', [1, 4]],
  ['Tìm nguồn học thuật', 'Chọn từ khoá tiếng Anh, tìm trên Google Scholar và trang nhà xuất bản, đọc phần phương pháp trước khi tin phần kết luận.', [2]],
  ['Chấm độ tin cậy', 'Năm tiêu chí, thang 25 điểm. Có thước đo thì “đáng tin” không còn là cảm giác.', [2]],
  ['Viết prompt có cấu trúc', 'Vai trò, phương pháp, từng bước, định dạng, ràng buộc: khung C.R.E.A.T.E. mình tự rút ra sau chín lần thử.', [3]],
  ['Phân tích ẩn dụ ý niệm', 'Nhìn ra miền nguồn, miền đích và điều một ẩn dụ đang làm nổi hoặc che đi.', [3, 5]],
  ['Cộng tác trực tuyến', 'Chia mục, bình luận thay vì sửa đè, tóm tắt sau mỗi lần bàn.', [4]],
  ['Trình bày bằng hình', 'Cắt chữ, dựng sơ đồ, xếp thông tin theo đường mắt đọc.', [5]],
  ['Dùng AI có trách nhiệm', 'Sáu nguyên tắc, bắt đầu từ minh bạch và kiểm chứng.', [6]]
];
