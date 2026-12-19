import type { LevelInfo, LevelNumber, TestTypeId } from '../types';

export const LEVELS: LevelInfo[] = [
  {
    level: 1,
    code: 'HSK 1',
    stage: 'Khởi đầu',
    title: 'Nền tảng đầu tiên',
    description: 'Chào hỏi, giới thiệu bản thân, số đếm, thời gian, gia đình và những câu giao tiếp quen thuộc.',
    vocab: '500',
    vocabNote: 'từ vựng',
    cefr: 'A1',
    focusPoints: ['Thanh mẫu & vận mẫu cơ bản', 'Câu 是 / 有 / 在', 'Câu hỏi 吗, 什么, 谁, 哪', 'Số đếm và thời gian'],
    tip: 'Hãy đọc to mỗi câu ba lần và chú ý thanh điệu. Ở HSK 1, phát âm chuẩn quan trọng hơn tốc độ.',
    accent: '#C4472F',
  },
  {
    level: 2,
    code: 'HSK 2',
    stage: 'Giao tiếp',
    title: 'Tự tin trong đời sống',
    description: 'Mua sắm, đi lại, thời tiết, sở thích, sức khỏe và những kế hoạch đơn giản trong cuộc sống hằng ngày.',
    vocab: '1.272',
    vocabNote: 'từ vựng',
    cefr: 'A1–A2',
    focusPoints: ['So sánh với 比', 'Đang diễn ra: 正在…呢', 'Trải nghiệm: 过', 'Nguyên nhân – kết quả: 因为…所以…'],
    tip: 'Luyện nghe các đoạn hội thoại ngắn mỗi ngày 10 phút và tập trả lời bằng câu hoàn chỉnh.',
    accent: '#D06B2C',
  },
  {
    level: 3,
    code: 'HSK 3',
    stage: 'Mở rộng',
    title: 'Kể chuyện và bày tỏ',
    description: 'Kể lại trải nghiệm, diễn tả cảm xúc, so sánh, nguyên nhân – kết quả và các tình huống học tập, du lịch.',
    vocab: '2.245',
    vocabNote: 'từ vựng',
    cefr: 'A2',
    focusPoints: ['Câu chữ 把 và 被', 'Bổ ngữ kết quả: 完, 好, 到', 'Liên từ 虽然…但是…, 一边…一边…', 'Câu hỏi gián tiếp đơn giản'],
    tip: 'Bắt đầu viết nhật ký ngắn 3–4 câu mỗi ngày, cố gắng dùng 把 và bổ ngữ kết quả.',
    accent: '#C79A3B',
  },
  {
    level: 4,
    code: 'HSK 4',
    stage: 'Vận dụng',
    title: 'Tự tin tranh luận',
    description: 'Học tập, công việc, xã hội, môi trường và trình bày quan điểm có lý lẽ, có ví dụ.',
    vocab: '3.245',
    vocabNote: 'từ vựng',
    cefr: 'B1',
    focusPoints: ['Liên từ 无论…都…, 只有…才…', 'Câu nhấn mạnh 是…的', 'Từ nối 随着, 因此, 然而', 'Viết đoạn văn 80–100 chữ'],
    tip: 'Đọc tin tức ngắn bằng tiếng Trung và tóm tắt lại bằng 2–3 câu theo cách diễn đạt của bạn.',
    accent: '#4C8A5A',
  },
  {
    level: 5,
    code: 'HSK 5',
    stage: 'Linh hoạt',
    title: 'Diễn đạt có chiều sâu',
    description: 'Đời sống xã hội, văn hóa, môi trường, công nghệ và những lập luận nhiều chiều trước vấn đề thời sự.',
    vocab: '4.316',
    vocabNote: 'từ vựng',
    cefr: 'B2',
    focusPoints: ['Liên từ 即使…也…, 与其…不如…, 除非…否则…', 'Thành ngữ và quán ngữ thông dụng', 'Đọc hiểu văn bản lập luận', 'Viết đoạn văn 100–120 chữ'],
    tip: 'Luyện tập diễn đạt lại cùng một ý bằng hai cách: một câu ngắn gọn và một câu có liên từ phức hợp.',
    accent: '#2F7E78',
  },
  {
    level: 6,
    code: 'HSK 6',
    stage: 'Tinh luyện',
    title: 'Bậc thầy ngôn ngữ',
    description: 'Thành ngữ, văn viết trang trọng, chủ đề trừu tượng và học thuật; đọc – viết ở mức độ chuyên sâu.',
    vocab: '5.456',
    vocabNote: 'từ vựng',
    cefr: 'C1',
    focusPoints: ['Thành ngữ bốn chữ và quán ngữ', 'Phân biệt sắc thái từ gần nghĩa', 'Sửa lỗi câu và cấu trúc câu phức', 'Viết luận ngắn 150 chữ'],
    tip: 'Khi gặp một thành ngữ, hãy ghi lại tình huống sử dụng và tự đặt một câu mới thay vì học thuộc lòng.',
    accent: '#3B6FA8',
  },
  {
    level: 7,
    code: 'HSK 7',
    stage: 'Chuyên sâu',
    title: 'Phân tích & tổng hợp',
    description: 'Khối HSK 7–9: đọc hiểu văn bản dài, phân tích lập luận, dịch thuật và viết luận có cấu trúc chặt chẽ.',
    vocab: '11.092',
    vocabNote: 'từ vựng khối 7–9',
    cefr: 'C2',
    focusPoints: ['Đọc hiểu văn bản báo chí – học thuật', 'Dịch Việt – Trung theo cấu trúc', 'Viết luận có luận điểm – luận cứ', 'Diễn đạt trang trọng, chính xác'],
    tip: 'Với mỗi bài đọc, hãy tóm tắt luận điểm chính trong một câu và liệt kê hai dẫn chứng được tác giả sử dụng.',
    accent: '#6B58A6',
  },
  {
    level: 8,
    code: 'HSK 8',
    stage: 'Uyên bác',
    title: 'Lập luận phức hợp',
    description: 'Khối HSK 7–9: văn phong báo chí – học thuật, chủ đề kinh tế, triết học, khoa học và các vấn đề toàn cầu.',
    vocab: '11.092',
    vocabNote: 'từ vựng khối 7–9',
    cefr: 'C2',
    focusPoints: ['Sắc thái tu từ và văn phong', 'Cấu trúc lập luận đa tầng', 'Dịch câu dài, câu nhiều mệnh đề', 'Viết luận 180–200 chữ'],
    tip: 'Luyện chuyển hóa câu: rút gọn, mở rộng và thay đổi cấu trúc nhưng giữ nguyên ý nghĩa ban đầu.',
    accent: '#A4547E',
  },
  {
    level: 9,
    code: 'HSK 9',
    stage: 'Bậc thầy',
    title: 'Tinh thông & sáng tạo',
    description: 'Khối HSK 7–9: dịch hai chiều, thuyết trình, viết luận chuyên sâu và xử lý linh hoạt mọi ngữ cảnh ngôn ngữ.',
    vocab: '11.092',
    vocabNote: 'từ vựng khối 7–9',
    cefr: 'C2+',
    focusPoints: ['Dịch hai chiều tinh tế', 'Tu từ, hàm ý và sắc thái biểu cảm', 'Lập luận phản biện', 'Viết luận 200–250 chữ'],
    tip: 'Hãy viết lại một đoạn văn hay bằng lời của bạn, sau đó so sánh cách dùng từ và cấu trúc với nguyên bản.',
    accent: '#9E3B45',
  },
];

export const LEVEL_MAP: Record<LevelNumber, LevelInfo> = Object.fromEntries(
  LEVELS.map((l) => [l.level, l]),
) as Record<LevelNumber, LevelInfo>;

export interface TestTypeMeta {
  id: TestTypeId;
  name: string;
  shortName: string;
  description: string;
  icon: 'vocab' | 'grammar' | 'listening' | 'reading' | 'writing' | 'mock';
  skills: string;
  durationNote: string;
}

export const TEST_TYPES: TestTypeMeta[] = [
  {
    id: 'vocab',
    name: 'Từ vựng',
    shortName: 'Từ vựng',
    description: 'Kiểm tra độ hiểu và khả năng dùng từ trong ngữ cảnh: chọn từ điền khuyết, nghĩa của từ, từ trái nghĩa và kết hợp từ.',
    icon: 'vocab',
    skills: 'Từ vựng · Ngữ nghĩa',
    durationNote: '8–12 phút',
  },
  {
    id: 'grammar',
    name: 'Ngữ pháp',
    shortName: 'Ngữ pháp',
    description: 'Trắc nghiệm, điền từ và sắp xếp câu để kiểm tra cấu trúc trọng tâm của từng cấp độ.',
    icon: 'grammar',
    skills: 'Ngữ pháp · Cấu trúc câu',
    durationNote: '12–18 phút',
  },
  {
    id: 'listening',
    name: 'Nghe hiểu',
    shortName: 'Nghe hiểu',
    description: 'Nghe hội thoại và đoạn thông báo ngắn bằng giọng đọc tiếng Trung, sau đó chọn đáp án phù hợp.',
    icon: 'listening',
    skills: 'Nghe hiểu · Phản xạ',
    durationNote: '10–18 phút',
  },
  {
    id: 'reading',
    name: 'Đọc hiểu',
    shortName: 'Đọc hiểu',
    description: 'Đọc các đoạn hội thoại, thông báo, email và bài luận ngắn rồi trả lời câu hỏi về nội dung, ý chính và suy luận.',
    icon: 'reading',
    skills: 'Đọc hiểu · Suy luận',
    durationNote: '15–25 phút',
  },
  {
    id: 'writing',
    name: 'Viết & Dịch',
    shortName: 'Viết & Dịch',
    description: 'Sắp xếp câu, dịch Việt – Trung và viết đoạn văn theo chủ đề. Bài tự luận được chấm theo bộ tiêu chí minh bạch.',
    icon: 'writing',
    skills: 'Viết · Dịch · Tư duy tổ chức',
    durationNote: '30–45 phút',
  },
  {
    id: 'mock',
    name: 'Thi thử tổng hợp',
    shortName: 'Thi thử',
    description: 'Đề thi thử mô phỏng với đủ các phần: từ vựng, ngữ pháp, nghe, đọc và dịch – viết, có giới hạn thời gian như thi thật.',
    icon: 'mock',
    skills: 'Tổng hợp 5 kỹ năng',
    durationNote: '45–60 phút',
  },
];

export const TEST_TYPE_MAP: Record<TestTypeId, TestTypeMeta> = Object.fromEntries(
  TEST_TYPES.map((t) => [t.id, t]),
) as Record<TestTypeId, TestTypeMeta>;

export const TYPE_ORDER: TestTypeId[] = ['vocab', 'grammar', 'listening', 'reading', 'writing', 'mock'];

export const SKILL_LABELS: Record<string, string> = {
  vocab: 'Từ vựng',
  grammar: 'Ngữ pháp',
  listening: 'Nghe hiểu',
  reading: 'Đọc hiểu',
  writing: 'Viết & Dịch',
};

export const QUESTION_TYPE_LABELS: Record<string, string> = {
  single: 'Trắc nghiệm',
  fill: 'Điền khuyết',
  order: 'Sắp xếp câu',
  translation: 'Dịch Việt – Trung',
  writing: 'Viết đoạn văn',
};
