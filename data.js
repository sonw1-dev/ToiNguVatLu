// ============================================================
//  FILE DỮ LIỆU ĐỀ THI (Chỉnh sửa mọi thứ tại đây)
// ============================================================

const SUBJECTS = [
  {
    id: "vatly",
    name: "Vật Lý",
    icon: "⚡",
    description: "Cơ học, Nhiệt học, Điện học (182 câu)",
    durationMinutes: 60,
    questions: [
      // --- Dán 182 câu Vật Lý của bạn vào đây ---
      // Mình để sẵn vài câu mẫu chuẩn MathJax để bạn đối chiếu:
      {q:"Chọn phát biểu ĐÚNG:", a:["Vecto vận tốc biểu thị sự chuyển động của hệ quy chiếu.","Vecto vận tốc là đạo hàm của quãng đường mà chất điểm đi được.","Vecto vận tốc có phương tiếp tuyến với quỹ đạo và chiều là chiều chuyển động.","Không có câu nào đúng."], c:2},
      {q:"Chọn phát biểu ĐÚNG:", a:["Vecto gia tốc biểu thị sự thay đổi nhanh chậm của chuyển động.","Vecto gia tốc biểu thị sự thay đổi về phương chiều và cả độ lớn của vecto vận tốc.","Vecto gia tốc là đạo hàm của độ lớn vận tốc nhân với vecto đơn vị tiếp tuyến với quỹ đạo.","Vecto gia tốc là đạo hàm của độ lớn vận tốc nhân với vecto đơn vị pháp tuyến với quỹ."], c:1},
      {q:"Biểu thức của moment quán tính của một hệ chất điểm đối với một trục là:", a:["$\\sum m_i\\vec{r}_i$ với $\\vec{r}_i$ là vectơ vị trí của chất điểm thứ i.","$\\sum m_i r_i^2$ với $r_i$ là vectơ vị trí của chất điểm thứ i.","$\\sum m_i r_i^2$ với $r_i$ là khoảng cách của chất điểm thứ i đến trục.","$\\sum m_i\\vec{r}_i$ với $\\vec{r}_i$ là vectơ khoảng cách của chất điểm thứ i đến trục."], c:2}
    ]
  },
  {
    id: "hoahoc",
    name: "Hóa Học (Mẫu)",
    icon: "🧪",
    description: "Đề minh họa 2 câu để thử thêm môn mới",
    durationMinutes: 15,
    questions: [
      {q:"Công thức hóa học của nước là gì?", a:["$H_2O$","$CO_2$","$O_2$","$NaCl$"], c:0},
      {q:"pH của dung dịch trung tính ở $25^\\circ C$ là:", a:["5","7","9","14"], c:1}
    ]
  }
];