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
    ],
    "canh-bao": [
      "Paracetamol an toàn khi dùng đúng liều, nhưng uống quá liều có thể làm hỏng gan, thậm chí gây tử vong. Điều đáng sợ là quá liều thường xảy ra một cách vô tình.",
      "Chuyện hay gặp nhất: đang uống viên hạ sốt, thấy nghẹt mũi lại uống thêm gói thuốc cảm, mà gói thuốc cảm đó cũng có paracetamol. Trước khi uống thêm bất kỳ thuốc cảm, thuốc ho, thuốc giảm đau nào, hãy lật vỏ hộp xem thành phần có chữ “paracetamol” hay “acetaminophen” không.",
    ],
    "cong-dung": [
      "Paracetamol (người Mỹ gọi là acetaminophen) là thuốc giảm đau, hạ sốt quen thuộc nhất trong tủ thuốc gia đình. Thuốc dùng cho các cơn đau nhẹ đến vừa như nhức đầu, đau răng, đau mỏi cơ, đau bụng kinh, đau người khi cảm cúm, và để hạ sốt.",
      "Hãy hình dung paracetamol như người “hạ âm lượng” tín hiệu đau và hạ nhiệt độ cơ thể đang bị đẩy lên khi sốt. Thuốc giúp bạn dễ chịu hơn, nhưng không chữa nguyên nhân gây đau hay gây sốt.",
      "Khác với ibuprofen hay naproxen, paracetamol gần như không chống viêm. Bù lại, thuốc ít gây đau dạ dày hơn, nên thường là lựa chọn đầu tiên cho nhiều người.",
    ],
    "cach-dung": [
      "Ở nhà thuốc bạn sẽ gặp đủ dạng: viên nén, viên sủi, viên nhai, gói bột, siro cho trẻ và viên đặt hậu môn. Dạng nào thì thành phần chính vẫn là paracetamol, chỉ khác cách đưa vào người.",
      "Với người lớn khỏe mạnh, mức thường dùng là 1–2 viên 500 mg mỗi lần, mỗi lần cách nhau ít nhất 4 giờ, và không quá 8 viên (tức 4 g) trong 24 giờ. Người nặng dưới 50 kg, người có bệnh gan hoặc hay uống rượu có thể cần liều thấp hơn, hãy hỏi bác sĩ hoặc dược sĩ.",
      "Với trẻ em, liều tính theo cân nặng và tuổi, không phải theo “nửa viên của người lớn”. Hãy đo bằng xi lanh hoặc cốc chia vạch đi kèm hộp siro, đừng dùng muỗng ăn cơm vì mỗi cái mỗi khác.",
      "Thuốc thường bắt đầu có tác dụng sau khoảng 30 phút đến 1 giờ. Nếu chưa thấy đỡ, đừng vội uống thêm, hãy đợi đủ khoảng cách giữa hai liều.",
      "Ngưng thuốc và đi khám nếu đau kéo dài hơn vài ngày, sốt không giảm sau khoảng 3 ngày, hoặc có triệu chứng mới. Trẻ dưới 3 tháng tuổi bị sốt thì nên đưa đi khám ngay, không tự cho uống thuốc.",
    ],
    "cong-dung-khac": [
      "Đôi khi bác sĩ dùng paracetamol cho những mục đích khác ngoài các trường hợp kể trên. Nếu được kê đơn mà chưa rõ lý do, cứ hỏi lại bác sĩ hoặc dược sĩ.",
    ],
    "than-trong": [
      "Trước khi dùng, hãy nói với bác sĩ hoặc dược sĩ nếu bạn:",
      [
        "từng bị dị ứng với paracetamol hoặc thành phần nào đó của thuốc;",
        "đang dùng thuốc khác, nhất là thuốc chống đông máu (như warfarin), thuốc chống động kinh, hoặc bất kỳ sản phẩm nào khác có paracetamol;",
        "có bệnh gan, nghiện rượu, hoặc thường uống từ ba ly rượu bia trở lên mỗi ngày;",
        "đang ăn kiêng muối: viên sủi chứa khá nhiều muối (natri), nên chọn dạng viên thường;",
        "đang mang thai hoặc cho con bú. Paracetamol thường là thuốc giảm đau được chọn đầu tiên khi mang thai, nhưng vẫn nên dùng liều thấp nhất, thời gian ngắn nhất.",
      ],
      "Hiếm gặp nhưng nguy hiểm: paracetamol có thể gây phản ứng da nặng. Nếu da đỏ lên, phồng rộp hoặc bong tróc, ngưng thuốc và đi khám ngay.",
    ],
    "an-uong": [
      "Không cần kiêng món gì đặc biệt. Bạn uống thuốc lúc đói hay lúc no đều được.",
      "Về rượu bia: một vài ly thỉnh thoảng thì thường không sao nếu bạn dùng đúng liều. Nhưng nếu nhậu nhiều hoặc uống thường xuyên, gan đã phải làm việc vất vả, cộng thêm paracetamol sẽ dễ quá tải hơn, hãy hỏi bác sĩ trước.",
    ],
    "quen-lieu": [
      "Paracetamol thường chỉ dùng khi cần, nên ít khi có chuyện “quên liều”. Nếu bạn đang uống theo giờ và lỡ quên, hãy uống khi nhớ ra, miễn là đã cách liều trước ít nhất 4 giờ. Đừng bao giờ uống gấp đôi để bù.",
    ],
    "tac-dung-phu": [
      "Ở liều đúng, đa số người dùng không gặp vấn đề gì. Hiếm khi có phản ứng nặng; hãy đi khám ngay nếu thấy:",
      [
        "nổi mẩn, mề đay, ngứa, sưng mặt, môi, lưỡi hoặc họng;",
        "khó thở, khó nuốt;",
        "vàng da, vàng mắt, nước tiểu sẫm màu, đau vùng bụng trên bên phải;",
        "da đỏ, phồng rộp hoặc bong tróc.",
      ],
    ],
    "bao-quan": [
      "Cất thuốc trong vỏ hộp gốc, đậy kín, ở nơi khô mát và xa tầm tay trẻ em. Đừng để trong phòng tắm vì hơi nóng ẩm làm thuốc nhanh hỏng. Siro cho trẻ có vị ngọt, nên càng phải cất kỹ để bé không tự lấy uống.",
      "Thuốc thừa hoặc hết hạn thì không đổ xuống bồn cầu. Hỏi nhà thuốc hoặc trạm y tế gần nhà về cách bỏ thuốc an toàn.",
    ],
    "qua-lieu": [
      "Gan xử lý paracetamol giống một nhà máy có đội dọn rác: mỗi liều thuốc sinh ra một ít chất độc, và đội dọn rác sẽ dọn sạch. Khi uống quá nhiều, đội dọn rác không làm xuể, chất độc tích lại và phá hỏng gan.",
      "Vì vậy, nếu nghĩ mình hoặc người nhà đã uống quá liều, hãy gọi 115 hoặc đến bệnh viện ngay, kể cả khi đang thấy bình thường. Dấu hiệu hỏng gan thường chỉ lộ ra sau một đến vài ngày, trong khi thuốc giải hiệu quả nhất nếu được dùng sớm trong vài giờ đầu. Nhớ mang theo vỏ thuốc.",
      "Triệu chứng có thể gặp: buồn nôn, nôn, chán ăn, vã mồ hôi, mệt lả, đau bụng trên bên phải, vàng da, vàng mắt, nước tiểu sẫm màu.",
    ],
    "thong-tin-khac": [
      "Nếu phải làm xét nghiệm, hãy báo cho nhân viên y tế là bạn đang dùng paracetamol.",
      "Nên giữ một danh sách các thuốc mình đang dùng, kể cả thuốc mua không cần đơn, vitamin và thực phẩm chức năng, rồi mang theo mỗi lần đi khám.",
    ],
    "hoi-nhanh": [
      "Sốt bao nhiêu độ thì nên uống? Không có một con số cố định. Thuốc dùng để giúp người bệnh dễ chịu hơn, nên khi sốt làm bạn hoặc bé mệt, khó ngủ, quấy khóc thì có thể dùng. Sốt nhẹ mà vẫn ăn chơi bình thường thì chưa cần vội.",
      "Uống rồi mà vẫn còn sốt thì sao? Paracetamol thường hạ được khoảng một đến hai độ, không phải lúc nào cũng về hẳn bình thường. Đừng uống thêm khi chưa đủ 4 giờ; có thể lau mát, mặc đồ thoáng, uống nhiều nước.",
      "Có thể uống chung với ibuprofen không? Hai thuốc thuộc hai nhóm khác nhau nên đôi khi bác sĩ cho dùng cùng hoặc xen kẽ. Tuy vậy, cách này dễ nhầm liều, nhất là với trẻ, nên chỉ làm khi đã hỏi bác sĩ hoặc dược sĩ.",
      "Viên sủi có mạnh hơn viên thường không? Không. Cùng 500 mg thì tác dụng như nhau; viên sủi chỉ dễ uống hơn và có thể ngấm nhanh hơn một chút, nhưng chứa nhiều muối hơn.",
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
