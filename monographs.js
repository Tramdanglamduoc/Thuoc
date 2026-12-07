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
    reviewed: "2026-12-05",
    sources: [
      { title: "Amoxicillin", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a685001.html" },
    ],
    "canh-bao": [
      "Không dùng amoxicillin nếu bạn từng bị dị ứng với penicillin. Người dị ứng với kháng sinh nhóm cephalosporin (như cephalexin) cũng cần báo bác sĩ trước khi dùng.",
      "Amoxicillin chỉ có tác dụng với vi khuẩn. Thuốc không chữa được cảm lạnh, cúm hay các bệnh do virus khác. Dùng kháng sinh khi không cần thiết làm tăng nguy cơ vi khuẩn kháng thuốc.",
    ],
    "cong-dung": [
      "Amoxicillin là kháng sinh nhóm penicillin, dùng để điều trị các nhiễm khuẩn như viêm họng, viêm amidan, viêm tai giữa, viêm xoang, viêm phổi, viêm phế quản, nhiễm khuẩn da và nhiễm khuẩn đường tiết niệu.",
      "Thuốc cũng được phối hợp với các thuốc khác (như omeprazole hoặc lansoprazole và clarithromycin) để diệt vi khuẩn H. pylori gây loét dạ dày – tá tràng.",
    ],
    "cach-dung": [
      "Amoxicillin có dạng viên nang, viên nén, viên nhai, viên phân tán, gói bột và bột pha hỗn dịch uống. Thuốc thường được uống mỗi 8 hoặc 12 giờ, có thể uống lúc no hoặc lúc đói.",
      "Với hỗn dịch, lắc kỹ chai trước mỗi lần dùng và đo liều bằng dụng cụ đi kèm, không dùng thìa ăn cơm. Liều cho trẻ em được tính theo cân nặng.",
      "Hãy uống đủ số ngày bác sĩ kê, kể cả khi đã thấy khỏe hơn. Ngưng thuốc quá sớm có thể khiến bệnh tái phát và vi khuẩn trở nên kháng thuốc.",
    ],
    "cong-dung-khac": [
      "Amoxicillin đôi khi được dùng để phòng nhiễm khuẩn trước một số thủ thuật nha khoa ở người có bệnh van tim, để điều trị bệnh Lyme, hoặc để phòng và điều trị bệnh than (anthrax). Hãy hỏi bác sĩ hoặc dược sĩ để biết thêm.",
    ],
    "than-trong": [
      "Trước khi dùng amoxicillin, hãy báo cho bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng dị ứng với amoxicillin, penicillin, cephalosporin hoặc bất kỳ thuốc nào khác;",
        "đang dùng allopurinol (dễ bị phát ban hơn), probenecid, methotrexate, thuốc chống đông như warfarin, hoặc các kháng sinh khác;",
        "đang bị bệnh tăng bạch cầu đơn nhân nhiễm khuẩn (mononucleosis), vì amoxicillin dễ gây phát ban ở người bệnh này;",
        "có bệnh thận, bệnh gan, hoặc hay bị dị ứng, hen suyễn, mề đay;",
        "đang dùng thuốc tránh thai nội tiết (viên uống, miếng dán, vòng, thuốc tiêm): amoxicillin có thể làm giảm hiệu quả, nên dùng thêm biện pháp tránh thai khác;",
        "đang mang thai, dự định mang thai hoặc đang cho con bú.",
      ],
    ],
    "an-uong": [
      "Không cần kiêng ăn uống đặc biệt. Có thể uống thuốc trong bữa ăn nếu thấy khó chịu ở dạ dày.",
    ],
    "quen-lieu": [
      "Uống liều đã quên ngay khi nhớ ra. Nếu đã gần đến giờ uống liều kế tiếp thì bỏ qua liều đã quên và tiếp tục như bình thường. Không uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ thường gặp là buồn nôn, nôn, tiêu chảy, và răng đổi màu vàng, nâu hoặc xám tạm thời. Hãy báo bác sĩ nếu các triệu chứng này nặng hoặc không hết.",
      "Hãy đi khám ngay nếu gặp:",
      [
        "phát ban, nổi mề đay, ngứa, sưng mặt, môi, lưỡi hoặc họng;",
        "khó thở, khó nuốt, thở khò khè;",
        "da phồng rộp hoặc bong tróc;",
        "tiêu chảy nặng, phân lỏng nhiều nước hoặc có máu, đau quặn bụng, sốt (có thể xảy ra cả khi đã ngưng thuốc vài tháng);",
        "da hoặc mắt vàng, nước tiểu sẫm màu;",
        "chảy máu hoặc bầm tím bất thường.",
      ],
    ],
    "bao-quan": [
      "Giữ viên thuốc trong bao bì gốc, đậy kín, ở nhiệt độ phòng, tránh ẩm và nóng, xa tầm tay trẻ em.",
      "Hỗn dịch đã pha nên bảo quản theo hướng dẫn trên nhãn (tốt nhất là trong tủ lạnh, nhưng để ở nhiệt độ phòng cũng được, không để đông đá) và bỏ phần còn thừa sau 14 ngày.",
      "Không vứt thuốc thừa vào bồn cầu. Hãy hỏi nhà thuốc hoặc cơ sở y tế về cách thải bỏ phù hợp.",
    ],
    "qua-lieu": [
      "Nếu nghi ngờ quá liều hoặc có người bất tỉnh, co giật, khó thở, hãy gọi cấp cứu 115 hoặc đến cơ sở y tế gần nhất ngay.",
      "Triệu chứng có thể gặp: tiểu ít, nước tiểu đục hoặc có máu.",
    ],
    "thong-tin-khac": [
      "Amoxicillin có thể làm sai kết quả một số loại que thử đường trong nước tiểu. Nếu bạn bị đái tháo đường, hãy hỏi bác sĩ nên dùng cách đo đường huyết nào.",
      "Đừng đưa thuốc của mình cho người khác dùng. Đơn thuốc này chỉ dành cho đợt nhiễm khuẩn hiện tại của bạn.",
    ],
    "biet-duoc": [
      ["Clamoxyl®", "Hagimox®", "Ospamox®", "Servamox®"],
      "Lưu ý: Augmentin® và Klamentin® là amoxicillin phối hợp với acid clavulanic, một thuốc khác.",
    ],
  },

  amlodipine: {
    reviewed: "2026-12-05",
    sources: [
      { title: "Amlodipine", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a692044.html" },
    ],
    "canh-bao": [
      "Đừng tự ý ngưng amlodipine kể cả khi huyết áp đã ổn, vì thuốc chỉ giúp kiểm soát chứ không chữa khỏi bệnh.",
      "Hiếm gặp: khi mới bắt đầu dùng hoặc khi tăng liều, cơn đau thắt ngực có thể nặng hơn. Hãy đi cấp cứu ngay nếu đau ngực tăng lên hoặc không giảm.",
    ],
    "cong-dung": [
      "Amlodipine dùng để điều trị tăng huyết áp, đau thắt ngực và bệnh mạch vành.",
      "Thuốc thuộc nhóm chẹn kênh calci. Amlodipine làm giãn mạch máu để tim không phải bơm máu quá sức, và tăng lượng máu và oxy đến tim.",
      "Kiểm soát huyết áp tốt giúp giảm nguy cơ đột quỵ, nhồi máu cơ tim và tổn thương thận.",
    ],
    "cach-dung": [
      "Amlodipine có dạng viên nén và dạng lỏng uống. Thuốc thường được uống một lần mỗi ngày, lúc no hoặc lúc đói. Hãy cố uống vào cùng một giờ mỗi ngày.",
      "Bác sĩ có thể bắt đầu ở liều thấp rồi tăng dần. Có thể phải dùng thuốc vài tuần mới thấy hết tác dụng.",
      "Hãy tiếp tục dùng thuốc kể cả khi thấy khỏe. Phần lớn người bị tăng huyết áp không có triệu chứng.",
    ],
    "cong-dung-khac": [
      "Thuốc đôi khi được bác sĩ chỉ định cho những mục đích khác. Hãy hỏi bác sĩ hoặc dược sĩ để biết thêm.",
    ],
    "than-trong": [
      "Trước khi dùng amlodipine, hãy báo cho bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng dị ứng với amlodipine hoặc bất kỳ thành phần nào của thuốc;",
        "đang dùng thuốc khác, đặc biệt là simvastatin, ciclosporin, tacrolimus, hoặc các thuốc như clarithromycin, itraconazol, ketoconazol, ritonavir (có thể làm tăng nồng độ amlodipine);",
        "có bệnh gan, suy tim hoặc hẹp van động mạch chủ;",
        "đang mang thai, dự định mang thai hoặc đang cho con bú.",
      ],
      "Nếu bạn sắp phẫu thuật, kể cả phẫu thuật nha khoa, hãy báo cho bác sĩ rằng bạn đang dùng amlodipine.",
    ],
    "an-uong": [
      "Nếu bác sĩ khuyên ăn nhạt, hãy làm theo. Ăn ít muối và mỡ, giữ cân nặng hợp lý, tập thể dục, không hút thuốc và hạn chế rượu bia đều giúp kiểm soát huyết áp.",
    ],
    "quen-lieu": [
      "Uống liều đã quên ngay khi nhớ ra. Nếu đã gần đến giờ uống liều kế tiếp thì bỏ qua liều đã quên. Không uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ thường gặp: phù bàn tay, bàn chân, mắt cá chân hoặc cẳng chân, đỏ bừng mặt, chóng mặt, buồn ngủ hoặc mệt mỏi, đau bụng, buồn nôn, cứng cơ hoặc run. Hãy báo bác sĩ nếu các triệu chứng này nặng hoặc không hết.",
      "Hãy đi khám ngay nếu gặp:",
      [
        "đau ngực mới xuất hiện hoặc nặng hơn;",
        "tim đập nhanh, đập mạnh hoặc không đều;",
        "ngất xỉu;",
        "phát ban, sưng mặt, môi, lưỡi, khó thở.",
      ],
    ],
    "bao-quan": [
      "Giữ thuốc trong bao bì gốc, đậy kín, ở nhiệt độ phòng, tránh ẩm và nóng, xa tầm tay trẻ em. Dạng lỏng bảo quản theo hướng dẫn trên nhãn.",
      "Không vứt thuốc thừa vào bồn cầu. Hãy hỏi nhà thuốc hoặc cơ sở y tế về cách thải bỏ phù hợp.",
    ],
    "qua-lieu": [
      "Quá liều amlodipine có thể gây tụt huyết áp nặng, nguy hiểm đến tính mạng. Hãy gọi cấp cứu 115 hoặc đến cơ sở y tế gần nhất ngay.",
      "Triệu chứng có thể gặp: chóng mặt, choáng váng, tim đập nhanh, ngất.",
    ],
    "thong-tin-khac": [
      "Hãy đi tái khám đúng hẹn. Bác sĩ sẽ đo huyết áp thường xuyên để biết thuốc có hiệu quả không. Bạn cũng có thể tự đo huyết áp ở nhà và ghi lại.",
      "Giữ một danh sách các thuốc bạn đang dùng (kể cả thuốc không kê đơn, vitamin, thực phẩm chức năng) và mang theo mỗi lần đi khám.",
    ],
    "biet-duoc": [
      ["Amlor®", "Amlodipine STADA®"],
    ],
  },

  metformin: {
    reviewed: "2026-12-05",
    sources: [
      { title: "Metformin", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a696005.html" },
    ],
    "canh-bao": [
      "Hiếm gặp nhưng nguy hiểm: metformin có thể gây nhiễm toan lactic. Nguy cơ cao hơn ở người có bệnh thận hoặc gan, suy tim, người từ 65 tuổi trở lên, người uống nhiều rượu, hoặc khi sắp chụp chiếu có tiêm thuốc cản quang, phẫu thuật, mất nước nặng.",
      "Ngưng thuốc và đi cấp cứu ngay nếu có: mệt lả hoặc yếu bất thường, đau cơ, thở sâu và nhanh hoặc khó thở, đau bụng, buồn nôn, nôn, chán ăn, chóng mặt, lạnh tay chân, tim đập nhanh hoặc chậm bất thường.",
    ],
    "cong-dung": [
      "Metformin dùng để điều trị đái tháo đường týp 2, đơn độc hoặc phối hợp với các thuốc khác như insulin hay sulfonylurê. Thuốc không dùng cho đái tháo đường týp 1.",
      "Metformin thuộc nhóm biguanid. Thuốc giúp cơ thể sử dụng insulin tốt hơn, giảm lượng đường do gan sản xuất và giảm hấp thu đường từ thức ăn.",
      "Kiểm soát đường huyết tốt giúp giảm nguy cơ biến chứng lâu dài như bệnh tim, đột quỵ, bệnh thận, tổn thương thần kinh và bệnh về mắt.",
    ],
    "cach-dung": [
      "Metformin có dạng viên nén, viên giải phóng kéo dài và dạng lỏng. Viên nén và dạng lỏng thường được uống cùng bữa ăn, hai đến ba lần mỗi ngày. Viên giải phóng kéo dài thường uống một lần mỗi ngày với bữa tối.",
      "Nuốt nguyên viên giải phóng kéo dài, không bẻ, nhai hay nghiền. Đôi khi bạn có thể thấy vỏ viên thuốc trong phân. Điều này bình thường và không có nghĩa là thuốc không có tác dụng.",
      "Bác sĩ thường bắt đầu ở liều thấp rồi tăng dần để giảm khó chịu ở dạ dày. Hãy tiếp tục dùng thuốc kể cả khi thấy khỏe, và đừng tự ý ngưng.",
    ],
    "cong-dung-khac": [
      "Thuốc đôi khi được bác sĩ chỉ định cho những mục đích khác. Hãy hỏi bác sĩ hoặc dược sĩ để biết thêm.",
    ],
    "than-trong": [
      "Trước khi dùng metformin, hãy báo cho bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng dị ứng với metformin hoặc bất kỳ thành phần nào của thuốc;",
        "có bệnh thận, bệnh gan, suy tim, hoặc từng bị nhiễm toan ceton do đái tháo đường;",
        "sắp chụp X-quang hoặc CT có tiêm thuốc cản quang, hoặc sắp phẫu thuật: có thể phải tạm ngưng metformin và chờ ít nhất 48 giờ sau đó mới dùng lại;",
        "đang dùng thuốc khác, đặc biệt là topiramat, acetazolamid, cimetidin, dolutegravir, ranolazin, thuốc lợi tiểu, corticoid, hoặc các thuốc điều trị đái tháo đường khác;",
        "đang mang thai, dự định mang thai hoặc đang cho con bú.",
      ],
      "Khi bị sốt, nhiễm trùng, chấn thương, hoặc nôn, tiêu chảy nhiều, hãy báo bác sĩ vì có thể cần điều chỉnh thuốc.",
    ],
    "an-uong": [
      "Hãy làm theo chế độ ăn và tập luyện mà bác sĩ hoặc chuyên gia dinh dưỡng khuyên. Đây là một phần quan trọng của việc điều trị.",
      "Hạn chế rượu bia vì làm tăng nguy cơ nhiễm toan lactic và hạ đường huyết.",
    ],
    "quen-lieu": [
      "Uống liều đã quên ngay khi nhớ ra, cùng với bữa ăn. Nếu đã gần đến giờ uống liều kế tiếp thì bỏ qua liều đã quên. Không uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ thường gặp, nhất là trong những tuần đầu: tiêu chảy, buồn nôn, đầy hơi, khó tiêu, chán ăn, vị kim loại trong miệng. Các triệu chứng này thường giảm dần. Hãy báo bác sĩ nếu chúng nặng hoặc xuất hiện trở lại sau một thời gian dùng thuốc.",
      "Metformin dùng đơn độc hiếm khi gây hạ đường huyết, nhưng nguy cơ tăng khi dùng cùng insulin hoặc sulfonylurê, khi bỏ bữa, hoặc khi uống rượu. Dấu hiệu hạ đường huyết: run, vã mồ hôi, đói cồn cào, tim đập nhanh, chóng mặt, lú lẫn.",
      "Dùng lâu dài có thể làm giảm vitamin B12. Bác sĩ có thể cho xét nghiệm định kỳ.",
      "Hãy đi khám ngay nếu có các dấu hiệu nhiễm toan lactic nêu ở phần Cảnh báo, hoặc đau ngực, phát ban.",
    ],
    "bao-quan": [
      "Giữ thuốc trong bao bì gốc, đậy kín, ở nhiệt độ phòng, tránh ẩm và nóng, xa tầm tay trẻ em.",
      "Không vứt thuốc thừa vào bồn cầu. Hãy hỏi nhà thuốc hoặc cơ sở y tế về cách thải bỏ phù hợp.",
    ],
    "qua-lieu": [
      "Nếu nghi ngờ quá liều, hãy gọi cấp cứu 115 hoặc đến cơ sở y tế gần nhất ngay. Quá liều metformin có thể gây nhiễm toan lactic.",
      "Triệu chứng có thể gặp: giống các dấu hiệu nhiễm toan lactic ở phần Cảnh báo.",
    ],
    "thong-tin-khac": [
      "Hãy đi xét nghiệm định kỳ theo hẹn (đường huyết, HbA1c, chức năng thận) để bác sĩ theo dõi hiệu quả và an toàn của thuốc.",
      "Nên mang theo thẻ hoặc giấy ghi rằng bạn bị đái tháo đường và đang dùng metformin.",
    ],
    "biet-duoc": [
      ["Glucophage®", "Panfor SR®", "Glumeform®"],
    ],
  },

  atorvastatin: {
    reviewed: "2026-12-05",
    sources: [
      { title: "Atorvastatin", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a600045.html" },
    ],
    "canh-bao": [
      "Hãy báo bác sĩ ngay nếu bị đau cơ, yếu cơ hoặc căng cơ không rõ nguyên nhân, nhất là khi kèm sốt, mệt mỏi hoặc nước tiểu sẫm màu. Đây có thể là dấu hiệu của tổn thương cơ, hiếm gặp nhưng nghiêm trọng.",
    ],
    "cong-dung": [
      "Atorvastatin dùng cùng với chế độ ăn, giảm cân và tập luyện để giảm cholesterol LDL (\"mỡ xấu\") và triglycerid, tăng cholesterol HDL (\"mỡ tốt\") trong máu.",
      "Thuốc giúp giảm nguy cơ nhồi máu cơ tim, đột quỵ và cần phẫu thuật tim ở người có bệnh tim mạch hoặc có nhiều yếu tố nguy cơ.",
      "Atorvastatin thuộc nhóm statin, có tác dụng giảm sản xuất cholesterol trong gan.",
    ],
    "cach-dung": [
      "Atorvastatin có dạng viên nén và hỗn dịch uống. Thuốc thường được uống một lần mỗi ngày, vào bất kỳ giờ nào, lúc no hoặc lúc đói. Hãy cố uống vào cùng một giờ mỗi ngày.",
      "Bác sĩ có thể bắt đầu ở liều thấp và điều chỉnh sau mỗi 2 đến 4 tuần, dựa trên kết quả xét nghiệm mỡ máu.",
      "Thuốc chỉ kiểm soát chứ không chữa khỏi rối loạn mỡ máu. Hãy tiếp tục dùng kể cả khi thấy khỏe.",
    ],
    "cong-dung-khac": [
      "Thuốc đôi khi được bác sĩ chỉ định cho những mục đích khác. Hãy hỏi bác sĩ hoặc dược sĩ để biết thêm.",
    ],
    "than-trong": [
      "Trước khi dùng atorvastatin, hãy báo cho bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng dị ứng với atorvastatin hoặc bất kỳ thành phần nào của thuốc;",
        "đang dùng thuốc khác, đặc biệt là ciclosporin, gemfibrozil, fenofibrat, niacin, cimetidin, clarithromycin, itraconazol, ketoconazol, các thuốc điều trị HIV hoặc viêm gan C, colchicin, digoxin, hoặc thuốc tránh thai;",
        "có bệnh gan hoặc men gan tăng, uống nhiều rượu, có bệnh thận hoặc suy giáp;",
        "từ 65 tuổi trở lên, hoặc từng bị đau, yếu cơ khi dùng statin khác;",
        "đang mang thai hoặc dự định mang thai: nếu có thai trong khi dùng thuốc, hãy ngưng thuốc và báo bác sĩ ngay;",
        "đang cho con bú: không nên cho con bú trong thời gian dùng atorvastatin.",
      ],
      "Nếu bạn sắp phẫu thuật hoặc đang bị bệnh nặng, nhiễm trùng nặng, hãy báo bác sĩ. Có thể cần tạm ngưng thuốc.",
    ],
    "an-uong": [
      "Hãy hỏi bác sĩ trước khi ăn bưởi chùm (grapefruit) hoặc uống nước bưởi chùm. Uống nhiều nước bưởi chùm có thể làm tăng nồng độ atorvastatin và nguy cơ tác dụng phụ trên cơ.",
      "Hạn chế rượu bia và làm theo chế độ ăn ít chất béo bão hòa, ít cholesterol mà bác sĩ khuyên.",
    ],
    "quen-lieu": [
      "Với viên nén: bỏ qua liều đã quên và uống liều kế tiếp như bình thường.",
      "Với hỗn dịch: uống liều đã quên ngay khi nhớ ra, nhưng nếu còn dưới 12 giờ là đến liều kế tiếp thì bỏ qua.",
      "Không uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ thường gặp: tiêu chảy, ợ nóng, đầy hơi, đau khớp, hay quên hoặc giảm trí nhớ, lú lẫn. Hãy báo bác sĩ nếu các triệu chứng này nặng hoặc không hết.",
      "Statin có thể làm tăng nhẹ đường huyết. Lợi ích về tim mạch thường lớn hơn nguy cơ này, nhưng hãy hỏi bác sĩ nếu bạn lo lắng.",
      "Hãy đi khám ngay nếu gặp:",
      [
        "đau, yếu hoặc căng cơ không rõ nguyên nhân;",
        "sốt, mệt lả, nước tiểu sẫm màu, tiểu ít;",
        "da hoặc mắt vàng, đau bụng trên bên phải, buồn nôn, chán ăn;",
        "chảy máu hoặc bầm tím bất thường, đau ngực, khàn giọng;",
        "phát ban, nổi mề đay, sưng mặt, môi, lưỡi, tay chân, khó thở, khó nuốt.",
      ],
    ],
    "bao-quan": [
      "Giữ thuốc trong bao bì gốc, đậy kín, ở nhiệt độ phòng, tránh ẩm và nóng, xa tầm tay trẻ em.",
      "Không vứt thuốc thừa vào bồn cầu. Hãy hỏi nhà thuốc hoặc cơ sở y tế về cách thải bỏ phù hợp.",
    ],
    "qua-lieu": [
      "Nếu nghi ngờ quá liều hoặc có người bất tỉnh, co giật, khó thở, hãy gọi cấp cứu 115 hoặc đến cơ sở y tế gần nhất ngay.",
    ],
    "thong-tin-khac": [
      "Bác sĩ sẽ cho xét nghiệm mỡ máu và có thể xét nghiệm men gan trước và trong khi điều trị. Hãy đi tái khám đúng hẹn.",
    ],
    "biet-duoc": [
      ["Lipitor®", "Lipistad®"],
    ],
  },

  omeprazole: {
    reviewed: "2026-12-05",
    sources: [
      { title: "Omeprazole", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a693050.html" },
    ],
    "canh-bao": [
      "Nếu bạn tự mua omeprazole để trị ợ nóng, không dùng quá 14 ngày liên tục, và không lặp lại đợt 14 ngày quá một lần mỗi 4 tháng khi chưa hỏi bác sĩ. Thuốc không làm hết ợ nóng ngay mà cần 1 đến 4 ngày để có tác dụng đầy đủ. Hãy đi khám nếu khó nuốt, nuốt đau, nôn ra máu, đi ngoài phân đen, sụt cân không rõ lý do, hoặc đau ngực kèm khó thở, vã mồ hôi.",
    ],
    "cong-dung": [
      "Omeprazole dùng để điều trị trào ngược dạ dày – thực quản (GERD) và viêm thực quản do axit, loét dạ dày – tá tràng, và các tình trạng dạ dày tiết quá nhiều axit như hội chứng Zollinger-Ellison.",
      "Thuốc được phối hợp với kháng sinh (như amoxicillin và clarithromycin) để diệt vi khuẩn H. pylori, giúp loét lành và không tái phát.",
      "Omeprazole thuộc nhóm ức chế bơm proton (PPI), làm giảm lượng axit do dạ dày tiết ra.",
    ],
    "cach-dung": [
      "Omeprazole có dạng viên nang giải phóng chậm, viên nén giải phóng chậm và gói bột pha hỗn dịch. Thuốc thường được uống một lần mỗi ngày trước bữa ăn, thường là buổi sáng. Loại không kê đơn nên uống ít nhất 1 giờ trước khi ăn.",
      "Nuốt nguyên viên với nước, không bẻ, nhai hay nghiền. Nếu khó nuốt, có thể mở viên nang và rắc các hạt thuốc lên một thìa táo nghiền (hoặc thức ăn mềm tương tự), nuốt ngay mà không nhai, rồi uống nước.",
      "Có thể phải dùng thuốc vài ngày mới thấy giảm ợ nóng rõ rệt. Hãy dùng đủ thời gian bác sĩ kê.",
    ],
    "cong-dung-khac": [
      "Thuốc đôi khi được bác sĩ chỉ định cho những mục đích khác. Hãy hỏi bác sĩ hoặc dược sĩ để biết thêm.",
    ],
    "than-trong": [
      "Trước khi dùng omeprazole, hãy báo cho bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng dị ứng với omeprazole, esomeprazole, lansoprazole, pantoprazole, rabeprazole hoặc bất kỳ thành phần nào của thuốc;",
        "đang dùng thuốc khác, đặc biệt là clopidogrel, methotrexat, warfarin, digoxin, tacrolimus, diazepam, phenytoin, viên sắt, các thuốc điều trị HIV như rilpivirin, atazanavir, nelfinavir, hoặc sản phẩm có cỏ St. John;",
        "có nồng độ magnesi, calci, kali hoặc vitamin B12 trong máu thấp, loãng xương, bệnh gan, hoặc bệnh lupus;",
        "là người gốc Á: bác sĩ có thể chọn liều thấp hơn;",
        "đang mang thai, dự định mang thai hoặc đang cho con bú.",
      ],
    ],
    "an-uong": [
      "Không cần kiêng ăn đặc biệt. Để giảm ợ nóng, nên hạn chế rượu bia, cà phê, đồ ăn cay, nhiều dầu mỡ, và không nằm ngay sau khi ăn.",
    ],
    "quen-lieu": [
      "Uống liều đã quên ngay khi nhớ ra. Nếu đã gần đến giờ uống liều kế tiếp thì bỏ qua liều đã quên. Không uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ thường gặp: nhức đầu, buồn nôn, nôn, tiêu chảy, táo bón, đau bụng, đầy hơi. Hãy báo bác sĩ nếu các triệu chứng này nặng hoặc không hết.",
      "Dùng liều cao hoặc kéo dài có thể làm tăng nguy cơ gãy xương cổ tay, hông, cột sống, polyp dạ dày, giảm magnesi và vitamin B12 trong máu. Bác sĩ sẽ cân nhắc dùng liều thấp nhất, trong thời gian ngắn nhất cần thiết.",
      "Hãy đi khám ngay nếu gặp:",
      [
        "tiêu chảy nặng, phân lỏng nhiều nước, đau bụng, sốt;",
        "tim đập nhanh hoặc không đều, co cứng cơ, run, co giật, chóng mặt (dấu hiệu thiếu magnesi);",
        "tiểu ít hoặc tiểu ra máu, đau hông lưng;",
        "đau khớp kèm phát ban ở má hoặc tay, nhạy cảm với ánh nắng;",
        "phát ban, phồng rộp hoặc bong tróc da, sưng mặt, môi, lưỡi, khó thở.",
      ],
    ],
    "bao-quan": [
      "Giữ thuốc trong bao bì gốc, đậy kín, ở nhiệt độ phòng, tránh ẩm và nóng, xa tầm tay trẻ em.",
      "Không vứt thuốc thừa vào bồn cầu. Hãy hỏi nhà thuốc hoặc cơ sở y tế về cách thải bỏ phù hợp.",
    ],
    "qua-lieu": [
      "Nếu nghi ngờ quá liều, hãy gọi cấp cứu 115 hoặc đến cơ sở y tế gần nhất ngay.",
      "Triệu chứng có thể gặp: lú lẫn, buồn ngủ, nhìn mờ, tim đập nhanh, buồn nôn, vã mồ hôi, đỏ bừng mặt, nhức đầu, khô miệng.",
    ],
    "thong-tin-khac": [
      "Nếu cần làm xét nghiệm (đặc biệt là xét nghiệm chẩn đoán u thần kinh nội tiết hoặc test vi khuẩn H. pylori), hãy báo cho nhân viên y tế rằng bạn đang dùng omeprazole.",
    ],
    "biet-duoc": [
      ["Losec MUPS®", "Omez®", "Omeprazole STADA®"],
    ],
  },

  ibuprofen: {
    reviewed: "2026-12-05",
    sources: [
      { title: "Ibuprofen", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a682159.html" },
    ],
    "canh-bao": [
      "Ibuprofen (trừ khi dùng ngắn ngày theo nhãn) có thể làm tăng nguy cơ nhồi máu cơ tim và đột quỵ, nhất là khi dùng lâu dài, liều cao, hoặc ở người có bệnh tim mạch. Không dùng nếu bạn mới bị nhồi máu cơ tim (trừ khi bác sĩ chỉ định), và không dùng ngay trước hoặc sau phẫu thuật bắc cầu động mạch vành.",
      "Ibuprofen có thể gây loét, chảy máu hoặc thủng dạ dày, ruột, đôi khi không có dấu hiệu báo trước. Nguy cơ cao hơn ở người lớn tuổi, người từng bị loét dạ dày, người uống rượu, hút thuốc, hoặc dùng cùng corticoid, thuốc chống đông, aspirin.",
      "Hãy đi cấp cứu ngay nếu đau ngực, khó thở, yếu nửa người, nói khó, hoặc nôn ra máu, đi ngoài phân đen.",
    ],
    "cong-dung": [
      "Ibuprofen dùng để giảm đau, giảm viêm và hạ sốt: đau đầu, đau răng, đau bụng kinh, đau cơ, đau lưng, đau do cảm cúm, và đau, sưng, cứng khớp do viêm khớp.",
      "Thuốc thuộc nhóm thuốc chống viêm không steroid (NSAID), có tác dụng giảm sản xuất các chất gây đau, sốt và viêm trong cơ thể.",
    ],
    "cach-dung": [
      "Ibuprofen có dạng viên nén, viên nang mềm, viên nhai, siro và hỗn dịch cho trẻ em. Uống với một cốc nước đầy, và nên uống cùng thức ăn hoặc sữa để giảm khó chịu dạ dày.",
      "Dùng liều thấp nhất có hiệu quả, trong thời gian ngắn nhất. Không dùng quá liều và quá số ngày ghi trên nhãn khi chưa hỏi bác sĩ: thường không quá 10 ngày để giảm đau, 3 ngày để hạ sốt.",
      "Với trẻ em, liều tính theo cân nặng và tuổi, nên dùng dụng cụ đo đi kèm sản phẩm. Lắc kỹ hỗn dịch trước khi dùng.",
    ],
    "cong-dung-khac": [
      "Thuốc đôi khi được bác sĩ chỉ định cho những mục đích khác. Hãy hỏi bác sĩ hoặc dược sĩ để biết thêm.",
    ],
    "than-trong": [
      "Trước khi dùng ibuprofen, hãy báo cho bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng dị ứng hoặc lên cơn hen sau khi dùng ibuprofen, aspirin hoặc NSAID khác (như naproxen, diclofenac, meloxicam);",
        "đang dùng thuốc khác, đặc biệt là aspirin, thuốc chống đông (như warfarin), thuốc chống trầm cảm nhóm SSRI hoặc SNRI, corticoid, thuốc huyết áp nhóm ức chế men chuyển (như lisinopril) hoặc chẹn thụ thể angiotensin, thuốc lợi tiểu, lithi, methotrexat;",
        "có bệnh tim, tăng huyết áp, bệnh thận, bệnh gan, hen suyễn, polyp mũi, hoặc từng bị loét, chảy máu dạ dày;",
        "đang mang thai, nhất là từ tuần thứ 20 trở đi: không dùng ibuprofen trong giai đoạn này trừ khi bác sĩ chỉ định;",
        "đang cho con bú.",
      ],
      "Không dùng cùng lúc hai thuốc NSAID. Nhiều thuốc cảm cúm phối hợp cũng chứa ibuprofen, hãy đọc kỹ thành phần.",
    ],
    "an-uong": [
      "Hạn chế rượu bia trong thời gian dùng thuốc vì làm tăng nguy cơ chảy máu dạ dày. Nên uống thuốc sau khi ăn.",
    ],
    "quen-lieu": [
      "Ibuprofen thường được dùng khi cần. Nếu bạn dùng theo lịch và quên một liều, hãy uống khi nhớ ra; nếu đã gần đến liều kế tiếp thì bỏ qua liều đã quên. Không uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ thường gặp: đau bụng, khó tiêu, buồn nôn, tiêu chảy hoặc táo bón, đầy hơi, chóng mặt, ù tai. Hãy báo bác sĩ nếu các triệu chứng này nặng hoặc không hết.",
      "Hãy ngưng thuốc và đi khám ngay nếu gặp:",
      [
        "đi ngoài phân đen, có máu, nôn ra máu hoặc chất giống bã cà phê;",
        "tăng cân nhanh, phù bụng, mắt cá chân, bàn chân;",
        "tiểu ít, nước tiểu đục hoặc có máu;",
        "da hoặc mắt vàng, buồn nôn, mệt mỏi, triệu chứng giống cúm;",
        "phát ban, phồng rộp da, sốt, sưng mặt, môi, lưỡi, khó thở, khàn giọng.",
      ],
    ],
    "bao-quan": [
      "Giữ thuốc trong bao bì gốc, đậy kín, ở nhiệt độ phòng, tránh ẩm và nóng, xa tầm tay trẻ em.",
      "Không vứt thuốc thừa vào bồn cầu. Hãy hỏi nhà thuốc hoặc cơ sở y tế về cách thải bỏ phù hợp.",
    ],
    "qua-lieu": [
      "Nếu nghi ngờ quá liều hoặc có người bất tỉnh, co giật, khó thở, hãy gọi cấp cứu 115 hoặc đến cơ sở y tế gần nhất ngay.",
      "Triệu chứng có thể gặp: mệt lả, buồn ngủ, đau bụng, buồn nôn, nôn, thở chậm hoặc khó thở, chóng mặt, mắt giật nhanh không kiểm soát, môi hoặc quanh miệng, mũi tím tái.",
    ],
    "thong-tin-khac": [
      "Nếu bạn dùng ibuprofen lâu dài, bác sĩ có thể cho kiểm tra huyết áp, chức năng thận và công thức máu định kỳ.",
      "Giữ một danh sách các thuốc bạn đang dùng (kể cả thuốc không kê đơn, vitamin, thực phẩm chức năng) và mang theo mỗi lần đi khám.",
    ],
    "biet-duoc": [
      ["Brufen®", "Gofen®", "Nurofen®", "Havafen®"],
    ],
  },

  lisinopril: {
    reviewed: "2026-12-05",
    sources: [
      { title: "Lisinopril", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a692051.html" },
    ],
    "canh-bao": [
      "Không dùng lisinopril khi đang mang thai. Thuốc có thể gây hại nghiêm trọng hoặc tử vong cho thai nhi, nhất là trong 6 tháng cuối thai kỳ. Nếu phát hiện có thai, hãy báo bác sĩ ngay.",
    ],
    "cong-dung": [
      "Lisinopril dùng để điều trị tăng huyết áp và suy tim, và để cải thiện khả năng sống sót sau nhồi máu cơ tim.",
      "Thuốc thuộc nhóm ức chế men chuyển (ACE), làm giảm các chất gây co mạch, giúp máu lưu thông dễ dàng hơn và tim bơm máu hiệu quả hơn.",
    ],
    "cach-dung": [
      "Lisinopril có dạng viên nén và dung dịch uống. Thuốc thường được uống một lần mỗi ngày, lúc no hoặc lúc đói. Hãy cố uống vào cùng một giờ mỗi ngày.",
      "Bác sĩ có thể bắt đầu ở liều thấp và tăng dần. Hãy tiếp tục dùng thuốc kể cả khi thấy khỏe, và đừng tự ý ngưng.",
    ],
    "cong-dung-khac": [
      "Thuốc đôi khi được bác sĩ chỉ định cho những mục đích khác. Hãy hỏi bác sĩ hoặc dược sĩ để biết thêm.",
    ],
    "than-trong": [
      "Trước khi dùng lisinopril, hãy báo cho bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng dị ứng với lisinopril, thuốc ức chế men chuyển khác (như enalapril, perindopril, captopril), hoặc từng bị phù mặt, môi, lưỡi, họng (phù mạch) vì bất kỳ lý do gì;",
        "đang dùng hoặc mới ngưng sacubitril/valsartan (Entresto®) trong 36 giờ: không dùng chung;",
        "bị đái tháo đường và đang dùng aliskiren;",
        "đang dùng thuốc lợi tiểu (nhất là loại giữ kali như spironolacton), viên bổ sung kali, muối ăn kiêng có kali, lithi, thuốc NSAID (như ibuprofen, naproxen), thuốc điều trị đái tháo đường, sirolimus, everolimus, temsirolimus;",
        "có bệnh thận, bệnh gan, đái tháo đường, lupus, xơ cứng bì, hoặc đang lọc máu;",
        "đang cho con bú.",
      ],
      "Nôn, tiêu chảy, đổ nhiều mồ hôi hoặc uống không đủ nước có thể làm tụt huyết áp, gây choáng váng, ngất. Hãy báo bác sĩ nếu gặp tình trạng này.",
    ],
    "an-uong": [
      "Không dùng viên bổ sung kali hoặc muối ăn kiêng chứa kali khi chưa hỏi bác sĩ. Nếu bác sĩ khuyên ăn nhạt, hãy làm theo.",
    ],
    "quen-lieu": [
      "Uống liều đã quên ngay khi nhớ ra. Nếu đã gần đến giờ uống liều kế tiếp thì bỏ qua liều đã quên. Không uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ thường gặp: ho khan dai dẳng, chóng mặt, nhức đầu, mệt mỏi, buồn nôn, tiêu chảy, hắt hơi, sổ mũi, giảm ham muốn tình dục. Ho khan khá hay gặp với nhóm thuốc này. Hãy báo bác sĩ nếu ho làm bạn khó chịu, đừng tự ý ngưng thuốc.",
      "Hãy đi khám ngay nếu gặp:",
      [
        "sưng mặt, môi, lưỡi, họng, tay chân, khó thở, khó nuốt, khàn giọng;",
        "đau bụng dữ dội kèm hoặc không kèm buồn nôn, nôn;",
        "choáng váng, ngất;",
        "yếu cơ, tim đập chậm hoặc không đều (dấu hiệu tăng kali máu);",
        "sốt, đau họng, ớn lạnh hoặc dấu hiệu nhiễm trùng khác;",
        "da hoặc mắt vàng, tiểu ít.",
      ],
    ],
    "bao-quan": [
      "Giữ thuốc trong bao bì gốc, đậy kín, ở nhiệt độ phòng, tránh ẩm và nóng, xa tầm tay trẻ em. Dung dịch uống bảo quản theo hướng dẫn trên nhãn.",
      "Không vứt thuốc thừa vào bồn cầu. Hãy hỏi nhà thuốc hoặc cơ sở y tế về cách thải bỏ phù hợp.",
    ],
    "qua-lieu": [
      "Nếu nghi ngờ quá liều, hãy gọi cấp cứu 115 hoặc đến cơ sở y tế gần nhất ngay.",
      "Triệu chứng có thể gặp: choáng váng, ngất.",
    ],
    "thong-tin-khac": [
      "Bác sĩ sẽ theo dõi huyết áp và có thể xét nghiệm chức năng thận, kali máu định kỳ. Hãy đi tái khám đúng hẹn.",
      "Nếu sắp phẫu thuật, kể cả phẫu thuật nha khoa, hãy báo bác sĩ rằng bạn đang dùng lisinopril.",
    ],
    "biet-duoc": [
      ["Zestril®", "Lisinopril Stada®"],
    ],
  },

  azithromycin: {
    reviewed: "2026-12-05",
    sources: [
      { title: "Azithromycin", publisher: "MedlinePlus, Thư viện Y khoa Quốc gia Hoa Kỳ", url: "https://medlineplus.gov/druginfo/meds/a697037.html" },
    ],
    "canh-bao": [
      "Azithromycin có thể gây rối loạn nhịp tim (kéo dài khoảng QT), hiếm gặp nhưng có thể nguy hiểm. Nguy cơ cao hơn ở người lớn tuổi, người có bệnh tim, kali hoặc magnesi máu thấp, hoặc đang dùng thuốc chống loạn nhịp.",
      "Azithromycin chỉ có tác dụng với vi khuẩn, không chữa được cảm lạnh, cúm hay các bệnh do virus khác.",
    ],
    "cong-dung": [
      "Azithromycin là kháng sinh nhóm macrolid, dùng để điều trị một số nhiễm khuẩn như viêm phế quản, viêm phổi, viêm họng, viêm amidan, viêm xoang, viêm tai giữa, nhiễm khuẩn da, và một số bệnh lây truyền qua đường tình dục (như chlamydia).",
    ],
    "cach-dung": [
      "Azithromycin có dạng viên nén và bột pha hỗn dịch uống. Thuốc thường được uống một lần mỗi ngày trong 1 đến 5 ngày, lúc no hoặc lúc đói. Một số bệnh chỉ cần một liều duy nhất.",
      "Với hỗn dịch, lắc kỹ chai trước mỗi lần dùng và đo liều bằng dụng cụ đi kèm. Liều cho trẻ em được tính theo cân nặng.",
      "Nếu bị nôn trong vòng một giờ sau khi uống, hãy hỏi bác sĩ trước khi uống liều khác.",
      "Hãy uống đủ liệu trình bác sĩ kê, kể cả khi đã thấy khỏe hơn. Vì thuốc tồn tại lâu trong cơ thể, hiệu quả vẫn tiếp tục vài ngày sau liều cuối.",
    ],
    "cong-dung-khac": [
      "Azithromycin đôi khi được dùng để phòng hoặc điều trị một số nhiễm khuẩn khác, ví dụ ho gà, bệnh Legionnaires, tiêu chảy du lịch, nhiễm H. pylori, bệnh Lyme, hoặc phòng viêm nội tâm mạc trước thủ thuật nha khoa ở người dị ứng penicillin. Hãy hỏi bác sĩ hoặc dược sĩ để biết thêm.",
    ],
    "than-trong": [
      "Trước khi dùng azithromycin, hãy báo cho bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng dị ứng với azithromycin, clarithromycin, erythromycin hoặc kháng sinh nhóm macrolid khác;",
        "từng bị vàng da hoặc bệnh gan khi dùng azithromycin;",
        "đang dùng thuốc khác, đặc biệt là thuốc chống đông (như warfarin), digoxin, nelfinavir, thuốc chống loạn nhịp (như amiodaron, sotalol), thuốc chống loạn thần, ciclosporin, hoặc colchicin;",
        "đang dùng thuốc kháng axit có nhôm hoặc magnesi: không uống cùng lúc với azithromycin, hãy hỏi dược sĩ nên uống cách nhau bao lâu;",
        "có bệnh gan, bệnh thận, suy tim hoặc bệnh tim khác, khoảng QT kéo dài (bản thân hoặc người trong gia đình), kali hoặc magnesi máu thấp, nhiễm khuẩn huyết, xơ nang, hoặc bệnh nhược cơ;",
        "đang mang thai, dự định mang thai hoặc đang cho con bú.",
      ],
    ],
    "an-uong": [
      "Không cần kiêng ăn đặc biệt. Có thể uống thuốc trong bữa ăn nếu thấy khó chịu ở dạ dày.",
    ],
    "quen-lieu": [
      "Uống liều đã quên ngay khi nhớ ra. Nếu đã gần đến giờ uống liều kế tiếp thì bỏ qua liều đã quên. Không uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Tác dụng phụ thường gặp: tiêu chảy, buồn nôn, nôn, đau bụng, nhức đầu. Hãy báo bác sĩ nếu các triệu chứng này nặng hoặc không hết.",
      "Hãy đi khám ngay nếu gặp:",
      [
        "tim đập nhanh, đập mạnh hoặc không đều, choáng váng, ngất;",
        "phát ban, nổi mề đay, phồng rộp hoặc bong tróc da, sốt, sưng mặt, môi, lưỡi, khó thở;",
        "tiêu chảy nặng, phân lỏng nhiều nước hoặc có máu, đau quặn bụng, sốt (có thể xảy ra cả khi đã ngưng thuốc vài tháng);",
        "da hoặc mắt vàng, nước tiểu sẫm màu, mệt lả bất thường, chảy máu hoặc bầm tím bất thường;",
        "yếu cơ bất thường, mắt đỏ và sưng;",
        "trẻ dưới 6 tuần tuổi nôn hoặc quấy khóc khi bú.",
      ],
    ],
    "bao-quan": [
      "Giữ thuốc trong bao bì gốc, đậy kín, ở nhiệt độ phòng, tránh ẩm và nóng, xa tầm tay trẻ em.",
      "Hỗn dịch đã pha cũng để ở nhiệt độ phòng. Bỏ phần còn thừa sau khi đã uống liều cuối cùng.",
      "Không vứt thuốc thừa vào bồn cầu. Hãy hỏi nhà thuốc hoặc cơ sở y tế về cách thải bỏ phù hợp.",
    ],
    "qua-lieu": [
      "Nếu nghi ngờ quá liều hoặc có người bất tỉnh, co giật, khó thở, hãy gọi cấp cứu 115 hoặc đến cơ sở y tế gần nhất ngay.",
    ],
    "thong-tin-khac": [
      "Đừng đưa thuốc của mình cho người khác dùng. Đơn thuốc này chỉ dành cho đợt nhiễm khuẩn hiện tại của bạn. Nếu vẫn còn triệu chứng sau khi dùng hết thuốc, hãy đi khám lại.",
    ],
    "biet-duoc": [
      ["Zithromax®", "Azicine®"],
    ],
  },
};
