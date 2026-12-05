const SECTIONS = [
  ["canh-bao", "Cảnh báo quan trọng"],
  ["cong-dung", "Thuốc này dùng để làm gì?"],
  ["cach-dung", "Nên dùng thuốc này như thế nào?"],
  ["cong-dung-khac", "Công dụng khác"],
  ["than-trong", "Cần lưu ý gì trước khi dùng?"],
  ["an-uong", "Có cần kiêng gì khi ăn uống không?"],
  ["quen-lieu", "Nếu quên một liều thì sao?"],
  ["tac-dung-phu", "Thuốc có thể gây tác dụng phụ gì?"],
  ["bao-quan", "Bảo quản và thải bỏ thuốc thế nào?"],
  ["qua-lieu", "Trường hợp khẩn cấp / quá liều"],
  ["thong-tin-khac", "Thông tin khác"],
  ["biet-duoc", "Tên biệt dược"],
];

// Each section is a list of paragraphs; a nested array becomes a bullet list.
// Every monograph should also have:
//   reviewed: "YYYY-MM-DD" — the date the content was last checked against its sources;
//   sources: [{ title, publisher, url }] — where the content comes from, shown at the end of the page.
const MONOGRAPHS = {
  acetaminophen: {
    reviewed: "2026-12-05",
    sources: [
      { title: "Acetaminophen", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a681004.html" },
      { title: "Paracetamol for adults", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/paracetamol-for-adults/" },
    ],
    "canh-bao": [
      "Dùng quá liều paracetamol có thể gây tổn thương gan nghiêm trọng, thậm chí tử vong. Nguy cơ cao hơn khi uống nhiều hơn liều tối đa ghi trên nhãn, dùng cùng lúc nhiều sản phẩm có chứa paracetamol, hoặc uống rượu thường xuyên.",
      "Nhiều thuốc cảm, thuốc ho, thuốc giảm đau phối hợp cũng chứa paracetamol. Hãy đọc kỹ thành phần để tránh vô tình dùng gấp đôi.",
    ],
    "cong-dung": [
      "Paracetamol (acetaminophen) dùng để giảm đau nhẹ đến vừa như đau đầu, đau cơ, đau răng, đau bụng kinh, đau do cảm lạnh, và để hạ sốt.",
      "Thuốc thuộc nhóm giảm đau – hạ sốt. Khác với ibuprofen hay naproxen, paracetamol hầu như không có tác dụng chống viêm.",
    ],
    "cach-dung": [
      "Paracetamol có nhiều dạng: viên nén, viên sủi, viên nhai, siro, gói bột và viên đặt hậu môn. Một số dạng giải phóng kéo dài phải nuốt nguyên viên, không bẻ hay nhai.",
      "Dùng đúng liều và khoảng cách giữa các liều theo nhãn thuốc hoặc theo hướng dẫn của bác sĩ, dược sĩ. Với trẻ em, liều tính theo cân nặng và tuổi, nên dùng dụng cụ đo đi kèm sản phẩm.",
      "Ngưng thuốc và hỏi bác sĩ nếu đau kéo dài quá vài ngày, sốt không giảm, hoặc xuất hiện triệu chứng mới.",
    ],
    "cong-dung-khac": [
      "Thuốc đôi khi được bác sĩ chỉ định cho những mục đích khác. Hãy hỏi bác sĩ hoặc dược sĩ để biết thêm.",
    ],
    "than-trong": [
      "Trước khi dùng paracetamol, hãy báo cho bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng dị ứng với paracetamol hoặc bất kỳ thành phần nào của thuốc;",
        "đang dùng thuốc khác, đặc biệt là thuốc chống đông (như warfarin), thuốc chống động kinh, hoặc các sản phẩm khác có chứa paracetamol;",
        "có bệnh gan, nghiện rượu hoặc thường uống từ ba ly rượu trở lên mỗi ngày;",
        "đang mang thai, dự định mang thai hoặc đang cho con bú.",
      ],
      "Hiếm gặp nhưng nghiêm trọng: paracetamol có thể gây phản ứng da nặng. Ngưng thuốc và đi khám ngay nếu da đỏ, phồng rộp hoặc bong tróc.",
    ],
    "an-uong": [
      "Hạn chế rượu bia trong thời gian dùng thuốc vì làm tăng nguy cơ tổn thương gan. Ngoài ra không cần chế độ ăn đặc biệt.",
    ],
    "quen-lieu": [
      "Paracetamol thường được dùng khi cần. Nếu bạn dùng theo lịch và quên một liều, hãy uống khi nhớ ra; nếu đã gần đến liều kế tiếp thì bỏ qua liều đã quên. Không uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Ở liều khuyến cáo, paracetamol thường dung nạp tốt. Hãy đi khám ngay nếu gặp:",
      [
        "phát ban, nổi mề đay, ngứa, sưng mặt, môi, lưỡi hoặc họng;",
        "khó thở, khó nuốt;",
        "da hoặc mắt vàng, nước tiểu sẫm màu, đau vùng bụng trên bên phải;",
        "da đỏ, phồng rộp hoặc bong tróc.",
      ],
    ],
    "bao-quan": [
      "Giữ thuốc trong bao bì gốc, đậy kín, để xa tầm tay trẻ em, ở nhiệt độ phòng, tránh ẩm và nóng (không cất trong phòng tắm).",
      "Không vứt thuốc thừa vào bồn cầu. Hãy hỏi nhà thuốc hoặc cơ sở y tế về cách thải bỏ phù hợp.",
    ],
    "qua-lieu": [
      "Nếu nghi ngờ quá liều, hãy gọi cấp cứu 115 hoặc đến cơ sở y tế gần nhất ngay, kể cả khi chưa có triệu chứng. Dấu hiệu tổn thương gan có thể xuất hiện muộn sau một đến vài ngày, trong khi điều trị càng sớm càng hiệu quả.",
      "Triệu chứng có thể gặp: buồn nôn, nôn, chán ăn, vã mồ hôi, mệt mỏi, đau bụng trên bên phải, vàng da vàng mắt, nước tiểu sẫm màu.",
    ],
    "thong-tin-khac": [
      "Nếu cần làm xét nghiệm, hãy báo cho nhân viên y tế rằng bạn đang dùng paracetamol.",
      "Giữ một danh sách các thuốc bạn đang dùng (kể cả thuốc không kê đơn, vitamin, thực phẩm chức năng) và mang theo mỗi lần đi khám.",
    ],
    "biet-duoc": [
      ["Panadol®", "Efferalgan®", "Hapacol®", "Tylenol®"],
    ],
  },
};
