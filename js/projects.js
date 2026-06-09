/* ==========================================================================
   ✏️ PORTFOLIO DATA CONFIGURATION — js/projects.js
   
   TẤT CẢ THÔNG TIN CỦA BẠN ĐƯỢC CẤU HÌNH TẠI ĐÂY.
   Hãy chỉnh sửa các nội dung dưới đây (tìm các dòng có chữ ✏️) 
   để cá nhân hóa portfolio theo thông tin thực tế của bạn.
   ========================================================================== */

/* ✏️ THÔNG TIN CÁ NHÂN CỦA SINH VIÊN */
const PROFILE = {
  name: 'Trần Ngọc Anh',              // ✏️ Đổi thành Họ và Tên của bạn
  studentId: '25021640',               // ✏️ Đổi thành Mã số sinh viên (MSSV) của bạn
  classCode: 'VNU1001_E252011',        // ✏️ Đổi thành Mã lớp học phần của bạn
  email: '25021640@vnu.edu.vn',   // ✏️ Đổi thành Email sinh viên của bạn
  avatar: '<img src="images/avatar.png" alt="Trần Ngọc Anh">',  // ✏️ Ảnh chân dung (đặt file ảnh vào thư mục images/)
  bio: 'Sinh viên năm nhất đam mê khám phá công nghệ số và ứng dụng trí tuệ nhân tạo (AI) để tối ưu hóa quy trình học tập, nghiên cứu khoa học.',
  university: 'Trường Đại học Công nghệ - ĐHQGHN', // ✏️ Trường đại học của bạn
  faculty: 'Khoa Công nghệ Thông tin'  // ✏️ Khoa/Viện của bạn
};

/* ✏️ THÔNG TIN MÔN HỌC */
const COURSE = {
  name: 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo',
  code: 'VNU1001',
  semester: 'Học kỳ II, Năm học 2025-2026',
  instructor: 'ThS. Nguyễn Hải Vinh'
};

/* ✏️ DANH SÁCH 6 BÀI TẬP QUÁ TRÌNH (PROJECTS) */
const PROJECTS = [
  {
    id: 1,
    title: 'Quản lý Tệp tin & Thư mục',
    icon: '🗂️',
    description: 'Thiết kế cây thư mục học tập 3 cấp khoa học và áp dụng bộ quy tắc đặt tên tệp chuẩn hóa theo chuẩn snake_case chuyên nghiệp.',
    category: 'basic',
    type: 'iframe',
    src: 'projects/bai1/index.html',
    url: 'projects/bai1/index.html',
    pdf: 'projects/bai1/bai_lam_1.pdf',
    tags: ['Hệ điều hành', 'File System'],
    date: '08/03/2026',
    info: 'Mục tiêu: Xây dựng hệ thống thư mục học tập khoa học và hình thành thói quen quản lý tài sản số ngay từ năm học đầu tiên. Thực hiện qua 3 giai đoạn: phân tích yêu cầu → thiết kế & triển khai → kiểm tra & tài liệu hóa.',
    steps: [
      { icon: '🔍', label: 'Phân tích yêu cầu', desc: 'Khảo sát các môn học học kỳ và phân loại tài liệu theo tính chất học tập.' },
      { icon: '📐', label: 'Thiết kế cấu trúc', desc: 'Xây dựng cây thư mục 3 cấp logic: Môn học -> Lý thuyết/Thực hành -> Tài liệu.' },
      { icon: '✏️', label: 'Chuẩn hóa tên tệp', desc: 'Áp dụng quy tắc snake_case (ví dụ: bai_tap_1.pdf) để dễ dàng tìm kiếm.' }
    ],
    conclusion: 'Việc tổ chức dữ liệu khoa học giúp tiết kiệm thời gian tìm kiếm, tránh mất mát tài liệu quan trọng và tạo thói quen làm việc chuyên nghiệp.'
  },
  {
    id: 2,
    title: 'Tìm kiếm & Đánh giá Học thuật',
    icon: '🔍',
    description: 'Sử dụng toán tử nâng cao (filetype:, author:, dấu trừ) trên Google Scholar để tìm kiếm và đánh giá 13 tài liệu học thuật theo bộ tiêu chí 5 chiều.',
    category: 'basic',
    type: 'iframe',
    src: 'projects/bai2/index.html',
    url: 'projects/bai2/index.html',
    pdf: 'projects/bai2/bai_lam_2.pdf',
    tags: ['Data Mining', 'Google Scholar'],
    date: '22/03/2026',
    info: 'Mục tiêu: Thành thạo kỹ năng tìm kiếm học thuật nâng cao và đánh giá độ tin cậy nguồn tài liệu bằng bộ tiêu chí A-P-M-C-U. Thực hiện qua 4 bước: xác định phạm vi → tìm kiếm có hệ thống → thu thập & phân loại → đánh giá & xếp hạng.',
    steps: [
      { icon: '🎯', label: 'Xác định phạm vi', desc: 'Lựa chọn chủ đề "Tối ưu hóa thuật toán hồi quy logistic xử lý dữ liệu lớn".' },
      { icon: '⚡', label: 'Tìm kiếm nâng cao', desc: 'Sử dụng Google Scholar với các toán tử filetype:pdf, author:, site: để lọc.' },
      { icon: '📊', label: 'Đánh giá độ tin cậy', desc: 'Áp dụng bộ tiêu chí APMCU để chấm điểm độ tin cậy cho 13 nguồn tài liệu.' }
    ],
    conclusion: 'Sử dụng toán tử tìm kiếm nâng cao giúp loại bỏ 90% thông tin rác, nhanh chóng tiếp cận nguồn tri thức chính xác.'
  },
  {
    id: 3,
    title: 'Prompt Engineering trong Học tập',
    icon: '🤖',
    description: 'Thiết kế, so sánh và đánh giá 3 cấp độ Prompt (Cơ bản → Cải tiến → Nâng cao) cho 3 tác vụ học tập: tóm tắt, giải thích khái niệm và soạn câu hỏi ôn tập.',
    category: 'advanced',
    type: 'iframe',
    src: 'projects/bai3/index.html',
    url: 'projects/bai3/index.html',
    pdf: 'projects/bai3/bai_lam_3.pdf',
    tags: ['AI Prompt', 'Generative AI'],
    date: '05/04/2026',
    info: 'Mục tiêu: Hiểu vai trò của cấu trúc prompt đối với chất lượng đầu ra LLM và rút ra bài học về các yếu tố cấu thành prompt hiệu quả. Kết luận: đầu tư 2-3 phút thiết kế prompt nâng cao tiết kiệm đáng kể thời gian biên tập.',
    steps: [
      { icon: '🌱', label: 'Prompt Cơ bản', desc: 'Đặt câu hỏi trực tiếp cho LLM không kèm theo ngữ cảnh hay ràng buộc.' },
      { icon: '📈', label: 'Prompt Cải tiến', desc: 'Bổ sung yêu cầu về định dạng, độ dài và đối tượng người đọc mục tiêu.' },
      { icon: '🚀', label: 'Prompt Nâng cao', desc: 'Định nghĩa vai trò (Role), quy trình từng bước và câu hỏi phản tư.' }
    ],
    conclusion: 'Cấu trúc prompt quyết định 80% chất lượng phản hồi từ AI. Thiết kế prompt nâng cao tăng hiệu quả học tập.'
  },
  {
    id: 4,
    title: 'Hợp tác & Quản lý Dự án Nhóm',
    icon: '🤝',
    description: 'Thiết lập bộ 4 công cụ hợp tác số (Trello-Drive-Docs-Discord), áp dụng mô hình Kanban 3 cột và phối hợp nhóm hiệu quả trong dự án 1 tuần.',
    category: 'intermediate',
    type: 'iframe',
    src: 'projects/bai4/index.html',
    url: 'projects/bai4/index.html',
    pdf: 'projects/bai4/bai_lam_4.pdf',
    tags: ['Teamwork', 'Kanban Trello'],
    date: '19/04/2026',
    info: 'Mục tiêu: Xây dựng hệ sinh thái công cụ hợp tác số và quản lý tiến trình dự án bằng mô hình Kanban. Bài học: kết hợp 4 công cụ tạo luồng làm việc rõ ràng, tránh chồng chéo kênh thông tin.',
    steps: [
      { icon: '⚙️', label: 'Thiết lập hệ sinh thái', desc: 'Kết nối bộ 4 công cụ hợp tác: Trello, Google Drive, Google Docs và Discord.' },
      { icon: '📋', label: 'Quản lý Kanban', desc: 'Chia nhỏ các đầu việc cá nhân, thiết lập deadline và cập nhật trạng thái.' },
      { icon: '💬', label: 'Cộng tác & phản biện', desc: 'Thảo luận qua Discord và sử dụng tính năng nhận xét trên Docs để góp ý.' }
    ],
    conclusion: 'Sự kết hợp nhịp nhàng giữa các công cụ trực tuyến giúp tối ưu hóa luồng giao tiếp, duy trì tiến độ tốt.'
  },
  {
    id: 5,
    title: 'Sáng tạo nội dung số bằng AI',
    icon: '🎨',
    description: 'Phối hợp 3 công cụ AI (Gemini viết nội dung, DALL-E 3 tạo icon 3D, Canva AI thiết kế bố cục) để tạo Infographic "5 bước bảo vệ dữ liệu cá nhân".',
    category: 'advanced',
    type: 'iframe',
    src: 'projects/bai5/index.html',
    url: 'projects/bai5/index.html',
    pdf: 'projects/bai5/bai_lam_5.pdf',
    tags: ['AI Design', 'Infographics'],
    date: '03/05/2026',
    info: 'Mục tiêu: Nắm vững quy trình tích hợp đa công cụ AI và thực hành biên tập đầu ra AI. Quy trình: Tạo văn bản (Gemini) → Tạo hình ảnh (DALL-E 3 + Remove.bg) → Thiết kế bố cục (Canva AI).',
    steps: [
      { icon: '📝', label: 'Lên ý tưởng nội dung', desc: 'Sử dụng Google Gemini để lập dàn ý infographic "5 bước bảo vệ dữ liệu".' },
      { icon: '🖼️', label: 'Tạo tài sản hình ảnh', desc: 'Dùng DALL-E 3 tạo các icon 3D chủ đề cyber, tách nền bằng Remove.bg.' },
      { icon: '📐', label: 'Thiết kế bố cục', desc: 'Nhập tài nguyên vào Canva AI, tự điều chỉnh font Montserrat/Roboto.' }
    ],
    conclusion: 'AI giúp khởi tạo ý tưởng nhanh chóng, nhưng vai trò thẩm mỹ và biên tập của con người mới quyết định chất lượng.'
  },
  {
    id: 6,
    title: 'Đạo đức & Trách nhiệm khi sử dụng AI',
    icon: '⚖️',
    description: 'Nghiên cứu chính sách AI của 4 trường đại học, thực hành sử dụng AI có trách nhiệm và xây dựng Bộ 4 nguyên tắc cá nhân (Kiểm chứng, 15 phút, Minh bạch, Thực thi).',
    category: 'advanced',
    type: 'iframe',
    src: 'projects/bai6/index.html',
    url: 'projects/bai6/index.html',
    pdf: 'projects/bai6/bai_lam_6.pdf',
    tags: ['AI Ethics', 'Academic Integrity'],
    date: '17/05/2026',
    info: 'Mục tiêu: Phân định ranh giới hỗ trợ hợp lệ và gian lận học thuật; xây dựng bộ nguyên tắc sử dụng AI có trách nhiệm. Thực hiện qua 4 bước: nghiên cứu chính sách → thực hành với AI → phân tích đạo đức → cam kết cá nhân.',
    steps: [
      { icon: '📖', label: 'Khảo sát chính sách', desc: 'Nghiên cứu quy định sử dụng AI của 4 trường đại học FPT, RMIT, Bách Khoa, Hoa Sen.' },
      { icon: '✍️', label: 'Thực nghiệm học tập', desc: 'Viết đoạn văn nghị luận có sự hỗ trợ của AI, tự tay biên tập lại trên 50%.' },
      { icon: '🛡️', label: 'Thiết lập nguyên tắc', desc: 'Đúc kết bộ 4 nguyên tắc: Kiểm chứng nguồn tin, Quy tắc 15 phút, Minh bạch trích dẫn.' }
    ],
    conclusion: 'Sử dụng AI có trách nhiệm không chỉ đảm bảo liêm chính học thuật mà còn bảo vệ khả năng tư duy độc lập.'
  }
];

/* ✏️ DANH MỤC LỌC BÀI TẬP */
const CATEGORIES = {
  all: 'Tất cả',
  basic: 'Cơ bản',
  intermediate: 'Trung cấp',
  advanced: 'Nâng cao'
};

/* ✏️ CHỈ SỐ KỸ NĂNG ĐẠT ĐƯỢC (%) */
const SKILLS = [
  { name: 'Quản lý Hệ thống Tệp tin & Dữ liệu', percent: 95 },
  { name: 'Khai thác & Thẩm định Thông tin Học thuật', percent: 90 },
  { name: 'Thiết kế Prompt & Tương tác AI (Prompt Engineering)', percent: 92 },
  { name: 'Phối hợp & Quản trị Dự án Số (Kanban/Trello)', percent: 88 },
  { name: 'Sáng tạo Nội dung Đồ họa Số bằng AI', percent: 85 },
  { name: 'Đạo đức AI & Đảm bảo Liêm chính Học thuật', percent: 100 }
];

/* ✏️ TIẾN TRÌNH LỘ CHÌNH HỌC TẬP (TIMELINE) */
const TIMELINE = [
  { date: 'Tuần 1 - Tuần 2', title: 'Bài 1: Máy tính và thiết bị ngoại vi', desc: 'Thực hành tổ chức thư mục học tập, kỹ năng hệ điều hành căn bản.' },
  { date: 'Tuần 3 - Tuần 4', title: 'Bài 2: Khai thác dữ liệu và thông tin', desc: 'Sử dụng toán tử Google Scholar chuyên sâu để truy vấn tài liệu khoa học uy tín.' },
  { date: 'Tuần 5 - Tuần 6', title: 'Bài 3: Tổng quan về Trí tuệ Nhân tạo', desc: 'Hiểu cấu trúc hoạt động của các LLMs lớn và nền tảng Prompt Engineering cơ bản.' },
  { date: 'Tuần 7 - Tuần 8', title: 'Bài 4: Giao tiếp & Hợp tác số', desc: 'Ứng dụng công cụ tương tác nhóm trực tuyến, tổ chức phân vai dự án.' },
  { date: 'Tuần 9 - Tuần 10', title: 'Bài 5: Sáng tạo nội dung số', desc: 'Sử dụng AI tạo ảnh và nội dung phối hợp thiết kế Infographic trực quan kiến thức.' },
  { date: 'Tuần 11 - Tuần 12', title: 'Bài 6: An toàn & Liêm chính học thuật', desc: 'Xây dựng tuyên ngôn sử dụng AI trách nhiệm, nguyên tắc trích dẫn chuẩn hóa.' }
];

/* ✏️ CÁC MỤC TIÊU CỦA HỒ SƠ NĂNG LỰC (GOALS) */
const GOALS = [
  { icon: '🎯', title: 'Hệ thống kiến thức', desc: 'Tổng hợp và phân tích một cách trực quan toàn bộ các sản phẩm thực hành xuyên suốt học kỳ.' },
  { icon: '💡', title: 'Chứng minh kỹ năng số', desc: 'Thể hiện năng lực thao tác trên máy tính, khai thác công nghệ và giao tiếp số chuyên nghiệp.' },
  { icon: '🌱', title: 'Phát triển năng lực AI', desc: 'Thành thạo ứng dụng AI tạo sinh vào học tập có đạo đức và hiệu suất vượt bậc.' },
  { icon: '🔗', title: 'Hồ sơ chuyên nghiệp', desc: 'Tạo trang web portfolio hiện đại, sẵn sàng chia sẻ cho giảng viên và nhà tuyển dụng tương lai.' }
];

/* ✏️ ĐƯỜNG LIÊN KẾT MẠNG XÃ HỘI */
const SOCIALS = [
  { icon: '📧', label: 'Email', url: 'mailto:25021640@vnu.edu.vn' },
  { icon: '🐙', label: 'GitHub', url: 'https://github.com/' },
  { icon: '💼', label: 'LinkedIn', url: 'https://linkedin.com/' },
  { icon: '📘', label: 'Facebook', url: 'https://facebook.com/' }
];

/* ✏️ MỤC TIÊU HỌC TẬP & PORTFOLIO */
const LEARNING_GOALS = [
  { icon: '📖', title: 'Lý thuyết vững chắc', desc: 'Nắm vững nguyên lý hoạt động của các hệ thống số, cấu trúc dữ liệu và các mô hình AI tạo sinh cơ bản.' },
  { icon: '💻', title: 'Thực hành thành thạo', desc: 'Áp dụng thuần thục các công cụ số như Git, Trello, Google Workspace và các thư viện Machine Learning phổ biến.' },
  { icon: '🧠', title: 'Tư duy phản biện', desc: 'Biết cách tự đặt câu hỏi phản tư, đánh giá nguồn tin học thuật và kiểm chứng dữ liệu một cách độc lập.' }
];

const PORTFOLIO_GOALS = [
  { icon: '📁', title: 'Lưu trữ minh chứng', desc: 'Lưu trữ toàn bộ các sản phẩm thực hành một cách khoa học để làm tài liệu học tập lâu dài.' },
  { icon: '✨', title: 'Thể hiện năng lực', desc: 'Chứng minh kỹ năng số và tư duy giải quyết vấn đề với thầy cô cũng như các nhà tuyển dụng tương lai.' },
  { icon: '⚖️', title: 'Cam kết đạo đức', desc: 'Thể hiện rõ ràng tinh thần liêm chính học thuật và việc sử dụng AI một cách có trách nhiệm.' }
];

/* ✏️ SỞ THÍCH CÁ NHÂN & ĐỊNH HƯỚNG NGHỀ NGHIỆP */
const HOBBIES = [
  { icon: '💻', name: 'Lập trình & Công nghệ' },
  { icon: '🎮', name: 'Gaming & Esports' },
  { icon: '📚', name: 'Đọc sách Khoa học' },
  { icon: '✈️', name: 'Du lịch khám phá' }
];

const CAREER_GOAL = 'Trở thành một kỹ sư Khoa học máy tính chuyên sâu về Trí tuệ nhân tạo (AI Engineer) và Tối ưu hóa hệ thống dữ liệu lớn, đóng góp vào công cuộc chuyển đổi số quốc gia.';
