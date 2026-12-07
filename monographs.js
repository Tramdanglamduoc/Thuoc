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
  ["hoi-nhanh", "Hỏi nhanh"],
  ["biet-duoc", "Tên biệt dược"],
];

// Each section is a list of paragraphs; a nested array becomes a bullet list.
// "biet-duoc": only list brands with a source showing a Vietnamese SĐK (see docs/biet-duoc-bai-viet.md).
// Every monograph should also have:
//   reviewed: "YYYY-MM-DD" — the date the content was last checked against its sources;
//   sources: [{ title, publisher, url }] — where the content comes from, shown at the end of the page.
const MONOGRAPHS = {
  acetaminophen: {
    reviewed: "2026-12-07",
    sources: [
      { title: "Acetaminophen", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a681004.html" },
      { title: "Paracetamol for adults", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/paracetamol-for-adults/" },
      { title: "Paracetamol for children", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/paracetamol-for-children/" },
      { title: "Where and How to Dispose of Unused Medicines", publisher: "FDA (Hoa Kỳ)", url: "https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines" },
    ],
    "canh-bao": [
      "Paracetamol an toàn khi dùng đúng liều, nhưng uống quá liều có thể làm hỏng gan, nặng đến mức phải ghép gan hoặc gây tử vong. Điều đáng sợ là quá liều thường xảy ra một cách vô tình.",
      "Chuyện hay gặp nhất: đang uống viên hạ sốt, thấy nghẹt mũi lại uống thêm gói thuốc cảm, mà gói thuốc cảm đó cũng có paracetamol. Trước khi uống thêm bất kỳ thuốc cảm, thuốc ho, thuốc giảm đau nào, hãy lật vỏ hộp xem thành phần có chữ “paracetamol” hay “acetaminophen” không. Tổng lượng paracetamol từ mọi loại thuốc cộng lại không được quá 4.000 mg mỗi ngày.",
    ],
    "cong-dung": [
      "Paracetamol (người Mỹ gọi là acetaminophen) là thuốc giảm đau, hạ sốt quen thuộc nhất trong tủ thuốc gia đình. Thuốc dùng cho các cơn đau nhẹ đến vừa như nhức đầu, đau răng, đau họng, đau mỏi cơ, đau bụng kinh, đau người khi cảm cúm, và để hạ sốt.",
      "Hãy hình dung paracetamol như người “vặn nhỏ âm lượng” của cơn đau và kéo nhiệt độ đang sốt xuống. Thuốc giúp bạn dễ chịu hơn, nhưng không chữa nguyên nhân gây đau hay gây sốt.",
      "Khác với ibuprofen hay naproxen, paracetamol gần như không chống viêm.",
    ],
    "cach-dung": [
      "Ở nhà thuốc bạn sẽ gặp đủ dạng: viên nén, viên sủi, viên nhai, gói bột, siro cho trẻ và viên đặt hậu môn. Dạng nào thì thành phần chính vẫn là paracetamol, chỉ khác cách đưa vào người. Riêng viên giải phóng kéo dài thì phải nuốt nguyên viên, không bẻ, nhai hay nghiền.",
      "Người lớn dùng viên 500 mg:",
      [
        "mỗi lần uống 1 hoặc 2 viên;",
        "lần sau phải cách lần trước ít nhất 4 tiếng;",
        "trong 24 tiếng không uống quá 8 viên (tức 4.000 mg).",
      ],
      "Liều trên là cho người lớn khỏe mạnh. Bạn nên hỏi bác sĩ hoặc dược sĩ trước khi dùng nếu bạn nặng dưới 50 kg (có thể cần liều thấp hơn), có bệnh gan hoặc bệnh thận, ngày nào cũng uống từ 3 ly rượu bia trở lên, hoặc hay nhậu nhiều trong một lúc.",
      "Với trẻ em, đừng tự chia “nửa viên người lớn”. Liều của trẻ tính theo tuổi, đôi khi theo cân nặng, và mỗi loại siro có nồng độ khác nhau, nên phải đọc đúng bảng liều in trên hộp. Khi đong siro, hãy dùng xi lanh hoặc cốc có vạch chia đi kèm hộp. Đừng dùng muỗng ăn cơm hay muỗng cà phê: muỗng nhà mình to nhỏ đủ kiểu, cùng là “một muỗng” mà cái này có thể chứa gấp đôi cái kia, nên con dễ bị uống thiếu hoặc quá liều.",
      "Uống xong mà chưa thấy đỡ ngay thì cũng đừng uống thêm viên nữa. Thuốc cần thời gian để ngấm. Dù còn đau hay còn sốt, lần uống kế tiếp vẫn phải cách lần trước ít nhất 4 tiếng.",
      "Không tự dùng quá 3 ngày. Hãy đi khám nếu sốt kéo dài hơn 3 ngày, cơn đau nặng thêm, hoặc xuất hiện triệu chứng mới như sưng đỏ. Trẻ dưới 3 tháng tuổi chỉ dùng paracetamol khi đã hỏi bác sĩ.",
    ],
    "cong-dung-khac": [
      "Đôi khi bác sĩ dùng paracetamol cho những mục đích khác ngoài các trường hợp kể trên. Nếu được kê đơn mà chưa rõ lý do, cứ hỏi lại bác sĩ hoặc dược sĩ.",
    ],
    "than-trong": [
      "Trước khi dùng, hãy nói với bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng bị dị ứng với paracetamol hoặc thành phần nào đó của thuốc;",
        "đang dùng thuốc khác, nhất là thuốc chống đông máu (như warfarin), thuốc chống nôn (metoclopramid, domperidon), kháng sinh flucloxacilin, hoặc bất kỳ sản phẩm nào khác có paracetamol;",
        "có bệnh gan hoặc bệnh thận, hoặc ngày nào cũng uống từ 3 ly rượu bia trở lên;",
        "bị bệnh phenylceton niệu (PKU): một số viên nhai có chất làm ngọt aspartam, không hợp với bệnh này;",
        "đang mang thai, định có thai hoặc đang cho con bú (xem đoạn dưới).",
      ],
      "Về mang thai: cơ quan y tế Anh (NHS) xem paracetamol là thuốc giảm đau phù hợp nhất cho bà bầu và mẹ cho con bú. Tuy vậy, tháng 9/2025 FDA (Mỹ) đưa ra cảnh báo rằng một số nghiên cứu thấy dùng paracetamol khi mang thai có liên quan đến tự kỷ hoặc tăng động giảm chú ý (ADHD) ở trẻ. Đến nay chưa có bằng chứng cho thấy thuốc gây ra các bệnh này. Vì vậy, nếu đang mang thai, bạn đừng tự ý dùng hay tự ý kiêng, hãy hỏi bác sĩ để cân nhắc lợi và hại.",
      "Hiếm gặp nhưng nguy hiểm: paracetamol có thể gây phản ứng da nặng. Nếu da đỏ lên, phồng rộp hoặc bong tróc, ngưng thuốc và đi khám ngay.",
    ],
    "an-uong": [
      "Không cần kiêng món gì đặc biệt. Bạn uống thuốc lúc đói hay lúc no đều được.",
      "Về rượu bia: thỉnh thoảng uống một ly thì vẫn dùng paracetamol được. Nhưng nếu ngày nào cũng uống từ 3 ly trở lên, hoặc hay nhậu nhiều trong một lúc, thì không nên tự dùng paracetamol vì gan dễ bị tổn thương hơn. Hãy hỏi bác sĩ trước.",
    ],
    "quen-lieu": [
      "Paracetamol thường chỉ dùng khi cần, nên ít khi có chuyện “quên liều”. Nếu bạn đang uống theo giờ và lỡ quên, hãy uống khi nhớ ra, miễn là đã cách lần trước ít nhất 4 tiếng. Đừng bao giờ uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Dùng đúng liều thì paracetamol rất hiếm khi gây tác dụng phụ. Hiếm khi có phản ứng nặng; hãy đi khám ngay nếu thấy:",
      [
        "nổi mẩn, mề đay, ngứa, sưng mặt, môi, lưỡi hoặc họng, khó thở, khó nuốt;",
        "vàng da, vàng mắt, buồn nôn, đau vùng bụng trên bên phải;",
        "dễ bầm tím, chảy máu cam;",
        "da đỏ, phồng rộp hoặc bong tróc.",
      ],
    ],
    "bao-quan": [
      "Cất thuốc trong vỏ hộp gốc, đậy kín, ở nơi khô mát và xa tầm tay, xa tầm mắt trẻ em. Đừng để trong phòng tắm vì hơi nóng ẩm làm thuốc nhanh hỏng.",
      "Siro cho trẻ có vị ngọt như kẹo, mà nhiều chai lại không có nắp khoá an toàn. Nếu bé tự mở ra uống một hơi nhiều ngụm, bé có thể bị quá liều paracetamol và tổn thương gan, dù lúc đầu trông vẫn bình thường. Vì vậy hãy cất thật kỹ.",
      "Thuốc thừa hoặc hết hạn thì đừng đổ xuống bồn cầu hay bồn rửa: thuốc sẽ theo nước thải ra môi trường. Cũng đừng vứt nguyên vỉ vào thùng rác, vì trẻ con, chó mèo hoặc người lục rác có thể nhặt được. Cách an toàn là:",
      [
        "nếu nhà thuốc hoặc trạm y tế gần nhà có nhận thuốc cũ thì mang đến đó;",
        "nếu không, gỡ thuốc ra khỏi vỉ, trộn với thứ không ai muốn đụng tới như bã cà phê, đất hoặc cát vệ sinh cho mèo;",
        "cho hỗn hợp vào túi zip hoặc hộp có nắp, đóng kín rồi bỏ vào thùng rác;",
        "gạch hoặc xé phần thông tin cá nhân trên vỏ hộp trước khi vứt.",
      ],
    ],
    "qua-lieu": [
      "Hãy hình dung gan là đội dọn rác của cơ thể. Mỗi lần bạn uống paracetamol, gan biến một phần nhỏ thuốc thành chất độc rồi dọn sạch ngay. Uống quá nhiều thì đội dọn rác làm không xuể, chất độc ứ lại và phá hỏng gan.",
      "Vì vậy, nếu bạn hoặc người nhà đã uống nhiều hơn liều ghi trên hộp, hãy gọi 115 hoặc đến bệnh viện ngay, kể cả khi đang thấy bình thường. Đừng đợi có triệu chứng mới đi. Nhớ mang theo vỏ hộp hoặc tờ hướng dẫn, phần thuốc còn lại và các thuốc khác đang dùng.",
      "Triệu chứng có thể gặp: buồn nôn, nôn, chán ăn, vã mồ hôi, mệt lả, đau bụng trên bên phải, vàng da, vàng mắt, chảy máu hoặc bầm tím bất thường.",
    ],
    "thong-tin-khac": [
      "Nếu phải làm xét nghiệm, hãy báo cho nhân viên y tế là bạn đang dùng paracetamol.",
      "Nên giữ một danh sách các thuốc mình đang dùng, kể cả thuốc mua không cần đơn, vitamin và thực phẩm chức năng, rồi mang theo mỗi lần đi khám.",
    ],
    "hoi-nhanh": [
      "Sốt bao nhiêu độ thì nên uống? Không có một con số cố định. Paracetamol dùng để giúp người bệnh dễ chịu hơn, nên khi sốt làm bạn hoặc bé mệt, khó chịu, quấy khóc thì có thể dùng.",
      "Uống rồi mà vẫn còn sốt thì sao? Mục tiêu của thuốc là giúp dễ chịu hơn, không nhất thiết đưa nhiệt độ về hẳn bình thường. Đừng uống thêm khi chưa đủ 4 tiếng. Nếu sốt kéo dài hơn 3 ngày hoặc nặng thêm thì đi khám.",
      "Có thể uống chung với ibuprofen không? Người lớn có thể uống cùng lúc khi cần, nhưng nên thử từng thuốc riêng trước xem có đỡ không. Với trẻ em, không cho uống hai thuốc cùng lúc; chỉ dùng xen kẽ khi bác sĩ hoặc điều dưỡng hướng dẫn, và nên ghi lại giờ uống từng thuốc để khỏi nhầm.",
    ],
    "biet-duoc": [
      ["Panadol®", "Efferalgan®", "Hapacol®", "Tylenol®"],
    ],
  },

  amoxicillin: {
    reviewed: "2026-12-07",
    sources: [
      { title: "Amoxicillin", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a685001.html" },
      { title: "Amoxicillin", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/amoxicillin/" },
      { title: "Where and How to Dispose of Unused Medicines", publisher: "FDA (Hoa Kỳ)", url: "https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines" },
    ],
    "canh-bao": [
      "Amoxicillin là kháng sinh, chỉ diệt được vi khuẩn. Thuốc không có tác dụng với cảm lạnh, cúm hay các bệnh khác do virus gây ra. Uống kháng sinh khi không cần không giúp bạn khỏi nhanh hơn, mà còn làm tăng nguy cơ sau này bạn mắc một bệnh nhiễm khuẩn mà kháng sinh không còn chữa được.",
      "Nếu bạn từng bị dị ứng với amoxicillin hay bất kỳ penicillin nào, phải nói với bác sĩ trước khi được kê thuốc. Amoxicillin chính là một penicillin, và dị ứng nặng với thuốc có thể gây sưng họng, khó thở (xem phần tác dụng phụ).",
    ],
    "cong-dung": [
      "Amoxicillin là kháng sinh nhóm penicillin, dùng để chữa các bệnh do vi khuẩn như viêm phổi, áp xe răng, viêm tai, nhiễm khuẩn da và nhiễm khuẩn đường tiết niệu.",
      "Thuốc diệt vi khuẩn gây bệnh, nhờ đó cơ thể hết nhiễm khuẩn. Ở trẻ em, amoxicillin hay được kê để chữa viêm tai và nhiễm khuẩn ngực.",
      "Amoxicillin cũng được dùng chung với các thuốc khác để diệt vi khuẩn H. pylori, loại vi khuẩn gây loét dạ dày.",
    ],
    "cach-dung": [
      "Amoxicillin có dạng viên nang, viên nén, viên nhai và dạng nước (hỗn dịch) cho trẻ hoặc người khó nuốt viên.",
      "Người lớn uống viên nang thường dùng 250 mg đến 500 mg mỗi lần, ngày 3 lần. Tuy vậy, bác sĩ có thể kê liều, số lần uống trong ngày (mỗi 8 hoặc mỗi 12 tiếng) và số ngày khác nhau, vì điều này tuỳ bạn bị nhiễm khuẩn gì. Trẻ em thường dùng liều thấp hơn. Vì vậy, hãy uống đúng theo đơn của bác sĩ, không tự tăng hay giảm.",
      [
        "Cố gắng chia đều các lần uống trong ngày và uống vào giờ gần giống nhau mỗi ngày. Nếu uống 3 lần, bạn có thể uống lúc sáng sớm, giữa buổi chiều và trước khi đi ngủ.",
        "Viên nang thì nuốt nguyên viên với nước, không nhai hay bẻ. Viên nhai thì phải nhai thật kỹ rồi mới nuốt.",
        "Dạng nước thì lắc kỹ chai trước mỗi lần uống để thuốc trộn đều. Đong bằng xi lanh hoặc muỗng có vạch chia đi kèm, đừng dùng muỗng ăn cơm hay muỗng cà phê vì sẽ đong sai liều. Có thể nhỏ thẳng thuốc lên lưỡi bé, hoặc pha vào sữa, nước trái cây, nước lọc lạnh rồi cho bé uống ngay.",
      ],
      "Thường bạn sẽ thấy đỡ hơn sau vài ngày. Nếu uống 3 đến 5 ngày mà chưa đỡ, hoặc thấy nặng hơn bất cứ lúc nào, hãy báo bác sĩ.",
      "Quan trọng nhất: uống cho hết liệu trình bác sĩ kê, kể cả khi đã thấy khỏe. Hết sốt, hết đau chỉ có nghĩa là vi khuẩn đã bớt, chưa chắc đã bị diệt hết, giống như đống lửa hết khói chưa chắc than bên dưới đã tắt. Nếu ngưng sớm hoặc bỏ liều, số vi khuẩn còn sót lại có thể làm bệnh quay lại, và vi khuẩn có thể trở nên kháng thuốc, tức là lần sau amoxicillin không còn diệt được chúng nữa.",
    ],
    "cong-dung-khac": [
      "Đôi khi amoxicillin còn được dùng để chữa bệnh Lyme (bệnh do ve cắn), phòng bệnh than sau khi bị phơi nhiễm và chữa bệnh than ngoài da. Nếu được kê đơn mà chưa rõ lý do, hãy hỏi lại bác sĩ hoặc dược sĩ.",
    ],
    "than-trong": [
      "Trước khi dùng, hãy nói với bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng bị dị ứng với amoxicillin, penicillin hoặc bất kỳ thuốc, thức ăn hay chất nào khác (kể rõ lúc đó bị triệu chứng gì);",
        "đang dùng thuốc khác, nhất là methotrexat (thuốc chữa viêm khớp, vảy nến), warfarin (thuốc chống đông máu), thuốc chữa gút probenecid hoặc allopurinol, hay một kháng sinh khác, vì các thuốc này có thể ảnh hưởng đến cách amoxicillin tác dụng và làm dễ bị tác dụng phụ hơn; kể cả vitamin, thực phẩm chức năng và thuốc nam, thuốc bắc, vì chưa đủ thông tin để biết chúng có an toàn khi dùng chung hay không;",
        "có bệnh gan hoặc bệnh thận, hoặc hay bị dị ứng, hen suyễn, viêm mũi dị ứng, mề đay;",
        "đang bị bệnh tăng bạch cầu đơn nhân nhiễm trùng (một bệnh do virus, còn gọi là sốt tuyến), vì uống amoxicillin khi bị bệnh này có thể gây nổi ban;",
        "sắp làm xét nghiệm máu hoặc nước tiểu, vì amoxicillin có thể làm sai một số kết quả;",
        "vừa tiêm vắc xin hoặc sắp tiêm vắc xin;",
        "đang mang thai, định có thai hoặc đang cho con bú (xem đoạn dưới).",
      ],
      "Về mang thai và cho con bú: theo NHS (Anh), amoxicillin an toàn khi mang thai, nhưng vẫn nên hỏi bác sĩ hoặc dược sĩ trước khi uống. Mẹ cho con bú cũng dùng được vì chỉ một lượng rất nhỏ thuốc vào sữa. Rất hiếm khi bé bị tiêu chảy, buồn ngủ hoặc nổi ban nhẹ. Nếu thấy bé bú kém, nôn, tiêu chảy, nổi ban, có đốm trắng trong miệng (nấm miệng) hoặc ngủ li bì hơn bình thường, hãy đưa bé đi khám.",
      "Về thuốc tránh thai: hai nguồn nói khác nhau. MedlinePlus (Mỹ) cho rằng amoxicillin có thể làm giảm tác dụng của thuốc tránh thai nội tiết (viên uống, miếng dán, vòng, thuốc tiêm) và khuyên dùng thêm biện pháp khác trong lúc uống thuốc. NHS (Anh) cho rằng amoxicillin không làm mất tác dụng thuốc tránh thai, trừ khi bạn bị nôn hoặc tiêu chảy nặng, hay tiêu chảy kéo dài hơn 24 tiếng. Để chắc chắn, hãy hỏi bác sĩ về cách tránh thai trong thời gian dùng thuốc.",
    ],
    "an-uong": [
      "Bạn ăn uống bình thường, không cần kiêng món gì. Amoxicillin uống trước hay sau bữa ăn đều được. Nếu thuốc làm bạn buồn nôn, uống sau bữa ăn hoặc sau khi ăn nhẹ sẽ dễ chịu hơn.",
      "Theo NHS, bạn vẫn có thể uống rượu bia khi đang dùng amoxicillin.",
    ],
    "quen-lieu": [
      "Quên liều thì uống ngay khi nhớ ra. Nhưng nếu đã gần tới giờ uống liều kế tiếp, hãy bỏ qua liều đã quên và uống liều sau như bình thường. Đừng bao giờ uống 2 liều một lúc để bù. Nếu hay quên, bạn có thể đặt báo thức trên điện thoại.",
    ],
    "tac-dung-phu": [
      "Nhiều người uống amoxicillin không bị tác dụng phụ gì, hoặc chỉ bị nhẹ. Hay gặp nhất là:",
      [
        "buồn nôn, nôn: nên ăn món đơn giản, tránh đồ nhiều dầu mỡ hay cay;",
        "tiêu chảy: uống nhiều nước để khỏi mất nước (dấu hiệu mất nước là đi tiểu ít, nước tiểu sẫm màu và nặng mùi); đừng tự mua thuốc cầm tiêu chảy mà chưa hỏi dược sĩ hoặc bác sĩ;",
        "nổi ban nhẹ trên da;",
        "răng ố vàng, nâu hoặc xám: hay gặp khi uống dạng nước, chỉ tạm thời và sẽ hết khi đánh răng.",
      ],
      "Một số người bị nấm (ví dụ ngứa, đỏ trong miệng hoặc ngứa vùng kín) sau đợt kháng sinh. Nếu nghi bị nấm, hãy hỏi dược sĩ hoặc bác sĩ.",
      "Dị ứng có thể đến muộn, khoảng 7 đến 12 ngày sau khi bắt đầu uống, thường là nổi ban nhẹ, đôi khi kèm sốt, đau khớp và nổi hạch, nhất là ở nách.",
      "Ngưng thuốc và đi khám ngay nếu bạn thấy:",
      [
        "tiêu chảy nặng, phân toàn nước, có máu hoặc nhầy, có thể kèm đau quặn bụng và sốt; điều này có thể xảy ra cả 2 tháng sau khi đã uống xong thuốc;",
        "vàng da, vàng tròng trắng mắt, phân bạc màu và nước tiểu sẫm (dấu hiệu có vấn đề ở gan, mật);",
        "dễ bầm tím hơn bình thường hoặc da đổi màu;",
        "đau khớp hoặc đau cơ bắt đầu sau khoảng 2 ngày uống thuốc;",
        "phát ban thành mảng đỏ hình tròn, kèm sốt cao;",
        "da phồng rộp hoặc bong tróc;",
        "nôn kéo dài (khoảng 1 đến 4 tiếng sau khi uống), tiêu chảy, mệt lả và da tái xanh trong vòng 24 tiếng sau khi uống thuốc.",
      ],
      "Gọi 115 ngay nếu có dấu hiệu sốc phản vệ (dị ứng nặng): môi, miệng, lưỡi hoặc họng sưng lên đột ngột; thở rất nhanh, khò khè hoặc khó thở; cổ họng thắt lại, khó nuốt; da, môi tái xanh; lú lẫn, chóng mặt đột ngột hoặc ngất. Đây là dấu hiệu dị ứng nặng, có thể cần cấp cứu ngay ở bệnh viện.",
    ],
    "bao-quan": [
      "Cất thuốc trong vỏ hộp gốc, đậy kín, xa tầm tay và tầm mắt trẻ em. Viên nang và viên nén để ở nhiệt độ phòng, tránh nóng và ẩm, đừng để trong phòng tắm.",
      "Dạng nước sau khi pha nên để trong tủ lạnh (để ở nhiệt độ phòng cũng được), không để đông đá. Sau 14 ngày thì bỏ phần còn thừa.",
      "Đừng giữ lại kháng sinh thừa để lần sau tự uống hay cho người khác. Lần bệnh sau có thể do virus (uống kháng sinh không có tác dụng), hoặc do loại vi khuẩn cần kháng sinh khác, và chỉ bác sĩ khám mới biết nên chọn thuốc nào. Phần thuốc lẻ còn sót lại cũng không đủ cho một liệu trình. Thuốc thừa hoặc hết hạn thì đừng đổ xuống bồn cầu, cũng đừng vứt nguyên vỉ vào thùng rác vì trẻ con, chó mèo hoặc người khác có thể nhặt được. Cách an toàn là:",
      [
        "nếu nhà thuốc hoặc trạm y tế gần nhà có nhận thuốc cũ thì mang đến đó;",
        "nếu không, gỡ thuốc ra khỏi vỉ, trộn với thứ không ai muốn đụng tới như bã cà phê, đất hoặc cát vệ sinh cho mèo;",
        "cho hỗn hợp vào túi zip hoặc hộp có nắp, đóng kín rồi bỏ vào thùng rác;",
        "gạch hoặc xé phần thông tin cá nhân trên vỏ hộp trước khi vứt.",
      ],
    ],
    "qua-lieu": [
      "Lỡ uống dư một liều amoxicillin thường không gây hại. Nhưng nếu uống quá liều mà bị đau bụng, nôn, nước tiểu đục hoặc có máu, tiểu khó hoặc đi tiểu ít hơn bình thường, hãy đến bệnh viện ngay.",
      "Nếu người uống quá liều bị ngất, co giật, khó thở hoặc gọi không tỉnh, hãy gọi 115 ngay. Khi đi, nhớ mang theo vỏ hộp hoặc tờ hướng dẫn, phần thuốc còn lại và các thuốc khác đang dùng.",
    ],
    "thong-tin-khac": [
      "Đừng đưa thuốc của mình cho người khác uống, kể cả khi họ có triệu chứng giống bạn. Bác sĩ chọn kháng sinh hợp với loại nhiễm khuẩn của từng người, không phải loại nào cũng chữa được mọi bệnh nhiễm khuẩn.",
      "Nếu đã uống hết thuốc mà vẫn còn triệu chứng nhiễm khuẩn, hãy đi khám lại thay vì tự mua thêm.",
      "Nếu bạn bị đái tháo đường và thử đường trong nước tiểu, hãy hỏi bác sĩ hoặc dược sĩ nên dùng loại que thử nào, vì amoxicillin có thể làm sai kết quả của một số cách thử.",
      "Nhớ đi tái khám và làm xét nghiệm đúng hẹn nếu bác sĩ dặn. Nên giữ một danh sách các thuốc mình đang dùng, kể cả thuốc không cần đơn, vitamin và thực phẩm chức năng, rồi mang theo mỗi lần đi khám.",
    ],
    "hoi-nhanh": [
      "Bị cảm, sổ mũi có nên uống amoxicillin cho mau khỏi? Không. Cảm lạnh và cúm do virus gây ra, mà amoxicillin chỉ diệt vi khuẩn, nên uống vào không giúp khỏi nhanh hơn. Uống kháng sinh khi không cần còn làm tăng nguy cơ sau này bị nhiễm khuẩn khó chữa vì vi khuẩn đã kháng thuốc.",
      "Hết sốt rồi có ngưng thuốc được không? Không nên. Hãy uống hết liệu trình bác sĩ kê. Ngưng sớm có thể làm bệnh quay lại và vi khuẩn trở nên kháng thuốc.",
      "Uống lúc đói được không? Được. Amoxicillin uống trước hay sau ăn đều được. Nếu bị buồn nôn thì uống sau khi ăn sẽ dễ chịu hơn.",
      "Đang uống amoxicillin có uống rượu bia được không? Theo NHS thì được.",
    ],
    "biet-duoc": [
      ["Clamoxyl®", "Hagimox®", "Ospamox®", "Servamox®"],
      "Lưu ý: Augmentin® và Klamentin® là amoxicillin phối hợp với acid clavulanic, một thuốc khác.",
    ],
  },

  amlodipine: {
    reviewed: "2026-12-07",
    sources: [
      { title: "Amlodipine", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a692044.html" },
      { title: "Amlodipine", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/amlodipine/" },
      { title: "Norvasc (amlodipine besylate) – nhãn thuốc", publisher: "DailyMed, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=abd6a2ca-40c2-485c-bc53-db1c652505ed" },
      { title: "Where and How to Dispose of Unused Medicines", publisher: "FDA (Hoa Kỳ)", url: "https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines" },
    ],
    "canh-bao": [
      "Đừng tự ý ngưng amlodipine, kể cả khi đo huyết áp thấy đã ổn. Thuốc chỉ giữ huyết áp ở mức an toàn trong lúc bạn còn uống, chứ không chữa khỏi bệnh. Cơ quan y tế Anh (NHS) lưu ý rằng ngưng thuốc đột ngột có thể nguy hiểm. Muốn ngưng hay đổi thuốc, hãy hỏi bác sĩ trước.",
      "Hiếm gặp: trong thời gian mới bắt đầu uống hoặc vừa được tăng liều, cơn đau thắt ngực có thể nặng hơn, thậm chí bị nhồi máu cơ tim. Nếu đau ngực xuất hiện nhiều hơn hoặc dữ dội hơn, hãy gọi 115 hoặc đến bệnh viện ngay.",
    ],
    "cong-dung": [
      "Amlodipine là thuốc kê đơn, thường uống mỗi ngày một lần, dùng để hạ huyết áp cao và phòng cơn đau thắt ngực ở người bị bệnh mạch vành.",
      "Thuốc thuộc nhóm “chẹn kênh calci”. Nó làm các mạch máu giãn ra. Mạch máu giống như ống nước: ống rộng ra thì nước chảy qua dễ hơn, nên tim không phải bơm mạnh như trước và huyết áp hạ xuống. Mạch máu nuôi tim cũng được nhận nhiều máu hơn, nhờ vậy cơn đau thắt ngực ít xảy ra.",
      "Vì sao phải hạ huyết áp? Huyết áp cao để lâu không chữa sẽ âm thầm làm hỏng não, tim, mạch máu, thận và mắt, có thể dẫn đến nhồi máu cơ tim, đột quỵ, suy thận hoặc giảm thị lực.",
      "Lưu ý: amlodipine giúp phòng cơn đau thắt ngực nếu uống đều mỗi ngày, nhưng không cắt được cơn đau đang xảy ra. Bác sĩ có thể kê thêm một thuốc khác để dùng lúc lên cơn đau ngực. Nếu bạn đang có thuốc nitroglycerin để ngậm khi đau ngực thì vẫn dùng chung với amlodipine được, đừng tự bỏ.",
    ],
    "cach-dung": [
      "Amlodipine có dạng viên nén và dạng lỏng (dung dịch hoặc hỗn dịch). Thường uống một lần mỗi ngày, lúc đói hay lúc no đều được. Nên uống vào cùng một giờ mỗi ngày, ví dụ sau bữa sáng, để dễ nhớ.",
      "Liều uống bao nhiêu là theo đơn của bác sĩ. Mỗi người một liều khác nhau vì bác sĩ thường cho bắt đầu ở liều thấp, đo lại huyết áp rồi mới tăng dần cho vừa đủ. Người có bệnh gan nặng cần tăng liều chậm hơn vì gan là nơi xử lý thuốc. Vì vậy đừng uống theo liều của người quen, dù họ cũng uống amlodipine.",
      "Nếu dùng dạng lỏng: lắc kỹ chai hỗn dịch trước mỗi lần uống để thuốc trộn đều, và đong bằng cốc có vạch hoặc xi lanh đi kèm. Đừng dùng muỗng ăn cơm hay muỗng cà phê vì muỗng nhà mình to nhỏ khác nhau, dễ uống thiếu hoặc thừa thuốc.",
      "Hãy tiếp tục uống kể cả khi thấy khỏe. Thấy khỏe không có nghĩa là bệnh đã hết: phần lớn người bị tăng huyết áp hoặc đau thắt ngực phải dùng thuốc lâu dài. Muốn ngưng thì phải hỏi bác sĩ.",
      "Amlodipine dùng được cho người lớn và trẻ trên 6 tuổi khi bác sĩ kê đơn.",
    ],
    "cong-dung-khac": [
      "Đôi khi bác sĩ dùng amlodipine cho những mục đích khác ngoài các trường hợp kể trên. Nếu được kê đơn mà chưa rõ lý do, cứ hỏi lại bác sĩ hoặc dược sĩ.",
    ],
    "than-trong": [
      "Trước khi dùng, hãy nói với bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng bị dị ứng hoặc gặp tác dụng phụ nặng với amlodipine hay thuốc cùng nhóm;",
        "có huyết áp thấp, suy tim, mới bị nhồi máu cơ tim, có bệnh gan, hoặc bị bệnh van tim như hẹp van tim;",
        "đang dùng thuốc khác, kể cả thuốc không kê đơn, vitamin và thuốc thảo dược. Đặc biệt là: simvastatin (thuốc mỡ máu), kháng sinh rifampicin, thuốc trị nấm như fluconazol, thuốc điều trị HIV, ciclosporin hoặc tacrolimus (thuốc ức chế miễn dịch), các thuốc huyết áp khác, và cỏ St John (một loại thảo dược). Một số thuốc làm lượng amlodipine trong máu tăng lên, dễ bị tụt huyết áp và phù chân; một số khác thì amlodipine làm tăng lượng thuốc kia;",
        "đang mang thai, định có thai hoặc đang cho con bú (xem đoạn dưới).",
      ],
      "Về mang thai: NHS cho biết amlodipine thường không phải lựa chọn đầu tiên khi mang thai vì đã có thuốc cùng loại an toàn hơn, nhưng vẫn có thể được dùng nếu các thuốc kia không hiệu quả và việc kiểm soát huyết áp là cần thiết. Nhãn thuốc của FDA (Mỹ) ghi rằng dữ liệu ở phụ nữ mang thai còn quá ít để biết thuốc có gây dị tật hay sảy thai không, trong khi huyết áp cao không kiểm soát tốt cũng nguy hiểm cho cả mẹ và con. Vì vậy nếu bạn có thai trong lúc đang uống, hãy báo bác sĩ sớm, đừng tự ngưng.",
      "Về cho con bú: NHS cho biết amlodipine thường không được dùng khi cho con bú. Nhãn thuốc FDA ghi thuốc có đi vào sữa mẹ với lượng nhỏ và chưa thấy gây hại cho bé bú mẹ. Hãy báo bác sĩ để cùng cân nhắc.",
      "Nếu thấy chóng mặt hoặc buồn ngủ sau khi uống, đừng lái xe máy, ô tô, đi xe đạp hay vận hành máy móc cho đến khi hết hẳn.",
    ],
    "an-uong": [
      "Bạn ăn uống bình thường. Nếu bác sĩ dặn ăn nhạt (ít muối), hãy làm đúng, vì ăn ít muối giúp kiểm soát huyết áp tốt hơn.",
      "Về bưởi chùm (grapefruit): NHS khuyên không ăn bưởi chùm hay uống nước ép bưởi chùm khi đang dùng amlodipine vì có thể làm tăng tác dụng phụ. Nhãn thuốc FDA thì ghi nước ép bưởi chùm không làm thay đổi lượng amlodipine trong máu. Hai nguồn chưa thống nhất, nên cách an toàn là tránh bưởi chùm. Các nguồn này không nói gì về bưởi ta (bưởi da xanh, bưởi Năm Roi); nếu bạn hay ăn, hãy hỏi dược sĩ.",
      "Về rượu bia: nên uống ít, vì rượu bia cũng làm hạ huyết áp, cộng với thuốc dễ gây tụt huyết áp, choáng váng.",
      "Ngoài thuốc, những thói quen sau cũng giúp kiểm soát huyết áp: ăn ít mỡ và ít muối, giữ cân nặng hợp lý, vận động ít nhất 30 phút vào hầu hết các ngày trong tuần, không hút thuốc lá và hạn chế rượu bia.",
    ],
    "quen-lieu": [
      "Hai nguồn hướng dẫn hơi khác nhau. MedlinePlus (Mỹ): uống liều quên ngay khi nhớ ra, nhưng nếu chỉ còn dưới 12 tiếng nữa là tới liều kế tiếp thì bỏ qua liều quên. NHS (Anh): bỏ qua liều quên và uống liều kế tiếp như bình thường. Nếu không chắc, hãy hỏi dược sĩ nơi bạn mua thuốc.",
      "Điều cả hai nguồn giống nhau: không bao giờ uống gấp đôi để bù, vì uống dư một liều amlodipine có thể nguy hiểm.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ hay gặp nhất của amlodipine là phù (sưng) ở mắt cá chân, bàn chân, cẳng chân, và liều càng cao thì càng dễ gặp. Các tác dụng phụ thường gặp khác:",
      [
        "nhức đầu, chóng mặt, choáng váng, buồn ngủ, mệt mỏi;",
        "đỏ và nóng bừng mặt hoặc cổ;",
        "tim đập nhanh hoặc thấy rõ tim mình đang đập (hồi hộp);",
        "đau bụng, buồn nôn, táo bón hoặc tiêu chảy;",
        "cứng cơ hoặc run tay.",
      ],
      "Một số tác dụng phụ sẽ đỡ dần sau khoảng một tuần, khi cơ thể đã quen thuốc. Nếu chúng nặng, kéo dài hoặc làm bạn khó chịu, hãy nói với bác sĩ hoặc dược sĩ, nhưng đừng tự ngưng thuốc.",
      "Hãy gọi bác sĩ ngay hoặc đi cấp cứu nếu thấy:",
      [
        "đau ngực xảy ra nhiều hơn hoặc dữ dội hơn;",
        "tim đập nhanh, đập mạnh hoặc không đều;",
        "ngất xỉu;",
        "sưng họng hoặc lưỡi, nổi mẩn ngứa, khó thở (dấu hiệu dị ứng nặng);",
        "đau bụng đột ngột, dữ dội, không hết (có thể là viêm tụy);",
        "da phồng rộp, bong tróc, lở loét đau, kèm triệu chứng như cảm cúm.",
      ],
    ],
    "bao-quan": [
      "Cất thuốc trong vỏ hộp gốc, đậy kín, xa tầm tay và tầm mắt trẻ em, vì nhiều lọ thuốc không có nắp khoá an toàn. Viên nén và dung dịch để ở nhiệt độ phòng, tránh ánh sáng, nóng và ẩm. Đừng để trong phòng tắm vì hơi nóng ẩm làm thuốc nhanh hỏng. Riêng dạng hỗn dịch thì cất trong ngăn mát tủ lạnh, không để đông đá, và tránh ánh sáng.",
      "Thuốc thừa hoặc hết hạn thì đừng đổ xuống bồn cầu hay bồn rửa: thuốc sẽ theo nước thải ra môi trường. Cũng đừng vứt nguyên vỉ vào thùng rác, vì trẻ con, chó mèo hoặc người lục rác có thể nhặt được. Cách an toàn là:",
      [
        "nếu nhà thuốc hoặc trạm y tế gần nhà có nhận thuốc cũ thì mang đến đó;",
        "nếu không, gỡ thuốc ra khỏi vỉ, trộn với thứ không ai muốn đụng tới như bã cà phê, đất hoặc cát vệ sinh cho mèo;",
        "cho hỗn hợp vào túi zip hoặc hộp có nắp, đóng kín rồi bỏ vào thùng rác;",
        "gạch hoặc xé phần thông tin cá nhân trên vỏ hộp trước khi vứt.",
      ],
    ],
    "qua-lieu": [
      "Amlodipine làm giãn mạch máu. Uống quá nhiều thì mạch máu giãn quá mức, huyết áp tụt mạnh và tim phải đập nhanh để bù lại. Ngay cả uống dư một liều cũng có thể nguy hiểm.",
      "Vì vậy, nếu bạn hoặc người nhà đã uống nhiều hơn liều bác sĩ kê, hãy gọi 115 hoặc đến bệnh viện ngay. Đừng tự lái xe đi; nhờ người khác chở hoặc gọi xe cấp cứu. Nhớ mang theo vỏ hộp hoặc tờ hướng dẫn, phần thuốc còn lại và các thuốc khác đang dùng.",
      "Triệu chứng có thể gặp: chóng mặt, ngất xỉu, tim đập nhanh.",
    ],
    "thong-tin-khac": [
      "Hãy đi tái khám đúng hẹn. Bác sĩ cần đo huyết áp đều đặn để biết thuốc có hợp với bạn không và có cần chỉnh liều không.",
      "Đừng đưa thuốc của mình cho người khác uống, kể cả khi họ cũng bị huyết áp cao: liều và loại thuốc hợp với bạn chưa chắc hợp với họ.",
      "Nên giữ một danh sách các thuốc mình đang dùng, kể cả thuốc mua không cần đơn, vitamin và thực phẩm chức năng, rồi mang theo mỗi lần đi khám hoặc nhập viện.",
    ],
    "hoi-nhanh": [
      "Huyết áp đã về bình thường rồi, ngưng thuốc được không? Không nên tự ngưng. Huyết áp ổn là nhờ thuốc đang làm việc; thuốc chỉ kiểm soát chứ không chữa khỏi bệnh, và ngưng đột ngột có thể nguy hiểm. Nếu muốn giảm hay ngưng, hãy hỏi bác sĩ.",
      "Uống lúc đói được không? Được. Amlodipine uống trước hay sau ăn đều được, miễn là uống vào khoảng cùng một giờ mỗi ngày.",
      "Uống thuốc rồi có nhậu được không? Nên hạn chế. Rượu bia cộng với amlodipine làm tăng nguy cơ tụt huyết áp, dễ choáng váng. Nếu thấy chóng mặt thì đừng chạy xe.",
      "Bị phù chân sau khi uống thì sao? Phù mắt cá chân là tác dụng phụ hay gặp nhất của amlodipine. Đừng tự ngưng thuốc; hãy báo bác sĩ hoặc dược sĩ nếu phù nặng hoặc không hết để được tư vấn cách xử lý.",
    ],
    "biet-duoc": [
      ["Amlor®", "Amlodipine STADA®"],
    ],
  },

  metformin: {
    reviewed: "2026-12-07",
    sources: [
      { title: "Metformin", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a696005.html" },
      { title: "Metformin", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/metformin/" },
      { title: "Where and How to Dispose of Unused Medicines", publisher: "FDA (Hoa Kỳ)", url: "https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines" },
    ],
    "canh-bao": [
      "Metformin có một cảnh báo đặc biệt (in đóng khung trên tờ thông tin thuốc ở Mỹ) về nhiễm toan lactic. Nói đơn giản, đó là tình trạng trong máu có quá nhiều axit. Chuyện này hiếm gặp, nhưng khi xảy ra thì có thể nguy hiểm đến tính mạng.",
      "Bác sĩ cần biết trước khi kê metformin nếu bạn có bệnh thận (nhiều khả năng bác sĩ sẽ không cho dùng), trên 65 tuổi, từng bị nhồi máu cơ tim, đột quỵ, hôn mê, nhiễm toan ceton do đái tháo đường (đường huyết cao tới mức phải cấp cứu), có bệnh tim, bệnh gan, hoặc bệnh của ty thể (phần tạo năng lượng bên trong tế bào). Uống rượu bia, kể cả chỉ thỉnh thoảng nhậu nhiều trong một lúc, cũng làm tăng nguy cơ.",
      "Một số lúc cơ thể dễ gặp nguy cơ hơn, nên bạn phải báo bác sĩ: khi bị nhiễm trùng nặng, tiêu chảy, nôn hoặc sốt nặng, khi ăn uống ít nước hơn bình thường, khi sắp phẫu thuật (kể cả nhổ răng, tiểu phẫu nha khoa) hoặc sắp chụp X-quang, CT có tiêm thuốc cản quang. Có thể bạn phải tạm ngưng metformin, và sau thủ thuật phải chờ ít nhất 48 tiếng mới uống lại. Bác sĩ sẽ nói rõ ngưng lúc nào, uống lại lúc nào.",
      "Ngưng thuốc và gọi bác sĩ ngay (hoặc gọi 115) nếu bạn thấy:",
      [
        "mệt lả, yếu hoặc khó chịu bất thường;",
        "buồn nôn, nôn, đau bụng, chán ăn;",
        "thở sâu và nhanh, hoặc khó thở;",
        "chóng mặt, choáng váng;",
        "tim đập nhanh hoặc chậm bất thường;",
        "đau cơ, chuột rút;",
        "thấy lạnh người, nhất là lạnh tay chân.",
      ],
    ],
    "cong-dung": [
      "Metformin là thuốc uống giúp hạ và giữ ổn định đường huyết, dùng chủ yếu để điều trị đái tháo đường týp 2.",
      "Đái tháo đường týp 2 là khi cơ thể không dùng insulin (chất giúp kiểm soát lượng đường trong máu) một cách bình thường, nên đường trong máu cứ tăng cao. Metformin giúp theo ba cách: làm gan bớt tạo ra đường, làm ruột hấp thu ít đường từ thức ăn hơn, và giúp cơ thể đáp ứng với insulin tốt hơn.",
      "Thuốc có thể dùng một mình hoặc phối hợp với thuốc tiểu đường khác. Ở Anh, NHS còn dùng metformin cho tiểu đường thai kỳ, cho hội chứng buồng trứng đa nang và cho đái tháo đường týp 1 (dùng cùng insulin). Trong khi đó, MedlinePlus (Mỹ) ghi rằng metformin không dùng để điều trị đái tháo đường týp 1. Nếu bạn không bị týp 2 mà vẫn được kê metformin, hãy hỏi bác sĩ lý do.",
    ],
    "cach-dung": [
      "Metformin có dạng viên nén, viên giải phóng kéo dài (viên nhả thuốc từ từ trong ngày), dạng nước và dạng bột pha nước. Thuốc được uống cùng bữa ăn:",
      [
        "viên nén thường và dạng nước: thường uống 2 đến 3 lần mỗi ngày, cùng các bữa ăn;",
        "viên giải phóng kéo dài: thường uống 1 lần mỗi ngày, cùng bữa tối;",
        "dạng bột: pha với 150 ml nước rồi uống.",
      ],
      "Cố gắng uống vào cùng giờ mỗi ngày. Nuốt nguyên viên với một ít nước, không bẻ, nhai hay nghiền. Dạng nước thì đong bằng muỗng hoặc xi lanh đi kèm hộp để lấy đúng liều.",
      "Liều metformin là theo đơn của bác sĩ. Liều mỗi người khác nhau tuỳ lý do dùng thuốc và tuổi. Bác sĩ thường cho liều thấp trước, rồi tăng dần, mỗi lần tăng cách nhau ít nhất 1 đến 2 tuần, dựa vào kết quả đo đường huyết của bạn. Vì vậy đừng tự tăng, tự giảm liều.",
      "Metformin giúp kiểm soát đái tháo đường chứ không chữa khỏi. Nếu tự ngưng, đường huyết có thể tăng trở lại. Hãy tiếp tục uống kể cả khi thấy khoẻ, và chỉ ngưng khi đã nói chuyện với bác sĩ.",
    ],
    "cong-dung-khac": [
      "Đôi khi bác sĩ kê metformin cho mục đích khác ngoài những trường hợp kể trên. Nếu chưa rõ vì sao mình được kê, cứ hỏi lại bác sĩ hoặc dược sĩ.",
    ],
    "than-trong": [
      "Trước khi dùng, hãy nói với bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng bị dị ứng hoặc tác dụng phụ nặng với metformin;",
        "có bất kỳ bệnh nào nêu ở phần Cảnh báo, nhất là bệnh thận, bệnh gan, suy tim, hoặc đang bị nhiễm trùng nặng (như viêm phổi, nhiễm trùng thận);",
        "từng bị thiếu vitamin B12;",
        "uống nhiều rượu bia;",
        "đang dùng thuốc khác, kể cả thuốc không cần đơn, vitamin, thực phẩm chức năng và thuốc nam, nhất là thuốc lợi tiểu, thuốc giảm đau chống viêm như ibuprofen, diclofenac, hoặc thuốc huyết áp;",
        "đang mang thai, định có thai hoặc đang cho con bú (xem đoạn dưới).",
      ],
      "Về mang thai: NHS cho biết có thể dùng metformin khi mang thai nhưng phải hỏi bác sĩ trước, vì giữ đường huyết ổn định trong thai kỳ rất quan trọng: tiểu đường không kiểm soát tốt làm tăng nguy cơ sảy thai. Nếu có thai trong lúc đang dùng thuốc, hãy báo bác sĩ.",
      "Về cho con bú: theo NHS, thường vẫn dùng được vì chỉ một lượng rất nhỏ thuốc vào sữa mẹ, nhưng cũng nên hỏi bác sĩ trước.",
      "Nếu bạn ăn ít hơn hoặc vận động nhiều hơn bình thường, hãy báo bác sĩ, vì cả hai điều này đều làm thay đổi đường huyết. Bác sĩ sẽ hướng dẫn bạn cần làm gì.",
      "Metformin dùng một mình thường không ảnh hưởng tới việc lái xe hay vận hành máy móc. Nhưng nếu thấy chóng mặt sau khi uống thuốc, hãy đợi hết chóng mặt rồi mới lái xe.",
    ],
    "an-uong": [
      "Bạn ăn uống bình thường, nhưng hãy làm đúng chế độ ăn và tập luyện mà bác sĩ hoặc chuyên gia dinh dưỡng đặt ra. Thuốc chỉ là một phần, ăn uống lành mạnh là phần còn lại của việc điều trị.",
      "Về rượu bia: nên hạn chế. Rượu bia làm tăng nguy cơ nhiễm toan lactic và có thể làm đường huyết tụt xuống. Hãy báo bác sĩ nếu bạn uống thường xuyên hoặc hay nhậu nhiều trong một lúc, và hỏi bác sĩ mình được uống tối đa bao nhiêu.",
    ],
    "quen-lieu": [
      "Uống liều đã quên ngay khi nhớ ra. Nhưng nếu đã gần tới giờ uống liều kế tiếp thì bỏ qua liều đã quên và uống liều sau đúng giờ như thường. Đừng bao giờ uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Phần lớn tác dụng phụ sẽ giảm sau vài tuần, khi cơ thể quen với thuốc. Những tác dụng phụ hay gặp:",
      [
        "buồn nôn, nôn, tiêu chảy, đau bụng, đầy hơi, khó tiêu, táo bón;",
        "chán ăn, thấy vị thức ăn khác đi;",
        "mệt, thiếu sức, đau đầu, đỏ bừng da, thay đổi ở móng, đau cơ, phát ban;",
        "thiếu vitamin B12, có thể làm bạn rất mệt.",
      ],
      "Hãy báo bác sĩ nếu các triệu chứng này nặng, không hết, hết rồi lại bị lại, hoặc mãi một thời gian sau khi bắt đầu dùng thuốc mới xuất hiện. Đừng tự ngưng thuốc khi chưa hỏi bác sĩ.",
      "Nếu bạn dùng metformin cùng thuốc hạ đường huyết khác (như insulin), nguy cơ gặp tác dụng phụ cao hơn.",
      "Hiếm gặp nhưng nghiêm trọng, cần gọi 115 hoặc đi cấp cứu ngay:",
      [
        "dấu hiệu nhiễm toan lactic như nêu ở phần Cảnh báo;",
        "dị ứng nặng: sưng họng hoặc lưỡi, nổi mẩn ngứa gồ lên da, khó thở;",
        "đau ngực.",
      ],
      "Cũng hiếm gặp: viêm gan, làm vàng da và vàng lòng trắng mắt. Nếu thấy dấu hiệu này, hãy đi khám ngay.",
    ],
    "bao-quan": [
      "Cất thuốc trong vỏ hộp gốc, đậy kín, ở nhiệt độ phòng, tránh ánh sáng, tránh nóng và ẩm. Đừng để trong phòng tắm vì hơi nóng ẩm làm thuốc nhanh hỏng. Để xa tầm tay, xa tầm mắt trẻ em.",
      "Thuốc thừa hoặc hết hạn thì đừng đổ xuống bồn cầu hay bồn rửa: thuốc sẽ theo nước thải ra môi trường. Cũng đừng vứt nguyên vỉ vào thùng rác, vì trẻ con, chó mèo hoặc người lục rác có thể nhặt được. Cách an toàn là:",
      [
        "nếu nhà thuốc hoặc trạm y tế gần nhà có nhận thuốc cũ thì mang đến đó;",
        "nếu không, gỡ thuốc ra khỏi vỉ, trộn với thứ không ai muốn đụng tới như bã cà phê, đất hoặc cát vệ sinh cho mèo;",
        "cho hỗn hợp vào túi zip hoặc hộp có nắp, đóng kín rồi bỏ vào thùng rác;",
        "gạch hoặc xé phần thông tin cá nhân trên vỏ hộp trước khi vứt.",
      ],
    ],
    "qua-lieu": [
      "Uống quá liều metformin có thể nguy hiểm. Nếu bạn hoặc người nhà đã uống nhiều hơn liều bác sĩ kê, hãy gọi 115 hoặc đến bệnh viện ngay. Nếu người đó ngất, co giật, khó thở hoặc không gọi dậy được, gọi 115 ngay lập tức. Đừng tự lái xe đi viện; nhờ người khác chở hoặc gọi xe cấp cứu. Nhớ mang theo vỏ hộp hoặc tờ hướng dẫn, phần thuốc còn lại và các thuốc khác đang dùng.",
      "Triệu chứng có thể gặp: dấu hiệu hạ đường huyết, mệt lả, yếu, khó chịu, buồn nôn, nôn, đau bụng, chán ăn, thở sâu và nhanh hoặc khó thở, chóng mặt, choáng váng, tim đập nhanh hoặc chậm bất thường, đau cơ, thấy lạnh người. Các dấu hiệu này cũng giống dấu hiệu nhiễm toan lactic ở phần Cảnh báo.",
    ],
    "thong-tin-khac": [
      "Đi khám và xét nghiệm đúng hẹn. Bác sĩ sẽ cho xét nghiệm trước và trong khi dùng thuốc để xem thận của bạn hoạt động thế nào và thuốc có hiệu quả không. Bác sĩ cũng sẽ hướng dẫn bạn tự đo đường huyết ở nhà.",
      "Nếu dùng viên giải phóng kéo dài, đôi khi bạn sẽ thấy trong phân có thứ trông giống viên thuốc. Đó chỉ là lớp vỏ rỗng của viên thuốc, không có nghĩa là bạn bị thiếu liều.",
      "Nên luôn mang theo vòng tay hoặc thẻ ghi bạn bị đái tháo đường, để nếu gặp chuyện khẩn cấp thì người cấp cứu biết mà xử trí đúng.",
      "Không đưa thuốc của mình cho người khác dùng. Nên giữ một danh sách các thuốc mình đang dùng, kể cả thuốc không cần đơn, vitamin và thực phẩm chức năng, rồi mang theo mỗi lần đi khám.",
    ],
    "hoi-nhanh": [
      "Uống metformin lúc đói được không? Nên uống cùng bữa ăn thay vì lúc đói. Cả MedlinePlus và NHS đều hướng dẫn như vậy: viên thường uống theo các bữa trong ngày, viên giải phóng kéo dài uống cùng bữa tối.",
      "Đang uống metformin có uống rượu bia được không? Nên hạn chế. Rượu bia làm tăng nguy cơ nhiễm toan lactic và có thể làm tụt đường huyết. Hãy hỏi bác sĩ mình được uống tối đa bao nhiêu.",
      "Đường huyết ổn rồi có ngưng thuốc được không? Đừng tự ngưng. Đường huyết ổn là nhờ thuốc đang làm việc; metformin kiểm soát chứ không chữa khỏi tiểu đường, nên ngưng thì đường huyết có thể tăng lại. Muốn giảm hay ngưng thuốc, hãy bàn với bác sĩ.",
      "Thấy viên thuốc trong phân có phải thuốc không ngấm không? Không. Với viên giải phóng kéo dài, đó chỉ là lớp vỏ rỗng của viên thuốc, bạn vẫn nhận đủ liều.",
    ],
    "biet-duoc": [
      ["Glucophage®", "Panfor SR®", "Glumeform®"],
    ],
  },

  atorvastatin: {
    reviewed: "2026-12-07",
    sources: [
      { title: "Atorvastatin", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a600045.html" },
      { title: "Atorvastatin", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/atorvastatin/" },
      { title: "Where and How to Dispose of Unused Medicines", publisher: "FDA (Hoa Kỳ)", url: "https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines" },
    ],
    "canh-bao": [
      "Đau mỏi cơ là tác dụng phụ khá hay gặp của atorvastatin. Nhưng hiếm khi, thuốc có thể làm cơ bị viêm và tổn thương thật sự, và đó là chuyện nghiêm trọng. Vì vậy, đừng tự chịu đựng: hãy gọi bác sĩ ngay hoặc đi cấp cứu nếu bạn bị đau cơ, đau khi ấn vào cơ, yếu cơ hoặc chuột rút nặng, nhất là khi kèm sốt, mệt lả hoặc nước tiểu màu đỏ, nâu, sẫm.",
      "Nhiều thứ có thể làm tăng nguy cơ tác dụng phụ của thuốc, trong đó có một số thuốc khác (xem phần Cần lưu ý), rượu bia và uống nhiều nước bưởi chùm (grapefruit, xem phần Ăn uống). Vì vậy, trước khi dùng thêm bất kỳ thuốc, thuốc nam hay thực phẩm chức năng nào, hãy hỏi bác sĩ hoặc dược sĩ.",
    ],
    "cong-dung": [
      "Atorvastatin là thuốc hạ cholesterol trong máu, giúp giảm nguy cơ nhồi máu cơ tim và đột quỵ.",
      "Cholesterol là một chất giống mỡ. Khi trong máu có quá nhiều, nó bám dần vào thành mạch máu, giống cặn bám trong ống nước, làm hẹp đường đi và có thể chặn dòng máu lên tim, lên não. Atorvastatin thuộc nhóm statin, làm cơ thể tự tạo ra ít cholesterol hơn, nhờ vậy lượng cholesterol bám vào thành mạch cũng ít đi.",
      "Bác sĩ có thể kê atorvastatin khi bạn bị cholesterol cao, khi bạn đã có bệnh tim mạch (để phòng đau thắt ngực, nhồi máu cơ tim, đột quỵ), hoặc khi bạn bị đái tháo đường, bệnh thận, hay bệnh tăng cholesterol có tính gia đình.",
    ],
    "cach-dung": [
      "Atorvastatin có dạng viên nén (có loại viên nhai được) và dạng nước (hỗn dịch). Thuốc uống 1 lần mỗi ngày. Cố gắng uống vào cùng một giờ mỗi ngày để dễ nhớ.",
      [
        "viên nén: uống lúc no hay lúc đói đều được. Nuốt nguyên viên với một ít nước. Xem trên vỏ hộp: nếu là viên nhai thì có thể nhai hoặc nuốt nguyên viên;",
        "dạng nước: uống lúc bụng đói, tức ít nhất 1 tiếng trước bữa ăn hoặc 2 tiếng sau bữa ăn. Đong bằng muỗng hoặc xi lanh có vạch đi kèm hộp. Đừng dùng muỗng ăn cơm, vì muỗng nhà mình to nhỏ đủ kiểu nên dễ uống sai liều.",
      ],
      "Liều atorvastatin là theo đơn của bác sĩ. Liều tuỳ vào lý do bạn dùng thuốc. Bác sĩ thường cho liều thấp trước, sau ít nhất 2 đến 4 tuần mới cân nhắc tăng nếu cần. Đừng tự tăng, tự giảm liều.",
      "Bạn thường phải dùng atorvastatin lâu dài, có khi cả đời. Hãy tiếp tục uống kể cả khi thấy khoẻ. Nếu tự ngưng, cholesterol có thể tăng lại.",
    ],
    "cong-dung-khac": [
      "Đôi khi bác sĩ kê atorvastatin cho mục đích khác ngoài những trường hợp kể trên. Nếu chưa rõ vì sao mình được kê, cứ hỏi lại bác sĩ hoặc dược sĩ.",
    ],
    "than-trong": [
      "Trước khi dùng, hãy nói với bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng bị dị ứng hoặc tác dụng phụ nặng với atorvastatin hay một statin khác;",
        "có hoặc từng có bệnh gan. Bác sĩ sẽ cho xét nghiệm gan kể cả khi bạn không nghĩ mình có bệnh gan, và nhiều khả năng sẽ không cho dùng nếu gan có vấn đề;",
        "có bệnh thận, suy giáp hoặc bệnh tuyến giáp khác, đái tháo đường, co giật, huyết áp thấp;",
        "từng bị đau hoặc yếu cơ; bạn hoặc người thân ruột thịt có bệnh về cơ (như nhược cơ);",
        "từng bị xuất huyết não;",
        "từ 65 tuổi trở lên, hoặc uống quá 2 ly rượu bia mỗi ngày;",
        "đang dùng thuốc khác, nhất là thuốc hạ mỡ máu khác (như nhóm fibrat), niacin, cimetidin, thuốc trị nấm (như itraconazol, fluconazol), kháng sinh (axit fusidic, erythromycin, clarithromycin), thuốc trị HIV hoặc viêm gan C, thuốc tim mạch, huyết áp như diltiazem, verapamil, ciclosporin (thuốc dùng sau ghép tạng), warfarin (thuốc chống đông máu), và cỏ St John (một loại thảo dược);",
        "đang mang thai, định có thai hoặc đang cho con bú (xem đoạn dưới).",
      ],
      "Về mang thai: không nên dùng atorvastatin khi mang thai vì thuốc có thể ảnh hưởng đến sự phát triển của em bé. Nếu có thai trong lúc đang dùng, hãy ngưng thuốc và báo bác sĩ ngay. NHS khuyên nếu định có thai thì ngưng thuốc 3 tháng trước khi bắt đầu thử có thai; hãy bàn với bác sĩ trước khi ngưng.",
      "Về cho con bú: hai nguồn nói khác nhau. MedlinePlus (Mỹ) ghi không nên cho con bú khi đang dùng atorvastatin, còn NHS (Anh) cho rằng có thể dùng được nhưng phải hỏi bác sĩ hoặc dược sĩ trước. Vì vậy, đừng tự quyết, hãy hỏi bác sĩ.",
      "Nếu sắp phẫu thuật, kể cả nhổ răng hay tiểu phẫu nha khoa, hãy báo bác sĩ hoặc nha sĩ là bạn đang dùng atorvastatin. Nếu phải nằm viện vì chấn thương nặng hoặc nhiễm trùng nặng, cũng báo cho bác sĩ điều trị biết.",
      "Atorvastatin thường không ảnh hưởng đến việc lái xe hay vận hành máy móc. Nhưng nếu thấy chóng mặt sau khi uống, hãy đợi hết chóng mặt rồi mới lái xe.",
      "Atorvastatin đôi khi được kê cho trẻ từ 10 tuổi trở lên, nhưng chỉ khi bác sĩ chỉ định.",
    ],
    "an-uong": [
      "Ăn uống bình thường, nhưng nên theo chế độ ít chất béo, ít cholesterol, và làm đúng hướng dẫn ăn uống, tập luyện của bác sĩ.",
      "Về bưởi chùm (grapefruit): uống quá nhiều nước bưởi chùm có thể làm tăng nguy cơ tác dụng phụ của atorvastatin. NHS khuyên không uống quá 1 đến 2 ly nhỏ nước bưởi chùm mỗi ngày; MedlinePlus khuyên hỏi bác sĩ trước khi ăn bưởi chùm hoặc uống nước bưởi chùm. Các nguồn này chỉ nói về bưởi chùm, không nói về bưởi ta. Nếu bạn hay ăn bưởi ta hoặc uống nước bưởi, hãy hỏi dược sĩ.",
      "Về rượu bia: nên hạn chế, vì rượu bia làm tăng nguy cơ tác dụng phụ, nhất là các vấn đề về gan. Hãy hỏi bác sĩ mình được uống bao nhiêu là an toàn.",
    ],
    "quen-lieu": [
      "Viên nén: nếu quên, bỏ qua liều đó và uống liều kế tiếp vào giờ như thường.",
      "Dạng nước: uống liều đã quên ngay khi nhớ ra. Nhưng nếu chỉ còn chưa tới 12 tiếng là đến liều kế tiếp thì bỏ qua liều đã quên.",
      "Dù dạng nào cũng đừng uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ hay gặp:",
      [
        "đau đầu, chóng mặt, khó ngủ;",
        "buồn nôn, tiêu chảy, táo bón, khó tiêu, ợ nóng, đầy hơi;",
        "đau cơ, đau hoặc sưng khớp;",
        "nghẹt mũi, sổ mũi, chảy máu cam;",
        "hay quên, giảm trí nhớ, lú lẫn.",
      ],
      "Hãy báo bác sĩ hoặc dược sĩ nếu các triệu chứng này nặng, làm bạn khó chịu hoặc không hết. Đừng tự ngưng thuốc khi chưa được dặn.",
      "Ít gặp nhưng nghiêm trọng, cần gọi bác sĩ ngay hoặc đi cấp cứu nếu bạn thấy:",
      [
        "đau, yếu hoặc đau khi ấn vào cơ, chuột rút nặng; sốt; nước tiểu màu đỏ, nâu hoặc sẫm (xem phần Cảnh báo);",
        "mệt lả, thiếu sức, triệu chứng giống cúm;",
        "buồn nôn, chán ăn, đau bụng trên bên phải, vàng da hoặc vàng mắt (dấu hiệu gan có vấn đề);",
        "đau bụng dữ dội (có thể do viêm tuỵ);",
        "chảy máu hoặc bầm tím bất thường;",
        "nổi mẩn, ngứa, mề đay, sưng mặt, môi, lưỡi, họng, mắt, tay chân, khó thở, khó nuốt, khàn giọng;",
        "đau ngực.",
      ],
    ],
    "bao-quan": [
      "Cất thuốc trong vỏ hộp gốc, đậy kín, ở nhiệt độ phòng, tránh nóng và ẩm. Đừng để trong phòng tắm vì hơi nóng ẩm làm thuốc nhanh hỏng. Để xa tầm tay, xa tầm mắt trẻ em.",
      "Thuốc thừa hoặc hết hạn thì đừng đổ xuống bồn cầu hay bồn rửa: thuốc sẽ theo nước thải ra môi trường. Cũng đừng vứt nguyên vỉ vào thùng rác, vì trẻ con, chó mèo hoặc người lục rác có thể nhặt được. Cách an toàn là:",
      [
        "nếu nhà thuốc hoặc trạm y tế gần nhà có nhận thuốc cũ thì mang đến đó;",
        "nếu không, gỡ thuốc ra khỏi vỉ, trộn với thứ không ai muốn đụng tới như bã cà phê, đất hoặc cát vệ sinh cho mèo;",
        "cho hỗn hợp vào túi zip hoặc hộp có nắp, đóng kín rồi bỏ vào thùng rác;",
        "gạch hoặc xé phần thông tin cá nhân trên vỏ hộp trước khi vứt.",
      ],
    ],
    "qua-lieu": [
      "Lỡ uống dư một liều atorvastatin thường không gây hại, nhưng quá liều đôi khi có thể nguy hiểm, nên vẫn cần hỏi ý kiến nhân viên y tế. Nếu bạn hoặc người nhà đã uống nhiều hơn liều bác sĩ kê, hãy liên hệ ngay dược sĩ hoặc bác sĩ. Nếu uống quá nhiều, cố ý uống nhiều, hoặc không liên lạc được ai, hãy gọi 115 hoặc đến bệnh viện.",
      "Nếu người đó ngất, co giật, khó thở hoặc không gọi dậy được, gọi 115 ngay lập tức. Đừng tự lái xe đi viện; nhờ người khác chở hoặc gọi xe cấp cứu. Nhớ mang theo vỏ hộp hoặc tờ hướng dẫn, phần thuốc còn lại và các thuốc khác đang dùng.",
      "MedlinePlus không liệt kê triệu chứng quá liều riêng cho atorvastatin.",
    ],
    "thong-tin-khac": [
      "Đi khám và xét nghiệm đúng hẹn. Bác sĩ có thể cho xét nghiệm trong quá trình điều trị, nhất là khi bạn có dấu hiệu gan bị tổn thương. Trước bất kỳ xét nghiệm nào, hãy báo bác sĩ và nhân viên xét nghiệm là bạn đang dùng atorvastatin.",
      "Không đưa thuốc của mình cho người khác dùng. Nên giữ một danh sách các thuốc mình đang dùng, kể cả thuốc không cần đơn, vitamin và thực phẩm chức năng, rồi mang theo mỗi lần đi khám.",
    ],
    "hoi-nhanh": [
      "Uống atorvastatin buổi sáng hay buổi tối? Giờ nào cũng được, miễn là ngày nào cũng uống vào khoảng cùng một giờ để không quên.",
      "Uống lúc đói được không? Viên nén thì uống lúc đói hay lúc no đều được. Riêng dạng nước thì phải uống lúc bụng đói: ít nhất 1 tiếng trước bữa ăn hoặc 2 tiếng sau bữa ăn.",
      "Đang uống atorvastatin có ăn bưởi được không? Nguồn tham khảo chỉ cảnh báo về bưởi chùm (grapefruit): uống nhiều nước bưởi chùm làm tăng nguy cơ tác dụng phụ, NHS khuyên không quá 1 đến 2 ly nhỏ mỗi ngày. Với bưởi ta, các nguồn này không đề cập, nên hãy hỏi dược sĩ.",
      "Xét nghiệm mỡ máu đã đẹp rồi, ngưng thuốc được không? Đừng tự ngưng. Mỡ máu đẹp là nhờ thuốc đang làm việc; ngưng thuốc thì cholesterol có thể tăng lại. Muốn giảm hay ngưng, hãy bàn với bác sĩ.",
    ],
    "biet-duoc": [
      ["Lipitor®", "Lipistad®"],
    ],
  },

  omeprazole: {
    reviewed: "2026-12-07",
    sources: [
      { title: "Omeprazole", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a693050.html" },
      { title: "Omeprazole", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/omeprazole/" },
      { title: "Prilosec (omeprazole magnesium) – nhãn thuốc", publisher: "DailyMed, Thư viện Y khoa Quốc gia Hoa Kỳ (nhãn được FDA duyệt)", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b6761f84-53ac-4745-a8c8-1e5427d7e179" },
      { title: "Where and How to Dispose of Unused Medicines", publisher: "FDA (Hoa Kỳ)", url: "https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines" },
    ],
    "canh-bao": [
      "Nếu bạn tự mua omeprazole (không có đơn) để trị ợ nóng, chỉ dùng một đợt 14 ngày liên tục. Muốn dùng thêm đợt nữa thì phải cách đợt trước ít nhất 4 tháng, trừ khi bác sĩ bảo khác. Cơ quan y tế Anh (NHS) cũng khuyên: thuốc tự mua thì không dùng quá 2 tuần.",
      "Lý do: ợ nóng kéo dài hoặc hay quay lại có thể là dấu hiệu của bệnh nặng hơn mà thuốc tự mua không chữa được. Omeprazole làm dịu triệu chứng nên có thể che mất dấu hiệu của bệnh nặng, kể cả ung thư dạ dày. Uống thấy đỡ không có nghĩa là dạ dày đã ổn.",
      "Hãy đi khám thay vì tự uống nếu ợ nóng đã kéo dài từ 3 tháng trở lên, hoặc đi kèm: nuốt khó hay nuốt đau; nôn, nhất là nôn ra máu; đi ngoài phân đen hoặc có máu; sụt cân không rõ lý do; đau ngực, đau vai, đau lan ra tay, cổ; khó thở, thở khò khè; vã mồ hôi, choáng váng.",
    ],
    "cong-dung": [
      "Omeprazole là thuốc giảm axit dạ dày, dùng để trị ợ nóng, trào ngược dạ dày – thực quản và loét dạ dày – tá tràng.",
      "Cụ thể, bác sĩ kê omeprazole để:",
      [
        "trị trào ngược dạ dày – thực quản (axit trong dạ dày trào ngược lên ống thực quản, gây nóng rát sau xương ức) và giúp thực quản bị axit làm tổn thương lành lại;",
        "trị loét dạ dày, loét tá tràng;",
        "phối hợp với kháng sinh để diệt vi khuẩn H. pylori, một nguyên nhân gây loét, giúp vết loét không tái phát;",
        "trị các bệnh làm dạ dày tiết quá nhiều axit, như hội chứng Zollinger-Ellison.",
      ],
      "Loại omeprazole tự mua không cần đơn chỉ dành cho người lớn bị ợ nóng thường xuyên (từ 2 ngày mỗi tuần trở lên).",
      "Trong niêm mạc dạ dày có rất nhiều “máy bơm” nhỏ chuyên bơm axit ra. Omeprazole thuộc nhóm thuốc ức chế bơm proton (viết tắt PPI): thuốc khoá bớt các máy bơm này, nên dạ dày tiết ít axit hơn. Ít axit thì đỡ ợ nóng, và chỗ loét hay chỗ thực quản bị tổn thương có điều kiện để lành.",
    ],
    "cach-dung": [
      "Omeprazole có dạng viên nang, viên nén và gói cốm pha nước. Viên nang và viên nén là loại “giải phóng chậm”: thuốc được bọc một lớp áo để đi qua dạ dày mà không bị axit phá huỷ, xuống tới ruột mới tan ra. Vì vậy phải nuốt nguyên viên với nước, không bẻ, nhai hay nghiền. Làm vỡ lớp áo thì axit dạ dày sẽ phá thuốc trước khi thuốc kịp có tác dụng.",
      "Uống lúc nào so với bữa ăn?",
      [
        "Loại tự mua: uống 1 lần mỗi ngày vào buổi sáng, ít nhất 1 tiếng trước khi ăn.",
        "Loại bác sĩ kê: thường uống 1 lần mỗi ngày trước bữa ăn. Khi diệt H. pylori có thể uống 2 lần mỗi ngày; với bệnh tiết quá nhiều axit có thể đến 3 lần mỗi ngày, mỗi lần trước bữa ăn.",
      ],
      "Vì sao trước bữa ăn? Theo nhãn thuốc được FDA (Mỹ) duyệt, omeprazole bắt đầu giảm axit trong khoảng 1 tiếng sau khi uống và mạnh nhất trong khoảng 2 tiếng. Uống trước khi ăn thì đến lúc bạn ăn, dạ dày đang tiết axit để tiêu hoá, thuốc đã kịp vào việc. Cũng nên lưu ý: NHS (Anh) lại ghi rằng có thể uống lúc no hay lúc đói đều được. Hai nguồn khác nhau ở điểm này, nên cách chắc nhất là làm đúng như tờ hướng dẫn trong hộp thuốc của bạn hoặc như bác sĩ dặn.",
      "Cố uống vào cùng một giờ mỗi ngày (ví dụ mỗi sáng trước bữa sáng) để khỏi quên và để lượng thuốc trong người đều đặn.",
      "Nếu khó nuốt viên nang: mở viên ra, đổ hết các hạt thuốc bên trong lên một muỗng canh táo nghiền (sốt táo) để nguội, trộn đều rồi nuốt ngay, sau đó uống một ly nước mát. Không nhai hay nghiền các hạt thuốc (chúng cũng có lớp áo bảo vệ) và không trộn sẵn để dành. Với viên nén thì không được nghiền trộn vào thức ăn. Nếu bạn khó nuốt thuốc, hãy hỏi dược sĩ cách khác.",
      "Gói cốm pha nước: pha với đúng lượng nước ghi trên hướng dẫn, khuấy đều, đợi 2 đến 3 phút cho hỗn hợp sánh lại, khuấy lại rồi uống hết trong vòng 30 phút.",
      "Đừng chờ omeprazole làm hết ợ nóng ngay. Thuốc không dùng để cắt cơn tức thì: mỗi ngày uống một liều thì tác dụng mạnh dần, khoảng 4 ngày mới đạt mức tối đa. Vì vậy có thể mất 1 đến 4 ngày bạn mới thấy đỡ rõ. Nếu đang bị ợ nóng dữ dội, hãy hỏi dược sĩ thuốc khác. Nhãn thuốc cho biết có thể dùng thuốc kháng axit (thuốc trung hoà axit) cùng với omeprazole.",
      "Nếu bác sĩ kê đơn, hãy uống đủ thời gian dù đã thấy khoẻ, và đừng tự ngưng. Có người chỉ cần dùng vài ngày, có người phải dùng nhiều tuần, nhiều tháng hoặc lâu hơn, tuỳ bệnh. Còn với loại tự mua: nếu sau 14 ngày vẫn không đỡ hoặc nặng hơn, hoặc ợ nóng quay lại chưa tới 4 tháng sau khi dùng xong, hãy đi khám.",
    ],
    "cong-dung-khac": [
      "Đôi khi bác sĩ dùng omeprazole cho những mục đích khác ngoài các trường hợp kể trên. Nếu được kê đơn mà chưa rõ lý do, cứ hỏi lại bác sĩ hoặc dược sĩ.",
    ],
    "than-trong": [
      "Trước khi dùng, hãy nói với bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng bị dị ứng với omeprazole hoặc thuốc cùng nhóm như esomeprazol, lansoprazol, pantoprazol, rabeprazol, dexlansoprazol;",
        "đang dùng thuốc khác, nhất là clopidogrel (thuốc chống kết tập tiểu cầu, nhãn FDA khuyên tránh dùng chung), warfarin, digoxin, diazepam, phenytoin, methotrexat, tacrolimus, viên sắt, cỏ St. John (một loại thảo dược chữa buồn chán), thuốc trị HIV như rilpivirin, atazanavir, nelfinavir, hoặc một thuốc giảm axit khác;",
        "có bệnh gan hoặc bệnh thận;",
        "bị loãng xương, hoặc từng thiếu magnesi, calci, kali hay vitamin B12 trong máu, hoặc bị suy tuyến cận giáp (tuyến giúp giữ lượng calci trong máu);",
        "bị lupus hay một bệnh tự miễn khác (bệnh mà cơ thể tự tấn công chính mình);",
        "đang mang thai, định có thai hoặc đang cho con bú (xem đoạn dưới).",
      ],
      "Người Việt mình cũng nên biết điều này: MedlinePlus khuyên người gốc châu Á báo cho bác sĩ. Lý do, theo nhãn thuốc FDA, là khoảng 15–20% người châu Á có men gan phân huỷ omeprazole chậm, nên cùng một liều thì lượng thuốc trong máu người châu Á trung bình cao hơn khoảng 4 lần so với người da trắng. Vì thế, khi dùng lâu dài để giữ cho thực quản đã lành không bị tổn thương lại, nhãn thuốc khuyên người châu Á dùng liều thấp hơn. Đừng tự đổi liều, bác sĩ sẽ tính.",
      "Về mang thai và cho con bú: NHS cho biết thường vẫn dùng được omeprazole khi mang thai hoặc cho con bú, nhưng nên hỏi dược sĩ hoặc bác sĩ trước.",
      "Về trẻ em: omeprazole tự mua chỉ dành cho người từ 18 tuổi. Trẻ nhỏ chỉ dùng khi bác sĩ kê, với liều bác sĩ tính riêng.",
      "Nếu sắp làm xét nghiệm máu, xét nghiệm tìm một số loại khối u, hoặc nội soi dạ dày, hãy báo trước là bạn đang dùng omeprazole. Thuốc có thể làm sai kết quả, nên đôi khi bạn được dặn ngưng thuốc vài ngày đến vài tuần trước khi làm.",
    ],
    "an-uong": [
      "Không cần kiêng món gì đặc biệt, bạn cứ ăn uống bình thường.",
      "Nhưng nên tránh rượu bia: rượu bia làm dạ dày tiết thêm axit, khiến ợ nóng nặng hơn, đi ngược lại tác dụng của thuốc.",
    ],
    "quen-lieu": [
      "Quên một liều thì uống ngay khi nhớ ra. Nếu đã gần tới giờ liều kế tiếp thì bỏ qua liều đã quên, uống liều sau như bình thường. Đừng uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Phần lớn người dùng không gặp vấn đề gì. Tác dụng phụ hay gặp là nhức đầu, đau bụng, buồn nôn hoặc nôn, táo bón hoặc tiêu chảy, xì hơi nhiều hơn. Nam giới đôi khi khó cương. Nếu các triệu chứng này nặng hoặc không hết, hãy nói với bác sĩ hoặc dược sĩ.",
      "Hiếm gặp nhưng nghiêm trọng. Hãy gọi bác sĩ ngay hoặc đi cấp cứu nếu thấy:",
      [
        "nổi mẩn, mề đay, ngứa, sưng mắt, mặt, môi, lưỡi hoặc họng, khó thở, khó nuốt, khàn tiếng;",
        "da phồng rộp, bong tróc hoặc chảy máu, lở loét ở môi, mũi, miệng hay bộ phận sinh dục, kèm sốt hoặc nổi hạch;",
        "tiêu chảy nặng, phân toàn nước, đau bụng hoặc sốt không hết: có thể do nhiễm khuẩn đường ruột;",
        "tiểu nhiều hơn hoặc ít hơn bình thường, tiểu ra máu, mệt, chán ăn, sốt, đau khớp: có thể là dấu hiệu thận bị viêm;",
        "tim đập nhanh, mạnh hoặc không đều, chuột rút, co giật, run tay chân, mệt lả, choáng váng: có thể do thiếu magnesi;",
        "đau khớp mới xuất hiện hoặc nặng hơn, phát ban ở má hoặc cánh tay, ban nặng hơn khi ra nắng: có thể là bệnh lupus.",
      ],
      "Dùng lâu dài cần lưu ý gì? Phần lớn các rủi ro nghiêm trọng tăng lên khi dùng liều cao hoặc dùng lâu, thường là từ 1 năm trở lên:",
      [
        "xương yếu, dễ gãy xương cổ tay, xương hông, cột sống;",
        "mọc polyp ở đáy dạ dày (những cục thịt nhỏ trên niêm mạc, thường không gây triệu chứng, hay được phát hiện tình cờ khi nội soi);",
        "thiếu magnesi trong máu: thường gặp sau khoảng 1 năm dùng thuốc, đôi khi chỉ sau 3 tháng;",
        "thiếu vitamin B12, nhất là khi dùng hằng ngày nhiều năm (trên 3 năm), gây mệt, chóng mặt, giật hoặc yếu cơ.",
      ],
      "Vì vậy, nguyên tắc là dùng liều thấp nhất, trong thời gian ngắn nhất đủ để trị bệnh. Nếu phải dùng lâu, bác sĩ có thể cho xét nghiệm máu (như đo magnesi) trước và trong khi điều trị. Đây là lý do bạn không nên tự uống omeprazole kéo dài mà không có ai theo dõi.",
      "Omeprazole thường không ảnh hưởng đến việc lái xe. Nếu thấy chóng mặt hay nhìn mờ, hãy đợi hết rồi mới lái xe hoặc vận hành máy móc.",
    ],
    "bao-quan": [
      "Cất thuốc trong vỏ hộp gốc, đậy kín, ở nhiệt độ phòng, tránh ánh sáng, nóng và ẩm, xa tầm tay và tầm mắt trẻ em. Đừng để trong phòng tắm vì hơi nóng ẩm làm thuốc nhanh hỏng.",
      "Thuốc thừa hoặc hết hạn thì đừng đổ xuống bồn cầu hay bồn rửa: thuốc sẽ theo nước thải ra môi trường. Cũng đừng vứt nguyên vỉ vào thùng rác, vì trẻ con, chó mèo hoặc người lục rác có thể nhặt được. Cách an toàn là:",
      [
        "nếu nhà thuốc hoặc trạm y tế gần nhà có nhận thuốc cũ thì mang đến đó;",
        "nếu không, gỡ thuốc ra khỏi vỉ, trộn với thứ không ai muốn đụng tới như bã cà phê, đất hoặc cát vệ sinh cho mèo;",
        "cho hỗn hợp vào túi zip hoặc hộp có nắp, đóng kín rồi bỏ vào thùng rác;",
        "gạch hoặc xé phần thông tin cá nhân trên vỏ hộp trước khi vứt.",
      ],
    ],
    "qua-lieu": [
      "Lỡ uống thêm một liều omeprazole thường không gây hại, nhưng uống quá nhiều đôi khi có thể nguy hiểm. Nếu bạn hoặc người nhà (nhất là trẻ nhỏ) đã uống nhiều hơn liều ghi trên hộp hoặc trong đơn, hãy gọi 115 hoặc đến bệnh viện để được kiểm tra, đừng tự theo dõi ở nhà. Nếu người đó ngất, co giật, khó thở hoặc không gọi dậy được thì gọi 115 ngay. Nhớ mang theo vỏ hộp, phần thuốc còn lại và các thuốc khác đang dùng.",
      "Triệu chứng quá liều có thể gặp: lú lẫn, buồn ngủ, nhìn mờ, tim đập nhanh hoặc đập mạnh, buồn nôn, nôn, vã mồ hôi, nóng bừng mặt, nhức đầu, khô miệng.",
    ],
    "thong-tin-khac": [
      "Đi tái khám và làm xét nghiệm đúng hẹn: bác sĩ có thể cần xét nghiệm trước và trong khi bạn dùng thuốc. Trước bất kỳ xét nghiệm nào, hãy báo cho bác sĩ và nhân viên phòng xét nghiệm rằng bạn đang dùng omeprazole.",
      "Không đưa thuốc của mình cho người khác dùng, dù họ cũng bị ợ nóng: thuốc và liều được kê cho bệnh của bạn, chưa chắc hợp với họ.",
      "Nên giữ một danh sách các thuốc mình đang dùng, kể cả thuốc mua không cần đơn, vitamin và thực phẩm chức năng, rồi mang theo mỗi lần đi khám.",
    ],
    "hoi-nhanh": [
      "Uống omeprazole sau khi ăn được không? Nên uống trước bữa ăn: thuốc cần khoảng 1 tiếng để bắt đầu giảm axit, nên uống trước thì lúc ăn thuốc đã kịp làm việc. Loại tự mua thì uống buổi sáng, trước ăn ít nhất 1 tiếng. NHS (Anh) ghi là uống lúc no hay đói đều được, nên nếu bạn lỡ uống sau ăn thì không nguy hiểm, nhưng lần sau hãy làm đúng hướng dẫn trên hộp.",
      "Hết ợ nóng rồi có ngưng được không? Nếu là loại tự mua, vẫn dùng cho đủ đợt 14 ngày rồi ngưng, không kéo dài hơn. Nếu bác sĩ kê đơn, đừng tự ngưng dù đã thấy khoẻ: chỗ loét hay thực quản có thể chưa lành hẳn. Hãy hỏi bác sĩ trước khi ngưng.",
      "Uống omeprazole lâu dài có sao không? Có người cần dùng nhiều tháng, nhiều năm theo chỉ định của bác sĩ. Nhưng dùng từ 1 năm trở lên thì nguy cơ gãy xương, polyp dạ dày, thiếu magnesi và vitamin B12 cao hơn, nên phải có bác sĩ theo dõi. Đừng tự mua uống kéo dài.",
      "Đang uống omeprazole có uống rượu bia được không? Nên tránh. Rượu bia làm dạ dày tiết thêm axit, khiến ợ nóng nặng hơn.",
    ],
    "biet-duoc": [
      ["Losec MUPS®", "Omez®", "Omeprazole STADA®"],
    ],
  },

  ibuprofen: {
    reviewed: "2026-12-07",
    sources: [
      { title: "Ibuprofen", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a682159.html" },
      { title: "Ibuprofen for adults", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/ibuprofen-for-adults/" },
      { title: "Ibuprofen for children", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/ibuprofen-for-children/" },
      { title: "Where and How to Dispose of Unused Medicines", publisher: "FDA (Hoa Kỳ)", url: "https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines" },
    ],
    "canh-bao": [
      "Ibuprofen có hai cảnh báo quan trọng nhất (cảnh báo đóng khung của Mỹ). Cả hai đều có thể xảy ra bất cứ lúc nào trong khi dùng thuốc, có thể không báo trước và có thể gây tử vong. Nguy cơ cao hơn khi dùng liều cao hoặc dùng lâu ngày.",
      "Thứ nhất, nhồi máu cơ tim và đột quỵ. Người dùng ibuprofen và các thuốc cùng nhóm (trừ aspirin) dễ bị nhồi máu cơ tim hoặc đột quỵ hơn người không dùng. Nếu bạn mới bị nhồi máu cơ tim, đừng dùng ibuprofen trừ khi bác sĩ bảo. Nếu sắp mổ bắc cầu động mạch vành (một loại mổ tim), không dùng ibuprofen ngay trước hoặc ngay sau ca mổ. Hãy báo bác sĩ nếu bạn hoặc người trong gia đình từng bị bệnh tim, nhồi máu cơ tim, đột quỵ, hoặc nếu bạn hút thuốc lá, bị mỡ máu cao, huyết áp cao hay tiểu đường.",
      "Thứ hai, loét và chảy máu đường tiêu hoá. Ibuprofen có thể gây loét, chảy máu, thậm chí thủng thực quản, dạ dày hoặc ruột. Nguy cơ cao hơn ở người lớn tuổi, người sức khoẻ yếu, người hút thuốc, người uống nhiều rượu bia trong lúc dùng thuốc, người từng bị loét hay chảy máu dạ dày, và người đang dùng thuốc chống đông, aspirin, corticoid đường uống (như prednisolon, dexamethason) hoặc một số thuốc chống trầm cảm (nhóm SSRI, SNRI như fluoxetin, sertralin, venlafaxin).",
      "Gọi 115 hoặc đi cấp cứu ngay nếu: đau ngực, khó thở, yếu một bên người, nói ngọng. Ngưng thuốc và gọi bác sĩ ngay nếu: đau bụng, ợ nóng, nôn ra máu hoặc chất giống bã cà phê, đi ngoài ra máu hoặc phân đen như hắc ín.",
      "Vì vậy, nguyên tắc vàng là dùng liều thấp nhất có tác dụng, trong thời gian ngắn nhất cần thiết. NHS (Anh) cũng khuyên: nếu dùng được paracetamol thì nên thử paracetamol trước, vì ibuprofen dễ gây tác dụng phụ hơn.",
    ],
    "cong-dung": [
      "Ibuprofen là thuốc giảm đau, hạ sốt và giảm sưng viêm, hay dùng cho nhức đầu, đau răng, đau bụng kinh, đau cơ, đau khớp và sốt.",
      "Cụ thể, ibuprofen dùng cho:",
      [
        "nhức đầu, đau nửa đầu, đau răng, đau lưng, đau mỏi cơ, đau bụng kinh, đau sau chấn thương, đau người khi cảm cúm;",
        "đau, sưng, cứng khớp do viêm khớp (thoái hoá khớp, viêm khớp dạng thấp), loại này thường theo đơn bác sĩ;",
        "hạ sốt;",
        "ở trẻ em: đau tai, đau họng, đau khi mọc răng, đau sau va chạm, và khi bé sốt làm bé mệt, quấy khóc.",
      ],
      "Ibuprofen thuộc nhóm thuốc chống viêm không steroid (viết tắt NSAID). Khi bị thương hay bị viêm, cơ thể tạo ra một chất “báo động” gây đau, sốt và sưng. Ibuprofen làm cơ thể tạo ít chất này hơn. Đó là điểm khác với paracetamol: paracetamol giảm đau, hạ sốt nhưng gần như không giảm sưng viêm, còn ibuprofen làm được cả ba.",
    ],
    "cach-dung": [
      "Ở nhà thuốc bạn sẽ gặp ibuprofen dạng viên nén, viên nang, viên nang mềm, viên nhai, cốm pha nước, siro (hỗn dịch) cho trẻ, và cả gel, xịt bôi ngoài da. Mỗi loại có hàm lượng khác nhau, nên luôn đọc kỹ hộp thuốc hoặc tờ hướng dẫn. Nếu bác sĩ kê đơn, hãy dùng theo đúng lời bác sĩ.",
      "Người lớn (từ 18 tuổi) tự dùng viên 200 mg:",
      [
        "mỗi lần nuốt nguyên 1 hoặc 2 viên với nước;",
        "uống tối đa 3 lần mỗi ngày nếu vẫn còn đau, lần sau cách lần trước ít nhất 4 tiếng;",
        "trong 24 tiếng không uống quá 6 viên (tức 1.200 mg).",
      ],
      "Nếu dùng viên 400 mg thì mỗi lần 1 viên, tối đa 3 viên trong 24 tiếng, các lần cũng cách nhau ít nhất 4 tiếng. Một số loại viên đặc biệt (viên tan trên lưỡi, viên tác dụng kéo dài) có cách uống khác, hãy làm theo hộp thuốc. Với bệnh viêm khớp, bác sĩ có thể kê liều và số lần khác.",
      "Nên uống trong hoặc ngay sau bữa ăn, hoặc với sữa. Lý do: ibuprofen dễ làm khó chịu dạ dày, có thức ăn lót dạ thì đỡ hơn.",
      "Không tự dùng quá 10 ngày để giảm đau hoặc quá 3 ngày để hạ sốt. Ngưng thuốc và đi khám nếu cơn đau nặng thêm, chỗ đau bị sưng đỏ, hoặc có triệu chứng mới.",
      "Với trẻ em, đừng tự chia “nửa viên người lớn”. Không dùng sản phẩm của người lớn cho trẻ. Liều của trẻ tính theo tuổi, đôi khi theo cân nặng, và mỗi loại siro có nồng độ khác nhau, nên phải đọc đúng bảng liều trên hộp. Lắc chai ít nhất 10 giây trước mỗi lần dùng để thuốc trộn đều, và đong bằng xi lanh hoặc cốc có vạch đi kèm hộp, không dùng muỗng ăn cơm. Thường cho trẻ uống cách nhau 6 đến 8 tiếng.",
      "Một số điều cần nhớ khi cho trẻ dùng:",
      [
        "trẻ dưới 3 tháng tuổi, hoặc từ 3 đến 6 tháng mà nặng dưới 5 kg: không tự cho uống, hỏi bác sĩ;",
        "trẻ 3 đến 6 tháng: không cho uống quá 24 tiếng khi chưa hỏi bác sĩ hoặc dược sĩ;",
        "trẻ từ 6 tháng trở lên: không cho uống quá 3 ngày khi chưa hỏi bác sĩ hoặc dược sĩ;",
        "nếu bé bị nôn, tiêu chảy hoặc không chịu uống nước, hãy hỏi bác sĩ hoặc dược sĩ trước khi cho uống, vì bé đang có nguy cơ mất nước;",
        "nếu bé đau họng nặng, đau họng không hết, hoặc đau họng kèm sốt, nhức đầu, buồn nôn, nôn: đừng cho uống ibuprofen mà gọi bác sĩ ngay, vì đó có thể là bệnh nặng hơn;",
        "đưa bé đi khám nếu sau 24 tiếng đầu dùng thuốc mà bé không đỡ, hoặc đau, sốt nặng hơn.",
      ],
      "Nhiều thuốc cảm cúm, thuốc giảm đau phối hợp cũng có ibuprofen. Trước khi uống thêm thuốc nào, hãy lật vỏ hộp xem thành phần, để khỏi vô tình uống hai lần ibuprofen. Thuốc ho, cảm phối hợp không dùng cho trẻ dưới 4 tuổi.",
    ],
    "cong-dung-khac": [
      "Đôi khi bác sĩ dùng ibuprofen cho một số bệnh viêm khớp khác, như viêm cột sống dính khớp, viêm khớp do gút, viêm khớp vảy nến. Nếu được kê đơn mà chưa rõ lý do, cứ hỏi lại bác sĩ hoặc dược sĩ.",
    ],
    "than-trong": [
      "Trước khi dùng, hãy nói với bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng bị dị ứng với ibuprofen, aspirin hoặc thuốc cùng nhóm NSAID như naproxen, ketoprofen;",
        "đang dùng thuốc khác, nhất là thuốc chống đông (như warfarin), aspirin, corticoid, thuốc chống trầm cảm, thuốc hạ huyết áp, hoặc kháng sinh ciprofloxacin;",
        "có bệnh tim, suy tim, từng bị đột quỵ, huyết áp cao, bệnh gan hoặc bệnh thận;",
        "đang bị hoặc từng bị loét dạ dày, chảy máu đường tiêu hoá, hoặc rối loạn đông máu;",
        "bị hen suyễn, nhất là nếu hay nghẹt mũi, sổ mũi hoặc có polyp mũi; hoặc bị dị ứng như viêm mũi dị ứng;",
        "bị phù tay, chân, mắt cá; hoặc bị lupus (bệnh mà cơ thể tự tấn công da, khớp, máu, thận);",
        "đang bị thuỷ đậu (trẻ em cũng vậy, kể cả viêm phổi);",
        "từ 75 tuổi trở lên: hãy hỏi bác sĩ về lợi và hại trước khi dùng;",
        "sắp phẫu thuật, kể cả nhổ răng hay làm răng;",
        "bị bệnh phenylceton niệu (PKU): một số loại ibuprofen có chất làm ngọt aspartam, không hợp với bệnh này;",
        "đang mang thai, định có thai hoặc đang cho con bú (xem đoạn dưới).",
      ],
      "Không dùng chung ibuprofen với một thuốc NSAID khác như aspirin, naproxen, diclofenac. Các thuốc này cùng nhóm, cùng gây hại cho dạ dày, nên uống chung thì nguy cơ loét và chảy máu dạ dày tăng lên.",
      "Về mang thai: NHS (Anh) khuyên tránh dùng ibuprofen suốt thai kỳ, trừ khi bác sĩ hoặc dược sĩ bảo dùng; paracetamol thường là lựa chọn tốt hơn. MedlinePlus (Mỹ) nói rõ: không dùng ibuprofen từ khoảng tuần thai thứ 20 trở đi (trừ khi bác sĩ chỉ định), vì thuốc có thể hại thai nhi và gây khó khăn khi sinh. Nếu đang dùng ibuprofen mà phát hiện có thai, hãy báo bác sĩ.",
      "Về cho con bú: hãy hỏi dược sĩ hoặc bác sĩ trước. Paracetamol thường là lựa chọn tốt nhất, nhưng ibuprofen cũng thường dùng được khi cần.",
    ],
    "an-uong": [
      "Bạn ăn uống bình thường. Nên uống thuốc trong hoặc sau bữa ăn, hoặc với sữa, để đỡ khó chịu dạ dày.",
      "Về rượu bia: tránh uống nhiều trong thời gian dùng ibuprofen. Rượu bia cộng với ibuprofen làm tăng nguy cơ tác dụng phụ, nhất là loét và chảy máu dạ dày.",
    ],
    "quen-lieu": [
      "Ibuprofen thường chỉ dùng khi cần, nên ít khi có chuyện “quên liều”. Nếu bạn uống theo giờ (ví dụ theo đơn trị viêm khớp) và lỡ quên, hãy uống khi nhớ ra. Nếu đã gần tới giờ liều kế tiếp thì bỏ qua liều đã quên. Đừng bao giờ uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ hay gặp: khó tiêu, đau bụng, ợ hơi, đầy hơi, buồn nôn hoặc nôn, nhức đầu, chóng mặt, tiêu chảy hoặc táo bón, nổi mẩn, bồn chồn, ù tai. Nếu các triệu chứng này nặng hoặc không hết, hãy nói với bác sĩ hoặc dược sĩ. Gel và xịt bôi ngoài da ít gây tác dụng phụ hơn dạng uống.",
      "Ngoài các dấu hiệu trong phần Cảnh báo, hãy ngưng thuốc và gọi bác sĩ ngay nếu thấy:",
      [
        "nổi mẩn, mề đay, ngứa, sốt, da phồng rộp hoặc bong tróc;",
        "sưng mắt, mặt, họng, tay; khó thở, khó nuốt, khàn tiếng;",
        "tăng cân nhanh không rõ lý do, phù bụng, bàn chân, mắt cá hoặc cẳng chân, hụt hơi;",
        "nước tiểu đục, đổi màu hoặc có máu, tiểu khó hoặc tiểu đau, đau lưng: có thể là dấu hiệu thận bị ảnh hưởng;",
        "vàng da, vàng mắt, đau bụng trên bên phải, buồn nôn, chán ăn, mệt lả, triệu chứng giống cúm: có thể là dấu hiệu gan bị ảnh hưởng;",
        "da xanh xao, tim đập nhanh;",
        "nhìn mờ, nhìn màu sắc khác đi;",
        "nhức đầu kèm cứng cổ và sốt.",
      ],
      "Ibuprofen thường không ảnh hưởng đến việc lái xe. Nếu thấy chóng mặt, hãy đợi hết rồi mới lái xe hoặc vận hành máy móc.",
    ],
    "bao-quan": [
      "Cất thuốc trong vỏ hộp gốc, đậy kín, ở nhiệt độ phòng, tránh nóng và ẩm, xa tầm tay và tầm mắt trẻ em. Đừng để trong phòng tắm vì hơi nóng ẩm làm thuốc nhanh hỏng.",
      "Nhiều chai, lọ thuốc không có nắp khoá an toàn cho trẻ em. Hãy luôn vặn chặt nắp và cất ở chỗ cao, khuất, để bé không tự mở ra uống.",
      "Thuốc thừa hoặc hết hạn thì đừng đổ xuống bồn cầu hay bồn rửa: thuốc sẽ theo nước thải ra môi trường. Cũng đừng vứt nguyên vỉ vào thùng rác, vì trẻ con, chó mèo hoặc người lục rác có thể nhặt được. Cách an toàn là:",
      [
        "nếu nhà thuốc hoặc trạm y tế gần nhà có nhận thuốc cũ thì mang đến đó;",
        "nếu không, gỡ thuốc ra khỏi vỉ, trộn với thứ không ai muốn đụng tới như bã cà phê, đất hoặc cát vệ sinh cho mèo;",
        "cho hỗn hợp vào túi zip hoặc hộp có nắp, đóng kín rồi bỏ vào thùng rác;",
        "gạch hoặc xé phần thông tin cá nhân trên vỏ hộp trước khi vứt.",
      ],
    ],
    "qua-lieu": [
      "Lỡ uống thêm một liều ibuprofen thường không gây hại, nhưng uống quá nhiều đôi khi có thể nguy hiểm. Nếu bạn hoặc người nhà (nhất là trẻ nhỏ) đã uống nhiều hơn liều ghi trên hộp, hoặc lỡ nuốt phải gel, xịt ibuprofen và thấy mệt, hãy gọi 115 hoặc đến bệnh viện để được kiểm tra. Nếu người đó ngất, co giật, khó thở hoặc không gọi dậy được thì gọi 115 ngay. Nhớ mang theo vỏ hộp, phần thuốc còn lại và các thuốc khác đang dùng.",
      "Triệu chứng quá liều có thể gặp: mệt lả, buồn ngủ, đau bụng, buồn nôn, nôn, thở chậm hoặc khó thở, chóng mặt, mắt giật qua lại không tự kiểm soát được, môi và vùng quanh miệng, mũi tím tái.",
    ],
    "thong-tin-khac": [
      "Nếu bạn dùng ibuprofen theo đơn trong thời gian dài, hãy tái khám và làm xét nghiệm đúng hẹn để bác sĩ theo dõi cơ thể bạn phản ứng với thuốc thế nào và chọn liều ít rủi ro nhất.",
      "Không đưa thuốc kê đơn của mình cho người khác dùng.",
      "Nên giữ một danh sách các thuốc mình đang dùng, kể cả thuốc mua không cần đơn, vitamin và thực phẩm chức năng, rồi mang theo mỗi lần đi khám.",
    ],
    "hoi-nhanh": [
      "Uống ibuprofen lúc đói được không? Nên tránh. Ibuprofen dễ làm khó chịu dạ dày, nên uống trong hoặc ngay sau bữa ăn, hoặc với sữa thì dạ dày đỡ bị kích ứng hơn.",
      "Có thể uống chung với paracetamol không? Người lớn có thể uống cùng lúc khi cần, nhưng nên thử từng thuốc riêng trước xem có đỡ không. Với trẻ em, không cho uống hai thuốc cùng lúc; chỉ dùng xen kẽ khi bác sĩ hoặc điều dưỡng hướng dẫn, và nên ghi lại giờ uống từng thuốc để khỏi nhầm. Lưu ý: MedlinePlus (Mỹ) dặn chặt hơn, không tự dùng ibuprofen chung với thuốc giảm đau khác trừ khi bác sĩ bảo, nên nếu bạn có bệnh nền hay đang dùng nhiều thuốc, hãy hỏi dược sĩ trước.",
      "Ibuprofen có mạnh hơn paracetamol không, nên dùng thuốc nào trước? Ibuprofen giảm được cả sưng viêm, nhưng cũng dễ gây tác dụng phụ hơn. Vì vậy NHS (Anh) khuyên nếu dùng được paracetamol thì thử paracetamol trước.",
      "Bé đang bị thuỷ đậu có cho uống ibuprofen được không? NHS (Anh) ghi rằng ibuprofen có thể không phù hợp với trẻ đang bị nhiễm trùng như thuỷ đậu hoặc viêm phổi. Hãy hỏi bác sĩ hoặc dược sĩ trước khi cho bé uống.",
    ],
    "biet-duoc": [
      ["Brufen®", "Gofen®", "Nurofen®", "Havafen®"],
    ],
  },

  lisinopril: {
    reviewed: "2026-12-07",
    sources: [
      { title: "Lisinopril", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a692051.html" },
      { title: "Lisinopril", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/lisinopril/" },
      { title: "Zestril (lisinopril) – nhãn thuốc", publisher: "DailyMed, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=838c2d78-d2d8-4981-9ec9-e50ef9e1a5d8" },
      { title: "Where and How to Dispose of Unused Medicines", publisher: "FDA (Hoa Kỳ)", url: "https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines" },
    ],
    "canh-bao": [
      "Không dùng lisinopril khi đang mang thai. Đây là cảnh báo đóng khung (mức cảnh báo cao nhất) của FDA (Mỹ): thuốc có thể làm hại, thậm chí làm chết thai nhi. Theo nhãn thuốc FDA, dùng trong 3 tháng giữa và 3 tháng cuối thai kỳ làm thận của thai nhi hoạt động kém đi và tăng nguy cơ bệnh tật, tử vong cho thai nhi và trẻ sơ sinh. NHS (Anh) cho biết thuốc có thể ảnh hưởng đến sự phát triển thận, sọ, phổi và khớp của bé, làm giảm nước ối (lớp nước bảo vệ bé trong bụng mẹ) và tăng nguy cơ thai chết lưu.",
      "Nếu bạn là phụ nữ còn có thể mang thai: hãy báo bác sĩ ngay khi biết hoặc nghi mình có thai. Bác sĩ sẽ cho ngưng lisinopril càng sớm càng tốt và đổi sang thuốc huyết áp khác an toàn hơn cho thai kỳ. Cần đổi thuốc chứ không bỏ hẳn, vì huyết áp cao khi mang thai cũng nguy hiểm cho cả mẹ và con.",
    ],
    "cong-dung": [
      "Lisinopril là thuốc kê đơn dùng để hạ huyết áp cao, phối hợp với thuốc khác để điều trị suy tim, và giúp tăng khả năng sống sót sau nhồi máu cơ tim.",
      "Ở Anh (NHS), thuốc còn được dùng cho bệnh thận do đái tháo đường.",
      "Thuốc thuộc nhóm “ức chế men chuyển” (viết tắt ACE). Cơ thể có một số chất làm mạch máu co lại; lisinopril làm giảm các chất này nên mạch máu giãn ra. Giống như ống nước đang bị bóp chặt được thả lỏng: máu chảy qua dễ hơn, huyết áp hạ xuống và tim bơm máu đỡ vất vả hơn.",
      "Vì sao phải hạ huyết áp? Huyết áp cao để lâu không chữa sẽ âm thầm làm hỏng não, tim, mạch máu, thận và mắt, có thể dẫn đến nhồi máu cơ tim, suy tim, đột quỵ, suy thận hoặc giảm thị lực.",
    ],
    "cach-dung": [
      "Lisinopril có dạng viên nén và dạng dung dịch uống. Thường uống một lần mỗi ngày, vào khoảng cùng một giờ để dễ nhớ. Viên nén thì nuốt nguyên viên với một ly nước. Uống lúc đói hay lúc no đều được, vì thức ăn không làm thay đổi lượng thuốc cơ thể hấp thu.",
      "Liều uống bao nhiêu là theo đơn của bác sĩ. Mỗi người một liều khác nhau vì bác sĩ thường cho bắt đầu ở liều thấp rồi tăng dần trong vài ngày hoặc vài tuần, vừa để tìm liều đủ hạ huyết áp, vừa để giảm khả năng bị tác dụng phụ. Vì vậy đừng uống theo liều của người quen.",
      "Nếu dùng dạng dung dịch: đong bằng xi lanh chia vạch dành cho thuốc uống, đừng dùng muỗng ăn cơm hay muỗng cà phê vì muỗng nhà mình to nhỏ khác nhau, dễ uống thiếu hoặc thừa.",
      "Hãy tiếp tục uống kể cả khi thấy khỏe. Thuốc chỉ kiểm soát bệnh chứ không chữa khỏi, nên thấy khỏe không có nghĩa là có thể ngưng. Muốn ngưng thì phải hỏi bác sĩ.",
      "Lisinopril dùng để trị huyết áp cao cho người lớn và trẻ từ 6 tuổi trở lên khi bác sĩ kê đơn.",
    ],
    "cong-dung-khac": [
      "Đôi khi bác sĩ dùng lisinopril cho những mục đích khác ngoài các trường hợp kể trên. Nếu được kê đơn mà chưa rõ lý do, cứ hỏi lại bác sĩ hoặc dược sĩ.",
    ],
    "than-trong": [
      "Trước khi dùng, hãy nói với bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng bị dị ứng với lisinopril hoặc một thuốc cùng nhóm “-pril” như enalapril, captopril, perindopril, ramipril;",
        "từng bị phù mạch: sưng mặt, môi, lưỡi, họng, mắt hoặc tay chân, gây khó nuốt, khó thở. Nếu vậy, bác sĩ thường sẽ không cho dùng lisinopril;",
        "đang dùng hoặc mới ngưng sacubitril/valsartan (Entresto®) trong vòng 36 giờ: thường không được dùng chung với lisinopril;",
        "bị đái tháo đường và đang dùng aliskiren: thường không được dùng chung với lisinopril;",
        "đang dùng thuốc khác, nhất là thuốc lợi tiểu, các thuốc huyết áp hoặc tim mạch khác, lithi, heparin, viên bổ sung kali, và thuốc giảm đau chống viêm như aspirin, ibuprofen, naproxen (kể cả loại mua không cần đơn);",
        "có bệnh tim, bệnh thận, bệnh gan hoặc đái tháo đường;",
        "đang được điều trị giải mẫn cảm (tiêm để giảm dị ứng);",
        "đang mang thai hoặc cho con bú (xem phần Cảnh báo và đoạn dưới).",
      ],
      "Về cho con bú: NHS cho biết vẫn có thể dùng lisinopril khi cho con bú nhưng nên hỏi bác sĩ trước, vì thuốc có thể vào sữa với lượng nhỏ; bác sĩ có thể đổi sang enalapril (thuốc cùng nhóm). Nhãn thuốc của FDA thì khuyên không cho con bú trong thời gian dùng thuốc, vì chưa có dữ liệu ở người. Hai nguồn khác nhau, nên hãy bàn với bác sĩ.",
      "Nếu sắp phẫu thuật, kể cả nhổ răng hay làm răng, hãy báo bác sĩ hoặc nha sĩ rằng bạn đang dùng lisinopril.",
      "Chóng mặt khi đứng dậy: lisinopril hay làm chóng mặt, nhất là khi đứng dậy nhanh. Cần để ý nhất trong vài ngày đầu dùng thuốc. Khi bị nôn, tiêu chảy, đổ nhiều mồ hôi hoặc uống không đủ nước, cơ thể mất nước nên huyết áp càng dễ tụt, gây choáng váng hay ngất. Nếu bạn thấy choáng váng, hãy báo bác sĩ. Nếu bị ngất, hãy ngưng thuốc và gọi bác sĩ trước khi uống tiếp. Trong lúc còn chóng mặt, đừng lái xe, đi xe đạp hay vận hành máy móc.",
    ],
    "an-uong": [
      "Bạn ăn uống bình thường. Nếu bác sĩ dặn ăn nhạt (ít muối), hãy làm đúng.",
      "Không tự dùng muối ăn kiêng có kali (muối thay thế muối thường) hoặc viên bổ sung kali khi chưa hỏi bác sĩ, vì lisinopril có thể làm kali trong máu tăng cao.",
      "Về rượu bia: tốt nhất là tránh, vì rượu bia cộng với lisinopril làm tăng nguy cơ tụt huyết áp.",
      "Ngoài thuốc, những thói quen sau cũng giúp kiểm soát huyết áp: ăn ít mỡ và ít muối, giữ cân nặng hợp lý, vận động ít nhất 30 phút vào hầu hết các ngày trong tuần, không hút thuốc lá và hạn chế rượu bia.",
    ],
    "quen-lieu": [
      "Uống liều đã quên ngay khi nhớ ra. Nếu đã gần tới giờ uống liều kế tiếp thì bỏ qua liều quên, uống liều sau đúng giờ như thường. Không bao giờ uống gấp đôi để bù, vì uống dư một liều lisinopril có thể nguy hiểm.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ thường gặp:",
      [
        "ho khan kéo dài không dứt;",
        "chóng mặt, nhất là khi đứng dậy nhanh;",
        "nhức đầu, mệt mỏi, yếu người;",
        "buồn nôn, nôn, tiêu chảy;",
        "hắt hơi, sổ mũi;",
        "giảm khả năng tình dục;",
        "nổi mẩn.",
      ],
      "Thuốc cũng có thể ảnh hưởng đến thận, nên bạn sẽ được xét nghiệm máu để kiểm tra. Nếu các tác dụng phụ trên nặng, kéo dài hoặc làm bạn khó chịu, hãy nói với bác sĩ hoặc dược sĩ, nhưng đừng tự ngưng thuốc.",
      "Hãy gọi bác sĩ ngay hoặc đi cấp cứu nếu thấy:",
      [
        "sưng mặt, môi, lưỡi, họng, mắt, tay hoặc chân; khàn giọng; khó thở, khó nuốt. Đây là phù mạch, có thể xảy ra bất cứ lúc nào trong thời gian dùng thuốc, kể cả khi đã uống lâu. Ngưng thuốc cho tới khi bác sĩ khám;",
        "nổi mẩn ngứa kèm sưng họng, khó thở (dị ứng nặng);",
        "choáng váng nhiều, ngất xỉu, đau ngực;",
        "sốt, đau họng, ớn lạnh hoặc dấu hiệu nhiễm trùng khác;",
        "vàng da, vàng mắt;",
        "tiểu ít hơn bình thường, tiểu ra máu, đau vùng thắt lưng (có thể là dấu hiệu suy thận).",
      ],
    ],
    "bao-quan": [
      "Cất thuốc trong vỏ hộp gốc, đậy kín, ở nhiệt độ phòng, tránh nóng và ẩm, xa tầm tay và tầm mắt trẻ em, vì nhiều lọ thuốc không có nắp khoá an toàn. Đừng để trong phòng tắm vì hơi nóng ẩm làm thuốc nhanh hỏng.",
      "Thuốc thừa hoặc hết hạn thì đừng đổ xuống bồn cầu hay bồn rửa: thuốc sẽ theo nước thải ra môi trường. Cũng đừng vứt nguyên vỉ vào thùng rác, vì trẻ con, chó mèo hoặc người lục rác có thể nhặt được. Cách an toàn là:",
      [
        "nếu nhà thuốc hoặc trạm y tế gần nhà có nhận thuốc cũ thì mang đến đó;",
        "nếu không, gỡ thuốc ra khỏi vỉ, trộn với thứ không ai muốn đụng tới như bã cà phê, đất hoặc cát vệ sinh cho mèo;",
        "cho hỗn hợp vào túi zip hoặc hộp có nắp, đóng kín rồi bỏ vào thùng rác;",
        "gạch hoặc xé phần thông tin cá nhân trên vỏ hộp trước khi vứt.",
      ],
    ],
    "qua-lieu": [
      "Lisinopril làm hạ huyết áp. Uống quá nhiều thì huyết áp có thể tụt mạnh, gây choáng váng, ngất. Ngay cả uống dư một liều cũng có thể nguy hiểm.",
      "Vì vậy, nếu bạn hoặc người nhà đã uống nhiều hơn liều bác sĩ kê, hãy gọi 115 hoặc đến bệnh viện ngay. Đừng tự lái xe đi; nhờ người khác chở hoặc gọi xe cấp cứu. Nhớ mang theo vỏ hộp hoặc tờ hướng dẫn, phần thuốc còn lại và các thuốc khác đang dùng.",
      "Triệu chứng có thể gặp: choáng váng, ngất xỉu.",
    ],
    "thong-tin-khac": [
      "Hãy đi tái khám và làm xét nghiệm đúng hẹn. Bác sĩ cần đo huyết áp đều đặn để biết thuốc có hợp không, và có thể cho xét nghiệm máu để kiểm tra thận và lượng kali trong máu.",
      "Đừng đưa thuốc của mình cho người khác uống, kể cả khi họ cũng bị huyết áp cao.",
      "Nên giữ một danh sách các thuốc mình đang dùng, kể cả thuốc mua không cần đơn, vitamin và thực phẩm chức năng, rồi mang theo mỗi lần đi khám hoặc nhập viện.",
    ],
    "hoi-nhanh": [
      "Uống lisinopril bị ho khan, có phải do thuốc không? Có thể. Ho khan kéo dài là tác dụng phụ thường gặp của lisinopril. Đừng tự ngưng thuốc; nếu ho làm bạn khó chịu, hãy báo bác sĩ hoặc dược sĩ để được tư vấn cách xử lý.",
      "Huyết áp ổn rồi, ngưng thuốc được không? Không nên tự ngưng. Huyết áp ổn là nhờ thuốc đang làm việc; thuốc chỉ kiểm soát chứ không chữa khỏi bệnh. Nếu muốn giảm hay ngưng, hãy hỏi bác sĩ.",
      "Bị nhức đầu, đau lưng thì uống ibuprofen được không? Đừng tự uống. Aspirin và các thuốc giảm đau chống viêm như ibuprofen, naproxen có thể tương tác với lisinopril. Hãy hỏi bác sĩ hoặc dược sĩ trước khi bắt đầu dùng.",
      "Uống thuốc rồi có nhậu được không? Tốt nhất là không. Rượu bia cộng với lisinopril làm huyết áp dễ tụt, gây choáng váng.",
    ],
    "biet-duoc": [
      ["Zestril®", "Lisinopril Stada®"],
    ],
  },

  azithromycin: {
    reviewed: "2026-12-07",
    sources: [
      { title: "Azithromycin", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a697037.html" },
      { title: "Azithromycin", publisher: "NHS (Vương quốc Anh)", url: "https://www.nhs.uk/medicines/azithromycin/" },
      { title: "Where and How to Dispose of Unused Medicines", publisher: "FDA (Hoa Kỳ)", url: "https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines" },
    ],
    "canh-bao": [
      "Azithromycin là kháng sinh, chỉ diệt được vi khuẩn. Thuốc không có tác dụng với cảm lạnh, cúm hay các bệnh khác do virus gây ra. Uống kháng sinh khi không cần không giúp bạn khỏi nhanh hơn, mà còn làm tăng nguy cơ sau này bạn mắc một bệnh nhiễm khuẩn mà kháng sinh không còn chữa được.",
      "Azithromycin có thể ảnh hưởng đến nhịp tim. Điều này đặc biệt cần lưu ý ở người có bệnh “QT kéo dài”, một rối loạn nhịp tim hiếm gặp có thể gây tim đập bất thường, ngất, thậm chí đột tử. Vì vậy, trước khi uống, hãy báo bác sĩ nếu bạn hoặc người trong gia đình có bệnh này, nếu bạn có bệnh tim, tim đập nhanh, chậm hay không đều, kali hoặc magie trong máu thấp, hoặc đang dùng thuốc khác cũng ảnh hưởng đến nhịp tim (xem phần “Cần lưu ý gì trước khi dùng?”).",
    ],
    "cong-dung": [
      "Azithromycin là kháng sinh nhóm macrolid, dùng để chữa các bệnh do vi khuẩn như viêm phổi và nhiễm khuẩn ngực, viêm xoang và nhiễm khuẩn tai mũi họng, nhiễm khuẩn da, bệnh Lyme và một số bệnh lây qua đường tình dục.",
      "Thuốc diệt vi khuẩn gây bệnh. Azithromycin diệt những loại vi khuẩn khá giống với nhóm penicillin (như amoxicillin), nên người dị ứng penicillin có thể được bác sĩ kê azithromycin thay thế.",
      "Bác sĩ cũng có thể kê azithromycin dùng lâu dài để phòng nhiễm khuẩn ngực ở người hay bị đi bị lại, hoặc để chữa và phòng nhiễm MAC, một loại nhiễm khuẩn ở phổi hay gặp ở người có hệ miễn dịch bị suy yếu.",
    ],
    "cach-dung": [
      "Azithromycin có dạng viên nén, viên nang và dạng nước (hỗn dịch) cho trẻ hoặc người khó nuốt viên. Thuốc thường chỉ uống 1 lần mỗi ngày, nên cố uống vào cùng một giờ mỗi ngày để khỏi quên.",
      "Theo NHS, người lớn thường uống 500 mg mỗi ngày, trong 3 đến 10 ngày tuỳ bệnh. Có bệnh chỉ cần uống một liều lớn duy nhất (1 g hoặc 2 g). Trẻ em và người có bệnh gan, bệnh thận có thể cần liều thấp hơn. Khi dùng để phòng bệnh lâu dài, thuốc có thể chỉ uống vài lần mỗi tuần. Vì liều và số ngày khác nhau nhiều như vậy, hãy uống đúng theo đơn của bác sĩ.",
      "Uống lúc no hay lúc đói? Hai nguồn hướng dẫn khác nhau. MedlinePlus (Mỹ) cho biết uống lúc no hay đói đều được. NHS (Anh) dặn uống viên nén, viên nang ít nhất 1 tiếng trước bữa ăn hoặc 2 tiếng sau bữa ăn, còn dạng nước thì lúc nào cũng được. Hãy làm theo tờ hướng dẫn trong hộp thuốc của bạn, hoặc hỏi dược sĩ.",
      [
        "Viên nén, viên nang thì nuốt nguyên viên với nước, không nhai.",
        "Dạng nước thì lắc kỹ chai trước mỗi lần uống để thuốc trộn đều. Đong bằng xi lanh, muỗng hoặc cốc có vạch chia đi kèm, đừng dùng muỗng ăn cơm hay muỗng cà phê vì sẽ đong sai liều. Uống xong thì tráng dụng cụ đong bằng nước. Thuốc nước hơi đắng, có thể cho bé uống chút nước trái cây sau đó.",
        "Nếu đang dùng thuốc chữa đau dạ dày, ợ chua loại kháng axit (thuốc có nhôm hoặc magie), hãy uống azithromycin ít nhất 1 tiếng trước hoặc 2 tiếng sau thuốc này, vì thuốc kháng axit làm cơ thể hấp thu ít azithromycin hơn.",
      ],
      "Nếu bị nôn trong vòng 1 tiếng sau khi uống, hãy gọi bác sĩ ngay. Đừng tự uống thêm liều khác khi bác sĩ chưa bảo.",
      "Thường bạn sẽ thấy đỡ hơn sau vài ngày. Nếu uống 3 ngày mà chưa đỡ, hoặc thấy nặng hơn bất cứ lúc nào, hãy báo bác sĩ.",
      "Quan trọng nhất: uống cho hết liệu trình bác sĩ kê, kể cả khi đã thấy khỏe. Hết sốt, hết ho chỉ có nghĩa là vi khuẩn đã bớt, chưa chắc đã bị diệt hết, giống như đống lửa hết khói chưa chắc than bên dưới đã tắt. Nếu ngưng sớm hoặc bỏ liều, số vi khuẩn còn sót lại có thể làm bệnh quay lại, và vi khuẩn có thể trở nên kháng thuốc. Chỉ ngưng thuốc giữa chừng khi gặp tác dụng phụ nặng (xem phần tác dụng phụ), và khi đó phải báo bác sĩ.",
      "Nếu đang uống để phòng nhiễm khuẩn ngực, có thể bạn không thấy triệu chứng gì, nhưng vẫn cần uống đều theo đơn.",
    ],
    "cong-dung-khac": [
      "Đôi khi azithromycin còn được dùng để chữa nhiễm H. pylori (vi khuẩn gây loét dạ dày), tiêu chảy khi đi du lịch và các nhiễm khuẩn đường tiêu hoá khác, bệnh Legionnaires (một loại viêm phổi), ho gà, bệnh Lyme và bệnh babesia (do ve truyền). Thuốc cũng được dùng để phòng nhiễm khuẩn ở tim cho người sắp làm thủ thuật nha khoa hoặc thủ thuật khác, và phòng bệnh lây qua đường tình dục cho nạn nhân bị xâm hại tình dục. Nếu được kê đơn mà chưa rõ lý do, hãy hỏi lại bác sĩ hoặc dược sĩ.",
    ],
    "than-trong": [
      "Trước khi dùng, hãy nói với bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng bị dị ứng với azithromycin hoặc bất kỳ thuốc, thức ăn hay chất nào khác (kể rõ lúc đó bị triệu chứng gì);",
        "từng bị vàng da, vàng mắt hoặc bệnh gan khi uống azithromycin trước đây: thường bác sĩ sẽ không cho bạn dùng lại thuốc này;",
        "có bệnh gan, bệnh thận, suy tim hoặc bệnh tim khác, nhịp tim nhanh, chậm hay không đều, bệnh QT kéo dài (bản thân hoặc người trong gia đình), kali hoặc magie trong máu thấp;",
        "bị nhiễm khuẩn máu, bệnh xơ nang, hoặc bệnh nhược cơ (azithromycin có thể làm bệnh nhược cơ nặng hơn);",
        "từng bị tiêu chảy khi uống kháng sinh trước đây;",
        "bị đái tháo đường: dạng nước của azithromycin có chứa đường;",
        "đang mang thai, định có thai hoặc đang cho con bú (xem đoạn dưới).",
      ],
      "Hãy kể cho bác sĩ mọi thuốc bạn đang dùng, kể cả thuốc không cần đơn, vitamin, thực phẩm chức năng và thuốc nam, thuốc bắc. Đặc biệt cần nói nếu bạn dùng:",
      [
        "thuốc kháng axit chữa đau dạ dày, ợ chua;",
        "thuốc chống đông máu như warfarin, dabigatran, edoxaban;",
        "digoxin (thuốc tim), colchicin (thuốc chữa gút), ciclosporin hoặc tacrolimus (thuốc ức chế miễn dịch), ergotamin hoặc dihydroergotamin (thuốc chữa đau nửa đầu), hydroxychloroquin hoặc chloroquin, rifabutin, thuốc hạ mỡ máu nhóm statin như simvastatin, atorvastatin;",
        "các thuốc cũng ảnh hưởng đến nhịp tim, như thuốc chữa loạn nhịp tim (amiodaron, sotalol), thuốc chống trầm cảm citalopram, thuốc chống loạn thần, thuốc chống nôn domperidon, kháng sinh moxifloxacin. Vì azithromycin cũng ảnh hưởng đến nhịp tim, tốt nhất không nên dùng chung với các thuốc này.",
      ],
      "Về mang thai và cho con bú: theo NHS (Anh), có thể dùng azithromycin khi mang thai nếu bạn bị nhiễm khuẩn cần chữa, nhưng tuỳ loại bệnh mà có thể có kháng sinh khác hợp hơn, nên bác sĩ chỉ kê khi lợi ích lớn hơn nguy cơ. Khi cho con bú, thuốc vào sữa rất ít và ít khi gây hại cho bé khỏe mạnh, nhưng vẫn nên hỏi bác sĩ hoặc dược sĩ trước. Nếu thấy bé bú kém, chậm lên cân, nôn, tiêu chảy, nổi ban, có đốm trắng trong miệng (nấm miệng), ngủ li bì hay quấy khác thường, hãy đưa bé đi khám. Nếu có thai trong lúc đang uống thuốc, hãy báo bác sĩ.",
      "Về thuốc tránh thai: theo NHS, azithromycin không làm mất tác dụng của thuốc tránh thai. Nhưng nếu thuốc làm bạn nôn, tiêu chảy nặng, hoặc tiêu chảy kéo dài hơn 24 tiếng, viên tránh thai có thể không còn bảo vệ bạn. Khi đó hãy đọc hướng dẫn trên vỉ thuốc tránh thai hoặc hỏi dược sĩ.",
      "Azithromycin có thể làm bạn chóng mặt. Nếu bị chóng mặt hay mệt, đừng lái xe, đi xe đạp hay dùng máy móc cho tới khi thấy ổn.",
    ],
    "an-uong": [
      "Bạn ăn uống bình thường, không cần kiêng món gì. Chỉ cần chú ý giờ uống so với bữa ăn như đã nói ở phần cách dùng.",
      "Về rượu bia: theo NHS, vẫn có thể uống. Nhưng nếu thuốc làm bạn chóng mặt thì đừng uống rượu bia, vì sẽ thấy tệ hơn.",
    ],
    "quen-lieu": [
      "Quên liều thì uống ngay khi nhớ ra. Nhưng nếu đã gần tới giờ uống liều kế tiếp, hãy bỏ qua liều đã quên và uống liều sau như bình thường. Đừng bao giờ uống 2 liều một lúc để bù. Nếu hay quên, bạn có thể đặt báo thức trên điện thoại.",
    ],
    "tac-dung-phu": [
      "Hay gặp nhất là:",
      [
        "buồn nôn, nôn: ăn món đơn giản, tránh đồ nhiều dầu mỡ hay cay; nếu nôn thì uống từng ngụm nước nhỏ để khỏi mất nước;",
        "tiêu chảy: uống nhiều nước để khỏi mất nước (dấu hiệu mất nước là đi tiểu ít, nước tiểu sẫm màu và nặng mùi); đừng tự mua thuốc cầm tiêu chảy mà chưa hỏi dược sĩ hoặc bác sĩ;",
        "đau bụng, chán ăn;",
        "nhức đầu: nghỉ ngơi, uống nhiều nước;",
        "chóng mặt, mệt;",
        "thay đổi vị giác.",
      ],
      "Hãy báo bác sĩ nếu các triệu chứng này nặng hoặc không hết. Một số người bị nấm (đỏ, ngứa trong miệng hoặc ngứa vùng kín) sau đợt kháng sinh, vì kháng sinh diệt luôn những vi khuẩn có lợi vốn giúp ngăn nấm. Nếu bị vậy, hãy hỏi dược sĩ hoặc bác sĩ.",
      "Ngưng thuốc và đi khám ngay nếu bạn thấy:",
      [
        "tim đập nhanh, đập mạnh hoặc không đều; đau ngực thì gọi 115 ngay;",
        "nổi ban có hoặc không kèm sốt, da phồng rộp hoặc bong tróc, mụn mủ kèm da đỏ, sưng;",
        "tiêu chảy nặng, phân toàn nước, có máu hoặc nhầy, có thể kèm sốt và đau quặn bụng; điều này có thể xảy ra cả 2 tháng sau khi đã uống xong thuốc;",
        "vàng da, vàng mắt, phân bạc màu, nước tiểu sẫm, đau bụng trên bên phải, chán ăn, mệt lả, chảy máu hoặc bầm tím bất thường;",
        "ù tai, nghe kém tạm thời, hoặc chóng mặt quay cuồng, đứng không vững;",
        "đau dữ dội ở bụng hoặc lưng (có thể là viêm tuỵ);",
        "đi tiểu nhiều hơn hoặc ít hơn bình thường, hoặc nước tiểu có máu;",
        "yếu cơ bất thường, khó điều khiển cơ; mắt đỏ và sưng;",
        "ở trẻ dưới 6 tuần tuổi: nôn hoặc quấy khóc khi bú.",
      ],
      "Gọi 115 ngay nếu có dấu hiệu sốc phản vệ (dị ứng nặng): môi, miệng, lưỡi hoặc họng sưng lên đột ngột; thở rất nhanh, khò khè hoặc khó thở; cổ họng thắt lại, khó nuốt; khàn tiếng; da, môi tái xanh; lú lẫn, chóng mặt đột ngột hoặc ngất. Đây là dấu hiệu dị ứng nặng, có thể cần cấp cứu ngay ở bệnh viện.",
    ],
    "bao-quan": [
      "Cất thuốc trong vỏ hộp gốc, đậy kín, xa tầm tay và tầm mắt trẻ em. Cả viên và dạng nước đều để ở nhiệt độ phòng, tránh nóng và ẩm, đừng để trong phòng tắm. Uống xong liều cuối thì bỏ phần thuốc nước còn thừa.",
      "Đừng giữ lại kháng sinh thừa để lần sau tự uống hay cho người khác. Lần bệnh sau có thể do virus (uống kháng sinh không có tác dụng), hoặc do loại vi khuẩn cần kháng sinh khác, và chỉ bác sĩ khám mới biết nên chọn thuốc nào. Phần thuốc lẻ còn sót lại cũng không đủ cho một liệu trình. Thuốc thừa hoặc hết hạn thì đừng đổ xuống bồn cầu, cũng đừng vứt nguyên vỉ vào thùng rác vì trẻ con, chó mèo hoặc người khác có thể nhặt được. Cách an toàn là:",
      [
        "nếu nhà thuốc hoặc trạm y tế gần nhà có nhận thuốc cũ thì mang đến đó;",
        "nếu không, gỡ thuốc ra khỏi vỉ, trộn với thứ không ai muốn đụng tới như bã cà phê, đất hoặc cát vệ sinh cho mèo;",
        "cho hỗn hợp vào túi zip hoặc hộp có nắp, đóng kín rồi bỏ vào thùng rác;",
        "gạch hoặc xé phần thông tin cá nhân trên vỏ hộp trước khi vứt.",
      ],
    ],
    "qua-lieu": [
      "Lỡ uống dư một liều azithromycin thường không gây hại, nhưng có thể dễ bị buồn nôn, nôn hoặc tiêu chảy hơn trong một thời gian ngắn. Nếu bạn hoặc con lỡ uống dư hơn một liều, hãy hỏi ngay bác sĩ hoặc đến bệnh viện để được tư vấn.",
      "Nếu người uống quá liều bị ngất, co giật, khó thở hoặc gọi không tỉnh, hãy gọi 115 ngay. Khi đi, nhớ mang theo vỏ hộp hoặc tờ hướng dẫn, phần thuốc còn lại và các thuốc khác đang dùng.",
    ],
    "thong-tin-khac": [
      "Đừng đưa thuốc của mình cho người khác uống, kể cả khi họ có triệu chứng giống bạn.",
      "Nếu đã uống hết thuốc mà vẫn còn triệu chứng nhiễm khuẩn, hãy đi khám lại thay vì tự mua thêm.",
      "Nhớ đi tái khám và làm xét nghiệm đúng hẹn nếu bác sĩ dặn. Nên giữ một danh sách các thuốc mình đang dùng, kể cả thuốc không cần đơn, vitamin và thực phẩm chức năng, rồi mang theo mỗi lần đi khám.",
    ],
    "hoi-nhanh": [
      "Bị cảm, cúm có nên uống azithromycin cho mau khỏi? Không. Cảm lạnh và cúm do virus gây ra, mà azithromycin chỉ diệt vi khuẩn, nên uống vào không giúp khỏi nhanh hơn. Uống kháng sinh khi không cần còn làm tăng nguy cơ sau này bị nhiễm khuẩn khó chữa vì vi khuẩn đã kháng thuốc.",
      "Mới uống 1–2 ngày đã đỡ, ngưng được chưa? Chưa. Hãy uống hết liệu trình bác sĩ kê, dù chỉ 3 ngày. Ngưng sớm có thể làm bệnh quay lại và vi khuẩn trở nên kháng thuốc.",
      "Uống lúc đói hay lúc no? MedlinePlus nói lúc nào cũng được, còn NHS dặn viên nén, viên nang nên uống ít nhất 1 tiếng trước hoặc 2 tiếng sau bữa ăn. Hãy làm theo tờ hướng dẫn trong hộp thuốc của bạn.",
      "Đang uống azithromycin có uống rượu bia được không? Theo NHS thì được, trừ khi thuốc làm bạn chóng mặt; khi đó rượu bia sẽ làm bạn thấy tệ hơn.",
    ],
    "biet-duoc": [
      ["Zithromax®", "Azicine®"],
    ],
  },

};
