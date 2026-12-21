// Excipient articles, keyed by slugify(name). Written in plain Vietnamese from the Handbook of Pharmaceutical Excipients, 6th ed. (2009).
// Each section is a list of paragraphs; a nested array becomes a bullet list. page = Handbook printed page; vnPage = page in the Vietnamese reference.
const EXCIPIENT_ARTICLES = {
 "acacia-gom-arabic": {
  "la-gi": [
   "Gôm arabic (còn gọi là gôm acacia hay gôm talha) là nhựa khô lấy từ cây keo, ở dạng vảy, hạt hoặc bột màu trắng ngà, không mùi, vị nhạt. Về bản chất, đây là một khối đường phức tạp kết hợp với calci, magnesi và kali.",
   "Bạn có thể đã ăn gôm arabic mà không biết: trên nhãn thực phẩm nó mang mã E414. Ngành thực phẩm, bánh kẹo và mỹ phẩm dùng nó để làm đặc, giữ hỗn hợp không bị tách lớp và tạo nhũ."
  ],
  "vai-tro": [
   "Gôm arabic tan chậm trong nước và tạo ra dung dịch sánh. Nhờ vậy nó làm được mấy việc:",
   [
    "Tạo nhũ: giúp dầu và nước trộn được với nhau mà không tách lớp. Không có chất này, một thuốc dạng nhũ tương để lâu sẽ tách thành lớp dầu nổi trên mặt.",
    "Tạo dịch treo (hỗn dịch): làm nước sánh lại để bột thuốc không tan lơ lửng đều, không lắng hết xuống đáy chai. Nhờ đó mỗi lần lắc rồi rót, bạn lấy được lượng thuốc đều nhau.",
    "Tá dược dính: giúp bột thuốc kết lại thành viên chắc. Theo Handbook, nếu dùng không khéo, viên có thể cứng quá và lâu rã.",
    "Làm viên ngậm, kẹo ngậm: dung dịch gôm đặc khi khô lại sẽ thành khối dẻo như cao su hoặc cứng như thủy tinh."
   ]
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc uống và thuốc bôi: nhũ tương, hỗn dịch, viên ngậm, kẹo ngậm, một số viên nén và viên đặt dưới lưỡi hay ngậm ở má."
  ],
  "an-toan": [
   "Theo Handbook, gôm arabic về cơ bản được xem là không độc. WHO không cần đặt mức giới hạn hằng ngày khi dùng làm phụ gia thực phẩm, vì lượng dùng thông thường không được coi là có hại cho sức khỏe.",
   "Có một số ít trường hợp quá mẫn (dị ứng) khi hít hoặc nuốt phải. Trước đây gôm arabic từng được dùng trong thuốc tiêm và đã gây phản ứng phản vệ nặng, nên ngày nay không còn dùng đường tiêm nữa."
  ],
  "luu-y": [
   "Người từng bị dị ứng với gôm arabic (E414) nên đọc kỹ thành phần thuốc và báo cho dược sĩ."
  ],
  "page": 1,
  "vnPage": 25
 },
 "kali-acesulfam": {
  "la-gi": [
   "Kali acesulfam (hay “acesulfam K”) là chất tạo vị ngọt tổng hợp, dạng bột tinh thể trắng, không mùi, vị rất ngọt. Nó ngọt gấp khoảng 180 đến 200 lần đường kính (sucrose), ngang với aspartam.",
   "Trên nhãn thực phẩm, chất này mang mã E950. Bạn sẽ gặp nó trong đồ uống, thực phẩm, gói chất làm ngọt để bàn và cả kem đánh răng."
  ],
  "vai-tro": [
   "Nhiều hoạt chất có vị đắng hoặc khó uống. Kali acesulfam được thêm vào để thuốc dễ uống hơn, nhất là thuốc nước, bột pha và viên. Vì quá ngọt nên chỉ cần một lượng rất nhỏ, không làm tăng đường như khi dùng đường kính.",
   "Chất này còn làm hương vị của thuốc đậm hơn và che bớt vị khó chịu. Khi trộn với aspartam, độ ngọt cộng hưởng mạnh hơn từng chất riêng lẻ. Chất này cũng khá bền: đun nóng tiệt trùng không làm đổi vị ngọt.",
   "Một điểm đáng biết: chất tạo ngọt mạnh chỉ thay được vị ngọt. Nó không thay được phần “thể tích”, độ sánh và khả năng chống hỏng mà đường mang lại khi bỏ đường ra khỏi công thức."
  ],
  "thuoc-nao": [
   "Bột pha uống, viên nén, thuốc nước, sản phẩm vitamin, thuốc pha chế tại nhà thuốc thay cho đường, và kem đánh răng."
  ],
  "an-toan": [
   "Theo Handbook, kali acesulfam được xem là tương đối không độc và không gây kích ứng. Cơ thể không chuyển hóa nó mà thải nhanh ra nước tiểu ở dạng nguyên vẹn. Nghiên cứu dài hạn trên chuột và chó không thấy dấu hiệu gây đột biến hay gây ung thư.",
   "WHO đặt mức chấp nhận hằng ngày (ADI) đến 15 mg cho mỗi kg cân nặng. Lượng có trong một liều thuốc nhỏ hơn mức này rất nhiều."
  ],
  "hoi-nhanh": [
   "Người tiểu đường uống thuốc có kali acesulfam được không? Theo Handbook, chất này không bị cơ thể chuyển hóa mà thải nguyên vẹn ra nước tiểu, nên nó không cung cấp đường như đường kính. Các thành phần khác của thuốc thì vẫn cần xem riêng."
  ],
  "page": 3,
  "vnPage": 352
 },
 "acid-acetic-bang": {
  "la-gi": [
   "Acid acetic là acid có trong giấm, mang mã E260 trên nhãn thực phẩm. “Acid acetic băng” là dạng gần như nguyên chất: chất lỏng trong suốt, mùi hăng, dễ bay hơi, gặp lạnh có thể đông thành khối tinh thể như băng (nên mới có tên này).",
   "Theo Handbook, mỗi ngày một người ăn vào khoảng 1 g acid acetic từ thức ăn."
  ],
  "vai-tro": [
   "Nhiều hoạt chất chỉ bền hoặc chỉ tan tốt ở một độ chua nhất định (pH). Acid acetic được dùng để chỉnh độ chua đó. Khi đi kèm với muối acetat (như natri acetat), nó tạo thành hệ đệm, giúp pH của thuốc giữ ổn định thay vì thay đổi theo thời gian.",
   "Acid acetic cũng được cho là có chút tác dụng kháng khuẩn, kháng nấm."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009), acid acetic có mặt trong thuốc tiêm, thuốc nhỏ mũi, thuốc nhỏ mắt và nhiều dạng thuốc khác (cả thuốc uống)."
  ],
  "an-toan": [
   "Ở lượng dùng để chỉnh pH trong thuốc, acid acetic được xem là tương đối không độc và không gây kích ứng.",
   "Nguy hiểm nằm ở dạng đậm đặc: acid acetic băng hoặc dung dịch trên 50% có tính ăn mòn, làm tổn thương da, mắt, mũi và miệng. Nuốt phải gây kích ứng dạ dày nặng. Đây là mối lo của người làm việc với hóa chất, không phải của người uống thuốc."
  ],
  "page": 5
 },
 "aceton": {
  "la-gi": [
   "Aceton là chất lỏng trong suốt, không màu, mùi hơi ngọt, rất dễ bay hơi và dễ cháy. Đây là một dung môi, tức chất lỏng dùng để hòa tan các chất khác."
  ],
  "vai-tro": [
   "Aceton chủ yếu là công cụ trong quá trình sản xuất:",
   [
    "Hòa tan hoạt chất hoặc tá dược trong thuốc bôi ngoài da.",
    "Làm ướt bột khi tạo hạt trước lúc dập viên. Cách này hữu ích với hoạt chất dễ hỏng khi gặp nước, vì có thể dùng aceton thay cho nước.",
    "Chiết hoạt chất từ dược liệu: vì aceton sôi ở nhiệt độ thấp, có thể chiết mà không cần đun nóng nhiều, giữ được các chất kém chịu nhiệt."
   ]
  ],
  "thuoc-nao": [
   "Theo Handbook (2009), aceton có trong danh sách tá dược của FDA cho dung dịch hít, viên nén uống và thuốc bôi."
  ],
  "an-toan": [
   "Handbook xếp aceton là chất độc vừa phải. Nó gây kích ứng da (vì làm mất lớp dầu tự nhiên trên da) và kích ứng mắt mạnh. Hít lâu có thể gây nhức đầu, buồn nôn, nôn và kích ứng đường hô hấp.",
   "Những cảnh báo này chủ yếu dành cho người tiếp xúc với aceton nguyên chất khi sản xuất. Vì vậy công nhân được khuyên đeo găng, kính và mặt nạ."
  ],
  "page": 7
 },
 "acetyltributyl-citrat": {
  "la-gi": [
   "Acetyltributyl citrat (viết tắt ATBC) là chất lỏng sánh như dầu, gần như không màu, không mùi. Nó được làm từ acid citric (acid trong quả chanh) gắn với butanol rồi với acid acetic.",
   "Ngoài ngành dược, ATBC còn dùng làm chất hóa dẻo trong màng bọc thực phẩm."
  ],
  "vai-tro": [
   "Nhiều viên thuốc được phủ một lớp màng mỏng bằng polyme. Lớp màng này có thể che vị đắng, giúp thuốc tan chậm và đều, hoặc giúp thuốc đi qua dạ dày rồi mới tan ở ruột (viên bao tan trong ruột).",
   "Màng polyme khi khô thường cứng và giòn, dễ nứt. Màng nứt thì thuốc thoát ra sai chỗ, sai lúc. ATBC được thêm vào để làm màng mềm dẻo hơn, giống như thêm chút dầu vào bột làm bánh cho bánh khỏi giòn vỡ."
  ],
  "thuoc-nao": [
   "Lớp bao của viên nén, viên nang, vi hạt và cốm: loại giải phóng nhanh, giải phóng kéo dài, bao tan trong ruột và loại bao để che vị."
  ],
  "an-toan": [
   "Theo Handbook, ATBC được xem là tương đối không độc và không gây kích ứng ở lượng dùng trong thuốc. Tuy nhiên, nuốt lượng lớn có thể gây hại.",
   "Handbook cũng ghi nhận ATBC có thể thấm từ màng bọc PVC sang thực phẩm nhiều chất béo như dầu ô liu."
  ],
  "page": 8
 },
 "acetyltriethyl-citrat": {
  "la-gi": [
   "Acetyltriethyl citrat (viết tắt ATEC) là chất lỏng sánh như dầu, gần như không màu, không mùi. Đây là “người anh em” của acetyltributyl citrat, cũng làm từ acid citric."
  ],
  "vai-tro": [
   "ATEC giúp lớp màng bao viên thuốc mềm dẻo, không nứt vỡ. Lớp màng còn nguyên vẹn thì mới làm đúng việc của nó: che vị đắng, cho thuốc tan từ từ, hoặc giữ thuốc qua dạ dày rồi mới tan ở ruột.",
   "Nó cũng được dùng trong những hệ thuốc mà hoạt chất phải thấm dần qua một lớp màng để giải phóng đều theo thời gian."
  ],
  "thuoc-nao": [
   "Lớp bao của viên nén, viên nang, vi hạt và cốm, gồm cả loại giải phóng kéo dài và loại bao tan trong ruột."
  ],
  "an-toan": [
   "Theo Handbook, ATEC được xem là không độc và không gây kích ứng ở lượng dùng trong thuốc uống, nhưng nuốt lượng lớn có thể gây hại. Theo Handbook (2009), Mỹ cho phép dùng chất này trong màng tiếp xúc trực tiếp với thực phẩm."
  ],
  "page": 10
 },
 "acid-adipic": {
  "la-gi": [
   "Acid adipic là một acid hữu cơ dạng bột tinh thể trắng, không mùi, không hút ẩm. Trên nhãn thực phẩm nó mang mã E355. Ngành thực phẩm dùng nó làm chất tạo xốp, chỉnh độ chua và tạo vị."
  ],
  "vai-tro": [
   "Trong thuốc, acid adipic chủ yếu dùng để chỉnh độ chua (pH) và làm hệ đệm, giúp pH ổn định. Điều này quan trọng vì nhiều hoạt chất chỉ bền ở một khoảng pH nhất định.",
   "Các nhà bào chế còn thử cho acid adipic vào viên giải phóng kéo dài. Lý do: nhiều hoạt chất tan nhanh hay chậm tùy độ chua của môi trường, mà dạ dày thì chua còn ruột thì ít chua. Acid adipic giữ cho bên trong viên có độ chua ổn định, nhờ đó thuốc nhả ra đều hơn dù viên đang ở đoạn nào của đường tiêu hóa."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc tiêm bắp, tiêm tĩnh mạch, thuốc đặt âm đạo, và một loại viên ngậm ở Anh."
  ],
  "an-toan": [
   "Acid adipic được dùng trong cả thực phẩm và thuốc. Các cảnh báo trong Handbook nói về dạng nguyên chất: độc khi tiêm vào ổ bụng (thí nghiệm trên động vật), độc vừa phải qua các đường khác, gây kích ứng mắt mạnh và có thể gây hen nghề nghiệp ở người làm việc với bột này. Vì vậy công nhân cần đeo kính, găng và mặt nạ."
  ],
  "page": 11
 },
 "thach-agar": {
  "la-gi": [
   "Agar là chất keo lấy từ tảo đỏ, ở dạng sợi hoặc bột, không mùi, không vị, màu từ trong suốt đến vàng nhạt. Khi ẩm thì dai, khi khô thì giòn. Trên nhãn thực phẩm nó mang mã E406.",
   "Tính chất nổi bật của agar là hút nước và tạo thành gel, giống món thạch rau câu quen thuộc. Vì vậy thực phẩm dùng agar rất nhiều để làm ổn định và làm đặc."
  ],
  "vai-tro": [
   "Trong thuốc, agar ít được dùng hơn trong thực phẩm, nhưng có thể làm nhiều việc:",
   [
    "Làm đặc dung dịch nước và giữ cho bột thuốc lơ lửng đều trong hỗn dịch, để mỗi lần rót ra có lượng thuốc như nhau.",
    "Tá dược dính trong viên nén; có nghiên cứu còn cho thấy nó giúp viên rã.",
    "Làm nền cho viên đặt hậu môn loại không chảy và không rã.",
    "Được nghiên cứu cho viên giải phóng kéo dài: lớp gel agar làm thuốc thoát ra chậm. Có loại viên “nổi” trong dạ dày nhờ không khí bị giữ trong mạng gel."
   ]
  ],
  "thuoc-nao": [
   "Theo Handbook (2009), agar có trong một số ít viên nén uống và thuốc bôi."
  ],
  "an-toan": [
   "Theo Handbook, agar được xem là tương đối không độc và không gây kích ứng khi dùng làm tá dược."
  ],
  "page": 13
 },
 "albumin": {
  "la-gi": [
   "Albumin là protein có sẵn trong máu người, chiếm khoảng 60% lượng protein của huyết tương. Albumin dùng trong thuốc được tách từ huyết tương của người hiến máu khỏe mạnh và bán dưới dạng dung dịch vô khuẩn.",
   "Albumin vừa là thuốc (truyền cho người bệnh) vừa là tá dược. Bài này nói về vai trò tá dược."
  ],
  "vai-tro": [
   "Một số thuốc tiêm có hoạt chất là protein hoặc enzym. Những phân tử này rất “mong manh”: dễ bị biến dạng, vón cục hoặc bám vào thành lọ, khiến thuốc mất tác dụng. Albumin được thêm vào để giữ chúng ổn định trong lọ thuốc, với lượng rất nhỏ (từ khoảng 0,003% đến vài phần trăm).",
   "Albumin còn được dùng trong nghiên cứu để làm các hạt siêu nhỏ (vi cầu, vi nang) chứa thuốc."
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc tiêm: tiêm tĩnh mạch, truyền tĩnh mạch, tiêm dưới da. Theo Handbook (2009), albumin cũng có trong một số viên nén và lớp bao viên."
  ],
  "an-toan": [
   "Theo Handbook, khi làm tá dược, albumin về cơ bản được xem là không độc và không gây kích ứng.",
   "Khi truyền albumin (lượng lớn hơn nhiều so với lượng tá dược), phản ứng có hại hiếm gặp, gồm buồn nôn, nôn, tăng tiết nước bọt, ớn lạnh, sốt, nổi mề đay, phát ban. Có thể xảy ra dị ứng, kể cả sốc phản vệ."
  ],
  "luu-y": [
   "Handbook nêu: truyền albumin chống chỉ định ở người thiếu máu nặng hoặc suy tim. Với người chạy thận nhân tạo và trẻ sinh non, nên dùng loại dung dịch albumin có hàm lượng nhôm thấp."
  ],
  "page": 14,
  "vnPage": 78
 },
 "alcol-ethanol": {
  "la-gi": [
   "Ethanol chính là “cồn”, cũng là loại rượu có trong bia, rượu. Đây là chất lỏng trong suốt, không màu, dễ bay hơi, mùi nhẹ đặc trưng và vị cay nóng. Trong Handbook, “alcohol” là ethanol khoảng 95–96%."
  ],
  "vai-tro": [
   "Ethanol là một trong những tá dược dùng rộng rãi nhất:",
   [
    "Dung môi: hòa tan những hoạt chất không tan trong nước, nên gặp trong thuốc nước uống, thuốc tiêm, thuốc bôi, và dùng để chiết dược liệu.",
    "Chất bảo quản: ngăn vi sinh vật phát triển trong thuốc nước.",
    "Sát khuẩn: dung dịch cồn pha loãng trong nước (khoảng 60–90%) diệt khuẩn tốt, tốt nhất quanh mức 70%.",
    "Giúp thuốc thấm qua da: trong miếng dán và thuốc bôi, ethanol giúp hoạt chất đi qua lớp da dễ hơn."
   ]
  ],
  "thuoc-nao": [
   "Rất nhiều dạng: siro, thuốc nước, hỗn dịch, viên nang, viên nén, thuốc tiêm, thuốc dạng hít, thuốc dùng cho mũi và cho mắt, thuốc bôi, miếng dán, thuốc đặt hậu môn và sản phẩm nha khoa."
  ],
  "an-toan": [
   "Ethanol hấp thu nhanh qua đường tiêu hóa và được gan chuyển hóa. Nó ức chế thần kinh trung ương: uống lượng vừa phải có thể gây say (mất phối hợp, nhìn mờ, nói lắp); lượng lớn có thể gây hạ thân nhiệt, hạ đường huyết, hôn mê, ức chế hô hấp.",
   "Handbook nhấn mạnh rằng ngộ độc ethanol thường do uống rượu bia, nhưng nhiều thuốc cũng chứa ethanol làm dung môi; uống những thuốc đó với lượng đủ lớn cũng có thể gây say.",
   "Thuốc bôi chứa trên 50% cồn có thể gây kích ứng da. Tiêm thuốc có nồng độ cồn cao gây đau tại chỗ tiêm."
  ],
  "luu-y": [
   "Trẻ em: theo Handbook (2009), ở Mỹ lượng cồn tối đa trong thuốc không kê đơn là 10% cho người từ 12 tuổi, 5% cho trẻ 6–12 tuổi và 0,5% cho trẻ dưới 6 tuổi. Con số giảm dần theo tuổi cho thấy trẻ nhỏ nhạy cảm với cồn hơn.",
   "Người cần tránh rượu bia vì bất kỳ lý do gì nên đọc thành phần thuốc nước, siro để xem có ethanol hay không, và hỏi dược sĩ khi cần."
  ],
  "page": 17,
  "vnPage": 80
 },
 "acid-alginic": {
  "la-gi": [
   "Acid alginic là chất lấy từ rong biển (tảo nâu), dạng bột sợi màu trắng đến vàng nhạt, gần như không mùi, không vị. Trên nhãn thực phẩm nó mang mã E400.",
   "Đặc điểm nổi bật: acid alginic không tan trong nước nhưng trương nở mạnh, hút được lượng nước gấp hàng trăm lần khối lượng của nó."
  ],
  "vai-tro": [
   [
    "Trong viên nén và viên nang: vừa là tá dược dính (giúp bột kết thành viên) vừa là tá dược rã. Khi viên gặp nước, acid alginic trương lên và đẩy viên vỡ ra, giúp thuốc giải phóng nhanh. Lượng dùng thường chỉ khoảng 1–5% trong công thức.",
    "Trong kem, gel, bột nhão: làm đặc, giữ bột lơ lửng, giúp nhũ tương dầu trong nước không tách lớp.",
    "Trong thuốc chống trào ngược: alginat cùng thuốc kháng acid tạo một lớp gel nổi trên mặt dịch dạ dày, như chiếc bè, cản acid trào ngược lên thực quản."
   ]
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, kem, gel, bột nhão, thuốc dùng cho mắt (theo Handbook 2009), và một số thuốc kháng acid, chống trào ngược."
  ],
  "an-toan": [
   "Theo Handbook, acid alginic được xem là không độc và không gây kích ứng, dù dùng quá nhiều qua đường uống có thể gây hại. WHO không đặt mức giới hạn hằng ngày cho acid alginic và các muối của nó, vì lượng dùng và lượng sẵn có trong thức ăn không được coi là nguy hại.",
   "Bụi alginat từng bị nghi gây hen ở công nhân sản xuất, nhưng các ca này dường như do bụi rong biển chưa chế biến chứ không phải alginat tinh khiết."
  ],
  "page": 20,
  "vnPage": 36
 },
 "polyester-mach-thang-pla-plga": {
  "la-gi": [
   "Đây là một nhóm polyme (nhựa) tổng hợp, làm từ acid lactic, acid glycolic hoặc caprolacton. Các tên viết tắt hay gặp: PLA (polylactid), PLGA (polylactid-co-glycolid), PCL (polycaprolacton).",
   "Điểm đặc biệt: trong môi trường có nước, chúng tự phân hủy dần thành các acid không độc, rồi cuối cùng thành khí carbonic và nước. Nói cách khác, đây là loại nhựa “tự tiêu” trong cơ thể."
  ],
  "vai-tro": [
   "Nhờ tự tiêu, các polyester này được dùng làm “vỏ chứa” thuốc đặt vào trong cơ thể. Thuốc được nhốt trong polyme và thoát ra dần khi polyme phân hủy, nên một lần tiêm hoặc cấy có thể cho tác dụng kéo dài, sau đó vỏ chứa tự biến mất, không cần lấy ra. Cách này dùng cho cả người lẫn thú y.",
   "Bằng cách đổi tỉ lệ các thành phần và kích thước phân tử, nhà sản xuất chỉnh được tốc độ phân hủy, từ đó chỉnh tốc độ nhả thuốc."
  ],
  "thuoc-nao": [
   "Thuốc cấy dạng que, trụ, màng, sợi, viên nhỏ; thuốc tiêm dạng vi cầu, vi nang, hạt nano, gel tiêm. Chúng còn dùng làm dụng cụ y tế như ốc, vít, đinh tự tiêu."
  ],
  "an-toan": [
   "Theo Handbook, các polyester này được xem là tương thích sinh học, sản phẩm phân hủy không độc, không gây ung thư, không gây quái thai, và nhìn chung rất ít nguy hại.",
   "Chúng dễ bị nước phân hủy, nên nguyên liệu phải được bảo quản kín, khô và lạnh (sách ghi từ 0°C trở xuống), và để thăng bằng nhiệt độ với phòng rồi mới mở thùng."
  ],
  "page": 23,
  "vnPage": 519
 },
 "alitam": {
  "la-gi": [
   "Alitam là chất tạo ngọt tổng hợp dạng bột tinh thể trắng, được phát triển từ đầu những năm 1980. Nó ngọt gấp khoảng 2.000 lần đường kính và gần như không cung cấp năng lượng ở lượng dùng thực tế.",
   "Theo Handbook (2009), alitam chủ yếu dùng trong thực phẩm và đồ uống, và được phép dùng trong thực phẩm ở một số nước như Úc, Chile, Trung Quốc, Mexico, New Zealand."
  ],
  "vai-tro": [
   "Giống các chất tạo ngọt mạnh khác, alitam có thể giúp che vị khó uống của thuốc mà chỉ cần một lượng cực nhỏ. Tuy vậy Handbook ghi nhận nó được dùng chủ yếu trong thực phẩm, nên bạn ít khi gặp chất này trên vỏ hộp thuốc."
  ],
  "thuoc-nao": [
   "Hiếm gặp trong thuốc; chủ yếu có trong thực phẩm, bánh kẹo và đồ uống."
  ],
  "an-toan": [
   "Theo Handbook, alitam được xem là tương đối không độc và không gây kích ứng. Nghiên cứu dài hạn trên động vật không thấy độc tính hay gây ung thư. Ở người, dùng 15 mg/kg mỗi ngày trong hai tuần không thấy tác dụng bất lợi.",
   "Phần lớn alitam được cơ thể tách thành acid aspartic (một acid amin bình thường) và một chất thải qua nước tiểu. WHO đặt mức chấp nhận hằng ngày đến 0,1 mg cho mỗi kg cân nặng."
  ],
  "page": 28
 },
 "dau-hanh-nhan": {
  "la-gi": [
   "Dầu hạnh nhân được ép từ hạt hạnh nhân ngọt hoặc đắng. Đây là dầu trong, không màu hoặc vàng nhạt, vị béo nhẹ như hạt. Thành phần chính là chất béo từ acid oleic. Dầu hạnh nhân cũng là dầu ăn và không dễ bị ôi."
  ],
  "vai-tro": [
   [
    "Làm mềm da: dầu tạo một lớp mỏng giữ ẩm cho da, nên có trong thuốc bôi ngoài da.",
    "Làm mềm ráy tai: được dùng trực tiếp để ráy tai dễ ra hơn.",
    "Làm dung môi dầu: một số hoạt chất tan trong dầu chứ không tan trong nước, nên cần dầu làm “dung dịch chở” chúng, kể cả trong thuốc tiêm dạng dầu và thuốc xịt mũi."
   ]
  ],
  "thuoc-nao": [
   "Thuốc bôi, thuốc xịt mũi, và một số thuốc tiêm dạng dầu."
  ],
  "an-toan": [
   "Theo Handbook, dầu hạnh nhân được ăn rộng rãi và khi dùng trong thuốc được xem là không độc, không gây kích ứng.",
   "Handbook ghi nhận một ca duy nhất: một bé 5 tháng tuổi bị viêm da dị ứng sau 2 tháng được thoa dầu hạnh nhân lên má và mông."
  ],
  "luu-y": [
   "Nếu bạn hoặc con bạn từng dị ứng với hạnh nhân, hãy đọc kỹ thành phần thuốc bôi và hỏi dược sĩ trước khi dùng."
  ],
  "page": 29
 },
 "alpha-tocopherol": {
  "la-gi": [
   "Alpha tocopherol là một dạng vitamin E, dầu sánh trong hoặc vàng nâu. Nó có tự nhiên trong các loại dầu thực vật như dầu ngô, dầu hướng dương, dầu đậu nành, dầu mầm lúa mì, và cũng được tổng hợp. Trên nhãn thực phẩm nó mang mã E307.",
   "Phần lớn alpha tocopherol trên thị trường được dùng làm nguồn vitamin E. Bài này nói về vai trò tá dược."
  ],
  "vai-tro": [
   "Dầu và chất béo khi gặp oxy trong không khí sẽ bị oxy hóa, tức bị “ôi”: đổi mùi, đổi màu, và có thể làm hỏng hoạt chất đi kèm. Alpha tocopherol được thêm một lượng rất nhỏ vào thuốc có dầu, mỡ (thường chỉ khoảng 0,001–0,05%) để chặn quá trình này, giúp thuốc giữ chất lượng đến hết hạn dùng.",
   "Nó còn hòa tan tốt nhiều hoạt chất khó tan, và đôi khi được dùng làm chất hóa dẻo hoặc chất diện hoạt. Khi dùng chung với ascorbyl palmitat hoặc lecithin, khả năng chống oxy hóa mạnh hơn."
  ],
  "thuoc-nao": [
   "Thuốc có dầu hoặc chất béo: viên nang mềm, viên nén, thuốc bôi, và theo Handbook (2009) cả một số thuốc tiêm tĩnh mạch."
  ],
  "an-toan": [
   "Theo Handbook, vitamin E được dung nạp tốt. Uống quá nhiều có thể gây nhức đầu, mệt mỏi, yếu người, rối loạn tiêu hóa, buồn nôn. Tiếp xúc da lâu và nhiều có thể gây đỏ da, viêm da tiếp xúc.",
   "Lượng dùng làm chất chống oxy hóa trong thuốc rất nhỏ so với lượng vitamin E bạn ăn vào hằng ngày từ thức ăn, nên Handbook cho rằng khó có thể gây hại."
  ],
  "page": 31,
  "vnPage": 104
 },
 "nhom-hydroxyd-ta-chat-vac-xin": {
  "la-gi": [
   "Đây là một dạng nhôm hydroxyd đặc biệt, ở dạng gel trắng, để yên thì lắng xuống từ từ. Nó được làm riêng cho vắc xin và khác với nhôm hydroxyd dùng làm thuốc kháng acid dạ dày."
  ],
  "vai-tro": [
   "Trong vắc xin, nhôm hydroxyd là “tá chất” (adjuvant): chất giúp hệ miễn dịch phản ứng mạnh hơn với vắc xin. Các thành phần của vắc xin bám lên bề mặt hạt gel nhôm. Theo Handbook, chất này kích hoạt một nhánh của hệ miễn dịch, giúp cơ thể tạo ra kháng thể.",
   "Nó còn được dùng trong sản xuất để tách một số thành phần của huyết thanh như các yếu tố đông máu."
  ],
  "thuoc-nao": [
   "Vắc xin tiêm cho người và cho động vật."
  ],
  "an-toan": [
   "Theo Handbook, chất này nhìn chung được xem là không độc. Đã có báo cáo phản ứng quá mẫn sau khi tiêm. Tiếp xúc ngoài da hoặc mắt có thể gây kích ứng nhẹ.",
   "Theo Handbook (2009), lượng nhôm trong mỗi liều vắc xin người có giới hạn: FDA (Mỹ) là 0,85 mg nhôm, WHO là 1,25 mg nhôm mỗi liều.",
   "Gel này không được để đông đá: khi bị đông, cấu trúc gel hỏng vĩnh viễn. Đây là một lý do vắc xin phải được bảo quản đúng nhiệt độ."
  ],
  "page": 34
 },
 "nhom-monostearat": {
  "la-gi": [
   "Nhôm monostearat là hợp chất của nhôm với acid béo (acid stearic, acid palmitic), dạng bột trắng mịn, xốp, hơi có mùi acid béo."
  ],
  "vai-tro": [
   [
    "Làm đặc các chế phẩm không chứa nước (như thuốc mỡ, dầu), giúp chúng có độ đặc vừa phải để bôi.",
    "Giữ cho nhũ tương (kem) không bị tách lớp dầu và nước.",
    "Dùng trong kỹ thuật vi nang: bọc thuốc trong những hạt rất nhỏ."
   ]
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc mỡ. Trong mỹ phẩm, nó có trong mascara, kem dưỡng ẩm và kem chống nắng."
  ],
  "an-toan": [
   "Theo Handbook, nhôm monostearat được xem là tương đối không độc và không gây kích ứng khi dùng làm tá dược."
  ],
  "page": 35
 },
 "nhom-oxyd": {
  "la-gi": [
   "Nhôm oxyd (alumina) là bột tinh thể trắng, rất hút ẩm. Trong tự nhiên nó có trong quặng bauxit và một số khoáng vật; trong công nghiệp nó được làm bằng cách nung nhôm hydroxyd."
  ],
  "vai-tro": [
   "Nhôm oxyd là chất hấp phụ: bề mặt của nó giữ lại các chất khác. Nhờ vậy nó được dùng để khử màu bột thuốc và giúp các thành phần phân tán đều. Handbook ghi nhận nó được dùng nhiều trong các thuốc kháng sinh.",
   "Dạng nhôm oxyd ngậm nước còn dùng làm thuốc kháng acid dạ dày, dùng trong mỹ phẩm và để tạo màu “lake” (màu nhuộm bám trên nền nhôm)."
  ],
  "thuoc-nao": [
   "Chủ yếu là viên nén; ngoài ra có trong viên đặt hậu môn, viên đặt âm đạo và que đặt niệu đạo."
  ],
  "an-toan": [
   "Theo Handbook, nhôm oxyd được xem là tương đối không độc và không gây kích ứng khi dùng làm tá dược.",
   "Hít bụi nhôm oxyd rất mịn có thể gây tổn thương phổi. Đây là nguy cơ nghề nghiệp cho người làm việc với bột, nên có giới hạn bụi ở nơi làm việc."
  ],
  "page": 37
 },
 "nhom-phosphat-ta-chat-vac-xin": {
  "la-gi": [
   "Đây là dạng gel trắng của nhôm hydroxyd, trong đó một phần nhóm hydroxyd được thay bằng nhóm phosphat. Để yên thì gel lắng xuống từ từ.",
   "Đừng nhầm với “gel nhôm phosphat” trong Dược điển Mỹ: loại đó dùng làm thuốc kháng acid dạ dày, không phải tá chất vắc xin."
  ],
  "vai-tro": [
   "Giống nhôm hydroxyd, nhôm phosphat là tá chất (adjuvant) của vắc xin. Nó giúp hệ miễn dịch phản ứng mạnh hơn với vắc xin để cơ thể tạo ra kháng thể. Bề mặt hạt gel có điện tích, nhờ đó các thành phần của vắc xin bám lên được."
  ],
  "thuoc-nao": [
   "Vắc xin tiêm cho người và cho động vật."
  ],
  "an-toan": [
   "Theo Handbook, chất này nhìn chung được xem là an toàn. Đã có báo cáo phản ứng quá mẫn sau khi tiêm. Tiếp xúc ngoài da hoặc mắt có thể gây kích ứng nhẹ.",
   "Theo Handbook (2009), lượng nhôm trong mỗi liều vắc xin người có giới hạn: 0,85 mg (FDA) và 1,25 mg (WHO). Gel không được để đông đá vì sẽ hỏng vĩnh viễn."
  ],
  "page": 38
 },
 "dung-dich-amoniac-dam-dac": {
  "la-gi": [
   "Đây là dung dịch khí amoniac hòa trong nước, trong suốt, không màu, mùi cực kỳ hăng. Dạng đậm đặc chứa khoảng một phần tư đến gần một phần ba là amoniac."
  ],
  "vai-tro": [
   "Amoniac có tính kiềm. Trong thuốc, nó được dùng để chỉnh pH hoặc làm hệ đệm. Nó gần như không bao giờ dùng ở dạng đậm đặc mà được pha loãng rất nhiều, và dạng đậm đặc chủ yếu dùng để pha ra các dung dịch loãng hơn.",
   "Dung dịch amoniac loãng còn được dùng làm thuốc: làm “muối ngửi” cho người sắp ngất tỉnh lại, và bôi lên vết côn trùng cắn."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): hỗn dịch uống và thuốc bôi, luôn ở dạng đã pha loãng."
  ],
  "an-toan": [
   "Trong thuốc, amoniac có mặt ở dạng rất loãng.",
   "Dạng đậm đặc thì nguy hiểm: nuốt phải gây đau dữ dội ở miệng, họng, dạ dày, có thể bỏng và thủng thực quản, dạ dày. Hít hơi gây hắt hơi, ho, nặng thì phù phổi. Hơi amoniac gây kích ứng mắt."
  ],
  "luu-y": [
   "Handbook ghi nhận: ngay cả dung dịch amoniac loãng bôi lên vết côn trùng cắn cũng đã gây bỏng, nhất là khi băng kín lại sau khi bôi."
  ],
  "page": 39
 },
 "amoni-alginat": {
  "la-gi": [
   "Amoni alginat là muối amoni của acid alginic, chất lấy từ rong biển. Nó ở dạng sợi, hạt hoặc bột màu trắng đến vàng nâu, tan chậm trong nước thành dung dịch sánh. Trên nhãn thực phẩm nó mang mã E404, dùng làm chất ổn định, làm đặc và tạo nhũ."
  ],
  "vai-tro": [
   [
    "Pha loãng chất màu: giúp phân tán một lượng nhỏ chất màu cho đều.",
    "Tạo nhũ: giúp dầu và nước trộn được với nhau.",
    "Tạo màng: tạo lớp màng mỏng, ví dụ trên bề mặt viên.",
    "Giữ ẩm: giúp sản phẩm không bị khô."
   ]
  ],
  "thuoc-nao": [
   "Theo Handbook (2009), amoni alginat có trong viên nén uống. Họ alginat nói chung còn dùng nhiều trong băng gạc vết thương."
  ],
  "an-toan": [
   "Theo Handbook, amoni alginat được xem là không độc và không gây kích ứng, dù dùng quá nhiều qua đường uống có thể gây hại."
  ],
  "page": 41
 },
 "amoni-clorid": {
  "la-gi": [
   "Amoni clorid là muối tinh thể không màu hoặc bột trắng, vị mặn và mát, dễ hút ẩm nên hay bị vón cục. Trên nhãn thực phẩm nó mang mã E510."
  ],
  "vai-tro": [
   "Trong thuốc uống, amoni clorid làm tăng độ chua (acid hóa), giúp đưa pH của chế phẩm về mức cần thiết.",
   "Nó còn được dùng làm hoạt chất: làm long đờm trong thuốc ho, và trong điều trị một số rối loạn để giữ nước tiểu có tính acid."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): siro và viên nén uống, thuốc nhỏ mắt, và một số thuốc ho."
  ],
  "an-toan": [
   "Muối amoni kích ứng niêm mạc dạ dày và có thể gây buồn nôn, nôn.",
   "Các cảnh báo khác trong Handbook nói về dạng nguyên chất: độc khi tiêm, độc vừa phải qua các đường khác; hít phải khói có thể gây kích ứng mắt, da, đường hô hấp, ho và khó thở."
  ],
  "page": 42
 },
 "acid-ascorbic": {
  "la-gi": [
   "Acid ascorbic chính là vitamin C. Nó ở dạng bột hoặc tinh thể trắng đến vàng nhạt, vị chua gắt, để ngoài ánh sáng lâu sẽ sẫm màu dần. Trên nhãn thực phẩm nó mang mã E300.",
   "Vitamin C có tự nhiên trong cam, chanh, ớt chuông, quả tầm xuân, lý chua đen, và cũng được tổng hợp từ đường glucose."
  ],
  "vai-tro": [
   "Bản thân vitamin C rất dễ bị oxy hóa. Chính vì vậy nó được dùng làm “vật hy sinh”: trong thuốc nước, acid ascorbic phản ứng với oxy trước, nhờ đó hoạt chất chính không bị oxy làm hỏng. Nồng độ dùng trong thuốc nước thường chỉ khoảng 0,01–0,1%.",
   "Nó còn được dùng để chỉnh độ chua (pH) của thuốc tiêm và thuốc nước uống."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc tiêm, thuốc xịt hít, viên nang, hỗn dịch, viên nén, thuốc bôi, thuốc đặt hậu môn. Trong thực phẩm, nó cũng được dùng rộng rãi để chống oxy hóa."
  ],
  "an-toan": [
   "Vitamin C là chất thiết yếu trong khẩu phần ăn. Handbook ghi nhận cơ thể hấp thu được khoảng 500 mg mỗi ngày, phần dư được thận thải ra.",
   "Uống liều lớn có thể gây tiêu chảy hoặc rối loạn tiêu hóa, và đã có báo cáo hại răng. Tuy vậy, ở lượng dùng để chống oxy hóa trong thực phẩm, đồ uống và thuốc, chưa ghi nhận tác dụng có hại nào."
  ],
  "hoi-nhanh": [
   "Thuốc ghi “vitamin C” trong phần tá dược thì có phải đang được bổ sung vitamin C không? Không hẳn. Khi làm tá dược, acid ascorbic chỉ có một lượng nhỏ để bảo vệ hoạt chất khỏi bị oxy hóa, không nhằm bổ sung vitamin."
  ],
  "page": 43,
  "vnPage": 39
 },
 "ascorbyl-palmitat": {
  "la-gi": [
   "Ascorbyl palmitat (còn gọi là vitamin C palmitat) là vitamin C gắn với acid palmitic (một acid béo), dạng bột trắng đến vàng nhạt, gần như không mùi. Trên nhãn thực phẩm nó mang mã E304.",
   "Vitamin C thường chỉ tan trong nước. Gắn thêm acid béo giúp ascorbyl palmitat tan được trong dầu và trong cồn, nên dùng được ở những nơi vitamin C thường không vào được."
  ],
  "vai-tro": [
   "Nó chủ yếu dùng để giữ cho dầu không bị ôi (oxy hóa) trong thuốc uống và thực phẩm, và để bảo vệ các hoạt chất dễ hỏng khi gặp oxy.",
   "Ascorbyl palmitat thường đi cặp với vitamin E (alpha tocopherol). Hai chất hỗ trợ nhau rất mạnh, nên khi dùng chung chỉ cần lượng ít hơn mỗi chất. Vì tan được trong cồn, nó còn dùng được trong cả hệ thuốc có nước lẫn không có nước."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc uống, thuốc đặt hậu môn và thuốc bôi, nhất là những thuốc có dầu."
  ],
  "an-toan": [
   "Theo Handbook, ascorbyl palmitat về cơ bản được xem là không độc và không gây kích ứng. WHO đặt mức chấp nhận hằng ngày ước tính đến 1,25 mg cho mỗi kg cân nặng."
  ],
  "page": 46,
  "vnPage": 109
 },
 "aspartam": {
  "la-gi": [
   "Aspartam là chất tạo vị ngọt dạng bột tinh thể trắng ngà, ngọt gấp khoảng 180 đến 200 lần đường kính. Nó được tạo từ hai acid amin là acid aspartic và phenylalanin. Trên nhãn thực phẩm nó mang mã E951, và từng được bán với các tên như NutraSweet, Equal, Canderel."
  ],
  "vai-tro": [
   "Aspartam giúp thuốc dễ uống hơn bằng cách tạo vị ngọt và che bớt vị khó chịu, chỉ với một lượng rất nhỏ. Vì vậy nó hay có trong viên nhai, bột pha, siro và cốm.",
   "Khác với một số chất tạo ngọt khác, aspartam được cơ thể chuyển hóa, nên về lý thuyết có cung cấp năng lượng. Nhưng lượng dùng quá nhỏ nên phần năng lượng này gần như không đáng kể."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): viên nén (nhất là viên nhai), bột pha, cốm, siro, miếng dán ở má, sản phẩm vitamin."
  ],
  "an-toan": [
   "Theo Handbook, aspartam nhìn chung được xem là không độc. Khi chuyển hóa, nó tạo ra phenylalanin; với người khỏe mạnh, lượng phenylalanin này vô hại.",
   "Đã có những báo cáo về nhức đầu, co giật, mất trí nhớ sau khi dùng aspartam, chủ yếu ở người uống rất nhiều nước ngọt có aspartam. Tuy vậy, các nghiên cứu có đối chứng chưa chứng minh được aspartam gây ra những vấn đề này. Handbook cũng ghi nhận không có bằng chứng đáng tin cậy rằng aspartam gây ung thư.",
   "WHO đặt mức chấp nhận hằng ngày đến 40 mg cho mỗi kg cân nặng."
  ],
  "luu-y": [
   "Người bị bệnh phenylceton niệu (PKU), một bệnh di truyền khiến cơ thể không xử lý được phenylalanin, nên tránh hoặc hạn chế aspartam. Nếu bạn mắc bệnh này, hãy đọc kỹ thành phần thuốc, nhất là viên nhai, bột pha và siro."
  ],
  "page": 48,
  "vnPage": 112
 },
 "attapulgit": {
  "la-gi": [
   "Attapulgit là một loại đất sét tự nhiên (khoáng palygorskit), dạng bột rất mịn màu kem nhạt. Giống các loại đất sét keo, nó hút được nhiều nước và tạo thành gel.",
   "Một trong các tên thương mại của nó là Actapulgite, cái tên nhiều người đã nghe khi mua thuốc tiêu chảy."
  ],
  "vai-tro": [
   "Khi làm tá dược, attapulgit là chất hấp phụ trong viên và bột: bề mặt của nó giữ lại nước và các chất khác.",
   "Dạng “attapulgit hoạt hóa” (được nung cẩn thận để tăng khả năng hấp phụ) còn được dùng làm thuốc hỗ trợ điều trị tiêu chảy."
  ],
  "thuoc-nao": [
   "Các dạng thuốc rắn như viên nén, bột; và thuốc hỗ trợ điều trị tiêu chảy dạng gói."
  ],
  "an-toan": [
   "Theo Handbook, attapulgit về cơ bản được xem là không độc và không gây kích ứng. Nó không được hấp thu khi uống, tức đi qua ruột rồi ra ngoài."
  ],
  "luu-y": [
   "Vì giữ chất khác lại trên bề mặt, attapulgit có thể làm giảm lượng thuốc khác được hấp thu. Handbook nêu ví dụ loperamid và riboflavin (vitamin B2). Nếu đang dùng thuốc khác, hãy hỏi dược sĩ nên uống cách nhau thế nào."
  ],
  "page": 51
 },
 "bentonit": {
  "la-gi": [
   "Bentonit là một loại đất sét tự nhiên (nhôm silicat ngậm nước), dạng bột mịn màu kem đến xám nhạt, không lẫn sạn, có thể hơi có vị đất. Trên nhãn thực phẩm nó mang mã E558. Ngành thực phẩm dùng nó để lọc, làm trong."
  ],
  "vai-tro": [
   [
    "Tạo dịch treo (hỗn dịch): giữ bột thuốc lơ lửng đều trong nước, để thuốc không lắng cứng dưới đáy chai. Nồng độ dùng thường khoảng 0,5–5%.",
    "Làm đặc và tạo gel cho thuốc bôi; giúp kem dầu trong nước ổn định.",
    "Hấp phụ: giữ một số hoạt chất trên bề mặt để thuốc nhả chậm lại, hoặc để che vị khó chịu."
   ]
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc bôi dạng hỗn dịch, gel. Theo Handbook (2009) còn có trong viên nang, viên nén, hỗn dịch uống, miếng dán và viên đặt âm đạo."
  ],
  "an-toan": [
   "Theo Handbook, bentonit được xem là không độc và không gây kích ứng. Khi uống, nó không được hấp thu qua đường tiêu hóa."
  ],
  "page": 53,
  "vnPage": 114
 },
 "benzalkonium-clorid": {
  "la-gi": [
   "Benzalkonium clorid là một chất diện hoạt có tính sát khuẩn, thuộc nhóm “amoni bậc bốn”. Nó ở dạng bột, gel đặc hoặc vảy, sờ trơn như xà phòng, vị rất đắng. Dung dịch của nó tạo bọt khi lắc."
  ],
  "vai-tro": [
   "Thuốc nhỏ mắt, nhỏ mũi, nhỏ tai thường đựng trong lọ dùng nhiều lần. Mỗi lần mở nắp, vi khuẩn và nấm có thể lọt vào. Benzalkonium clorid được thêm vào để diệt hoặc ngăn chúng phát triển, để lọ thuốc dùng an toàn đến hết. Trong thuốc nhỏ mắt, nồng độ thường chỉ khoảng 0,01–0,02%.",
   "Theo Handbook, đây là một trong những chất bảo quản dùng nhiều nhất trong thuốc nhỏ mắt. Nó thường được dùng cùng dinatri edetat để tăng hiệu quả với vi khuẩn Pseudomonas, loại vi khuẩn mà riêng benzalkonium không diệt tốt."
  ],
  "thuoc-nao": [
   "Chế phẩm dùng cho mắt, mũi, tai, dung dịch khí dung (phun sương), một số thuốc tiêm thể tích nhỏ và thuốc bôi. Nó cũng có trong khăn lau sát khuẩn."
  ],
  "an-toan": [
   "Theo Handbook, ở nồng độ thường dùng, benzalkonium clorid thường không gây kích ứng, không gây dị ứng và được da, niêm mạc dung nạp tốt. Tuy vậy, nó đã được ghi nhận gây một số tác dụng có hại.",
   "Nuốt dung dịch đậm đặc gây kích ứng họng, dạ dày, ruột; lượng lớn có thể gây nguy hiểm tính mạng. Đây là trường hợp nuốt nhầm, không phải khi dùng thuốc nhỏ mắt đúng cách."
  ],
  "luu-y": [
   [
    "Người hen suyễn: chất này có thể gây co thắt phế quản ở một số người hen khi dùng trong dung dịch khí dung.",
    "Tai: nhỏ vào tai có thể gây độc cho tai.",
    "Kính áp tròng mềm: benzalkonium bám vào kính và sau đó có thể gây hại cho mắt, nên Handbook nêu là không dùng nó trong dung dịch ngâm, rửa kính áp tròng mềm. Nếu bạn đeo kính áp tròng mềm, hãy hỏi dược sĩ trước khi dùng thuốc nhỏ mắt có chất này.",
    "Da: tiếp xúc lâu đôi khi gây kích ứng hoặc dị ứng."
   ]
  ],
  "page": 56,
  "vnPage": 117
 },
 "benzethonium-clorid": {
  "la-gi": [
   "Benzethonium clorid là chất sát khuẩn thuộc nhóm “amoni bậc bốn”, giống benzalkonium clorid. Nó ở dạng tinh thể trắng, mùi nhẹ, vị rất đắng, tan trong nước tạo dung dịch có bọt như xà phòng."
  ],
  "vai-tro": [
   "Chất này được thêm một lượng rất nhỏ vào thuốc để ngăn vi khuẩn, nấm phát triển, nhất là trong lọ thuốc dùng nhiều lần. Nó cũng giúp thấm ướt và hòa tan.",
   "Trước đây nó từng được dùng làm thuốc sát trùng, nhưng theo Handbook, nay đã có những chất hiệu quả hơn thay thế, nên nó chủ yếu còn được dùng làm chất bảo quản trong một số ít sản phẩm."
  ],
  "thuoc-nao": [
   "Thuốc tiêm, thuốc nhỏ mắt, nhỏ tai, nhỏ mũi; trong mỹ phẩm như lăn khử mùi."
  ],
  "an-toan": [
   "Ở nồng độ trong thuốc tiêm và thuốc nhỏ mắt (khoảng 0,01–0,02%), chất này được dùng để bảo quản. Handbook ghi nhận dùng 0,5% trong mỹ phẩm ít gây tác dụng có hại, và nó không được xem là chất gây dị ứng. Dung dịch bôi trên 5% có thể gây kích ứng.",
   "Khi uống vào, benzethonium được hấp thu dễ và được xem là chất độc: có thể gây nôn, trụy mạch, co giật, hôn mê. Đây là nguy cơ khi nuốt nhầm sản phẩm, không phải lượng nhỏ có trong thuốc."
  ],
  "page": 59,
  "vnPage": 121
 },
 "acid-benzoic": {
  "la-gi": [
   "Acid benzoic là bột hoặc tinh thể trắng, nhẹ như lông, gần như không vị, không mùi. Trên nhãn thực phẩm nó mang mã E210, là chất bảo quản quen thuộc trong thực phẩm và mỹ phẩm."
  ],
  "vai-tro": [
   "Thuốc nước như siro, hỗn dịch có nhiều nước và thường có đường, là môi trường lý tưởng cho vi khuẩn, nấm mốc. Acid benzoic được thêm vào để ngăn chúng phát triển.",
   "Acid benzoic chỉ hoạt động tốt trong môi trường chua: mạnh nhất khi pH dưới 4,5 và gần như mất tác dụng khi pH trên 5. Vì vậy nó hợp với những chế phẩm có môi trường chua.",
   "Ở nồng độ cao hơn, acid benzoic còn là hoạt chất chống nấm ngoài da, ví dụ trong thuốc mỡ Whitfield (acid benzoic khoảng 6% cùng acid salicylic khoảng 3%)."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): siro, dung dịch và hỗn dịch uống, viên nén, thuốc tiêm, thuốc bôi, thuốc đặt hậu môn và âm đạo."
  ],
  "an-toan": [
   "Khi uống vào, acid benzoic được gan gắn với glycin rồi thải ra nước tiểu. Nó gây kích ứng dạ dày và kích ứng nhẹ da, mắt, niêm mạc. Đã có báo cáo dị ứng, dù một nghiên cứu có đối chứng thấy tỉ lệ nổi mề đay không cao hơn so với giả dược.",
   "WHO đặt mức chấp nhận hằng ngày cho acid benzoic và các muối benzoat (tính theo acid benzoic) đến 5 mg cho mỗi kg cân nặng."
  ],
  "luu-y": [
   [
    "Người bệnh gan mạn tính: Handbook khuyên thận trọng, vì gan là nơi xử lý acid benzoic.",
    "Người hen suyễn: đã có báo cáo người hen bị ảnh hưởng bởi acid benzoic trong một số thuốc trị hen."
   ]
  ],
  "page": 61,
  "vnPage": 42
 },
 "alcol-benzylic": {
  "la-gi": [
   "Alcol benzylic là chất lỏng trong suốt, sánh nhẹ như dầu, mùi thơm nhẹ, vị cay nóng. Nó được dùng làm chất bảo quản trong mỹ phẩm, thực phẩm và rất nhiều loại thuốc."
  ],
  "vai-tro": [
   [
    "Chất bảo quản: thường dùng khoảng 1% (tối đa khoảng 2% trong thuốc) để ngăn vi khuẩn, nấm mốc phát triển trong thuốc uống và thuốc tiêm. Chất này hiệu quả nhất ở môi trường dưới pH 5 và bị yếu đi khi có polysorbat 80.",
    "Dung môi: ở nồng độ cao hơn, nó giúp hòa tan hoạt chất khó tan.",
    "Gây tê nhẹ tại chỗ: ở khoảng 10%, nó có chút tác dụng gây tê, được tận dụng trong một số thuốc tiêm, thuốc ho, dung dịch dùng cho mắt, thuốc mỡ và thuốc xịt ngoài da."
   ],
   "Handbook ghi nhận số sản phẩm thuốc dùng alcol benzylic đã giảm dần qua các năm."
  ],
  "thuoc-nao": [
   "Thuốc tiêm, thuốc uống, thuốc bôi, dung dịch dùng cho mắt, thuốc ho."
  ],
  "an-toan": [
   "Cơ thể chuyển alcol benzylic thành acid benzoic, rồi gan xử lý và thải ra nước tiểu. Theo Handbook, ở nồng độ dùng làm chất bảo quản, nó không gây các triệu chứng như nhức đầu, chóng mặt, buồn nôn vốn chỉ gặp khi nuốt hoặc hít lượng lớn.",
   "Tuy vậy, đã có báo cáo độc tính khi tiêm tĩnh mạch, độc thần kinh khi tiêm vào ống sống, và phản ứng dị ứng (hiếm). WHO đặt mức chấp nhận hằng ngày cho phần benzyl/benzoic đến 5 mg cho mỗi kg cân nặng."
  ],
  "luu-y": [
   "Trẻ sơ sinh, nhất là trẻ sinh non nhẹ cân: đây là nhóm cần chú ý nhất. Alcol benzylic trong dung dịch dùng để bơm rửa ống thông rốn đã gây một hội chứng tử vong ở trẻ sinh non, với nhiễm toan chuyển hóa và ức chế hô hấp. Từ đó FDA khuyên không dùng alcol benzylic trong các dung dịch đó, và khuyên tránh dùng thuốc có chất bảo quản cho trẻ sơ sinh nếu có thể."
  ],
  "page": 64,
  "vnPage": 84
 },
 "benzyl-benzoat": {
  "la-gi": [
   "Benzyl benzoat là chất lỏng trong suốt, sánh như dầu, mùi thơm nhẹ, chạm vào lưỡi thấy cay rát. Nó có tự nhiên trong nhựa thơm Peru (Peru balsam) và một số loài cây, nhưng thường được tổng hợp.",
   "Ngoài thuốc, nó còn dùng để hòa tan và giữ mùi cho hương liệu, nước hoa trong mỹ phẩm và thực phẩm."
  ],
  "vai-tro": [
   "Làm tá dược, benzyl benzoat giúp hòa tan hoạt chất trong thuốc tiêm bắp dạng dầu, khi hoạt chất không tan trong nước. Nó cũng là chất hóa dẻo cho một số loại màng cellulose.",
   "Nhưng phần lớn người ta biết đến benzyl benzoat như một hoạt chất: thuốc bôi trị ghẻ (thường ở nồng độ 25%) và trị chấy. Trong thú y, nó cũng được dùng để trị ký sinh trùng."
  ],
  "thuoc-nao": [
   "Thuốc tiêm bắp dạng dầu, viên nang uống (theo Handbook 2009), và thuốc bôi trị ghẻ, trị chấy."
  ],
  "an-toan": [
   "Cơ thể tách benzyl benzoat thành acid benzoic và alcol benzylic, rồi thải ra nước tiểu.",
   "Tác dụng có hại đã ghi nhận gồm kích ứng da và phản ứng dị ứng. Nuốt phải có thể kích thích thần kinh trung ương quá mức và gây co giật."
  ],
  "luu-y": [
   "Người dị ứng nước hoa, hương liệu nên tránh benzyl benzoat, theo khuyến cáo trong Handbook."
  ],
  "page": 66,
  "vnPage": 124
 },
 "acid-boric": {
  "la-gi": [
   "Acid boric là bột hoặc tinh thể trắng, dễ hút ẩm. Trên nhãn nó có thể mang mã E284. Đây là một chất sát khuẩn yếu, kìm vi khuẩn và nấm ở mức nhẹ."
  ],
  "vai-tro": [
   [
    "Chất bảo quản: giúp ngăn vi khuẩn, nấm trong thuốc nhỏ mắt, thuốc mỡ, kem bôi và mỹ phẩm.",
    "Hệ đệm: acid boric và borat giữ pH ổn định. Điều này đặc biệt quan trọng với thuốc nhỏ mắt, vì mắt nhạy cảm với độ chua."
   ],
   "Ngày xưa acid boric từng được dùng rửa vết thương, rửa các khoang cơ thể. Nay việc đó bị xem là không nên vì chất này có thể thấm vào cơ thể qua vết thương."
  ],
  "thuoc-nao": [
   "Thuốc nhỏ mắt, thuốc nhỏ tai, thuốc bôi; theo Handbook (2009) còn có trong một số thuốc tiêm tĩnh mạch đã được phê duyệt ở Mỹ và Nhật."
  ],
  "an-toan": [
   "Acid boric không dùng để uống vì độc. Nó hấp thu qua đường tiêu hóa và qua da tổn thương, vết thương, niêm mạc, nhưng không dễ thấm qua da lành.",
   "Ngộ độc gây đau bụng, tiêu chảy, nôn, phát ban đỏ ở da và niêm mạc, có thể kèm co giật, sốt cao, tổn thương thận. Theo Handbook (2009), ở Anh việc dùng acid boric trong mỹ phẩm bị hạn chế."
  ],
  "luu-y": [
   "Trẻ nhỏ: Handbook ghi nhận đã có ca tử vong ở trẻ nhỏ nuốt chưa tới 5 g acid boric. Các ca tử vong hay gặp nhất là trẻ nhỏ uống nhầm dung dịch acid boric, hoặc bị rắc bột acid boric lên vùng da trầy xước. Hãy cất kỹ mọi sản phẩm có acid boric và không bôi lên da trầy, vết thương hở."
  ],
  "page": 68
 },
 "bronopol": {
  "la-gi": [
   "Bronopol là chất kháng khuẩn tổng hợp, dạng bột tinh thể trắng, không mùi hoặc mùi nhẹ. Nó được dùng làm chất bảo quản trong thuốc bôi, mỹ phẩm và đồ vệ sinh cá nhân."
  ],
  "vai-tro": [
   "Kem, sữa dưỡng và thuốc bôi chứa nhiều nước nên vi khuẩn dễ phát triển. Bronopol được thêm vào (thường khoảng 0,02%, trong khoảng 0,01–0,1%) để ngăn điều đó.",
   "Theo Handbook, điểm mạnh của bronopol là diệt tốt vi khuẩn Pseudomonas aeruginosa, và ở lại trong phần nước của kem thay vì bị “hút” sang phần dầu như một số chất bảo quản khác. Điểm yếu là kém với nấm men, nấm mốc, và kém bền trong môi trường kiềm."
  ],
  "thuoc-nao": [
   "Thuốc bôi ngoài da, mỹ phẩm và đồ vệ sinh cá nhân."
  ],
  "an-toan": [
   "Theo Handbook, ở nồng độ đến 0,1%, bronopol nhìn chung được xem là không gây kích ứng và không gây dị ứng. Ở 0,02%, nó hay được dùng cả trong sản phẩm ghi “ít gây dị ứng”. Tuy vậy, đã có báo cáo kích ứng và dị ứng khi bôi.",
   "Khi phân hủy, bronopol có thể giải phóng nitrit, chất này khi gặp một số amin có thể tạo nitrosamin. Vì vậy nhà sản xuất hạn chế nồng độ và thêm chất chống oxy hóa. Handbook ghi nhận chưa có bằng chứng về độc tính nghiêm trọng do các sản phẩm phân hủy này."
  ],
  "luu-y": [
   "Nếu bạn từng bị viêm da sau khi dùng một loại kem hay mỹ phẩm, hãy xem thành phần có bronopol không và báo cho dược sĩ, bác sĩ."
  ],
  "page": 70,
  "vnPage": 126
 },
 "hydroxyanisol-butylat-hoa-bha": {
  "la-gi": [
   "BHA là một chất chống oxy hoá tổng hợp, dạng bột tinh thể trắng hoặc khối sáp trắng ngà, có mùi thơm nhẹ. Nó tan tốt trong dầu mỡ nhưng gần như không tan trong nước.",
   "Bạn có thể đã gặp nó trên nhãn thực phẩm dưới mã E320. BHA được dùng rộng rãi trong mỹ phẩm, thực phẩm và thuốc. Trong thực phẩm, nó giúp dầu mỡ lâu bị ôi."
  ],
  "vai-tro": [
   "Dầu, mỡ và các vitamin tan trong dầu (như vitamin A) dễ bị oxy trong không khí “ăn mòn”: dầu bị ôi, có mùi khó chịu, còn vitamin thì mất tác dụng. BHA chặn quá trình này, giống như lớp sơn chống gỉ giữ cho sắt khỏi bị oxy hoá.",
   "Vì vậy BHA được thêm vào những thuốc có thành phần dễ bị oxy hoá: dầu, tinh dầu, chất tạo mùi, vitamin A, beta-caroten. Nó thường được dùng chung với các chất chống oxy hoá khác như BHT, và với acid citric để tăng hiệu quả.",
   "BHA cũng có chút tác dụng diệt khuẩn, nấm, gần giống nhóm paraben, nhưng vai trò chính vẫn là chống oxy hoá."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009), BHA có mặt trong thuốc tiêm bắp và tiêm tĩnh mạch, thuốc xịt mũi, viên nang và viên nén uống, viên ngậm dưới lưỡi, thuốc đặt hậu môn, thuốc đặt âm đạo và thuốc bôi ngoài da."
  ],
  "an-toan": [
   "Ở lượng dùng để chống oxy hoá, BHA thường được xem là không gây kích ứng và không gây dị ứng. Chỉ có vài báo cáo lẻ tẻ về phản ứng trên da.",
   "Từng có lo ngại vì chuột ăn thức ăn chứa rất nhiều BHA (khoảng 1–2% khẩu phần) bị khối u ở “dạ dày trước”, một phần dạ dày mà người không có. Ở những loài cũng không có bộ phận này (chó, khỉ, chuột lang) thì không thấy tác hại. Handbook kết luận bằng chứng không cho thấy nguy cơ này áp dụng cho người, vì người ăn vào lượng thấp hơn rất nhiều.",
   "Theo Handbook (2009), BHA được xếp vào nhóm GRAS (thường được công nhận là an toàn) ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu.",
   "Tổ chức Y tế Thế giới cho phép ăn tối đa 0,5 mg BHA cho mỗi kg thể trọng mỗi ngày."
  ],
  "hoi-nhanh": [
   "Thấy BHA trong thuốc có nên lo không? Lượng BHA trong thuốc rất nhỏ, chỉ đủ giữ cho dầu và vitamin không bị hỏng. Nếu bạn từng bị phản ứng da với BHA (hiếm gặp), hãy báo cho dược sĩ."
  ],
  "page": 73,
  "vnPage": 324
 },
 "hydroxytoluen-butylat-hoa-bht": {
  "la-gi": [
   "BHT là chất chống oxy hoá tổng hợp, dạng tinh thể hoặc bột màu trắng đến vàng nhạt, có mùi nhẹ. Nó tan tốt trong dầu, cồn, nhưng không tan trong nước. Đây là “anh em” của BHA và hai chất hay được dùng chung.",
   "Trên nhãn thực phẩm, BHT mang mã E321. Nó có mặt trong mỹ phẩm, thực phẩm và thuốc."
  ],
  "vai-tro": [
   "Việc chính của BHT là giữ cho dầu mỡ không bị ôi và giữ cho các vitamin tan trong dầu (như vitamin A) không mất tác dụng khi tiếp xúc với oxy. Nếu không có nó, thuốc có dầu có thể đổi mùi, đổi màu và giảm hiệu lực trước hạn dùng.",
   "BHT tan trong dầu ăn và mỡ tốt hơn BHA, nên hợp với các chế phẩm nhiều dầu như dầu cá, dầu thực vật, tinh dầu.",
   "Ngoài thuốc, BHT còn được cho vào cao su để giữ màu. Handbook cũng ghi BHT có chút tác dụng kháng virus và từng được thử bôi để chữa mụn rộp môi (herpes)."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc tiêm bắp và tĩnh mạch, thuốc xịt mũi, thuốc hít, viên nang và viên nén uống, thuốc đặt hậu môn, thuốc đặt âm đạo và thuốc bôi ngoài da."
  ],
  "an-toan": [
   "Ở lượng dùng trong thuốc, BHT thường được xem là không gây kích ứng, không gây dị ứng; chỉ có vài báo cáo lẻ tẻ về phản ứng trên da.",
   "Cơ thể hấp thu BHT qua ruột rồi chuyển hoá và thải ra nước tiểu. Có trường hợp một người nuốt 4 g BHT (gấp rất nhiều lần lượng có trong thuốc) bị buồn nôn, nôn dữ dội nhưng không tử vong.",
   "Theo Handbook (2009), BHT thuộc nhóm GRAS ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu.",
   "WHO tạm đặt mức ăn vào chấp nhận được là 125 µg BHT cho mỗi kg thể trọng mỗi ngày."
  ],
  "page": 75,
  "vnPage": 341
 },
 "butylen-glycol": {
  "la-gi": [
   "Butylen glycol (1,3-butandiol) là một chất lỏng trong suốt, không màu, hơi sánh, có vị ngọt rồi đắng nhẹ. Nó hút ẩm và hoà tan được nhiều chất, kể cả hầu hết tinh dầu và hương liệu.",
   "Chất này có mặt trong mỹ phẩm và bọt cạo râu. Trong nhiều công thức, nó được dùng thay cho glycerin."
  ],
  "vai-tro": [
   "Butylen glycol làm được mấy việc:",
   [
    "dung môi: hoà tan hoạt chất khó tan trong nước, nhất là các hormon nhóm estrogen, để đưa vào thuốc tiêm hoặc thuốc bôi;",
    "giữ ẩm: hút và giữ nước, giúp kem, lotion không bị khô;",
    "bảo quản: ở nồng độ đủ cao, nó kìm sự phát triển của vi khuẩn; muốn kìm nấm mốc thì cần nồng độ cao hơn nữa."
   ]
  ],
  "thuoc-nao": [
   "Thuốc tiêm (làm dung môi), thuốc mỡ, kem, lotion bôi da và miếng dán qua da. Theo Handbook (2009), ở Anh nó có trong miếng dán, cao dán chứa thuốc."
  ],
  "an-toan": [
   "Handbook xem butylen glycol là chất tương đối không độc; uống hoặc tiêm dưới da chỉ độc nhẹ ở liều lớn trong thí nghiệm. Khi bôi da, nó gây kích ứng rất ít. Dính vào mắt có thể gây xót."
  ],
  "luu-y": [
   "Một số người bị viêm da tiếp xúc dị ứng với butylen glycol (đã được xác nhận bằng test áp da). Nếu bạn từng nổi mẩn, ngứa với một loại kem hay miếng dán, hãy xem thành phần có chất này không và báo cho bác sĩ."
  ],
  "page": 77
 },
 "butylparaben": {
  "la-gi": [
   "Butylparaben thuộc nhóm paraben, những chất bảo quản phổ biến nhất trong mỹ phẩm và thuốc. Trên nhãn bạn còn có thể thấy tên “butyl hydroxybenzoat” hoặc “butyl parahydroxybenzoat”.",
   "Theo Handbook (2009), trong mỹ phẩm butylparaben là chất bảo quản được dùng nhiều thứ tư."
  ],
  "vai-tro": [
   "Thuốc nước, siro, hỗn dịch và kem bôi chứa nước là môi trường lý tưởng cho vi khuẩn, nấm men và nấm mốc. Mỗi lần mở nắp, vi sinh vật có thể lọt vào. Chất bảo quản giữ cho thuốc không bị hỏng trong suốt thời gian bạn dùng.",
   "Nhóm paraben có tác dụng trên nhiều loại vi sinh vật và trong khoảng pH rộng, mạnh nhất với nấm men và nấm mốc. Butylparaben thường được phối hợp với các paraben khác (như methylparaben, propylparaben) hoặc chất bảo quản khác để phủ rộng hơn.",
   "Vì paraben khó tan trong nước, nhà sản xuất hay dùng dạng muối natri của chúng.",
   "Lượng dùng rất nhỏ: khoảng 0,006–0,05% trong hỗn dịch uống và 0,02–0,4% trong chế phẩm bôi ngoài da."
  ],
  "thuoc-nao": [
   "Hỗn dịch uống và các chế phẩm bôi ngoài da. Theo Handbook (2009), nó còn có trong thuốc tiêm, viên nang, dung dịch, siro, viên nén và thuốc đặt hậu môn."
  ],
  "an-toan": [
   "Handbook ghi chưa có báo cáo nào về tác hại toàn thân của paraben. Vấn đề chính là phản ứng quá mẫn, thường là viêm da tiếp xúc (ngứa, đỏ da chỗ bôi)."
  ],
  "luu-y": [
   "Hiếm khi paraben gây phản ứng nhanh như nổi mề đay hoặc co thắt phế quản (khó thở). Người từng dị ứng với một paraben nên báo bác sĩ, dược sĩ và đọc kỹ thành phần, vì các paraben thường đi cùng nhau."
  ],
  "page": 78,
  "vnPage": 129
 },
 "calci-acetat": {
  "la-gi": [
   "Calci acetat là muối calci của acid acetic (chất tạo vị chua của giấm), nên còn có tên dân gian là “muối giấm”. Nó là bột trắng, gần như không mùi và hút ẩm rất mạnh.",
   "Trên nhãn thực phẩm, nó mang mã E263. Ngành thực phẩm dùng nó làm chất ổn định, chất đệm (giữ độ chua ổn định) và chất tạo phức."
  ],
  "vai-tro": [
   "Trong thuốc uống và thuốc bôi, calci acetat được dùng làm chất bảo quản.",
   "Nó còn là một hoạt chất thật sự. Ở người chạy thận nhân tạo, phosphat trong máu hay tăng cao. Uống calci acetat giúp calci “bắt” lấy phosphat trong ruột thành dạng không hấp thu được. Dạng tiêm thì dùng để bổ sung calci khi calci máu thấp hoặc để cân bằng điện giải."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): hỗn dịch và viên nén uống; kem, lotion và nhũ tương bôi ngoài da. Ở Anh nó có trong viên nén uống."
  ],
  "an-toan": [
   "Calci acetat được dùng trong thuốc uống và thuốc bôi. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu.",
   "Dạng tinh khiết chỉ tỏ ra độc khi tiêm thẳng vào xoang bụng hoặc tĩnh mạch trong thí nghiệm trên chuột. Bụi của nó có thể gây xót mắt và đường hô hấp cho người làm việc trực tiếp với nguyên liệu."
  ],
  "page": 82
 },
 "calci-alginat": {
  "la-gi": [
   "Calci alginat được làm từ rong biển (chủ yếu loài Laminaria). Người ta lấy natri alginat từ rong biển rồi cho gặp muối calci: ngay lập tức nó đông lại thành calci alginat không tan trong nước. Thành phẩm là bột hoặc sợi trắng đến vàng nâu nhạt, không mùi, không vị.",
   "Trên nhãn thực phẩm, nó mang mã E404. Trong thực phẩm, nó làm chất nhũ hoá, làm đặc và ổn định."
  ],
  "vai-tro": [
   "Trong viên nén, calci alginat (và dạng muối hỗn hợp calci–natri) được dùng làm tá dược rã: khi gặp nước, nó giúp viên thuốc vỡ ra để hoạt chất được giải phóng.",
   "Điểm đặc biệt của alginat là khả năng tạo gel. Các nhà nghiên cứu đã dùng hạt gel calci alginat để làm viên thuốc nổi trên dịch dạ dày (ở lại dạ dày lâu hơn) hoặc để thuốc nhả ra từ từ. Phần lớn ứng dụng này, theo Handbook (2009), vẫn ở mức nghiên cứu.",
   "Ngoài thuốc uống, sợi calci alginat được làm thành băng gạc cho vết loét chân, loét tì đè và các vết thương chảy nhiều dịch. Loại băng này hút dịch rất mạnh và còn giúp cầm máu: calci trong băng trao đổi với natri trong máu, kích thích tiểu cầu và quá trình đông máu."
  ],
  "thuoc-nao": [
   "Viên nén uống, băng gạc và vật liệu nhét vết thương. Theo Handbook (2009), nó có trong danh sách tá dược viên nén uống của FDA (Mỹ) và trong thuốc không tiêm ở Anh."
  ],
  "an-toan": [
   "Calci alginat được dùng rộng rãi trong thuốc uống, thuốc bôi và thực phẩm. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu. Năm 1974, WHO đặt lượng ăn vào hằng ngày chấp nhận được là tới 25 mg (tính theo acid alginic) cho mỗi kg cân nặng."
  ],
  "page": 83
 },
 "calci-carbonat": {
  "la-gi": [
   "Calci carbonat dùng làm thuốc là bột hoặc tinh thể trắng, không mùi, không vị, còn gọi là “phấn kết tủa”.",
   "Trên nhãn thực phẩm, nó mang mã E170. Bạn cũng có thể quen với nó dưới dạng thuốc chống đau dạ dày (trung hoà acid) và viên bổ sung calci."
  ],
  "vai-tro": [
   "Khi là tá dược, việc chính của calci carbonat là làm tá dược độn. Nhiều hoạt chất chỉ cần vài miligam, quá nhỏ để nén thành viên cầm được. Tá dược độn “chiếm chỗ” cho viên thuốc đủ to, giống như cho thêm bột vào để nặn được cái bánh vừa tay.",
   "Nó còn làm được nhiều việc khác:",
   [
    "chất đệm: giữ độ chua, độ kiềm ổn định;",
    "giúp viên phân tán (viên thả vào nước) tan rã nhanh hơn;",
    "làm phần “thân” trong lớp bao đường và làm lớp bao phim đục, che màu viên bên trong;",
    "làm nền cho thuốc dùng trong răng miệng."
   ],
   "Bản thân nó cũng là hoạt chất: thuốc kháng acid dạ dày và thuốc bổ sung calci."
  ],
  "thuoc-nao": [
   "Chủ yếu là viên nén và viên nang uống. Theo Handbook (2009), nó còn có trong kẹo cao su thuốc, dung dịch nhỏ tai và dung dịch để hít."
  ],
  "an-toan": [
   "Calci carbonat chủ yếu dùng đường uống và thường được xem là không độc. Tác dụng không mong muốn hay gặp khi uống là táo bón và đầy hơi.",
   "Uống lượng rất lớn mỗi ngày (cỡ nhiều gam, gấp nhiều lần lượng trong một viên thuốc) có thể làm calci máu tăng cao hoặc hại thận. Lượng dùng làm tá dược thì nhỏ hơn nhiều."
  ],
  "luu-y": [
   "Calci carbonat có thể làm giảm hấp thu một số thuốc khác nếu uống cùng lúc. Nếu bạn đang dùng thuốc kháng acid hay viên calci, hãy hỏi dược sĩ nên uống cách các thuốc khác bao lâu.",
   "Calci carbonat không hợp với acid và muối amoni, nên nhà bào chế tránh phối chúng trong cùng một công thức."
  ],
  "page": 86,
  "vnPage": 133
 },
 "calci-clorid": {
  "la-gi": [
   "Calci clorid là muối của calci với clo, dạng tinh thể, hạt hoặc bột trắng. Nó hút ẩm mạnh đến mức để ngoài không khí có thể tự chảy nước. Khi hoà vào nước, nó toả nhiệt, nên còn được dùng trong túi chườm nóng tự làm ấm."
  ],
  "vai-tro": [
   "Công dụng của calci clorid trong thuốc đều xoay quanh khả năng hút nước:",
   [
    "chất hút ẩm: giữ cho chế phẩm khô ráo;",
    "chất bảo quản: hút bớt nước khiến vi sinh vật khó sinh sôi;",
    "chất làm se trong dung dịch rửa mắt."
   ],
   "Nó cũng là một hoạt chất: dung dịch tiêm calci clorid 10% dùng để điều trị hạ calci máu. Các nhà bào chế còn dùng ion calci của nó để điều chỉnh tốc độ nhả thuốc ở một số viên uống."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc tiêm, thuốc nhỏ mắt, dịch rửa trong mắt khi phẫu thuật, vắc xin, bột pha tiêm, dung dịch khí dung, hỗn dịch và kem bôi."
  ],
  "an-toan": [
   "Ở lượng dùng trong thuốc, calci clorid được dùng cho thuốc bôi, thuốc nhỏ mắt và thuốc tiêm. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ.",
   "Nguyên liệu tinh khiết thì khác: nó gây kích ứng mắt nặng, có thể gây viêm da, và nuốt lượng lớn có thể gây rối loạn dạ dày và tim. Đây là cảnh báo cho người làm việc với hoá chất, không phải cho lượng nhỏ đã pha trong thuốc."
  ],
  "page": 89
 },
 "calci-hydroxyd": {
  "la-gi": [
   "Calci hydroxyd chính là vôi tôi: đổ nước vào vôi sống (calci oxyd) thì được nó. Dung dịch trong của nó trong nước là “nước vôi trong”. Đây là bột trắng, vị đắng và kiềm mạnh. Để ngoài không khí, nó hút khí CO₂ và dần biến thành calci carbonat.",
   "Trên nhãn thực phẩm, nó mang mã E526."
  ],
  "vai-tro": [
   "Calci hydroxyd là một kiềm mạnh, nên được dùng để:",
   [
    "chỉnh độ pH và trung hoà acid trong thuốc mỡ, kem, lotion và hỗn dịch bôi ngoài da, thường ở dạng nước vôi trong;",
    "tạo nhũ tương: nó phản ứng với acid béo trong dầu tạo thành “xà phòng calci”, giúp dầu và nước hoà vào nhau (ví dụ thuốc xoa calamin dạng lỏng);",
    "làm se da khi bôi ngoài."
   ],
   "Trong nha khoa, nó được dùng làm chất trám và trong các loại bột nhão giúp răng tạo thêm lớp ngà mới. Trong mỹ phẩm, nó có trong sản phẩm duỗi tóc, tẩy lông và kem cạo râu."
  ],
  "thuoc-nao": [
   "Thuốc bôi ngoài da (kem, thuốc mỡ, lotion), vật liệu nha khoa. Theo Handbook (2009), nó còn có trong thuốc tiêm tĩnh mạch, tiêm dưới da, hỗn dịch và viên nén uống."
  ],
  "an-toan": [
   "Ở lượng nhỏ trong thuốc, calci hydroxyd được dùng cho cả đường uống và bôi. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu. Nuốt vào thì chỉ độc nhẹ.",
   "Ở dạng nguyên chất, nó là chất ăn mòn: gây kích ứng nặng cho da, mắt, đường thở và có thể gây bỏng. Vì vậy người làm việc với bột vôi tôi phải đeo găng, kính và khẩu trang."
  ],
  "page": 91
 },
 "calci-lactat": {
  "la-gi": [
   "Calci lactat là muối calci của acid lactic, chất chua có trong sữa chua. Người ta lên men đường, tinh bột hoặc váng sữa để có acid lactic, rồi trung hoà bằng đá vôi hoặc vôi tôi. Thành phẩm là bột hoặc hạt trắng.",
   "Muối lactat (trong đó có calci lactat) còn được dùng làm chất bảo quản trong thực phẩm."
  ],
  "vai-tro": [
   "Calci lactat vừa là hoạt chất vừa là tá dược:",
   [
    "nguồn calci: dùng trong thuốc bổ sung và điều trị thiếu calci;",
    "tá dược độn cho viên nén dập thẳng (dập viên trực tiếp từ bột, không qua tạo hạt): loại calci lactat pentahydrat sấy phun nén thành viên chắc;",
    "cung cấp ion calci để tạo các hạt gel alginat giúp thuốc nhả chậm."
   ],
   "Handbook cũng ghi nó từng được thử làm chất tạo màu trắng trong lớp bao phim, thay cho titan dioxyd."
  ],
  "thuoc-nao": [
   "Viên nén uống, thuốc bổ sung calci. Theo Handbook (2009), dạng khan có trong danh sách tá dược viên nén và thuốc đặt âm đạo của FDA (Mỹ), và có trong viên đặt âm đạo ở Anh."
  ],
  "an-toan": [
   "Trong một nghiên cứu kéo dài 2 năm, chuột uống nước có calci lactat không bị ngộ độc hay ung thư. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ, trừ trong thức ăn và sữa công thức cho trẻ nhũ nhi, và được chấp nhận làm phụ gia thực phẩm ở châu Âu."
  ],
  "hoi-nhanh": [
   "Viên có calci lactat có làm tôi thừa calci không? Lượng dùng làm tá dược thường nhỏ. Nhưng nếu thuốc ghi rõ calci lactat là hoạt chất (thuốc bổ sung calci) thì hãy uống đúng liều trên hộp."
  ],
  "page": 92
 },
 "calci-phosphat-dibasic-khan": {
  "la-gi": [
   "Calci phosphat dibasic khan là một muối phosphat của calci ở dạng không ngậm nước (“khan”), còn gọi là calci hydrophosphat khan hay dicalci phosphat. Nó là bột hoặc tinh thể trắng, không mùi, không vị, không hút ẩm.",
   "Trên nhãn thực phẩm, nhóm calci phosphat mang mã E341. Nó cũng là nguồn calci trong thực phẩm chức năng và là chất mài trong kem đánh răng."
  ],
  "vai-tro": [
   "Việc chính của nó là làm tá dược độn: chiếm chỗ để viên nén hoặc viên nang đủ kích thước khi lượng hoạt chất quá nhỏ.",
   "Nhà sản xuất chọn nó vì nó nén thành viên chắc, và loại hạt thô chảy rất đều, giúp bột rót vào khuôn dập đồng đều từng viên. Loại hạt thô hợp với dập thẳng (nén viên trực tiếp từ bột); loại xay mịn hợp với tạo hạt ướt hoặc cán nén.",
   "Vì nó khá ráp (mài mòn khuôn), công thức luôn cần thêm một ít tá dược trơn như magnesi stearat.",
   "Bề mặt hạt có tính kiềm nên nó không hợp với tetracyclin, aspirin, ampicilin và vài hoạt chất nhạy với kiềm; đổi từ dập kép sang dập thẳng cũng có thể làm độ ổn định viên thay đổi."
  ],
  "thuoc-nao": [
   "Viên nén và viên nang uống, đặc biệt là thực phẩm bổ sung calci; kem đánh răng."
  ],
  "an-toan": [
   "Chất này được dùng rộng rãi trong thuốc uống, thực phẩm và kem đánh răng, và được xem là tương đối không độc, không gây kích ứng. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu."
  ],
  "page": 94,
  "vnPage": 140
 },
 "calci-phosphat-dibasic-dihydrat": {
  "la-gi": [
   "Đây là “anh em” ngậm nước của calci phosphat dibasic khan: mỗi phân tử giữ hai phân tử nước trong tinh thể. Nó là bột trắng, không mùi, không vị.",
   "Nó mang mã E341 trên nhãn thực phẩm, là một trong những tá dược được dùng nhiều nhất trong ngành thực phẩm chức năng, và là chất mài trong kem đánh răng."
  ],
  "vai-tro": [
   "Nó vừa làm tá dược độn (giúp viên đủ to, đủ chắc) vừa là nguồn calci và phosphor trong viên bổ sung khoáng chất.",
   "Giống dạng khan, nó nén tốt, loại hạt thô chảy đều nên hợp với dập thẳng, và cần thêm khoảng 1% tá dược trơn (như magnesi stearat) vì bột hơi ráp.",
   "Nguyên liệu có hai loại: loại đã xay mịn dùng cho tạo hạt ướt, loại thô “không xay” dùng cho dập thẳng.",
   "Bề mặt hạt của nó hơi kiềm, nên không hợp với hoạt chất dễ hỏng trong môi trường kiềm. Handbook ghi không nên dùng nó cho kháng sinh nhóm tetracyclin, và đã có báo cáo nó tương kỵ với aspirin, indomethacin, aspartam, ampicilin, cephalexin, erythromycin. Đó là lý do bạn sẽ không thấy nó trong mọi loại viên."
  ],
  "thuoc-nao": [
   "Viên nén và viên nang uống, thực phẩm bổ sung dinh dưỡng; kem đánh răng."
  ],
  "an-toan": [
   "Chất này được xem là không độc và không gây kích ứng. Nuốt lượng rất lớn có thể gây khó chịu ở bụng. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu."
  ],
  "page": 96,
  "vnPage": 137
 },
 "calci-phosphat-tribasic": {
  "la-gi": [
   "Calci phosphat tribasic (còn gọi là tricalci phosphat) là một hỗn hợp các muối calci phosphat, còn có tên khác là hydroxylapatit. Nó là bột trắng, không mùi, không vị.",
   "Trên nhãn thực phẩm, nó mang mã E341(iii). Trong thực phẩm dạng bột, nó là chất chống vón, giúp bột không đóng cục."
  ],
  "vai-tro": [
   "Trong thuốc, nó làm tá dược độn cho viên nang và vừa độn vừa dính cho viên nén, dùng được cả khi dập thẳng lẫn tạo hạt ướt. Thường phải thêm tá dược trơn và tá dược rã đi kèm; đôi khi chính nó cũng được dùng làm tá dược rã.",
   "Chỗ dùng nhiều nhất là viên vitamin và khoáng chất, vì nó cung cấp cả calci lẫn phosphor, hai khoáng chất chính cho xương. So với calci phosphat dibasic, nó chứa nhiều calci hơn.",
   "Nó còn giúp bột chảy đều (chất điều hoà dòng chảy) và giữ độ pH ổn định.",
   "Nó không hợp với tetracyclin và tocopheryl acetat, và có thể ảnh hưởng đến sự hấp thu vitamin D."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang uống, nhất là viên calci, viên vitamin–khoáng chất."
  ],
  "an-toan": [
   "Ở lượng dùng làm tá dược, calci phosphat tribasic được xem là không độc và không gây kích ứng. Nó được dùng rộng rãi trong thuốc uống và thực phẩm.",
   "Nuốt hoặc hít phải lượng quá lớn có thể làm tinh thể lắng đọng trong mô, gây viêm. Nuốt lượng rất lớn có thể gây buồn nôn, nôn. Những trường hợp này khác xa lượng có trong một viên thuốc."
  ],
  "page": 99,
  "vnPage": 143
 },
 "calci-silicat": {
  "la-gi": [
   "Calci silicat là một khoáng chất có sẵn trong tự nhiên. Loại dùng làm thuốc thường được tổng hợp từ vôi và đất tảo cát (đất diatomit). Nó là bột trắng hoặc trắng ngà, không cháy.",
   "Trong mỹ phẩm, bạn gặp nó trong phấn phủ, phấn mắt, vì nó giúp phấn tơi, không vón cục."
  ],
  "vai-tro": [
   "Công dụng chính là chống vón: các hạt calci silicat xốp, có khả năng hấp phụ, giữ cho bột không dính lại thành cục. Vì vậy nó có trong phấn rắc và nhiều loại bột.",
   "Trong thuốc uống, nó còn là chất hỗ trợ độn viên nén, và từng được dùng làm thuốc kháng acid. Nhờ hạt xốp, các nhà nghiên cứu đã thử làm viên nổi trong dạ dày để thuốc ở lại lâu hơn."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): viên nén và viên nang uống, kể cả viên tan trong miệng, viên sủi và viên bao tan trong ruột; phấn rắc ngoài da."
  ],
  "an-toan": [
   "Khi dùng trong thuốc uống, calci silicat gần như không độc. Hít phải bụi của nó có thể kích ứng đường hô hấp, đây là điều người làm việc với bột nguyên liệu cần chú ý. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ."
  ],
  "page": 101
 },
 "calci-stearat": {
  "la-gi": [
   "Calci stearat là muối calci của acid stearic, một acid béo. Nó là bột trắng đến trắng ngà, nhẹ, mịn, sờ thấy trơn như xà phòng. Nó không tan trong nước.",
   "Đây là họ hàng của magnesi stearat, tá dược trơn quen thuộc nhất. Nó cũng có trong mỹ phẩm và thực phẩm.",
   "Nó còn có tên distearat calci."
  ],
  "vai-tro": [
   "Khi dập viên, bột thuốc bị nén mạnh trong khuôn kim loại. Nếu không có gì “bôi trơn”, viên dính vào chày, khó đẩy ra khỏi khuôn và bị sứt mẻ. Calci stearat phủ một lớp mỏng quanh hạt bột, giống như thoa dầu vào khuôn bánh để bánh dễ lấy ra.",
   "Nó chống dính và bôi trơn tốt, nhưng không giúp bột chảy đều. Lượng dùng nhỏ, thường không quá 1% khối lượng viên.",
   "Ngoài ra, nó còn được dùng làm chất nhũ hoá, ổn định và tạo hỗn dịch."
  ],
  "thuoc-nao": [
   "Viên nén và viên nang uống."
  ],
  "an-toan": [
   "Calci stearat được xem là tương đối không độc và không gây kích ứng khi dùng trong thuốc uống. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ."
  ],
  "page": 103,
  "vnPage": 146
 },
 "calci-sulfat": {
  "la-gi": [
   "Calci sulfat chính là thạch cao. Dạng ngậm hai phân tử nước (dihydrat) là thạch cao sống; dạng không ngậm nước (khan) hút ẩm mạnh. Cả hai là bột hoặc hạt trắng mịn, không mùi, không vị.",
   "Trên nhãn thực phẩm, nó mang mã E516. Dạng “bán hydrat” chính là bột bó bột gãy xương."
  ],
  "vai-tro": [
   "Mỗi dạng có một việc riêng:",
   [
    "dạng dihydrat: tá dược độn cho viên nén và viên nang; dạng hạt nén tốt và giúp viên rã vừa phải;",
    "dạng khan: chất hút ẩm. Nó không được khuyên dùng trong viên uống, vì khi hút nước nó làm viên cứng như đá và không rã được;",
    "dạng bán hydrat: làm băng bột thạch cao để cố định chân tay khi gãy xương, không dùng cho viên thuốc."
   ],
   "Vì calci sulfat hút ẩm, nhà bào chế phải cẩn thận khi dùng nó với hoạt chất dễ hỏng do ẩm. Trong điều trị, nó còn được dùng trong phẫu thuật nha khoa và phẫu thuật xương mặt.",
   "Muối calci nói chung có thể ảnh hưởng đến sinh khả dụng của kháng sinh tetracyclin."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang uống, kể cả viên giải phóng kéo dài."
  ],
  "an-toan": [
   "Ở lượng dùng làm tá dược, calci sulfat được xem là không độc. Ruột hấp thu calci từ muối này rất ít, nên kể cả uống lượng lớn cũng không làm calci máu tăng cao.",
   "Nguy cơ duy nhất Handbook nêu là khi nuốt một lượng đủ lớn: bột hút nước, đông lại và có thể làm tắc phần trên của ruột. Lượng trong viên thuốc thì nhỏ hơn nhiều.",
   "Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu."
  ],
  "page": 105,
  "vnPage": 148
 },
 "dau-canola": {
  "la-gi": [
   "Dầu canola (còn gọi là dầu canbra hay dầu colza acid erucic thấp) là dầu hạt cải đã tinh chế, ép hoặc chiết từ hạt của những giống cải dầu được chọn lọc để chứa rất ít acid erucic. Đây là chất lỏng trong, vàng nhạt, vị nhạt.",
   "Theo Handbook (2009), đây là loại dầu có ít chất béo bão hoà nhất trên thị trường và là nguồn dầu thực vật lớn thứ hai thế giới, sau dầu đậu nành."
  ],
  "vai-tro": [
   "Trong thuốc, dầu canola có ba vai trò:",
   [
    "làm mềm da (chất làm mềm): tạo lớp dầu mỏng giữ ẩm cho da;",
    "làm trơn, giúp thuốc dễ xoa;",
    "làm dung môi dầu (tá dược dầu) cho hoạt chất tan trong dầu."
   ]
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc dùng ngoài như xà phòng mềm và thuốc xoa bóp dạng lỏng (liniment); cũng có trong mỹ phẩm. Theo Handbook (2009), nó còn có trong viên nang uống."
  ],
  "an-toan": [
   "Dầu canola được xem là gần như không độc và không gây kích ứng. Theo Handbook (2009), FDA (Mỹ) chấp nhận nó trong mỹ phẩm, thực phẩm và thuốc.",
   "Lý do người ta phải tạo ra giống cải “canola”: dầu hạt cải thông thường chứa nhiều acid erucic và glucosinolat, hai chất có hại cho người và động vật. Dầu canola được làm từ giống cải ít các chất này để tránh vấn đề đó.",
   "Để lâu hoặc bảo quản không kín, dầu có thể bị ôi, có mùi lạ. Vì vậy nó được đựng trong bao bì kín, tránh ánh sáng, nơi khô mát."
  ],
  "page": 108,
  "vnPage": 211
 },
 "carbomer": {
  "la-gi": [
   "Carbomer là những polymer tổng hợp rất lớn, làm từ acid acrylic. Ở dạng nguyên liệu, nó là bột trắng, xốp nhẹ như bông, hơi chua và hút ẩm. Một tên thương mại hay gặp là Carbopol.",
   "Khi rắc vào nước rồi trung hoà bớt độ chua, carbomer trương nở mạnh và làm nước đặc lại thành gel. Đây là lý do nó có mặt trong nhiều loại gel, kem, lotion và mỹ phẩm."
  ],
  "vai-tro": [
   "Việc chính của carbomer là làm đặc và tạo gel cho thuốc dạng lỏng và bán rắn. Nhờ nó, gel bôi không chảy tuột khỏi da.",
   "Nó còn có các vai trò khác:",
   [
    "bám dính niêm mạc: giúp thuốc bám lâu ở niêm mạc miệng, mũi, cổ tử cung;",
    "kiểm soát giải phóng và làm tá dược dính trong viên nén, giúp hoạt chất nhả ra từ từ;",
    "tạo hỗn dịch và giữ nhũ tương dầu trong nước không bị tách lớp."
   ],
   "Bản thân gel carbomer cũng được dùng để giảm triệu chứng khô mắt từ vừa đến nặng.",
   "Nồng độ thường gặp: khoảng 0,5–2% để tạo gel và 5–10% khi làm tá dược dính cho viên nén; nó không hợp với phenol, acid mạnh và nồng độ cao chất điện giải."
  ],
  "thuoc-nao": [
   "Gel, kem, lotion, thuốc mỡ dùng cho da, mắt, trực tràng và âm đạo. Một số loại carbomer đặc biệt còn được dùng trong hỗn dịch uống, viên nang và viên nén."
  ],
  "an-toan": [
   "Carbomer được dùng rất rộng rãi trong thuốc không tiêm, nhất là thuốc bôi. Không thấy carbomer được hấp thu vào máu sau khi uống. Handbook xem nó gần như không độc và không gây kích ứng, và chưa có bằng chứng nó gây dị ứng ở người khi bôi da.",
   "Một điều thú vị: gel carbomer chứa nước là môi trường vi khuẩn phát triển tốt, nên nhà sản xuất phải thêm chất bảo quản vào. Vì vậy bạn thường thấy carbomer đi cùng một chất bảo quản trong bảng thành phần."
  ],
  "page": 110,
  "vnPage": 154
 },
 "carbon-dioxyd": {
  "la-gi": [
   "Carbon dioxyd (CO₂) là khí không màu, không mùi, không cháy, có sẵn trong không khí ta thở. Đây chính là khí tạo bọt trong nước ngọt có ga.",
   "Trên nhãn thực phẩm, nó mang mã E290. Dạng rắn của nó là “đá khô” dùng để làm lạnh."
  ],
  "vai-tro": [
   "Trong thuốc, CO₂ có hai việc:",
   [
    "khí đẩy cho bình xịt: khí được nén trong bình và đẩy thuốc ra khi bạn nhấn van. Khí nén rẻ, ít độc, gần như không mùi vị. Nhược điểm là áp suất giảm dần khi bình vơi, nên tia xịt cuối bình có thể yếu hơn; và nếu xịt ngược bình thì khí thoát ra mà thuốc không ra;",
    "đuổi không khí: sục CO₂ vào thuốc hoặc vào khoảng trống trong bao bì để đẩy oxy ra, giúp hoạt chất không bị oxy hoá."
   ],
   "Ngành thực phẩm cũng dùng cách này: bơm CO₂ vào túi bánh mì để chậm mốc."
  ],
  "thuoc-nao": [
   "Bình xịt dùng ngoài da. Theo Handbook (2009), nó còn có trong thuốc xịt mũi dạng khí dung và thuốc tiêm bắp, tiêm tĩnh mạch."
  ],
  "an-toan": [
   "Ở lượng dùng trong thuốc, CO₂ được xem là gần như không độc. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu.",
   "Hít một lượng lớn CO₂ có thể gây ngạt, nên nơi chứa bình khí phải thông gió tốt; còn CO₂ rắn (đá khô) chạm da có thể gây bỏng lạnh."
  ],
  "page": 115,
  "vnPage": 157
 },
 "calci-carboxymethylcellulose": {
  "la-gi": [
   "Calci carboxymethylcellulose (còn gọi là carmellose calci, CMC calci) là cellulose (lấy từ bột gỗ hoặc sợi bông) đã được biến đổi hoá học rồi chuyển thành muối calci. Nó là bột trắng đến trắng ngà, không mùi, hút ẩm.",
   "Nó không tan trong nước nhưng gặp nước thì trương phồng lên gấp nhiều lần thể tích ban đầu."
  ],
  "vai-tro": [
   "Vì trương nở mạnh khi gặp nước, calci carboxymethylcellulose là tá dược rã tốt. Khi bạn nuốt viên thuốc, các hạt của nó hút nước, phồng lên và “bung” viên ra từ bên trong, giống miếng bọt biển khô gặp nước, để hoạt chất được giải phóng và hấp thu.",
   "Nó cũng làm tá dược dính và tá dược độn cho viên nén. Nhà sản xuất phải giữ lượng vừa phải: cho quá nhiều thì viên bị mềm.",
   "Mức dùng thường gặp: 1–15% khi làm tá dược rã và 5–15% khi làm tá dược dính.",
   "Ngoài viên nén, nó còn được dùng giống “người anh em” natri carboxymethylcellulose: làm đặc và giữ cho bột lơ lửng trong thuốc nước uống và thuốc bôi."
  ],
  "thuoc-nao": [
   "Chủ yếu là viên nén và viên nang uống."
  ],
  "an-toan": [
   "Calci carboxymethylcellulose được xem là không độc và không gây kích ứng khi dùng trong thuốc uống và thuốc bôi."
  ],
  "luu-y": [
   "Giống các dẫn xuất cellulose khác, uống một lượng lớn có thể gây nhuận tràng (đi ngoài lỏng). Lượng trong một viên thuốc thường nhỏ."
  ],
  "page": 117,
  "vnPage": 135
 },
 "natri-carboxymethylcellulose": {
  "la-gi": [
   "Natri carboxymethylcellulose (còn gọi là carmellose natri, CMC natri hay CMC), là cellulose đã được biến đổi để hoà được vào nước, tạo dung dịch sánh. Nó là bột hạt trắng, không mùi, không vị.",
   "Đây là một phụ gia rất quen: trên nhãn thực phẩm nó mang mã E466 hoặc tên “cellulose gum”, có trong nhiều loại thực phẩm. Nó cũng có trong mỹ phẩm và đồ vệ sinh cá nhân."
  ],
  "vai-tro": [
   "Việc chính của CMC là làm đặc. Trong hỗn dịch (thuốc nước có bột thuốc không tan), nếu nước quá loãng thì bột lắng hết xuống đáy, mỗi lần rót ra liều sẽ lệch. CMC làm nước sánh lại để bột lơ lửng đều, giống như bột năng làm sánh nồi chè.",
   "Nó còn:",
   [
    "làm tá dược dính và tá dược rã trong viên nén;",
    "giữ nhũ tương không bị tách lớp;",
    "tạo gel làm nền cho thuốc bôi, thuốc dạng bột nhão;",
    "bám dính và hút dịch trong miếng dán hậu môn nhân tạo, miếng dán vết thương và miếng dán da."
   ]
  ],
  "thuoc-nao": [
   "Hỗn dịch, siro, dung dịch và thuốc nhỏ uống, viên nén, thuốc bôi, chế phẩm nha khoa, miếng dán. Theo Handbook (2009), nó còn có trong một số thuốc tiêm (như tiêm vào khớp, tiêm trong da)."
  ],
  "an-toan": [
   "CMC được xem là không độc và không gây kích ứng. WHO không đặt giới hạn lượng ăn vào hằng ngày cho nó khi làm phụ gia thực phẩm, vì lượng cần dùng không được coi là có hại cho sức khoẻ.",
   "Trong thí nghiệm trên động vật, tiêm CMC dưới da gây viêm, và tiêm lặp lại nhiều lần có trường hợp sinh khối u tại chỗ tiêm. Ở bò và ngựa từng có phản ứng dị ứng nặng với vắc xin, thuốc tiêm có CMC. Những dữ liệu này là về đường tiêm, không phải thuốc uống."
  ],
  "luu-y": [
   "Uống lượng lớn CMC có tác dụng nhuận tràng; thực tế, CMC từng được dùng làm thuốc nhuận tràng tạo khối. Lượng trong thuốc làm tá dược nhỏ hơn nhiều.",
   "Liều nhuận tràng khoảng 4–10 g mỗi ngày, và lưu ý dung dịch CMC bị kết tủa khi quá chua (pH dưới 2) hoặc khi gặp muối sắt, nhôm, thuỷ ngân, kẽm."
  ],
  "page": 118,
  "vnPage": 444
 },
 "caragenan": {
  "la-gi": [
   "Caragenan (carrageenan) được chiết từ rong biển (một tên cũ là “chiết xuất rêu Ireland”, sách tá dược tiếng Việt gọi là cao chondrus). Nó là bột trắng đến vàng nâu, không mùi, không vị. Có vài loại: loại kappa tạo gel mạnh, loại iota tạo gel mềm, rót được sau khi lắc, loại lambda chủ yếu làm sánh.",
   "Trên nhãn thực phẩm, nó mang mã E407 và có trong rất nhiều loại thực phẩm."
  ],
  "vai-tro": [
   "Caragenan làm đặc, tạo gel, tạo hỗn dịch và giữ nhũ tương ổn định. Một vài ví dụ cụ thể:",
   [
    "trong hỗn dịch kháng acid dạ dày, nó giữ bột lơ lửng và che bớt cảm giác “bột phấn” khi uống;",
    "loại iota tạo gel lỏng ra khi lắc, nên chai thuốc lắc lên là rót được, để yên thì bột không lắng;",
    "trong kem, lotion tay, nó giúp thoa trơn, dễ tán;",
    "trong viên nén, nó làm tá dược dính và giúp thuốc nhả chậm; nó cũng dùng để làm viên nhai mềm như kẹo."
   ],
   "Caragenan còn bám tốt vào niêm mạc miệng họng, nên được nghiên cứu cho thuốc đưa qua miệng và niêm mạc má."
  ],
  "thuoc-nao": [
   "Hỗn dịch (pha sẵn hoặc bột pha), nhũ tương, gel, kem, lotion, thuốc nhỏ mắt, thuốc đặt, viên nén, viên nang, siro, chế phẩm nha khoa, miếng dán qua da. Caragenan chỉ dùng cho thuốc không tiêm."
  ],
  "an-toan": [
   "Ở thuốc không tiêm, caragenan được xem là tương đối không độc và không gây kích ứng. WHO không đặt giới hạn lượng ăn vào hằng ngày (“không xác định”), vì tổng lượng ăn vào không được coi là có hại.",
   "Caragenan gây viêm khi tiêm vào động vật thí nghiệm, nên các phòng thí nghiệm dùng nó để thử thuốc chống viêm. Loại caragenan “bị phân huỷ” (không được phép dùng trong thực phẩm) có liên quan đến ung thư ruột ở động vật, nhưng chưa có bằng chứng tương tự ở người."
  ],
  "luu-y": [
   "Trẻ nhũ nhi: theo Handbook (2009), Uỷ ban Tư vấn Thực phẩm của Anh khuyến cáo không dùng caragenan làm phụ gia trong sữa công thức cho trẻ nhỏ."
  ],
  "page": 122,
  "vnPage": 151
 },
 "dau-thau-dau": {
  "la-gi": [
   "Dầu thầu dầu được ép nguội từ hạt cây thầu dầu (Ricinus communis), không thêm chất gì khác. Nó là dầu sánh, gần như không màu hoặc vàng nhạt, mùi nhẹ, vị lúc đầu nhạt rồi hơi gắt. Thành phần chính (khoảng 87% acid béo) là acid ricinoleic.",
   "Ngày xưa người ta uống dầu thầu dầu để tẩy ruột (nhuận tràng mạnh), nhưng theo Handbook (2009), cách dùng này nay đã lỗi thời. Dầu này cũng có trong mỹ phẩm, nhất là son môi, và trong thực phẩm."
  ],
  "vai-tro": [
   "Trong thuốc, dầu thầu dầu làm ba việc:",
   [
    "làm mềm da: hay gặp nhất trong kem và thuốc mỡ bôi da;",
    "làm dung môi dầu: hoà tan hoạt chất không tan trong nước, kể cả trong một số thuốc tiêm bắp;",
    "làm pha dầu trong nhũ tương nhỏ mắt, viên nang và viên nén uống."
   ],
   "Ưu điểm của nó là bền: không bị ôi trừ khi bị đun quá nóng."
  ],
  "thuoc-nao": [
   "Kem, thuốc mỡ, nhũ tương và dung dịch bôi ngoài da; nhũ tương nhỏ mắt; thuốc tiêm bắp; viên nang và viên nén uống."
  ],
  "an-toan": [
   "Khi dùng làm tá dược, dầu thầu dầu được xem là tương đối không độc và không gây kích ứng. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ.",
   "Uống lượng lớn (như khi dùng để tẩy ruột) có thể gây buồn nôn, nôn, đau quặn bụng và tiêu chảy dữ dội. Không được uống dầu thầu dầu khi bị tắc ruột."
  ],
  "luu-y": [
   "Có một số báo cáo viêm da tiếp xúc dị ứng với dầu thầu dầu, chủ yếu do mỹ phẩm như son môi. Nếu bạn từng bị dị ứng son môi, hãy để ý thành phần này trong thuốc bôi."
  ],
  "page": 126
 },
 "dau-thau-dau-hydrogen-hoa": {
  "la-gi": [
   "Đây là dầu thầu dầu đã được gắn thêm hydro (hydrogen hóa) để biến từ dầu lỏng thành một loại sáp cứng, chảy ở nhiệt độ cao. Thành phẩm là bột mịn hoặc vảy màu trắng ngà đến vàng nhạt, không tan trong nước.",
   "Nó còn được dùng trong mỹ phẩm và làm chất bôi trơn trong chế biến thực phẩm."
  ],
  "vai-tro": [
   "Mỗi dạng thuốc dùng nó cho một việc:",
   [
    "kem và nhũ tương bôi da: làm đặc, giữ cho kem có độ cứng vừa phải;",
    "viên nén, viên nang giải phóng kéo dài: sáp tạo thành lớp bao hoặc khung sáp bao quanh hoạt chất. Nước thấm qua sáp chậm, nên thuốc nhả ra từ từ, giúp bạn uống ít lần hơn trong ngày;",
    "bôi trơn thành khuôn dập viên để viên không dính khuôn.",
    "Mức dùng thường gặp: 5–20% làm lớp bao nhả chậm, 5–10% làm khung kéo dài giải phóng, và 0,1–2% để bôi trơn khi dập viên."
   ]
  ],
  "thuoc-nao": [
   "Viên nén, viên nang uống (đặc biệt là loại giải phóng kéo dài), viên ngậm dưới lưỡi, kem bôi da."
  ],
  "an-toan": [
   "Chất này được xem là gần như không độc và không gây kích ứng khi dùng trong thuốc uống và thuốc bôi. Thử trên thỏ, nó chỉ gây xót mắt nhẹ, thoáng qua. Theo Handbook (2009), ở Mỹ nó được chấp nhận làm phụ gia thực phẩm gián tiếp (có thể tiếp xúc với thực phẩm trong quá trình sản xuất)."
  ],
  "page": 128,
  "vnPage": 222
 },
 "cellulose-vi-tinh-the": {
  "la-gi": [
   "Cellulose vi tinh thể (viết tắt MCC, tên thương mại hay gặp là Avicel) là cellulose (chất xơ của thực vật, thường từ bột gỗ) đã được tinh chế và cắt ngắn mạch. Nó là bột trắng, không mùi, không vị, gồm những hạt nhỏ xốp.",
   "Trên nhãn thực phẩm, nó mang mã E460. Nó cũng có trong mỹ phẩm."
  ],
  "vai-tro": [
   "Đây là một trong những tá dược phổ biến nhất của viên nén và viên nang. Việc chính của nó là vừa độn vừa dính:",
   [
    "độn: làm viên đủ to khi lượng hoạt chất quá nhỏ;",
    "dính: khi bị nén, các hạt MCC bám chặt vào nhau, giúp viên cứng, không vỡ vụn khi đóng gói và vận chuyển."
   ],
   "Nó dùng được cả khi tạo hạt ướt lẫn khi dập thẳng từ bột. Ngoài ra, nó còn giúp viên rã nhanh hơn khi gặp nước và có chút tác dụng bôi trơn khuôn. Vì làm được nhiều việc cùng lúc, MCC giúp công thức gọn hơn.",
   "Mức dùng thường gặp: 20–90% khi làm tá dược dính và độn, và 5–15% khi làm tá dược rã trong viên nén; nó không hợp với chất oxy hoá mạnh."
  ],
  "thuoc-nao": [
   "Hầu hết các loại viên nén, viên nang uống; một số dạng thuốc khác dùng nó làm chất hấp phụ hoặc tạo hỗn dịch."
  ],
  "an-toan": [
   "MCC được dùng rộng rãi trong thuốc uống và thực phẩm, và được xem là tương đối không độc, không gây kích ứng. Nó không được hấp thu vào máu khi uống, nên rất ít khả năng gây độc. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu.",
   "Ăn một lượng lớn cellulose có thể gây nhuận tràng, nhưng điều này khó xảy ra với lượng nhỏ dùng làm tá dược."
  ],
  "luu-y": [
   "Viên thuốc chỉ dành để uống. Những người cố tình nghiền viên để hít hoặc tiêm đã bị các u hạt (cục viêm) do cellulose trong cơ thể."
  ],
  "page": 129,
  "vnPage": 164
 },
 "cellulose-vi-tinh-the-va-natri-carboxymethylcellulose": {
  "la-gi": [
   "Đây là hỗn hợp sấy chung của cellulose vi tinh thể với một lượng nhỏ natri carboxymethylcellulose (CMC). Nó là bột trắng hoặc trắng ngà, không mùi, không vị, hút ẩm. Tên thương mại hay gặp là Avicel RC hoặc Avicel CL.",
   "Phần CMC giúp bột phân tán đều trong nước và bảo vệ các vi tinh thể cellulose không dính cục lại."
  ],
  "vai-tro": [
   "Khi khuấy vào nước, các vi tinh thể cellulose tạo thành một mạng lưới gel yếu, đủ giữ các hạt thuốc lơ lửng mà không lắng xuống đáy. Lắc nhẹ thì gel vỡ ra thành chất lỏng rót được; để yên thì gel tự hình thành lại. Đó là lý do trên chai hỗn dịch hay ghi “lắc kỹ trước khi dùng”: lắc xong là liều đều.",
   "Ở nồng độ thấp nó cho chất lỏng sánh nhẹ, ở nồng độ cao hơn thì thành gel. Nó còn giữ nhũ tương ổn định và làm sản phẩm đục hơn."
  ],
  "thuoc-nao": [
   "Hỗn dịch uống, thuốc xịt mũi, thuốc xịt và lotion bôi da, nhũ tương, kem, gel; cũng dùng trong mỹ phẩm."
  ],
  "an-toan": [
   "Hỗn hợp này ít độc khi uống, bôi da hay hít, không gây kích ứng mắt, da và không gây dị ứng da. Cả hai thành phần đều được xem là không độc; theo Handbook (2009), mỗi thành phần đều thuộc nhóm GRAS ở Mỹ."
  ],
  "page": 134
 },
 "cellulose-bot": {
  "la-gi": [
   "Cellulose bột là cellulose (chất xơ thực vật) được tinh chế và nghiền thành bột. Nó là bột trắng, không mùi, không vị; tuỳ loại mà hạt mịn chảy tốt hoặc xốp như bông.",
   "Trên nhãn thực phẩm, nó mang mã E460. Trong thực phẩm và mỹ phẩm, nó dùng để hấp phụ và làm đặc."
  ],
  "vai-tro": [
   "Việc chính là làm tá dược độn cho viên nén và chất độn trong viên nang cứng, giúp viên đủ kích thước khi hoạt chất chỉ có vài miligam. Nó nén thành viên khá tốt, nhưng đa số loại chảy kém.",
   "Nó còn có những việc khác:",
   [
    "trong viên nang mềm chứa dầu, nó làm chậm việc bột thuốc lắng xuống;",
    "làm tá dược rã giúp viên tan nhanh, kể cả viên rã trong miệng;",
    "tạo hỗn dịch uống, làm nền cho thuốc bột, giảm lắng khi sản xuất thuốc đặt.",
    "Mức dùng trong viên nén: khoảng 5–25% khi làm tá dược dính, 5–15% khi làm tá dược rã và 1–2% khi làm tá dược trơn; nó không hợp với chất oxy hoá mạnh."
   ]
  ],
  "thuoc-nao": [
   "Viên nén, viên nang cứng, viên nang mềm, thuốc bột, hỗn dịch uống, thuốc đặt."
  ],
  "an-toan": [
   "Cellulose bột được dùng rộng rãi trong thuốc uống và thực phẩm, và được xem là không độc, không gây kích ứng. Nó không được hấp thu vào máu khi uống. Ăn lượng lớn có thể gây nhuận tràng, nhưng điều này khó xảy ra ở lượng làm tá dược.",
   "Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu (riêng ở Anh thì không dùng trong thức ăn cho trẻ nhũ nhi)."
  ],
  "luu-y": [
   "Cellulose bột có thể gây phản ứng dị ứng khi hít, nuốt hoặc chạm vào da. Ngoài ra, cố tình nghiền viên thuốc để hít hoặc tiêm có thể sinh u hạt (cục viêm) do cellulose."
  ],
  "page": 136,
  "vnPage": 160
 },
 "cellulose-silic-hoa-vi-tinh-the": {
  "la-gi": [
   "Đây là cellulose vi tinh thể được sấy chung với một lượng nhỏ silicon dioxyd keo (khoảng 2%), để silic bám lên bề mặt và vào bên trong hạt cellulose. Tên thương mại hay gặp là ProSolv."
  ],
  "vai-tro": [
   "Nó làm tá dược độn cho viên nén và viên nang, giống cellulose vi tinh thể thường, nhưng nén tốt hơn.",
   "Lý do người ta tạo ra nó: cellulose vi tinh thể thường bị giảm khả năng kết dính sau khi tạo hạt ướt, khiến viên kém chắc. Dạng silic hoá giữ được khả năng nén ngay cả sau tạo hạt ướt, cho viên chắc hơn mà cần lực nén thấp hơn. Nó cũng có lợi khi làm viên nang chứa bột.",
   "Nó hợp cả khi dập thẳng lẫn tạo hạt ướt, và coi nó là sự kết hợp ưu điểm của hai thành phần."
  ],
  "thuoc-nao": [
   "Viên nén và viên nang uống."
  ],
  "an-toan": [
   "Handbook không đánh giá riêng chất này mà dẫn về hai thành phần của nó: cellulose vi tinh thể và silicon dioxyd keo, cả hai đều được xem là không độc và thuộc nhóm GRAS ở Mỹ theo Handbook (2009). Bụi của nó khi sản xuất có thể gây khó chịu, nên công nhân cần đeo khẩu trang."
  ],
  "page": 139,
  "vnPage": 162
 },
 "acetat-cellulose": {
  "la-gi": [
   "Acetat cellulose (còn gọi là cellulose diacetat, cellulose triacetat tuỳ mức gắn nhóm acetyl) là cellulose tinh khiết đã được gắn nhóm acetyl (phản ứng với anhydrid acetic). Nó là bột, hạt hoặc vảy trắng đến trắng ngà, không vị, không mùi hoặc thoảng mùi giấm."
  ],
  "vai-tro": [
   "Việc chính của nó là làm màng bao và khung giữ thuốc để thuốc nhả chậm hoặc che vị:",
   [
    "màng bán thấm cho viên “bơm thẩm thấu”: nước thấm qua màng vào trong viên, đẩy thuốc ra đều đặn qua một lỗ nhỏ trong nhiều giờ;",
    "khung giữ thuốc trong viên giải phóng kéo dài dập thẳng;",
    "màng bao che vị đắng: ví dụ bao hạt paracetamol trước khi làm viên nhai;",
    "màng trong miếng dán qua da."
   ],
   "Nhờ vậy bạn có thể uống thuốc ít lần trong ngày hơn, hoặc nhai viên mà không thấy đắng.",
   "Để lâu trong nóng ẩm nó thuỷ phân chậm và có mùi giấm, và nó không hợp với acid mạnh hay kiềm mạnh."
  ],
  "thuoc-nao": [
   "Viên nén giải phóng kéo dài, viên nhai, miếng dán qua da."
  ],
  "an-toan": [
   "Acetat cellulose được dùng rộng rãi trong thuốc uống và được xem là không độc, không gây kích ứng. Bụi của nó có thể gây xót mắt cho người làm việc trực tiếp với nguyên liệu."
  ],
  "page": 141,
  "vnPage": 28
 },
 "acetat-phtalat-cellulose": {
  "la-gi": [
   "Acetat phtalat cellulose (CAP, còn gọi là cellacefat) là cellulose được gắn thêm hai loại nhóm hoá học: acetyl và phthalat. Nó là bột, hạt hoặc vảy trắng, hút ẩm, không vị, có thể thoảng mùi giấm."
  ],
  "vai-tro": [
   "Đây là màng bao tan trong ruột. Lớp bao CAP chịu được dịch dạ dày rất chua, nhưng tan khi xuống ruột, nơi môi trường ít chua hơn hoặc trung tính. Nó giống một chiếc “áo mưa” chỉ cởi ra khi đến đúng chỗ.",
   "Vì sao cần? Có hoạt chất bị acid dạ dày phá huỷ, có hoạt chất lại làm hại niêm mạc dạ dày. Bao tan trong ruột giải quyết cả hai: thuốc đi qua dạ dày nguyên vẹn rồi mới được giải phóng.",
   "Nhà sản xuất thường thêm chất hoá dẻo để màng bao kín nước hơn. CAP cũng có thể làm tá dược dính trong viên nén.",
   "Lượng dùng thường chỉ khoảng 0,5–9% khối lượng lõi viên, và lưu ý nó không hợp với sắt II sulfat, calci clorid, bạc nitrat hay các chất oxy hoá, kiềm, acid mạnh."
  ],
  "thuoc-nao": [
   "Viên nén và viên nang bao tan trong ruột."
  ],
  "an-toan": [
   "CAP được dùng rộng rãi trong thuốc uống và được xem là không độc, không có tác dụng có hại. Trong thử nghiệm cho ăn dài ngày, chuột ăn khẩu phần chứa nhiều CAP suốt một năm vẫn lớn bình thường, chó cũng không có bất thường."
  ],
  "hoi-nhanh": [
   "Tôi có được bẻ đôi viên bao tan trong ruột không? Không nên, trừ khi hướng dẫn cho phép. Bẻ viên làm hỏng lớp bao, thuốc sẽ tan ngay trong dạ dày."
  ],
  "page": 143,
  "vnPage": 33
 },
 "gom-dau-carob-ceratonia": {
  "la-gi": [
   "Ceratonia là gôm lấy từ hạt quả cây carob (Ceratonia siliqua), còn gọi là gôm đậu locust hay gôm carob. Nó là một loại đường đa tự nhiên, dạng bột trắng hoặc vàng lục, không mùi vị khi khô.",
   "Trên nhãn thực phẩm, nó mang mã E410. Ngành thực phẩm và mỹ phẩm dùng nó để làm đặc, kết dính và ổn định."
  ],
  "vai-tro": [
   "Trong thuốc, nó thường được dùng thay cho gôm adragant hoặc các gôm tương tự. Đun bột ceratonia với nước sẽ được một dịch nhầy sánh. Theo Handbook, khả năng làm đặc của nó gấp khoảng năm lần tinh bột và gấp đôi gôm adragant.",
   "Nó còn làm tá dược dính cho viên nén và có mặt trong viên uống giải phóng có kiểm soát.",
   "Bản thân dịch nhầy ceratonia cũng từng được dùng đường uống ở người lớn và trẻ em để điều hoà hoạt động ruột (nôn, tiêu chảy)."
  ],
  "thuoc-nao": [
   "Viên nén uống, đặc biệt là viên giải phóng có kiểm soát; các chế phẩm lỏng cần làm sánh."
  ],
  "an-toan": [
   "Ceratonia được xem là không độc, không gây kích ứng và không gây ung thư. WHO không đặt giới hạn lượng ăn vào hằng ngày cho nó, vì lượng dùng không được coi là có hại. Theo Handbook (2009), nó thuộc nhóm GRAS ở Mỹ và được chấp nhận làm phụ gia thực phẩm ở châu Âu."
  ],
  "luu-y": [
   "Đã có một trường hợp trẻ nhũ nhi bị dị ứng với ceratonia. Mặt khác, Handbook ghi nó được cho là không gây dị ứng ở trẻ đã dị ứng đậu phộng."
  ],
  "page": 146
 },
 "ceresin": {
  "la-gi": [
   "Ceresin là một loại sáp khoáng: hỗn hợp hydrocarbon thu được khi tinh chế ozokerit, một loại sáp hoá thạch đào lên từ mỏ. Nó là khối sáp trắng đến vàng, giòn, không mùi, không vị, không tan trong nước.",
   "Ceresin rất phổ biến trong mỹ phẩm: son môi, sáp dưỡng môi, phấn trang điểm, thỏi khử mùi, sản phẩm cho em bé. Vì không có nguồn gốc động vật, nó được dùng trong các công thức không chứa sản phẩm động vật. Nha khoa dùng nó trong sáp nha khoa."
  ],
  "vai-tro": [
   "Trong kem và thuốc mỡ, ceresin làm cứng và làm đặc. Chỉ cần một lượng nhỏ, nó tạo các tinh thể rất mịn đan thành mạng lưới, giữ kem ở đúng độ đặc. Nó trộn đều với dầu và giữ cho dầu không “rỉ” ra ngoài, nên kem nhẹ hơn và đỡ nhờn.",
   "Nó còn làm kem đục, giữ nhũ tương ổn định, và có thể thay sáp ong hoặc paraffin. Trong viên thuốc, nó từng được dùng làm lớp bao bảo vệ, bao tan trong ruột và bao giải phóng chậm."
  ],
  "thuoc-nao": [
   "Thuốc mỡ và kem bôi da, kem và nhũ tương đặt âm đạo."
  ],
  "an-toan": [
   "Theo Handbook, ceresin không độc và an toàn ở nồng độ đang dùng trong mỹ phẩm. Hội đồng chuyên gia đánh giá thành phần mỹ phẩm (Mỹ) kết luận nó không gây dị ứng da; các công thức chứa nó không gây kích ứng da và không gây phản ứng với ánh sáng.",
   "Nuốt hoặc hít phải nguyên liệu có thể hơi có hại, và hiện chưa có dữ liệu đầy đủ về khả năng gây ung thư hay ảnh hưởng thai nhi. Ceresin chủ yếu dùng ngoài da."
  ],
  "page": 148
 },
 "alcol-cetostearic": {
  "la-gi": [
   "Alcol cetostearic (còn gọi là alcol cetostearyl) là hỗn hợp hai “rượu béo” cetyl và stearyl, làm từ acid béo thực vật, động vật hoặc từ dầu mỏ. Dù tên có chữ “alcol”, nó không phải cồn uống hay cồn sát khuẩn: nó là khối sáp, vảy hoặc hạt trắng ngà, sờ thấy trơn, mùi nhẹ hơi ngọt, không tan trong nước.",
   "Trên nhãn mỹ phẩm, bạn hay gặp nó dưới tên “cetearyl alcohol”."
  ],
  "vai-tro": [
   "Trong kem và lotion bôi da, nó làm mấy việc:",
   [
    "làm đặc: giúp kem có độ sánh;",
    "nhũ hoá và giữ nhũ tương ổn định: giúp dầu và nước hoà vào nhau không tách lớp. Nó còn làm “trợ thủ” cho chất nhũ hoá chính, nên công thức cần ít chất diện hoạt hơn;",
    "làm mềm da."
   ],
   "Nó cũng dùng trong kem không chứa nước, thuốc dạng thỏi và kem cạo râu không tạo bọt.",
   "Nó từng được dùng để làm chậm sự hoà tan của thuốc tan trong nước, và khi phối với chất diện hoạt thì tạo nhũ tương rất phức tạp."
  ],
  "thuoc-nao": [
   "Kem, lotion, thuốc mỡ, nhũ tương bôi da; viên đặt âm đạo; một số viên nén uống."
  ],
  "an-toan": [
   "Alcol cetostearic chủ yếu dùng ngoài da và được xem là không độc, gần như không gây kích ứng."
  ],
  "luu-y": [
   "Đã có báo cáo dị ứng da với alcol cetostearic, cetylic và stearylic. Nếu bạn từng nổi mẩn với kem hay mỹ phẩm, hãy xem thành phần có các chất này không và báo cho bác sĩ, dược sĩ."
  ],
  "page": 150,
  "vnPage": 90
 },
 "cetrimid": {
  "la-gi": [
   "Cetrimid là một hợp chất amoni bậc bốn, cùng họ với benzalkonium clorid. Nó là bột trắng đến trắng kem, vị đắng như xà phòng; dung dịch của nó tạo nhiều bọt khi lắc."
  ],
  "vai-tro": [
   "Ở nồng độ rất thấp, cetrimid là chất bảo quản, ví dụ trong thuốc nhỏ mắt, giữ cho thuốc không nhiễm khuẩn sau khi mở nắp. Nó diệt tốt vi khuẩn Gram dương, kém hơn với vi khuẩn Gram âm, không diệt được bào tử; trực khuẩn mủ xanh (Pseudomonas) có thể kháng nó.",
   "Ở nồng độ cao hơn, nó là thuốc sát khuẩn: dung dịch, kem hoặc thuốc xịt sát khuẩn da, vết bỏng, vết thương; dầu gội trị gàu do viêm da tiết bã. Nó cũng là chất diện hoạt (giống xà phòng) trong kem nhũ hoá.",
   "Nó còn dùng để rửa và khử khuẩn kính áp tròng cứng, nhưng không được dùng cho kính áp tròng mềm.",
   "Mức dùng thường gặp: dung dịch sát khuẩn ngoài da khoảng 0,1–1%, dầu gội trị gàu 1–3%; cetrimid không hợp với xà phòng và các chất diện hoạt anionic."
  ],
  "thuoc-nao": [
   "Thuốc nhỏ mắt, kem và dung dịch sát khuẩn, dầu gội trị liệu, dung dịch kính áp tròng cứng. Theo Handbook (2009), ở Mỹ chưa có thuốc nào được duyệt chứa cetrimid."
  ],
  "an-toan": [
   "Ở nồng độ dùng ngoài da, dung dịch cetrimid thường không gây kích ứng, nhưng dung dịch đậm đặc đôi khi gây bỏng da. Một số người bị dị ứng sau khi bôi nhiều lần.",
   "Cetrimid không dùng để uống. Nuốt phải có thể gây buồn nôn, nôn, yếu liệt cơ, ức chế thần kinh và tụt huyết áp; dung dịch đậm đặc có thể làm tổn thương thực quản."
  ],
  "luu-y": [
   "Nếu trẻ lỡ uống dung dịch sát khuẩn có cetrimid, hãy đưa trẻ đi cấp cứu ngay và mang theo chai thuốc.",
   "Người đeo kính áp tròng mềm không dùng dung dịch có cetrimid cho kính."
  ],
  "page": 152,
  "vnPage": 167
 },
 "alcol-cetylic": {
  "la-gi": [
   "Alcol cetylic (cetyl alcohol) là một “rượu béo”: tên có chữ “alcol” nhưng nó không phải loại rượu để uống, cũng không làm khô da như cồn. Ở nhiệt độ phòng, nó là những vảy hoặc hạt màu trắng, sờ như sáp, gần như không mùi, không tan trong nước.",
   "Nó có thể được làm từ chất béo trong dầu dừa hoặc mỡ động vật. Ngoài thuốc, chất này rất phổ biến trong mỹ phẩm như kem dưỡng, sữa dưỡng thể."
  ],
  "vai-tro": [
   "Trong thuốc, alcol cetylic chủ yếu làm những việc sau:",
   [
    "Làm kem, thuốc mỡ đặc và mịn hơn: nó giúp kem có độ sệt vừa phải, đều, không bị tách lớp nước và dầu theo thời gian.",
    "Làm mềm da: một phần chất này lưu lại ở lớp ngoài cùng của da, giúp da trơn, mềm, cho cảm giác mịn như nhung khi bôi.",
    "Hỗ trợ nhũ hoá: “nhũ hoá” là giữ cho dầu và nước trộn đều vào nhau. Alcol cetylic giúp việc này ở mức nhẹ, nên nhà sản xuất có thể bớt các chất nhũ hoá khác.",
    "Ở viên đặt hậu môn: nó làm tá dược nền khó chảy hơn, để viên không mềm nhũn khi cầm hay khi trời nóng.",
    "Ở một số viên giải phóng kéo dài: nó tạo lớp vỏ cho thuốc thấm ra từ từ.",
    "Lượng dùng thường chỉ vài phần trăm: khoảng 2–5% khi làm mềm da hay hỗ trợ nhũ hoá, và 2–10% khi dùng làm chất làm đặc, làm cứng."
   ]
  ],
  "thuoc-nao": [
   "Gặp nhiều nhất ở kem bôi, thuốc mỡ, lotion (sữa bôi da). Ngoài ra có trong viên đặt hậu môn, viên đặt âm đạo, thuốc nhỏ mắt, nhỏ tai, và một số viên nén, viên nang uống."
  ],
  "an-toan": [
   "Chất này bền, không bị ôi như dầu mỡ thông thường. Handbook ghi nhận nó được dùng chủ yếu ngoài da, và mức độc khi nuốt phải trong thử nghiệm trên động vật là thấp.",
   "Rủi ro đáng kể nhất là dị ứng da kiểu phản ứng muộn (Handbook gọi là “delayed-type”), đã gặp ở một số người. Có ý kiến cho rằng thủ phạm là tạp chất trong loại kém tinh khiết, vì loại tinh chế rất cao chưa thấy gây dị ứng."
  ],
  "luu-y": [
   "Người bị viêm da do ứ trệ tuần hoàn (thường ở cẳng chân của người bị suy tĩnh mạch) là nhóm đã được ghi nhận dị ứng với alcol cetylic.",
   "Người đã dị ứng với alcol cetostearylic, alcol stearylic hoặc lanolin (mỡ lông cừu) có thể dị ứng chéo với chất này. Nếu bạn từng bị như vậy, hãy đọc kỹ thành phần kem bôi."
  ],
  "hoi-nhanh": [
   "Có chữ “alcol” thì kem có làm khô, xót da như cồn không? Không. Đây là rượu béo dạng sáp, tác dụng ngược lại: làm mềm và giữ ẩm cho da."
  ],
  "page": 155,
  "vnPage": 88
 },
 "cetylpyridinium-clorid": {
  "la-gi": [
   "Cetylpyridinium clorid (hay viết tắt CPC) là một chất diệt khuẩn dạng bột trắng, hơi trơn như xà phòng khi sờ. Về mặt hoá học, nó thuộc nhóm “amoni bậc bốn”, một họ chất vừa có tính tẩy rửa nhẹ vừa diệt được vi khuẩn.",
   "Bạn dễ gặp nó nhất trong nước súc miệng và các sản phẩm chăm sóc miệng, họng."
  ],
  "vai-tro": [
   "Chất này có hai vai trò:",
   [
    "Là thành phần sát khuẩn chính trong sản phẩm chăm sóc miệng, họng: nó diệt tốt các vi khuẩn Gram dương (nhóm có tụ cầu, liên cầu), nhưng kém hơn với một số vi khuẩn Gram âm. Nước súc miệng có CPC đã được chứng minh giúp hạn chế mảng bám răng, tuy hiệu quả không đồng đều giữa các nghiên cứu.",
    "Là chất bảo quản: thêm một lượng nhỏ vào thuốc để vi khuẩn khó phát triển trong thuốc."
   ],
   "Cần biết: một số tá dược khác, ví dụ magnesi stearat, có thể “hút” mất CPC và làm nó yếu đi, nên nhà sản xuất phải phối hợp cẩn thận."
  ],
  "thuoc-nao": [
   "Nước súc miệng và các sản phẩm chăm sóc miệng, họng; ngoài ra có trong một số chế phẩm uống và hít (với lượng khoảng 0,02–1,5 mg mỗi liều theo Handbook)."
  ],
  "an-toan": [
   "Ở nồng độ thường dùng trong nước súc miệng (khoảng 0,05%), Handbook xem CPC là tương đối không độc. Tác dụng phụ nhẹ đã ghi nhận là cảm giác hơi rát trên lưỡi.",
   "Ở nồng độ cao hơn, nó có thể làm tổn thương niêm mạc miệng. Chất nguyên chất có hại nếu nuốt hoặc hít phải, và gây kích ứng mắt, da, đường hô hấp. Đó là lý do sản phẩm chỉ dùng ở nồng độ rất loãng."
  ],
  "luu-y": [
   "Nước súc miệng là để súc rồi nhổ ra, không phải để uống. Hãy để xa tầm tay trẻ nhỏ, vì trẻ dễ nuốt phải."
  ],
  "hoi-nhanh": [
   "Súc miệng xong thấy lưỡi hơi rát có sao không? Handbook có ghi nhận cảm giác rát nhẹ ở lưỡi với CPC. Nếu rát nhiều, lở loét hay kéo dài, hãy ngưng và hỏi nha sĩ hoặc dược sĩ."
  ],
  "page": 157
 },
 "chitosan": {
  "la-gi": [
   "Chitosan là một loại “đường chuỗi dài” (polysaccharid) lấy từ vỏ tôm, vỏ cua. Người ta nghiền vỏ, dùng kiềm loại bỏ protein, dùng acid loại bỏ chất vôi để lấy chitin, rồi xử lý tiếp chitin để được chitosan. Thành phẩm là bột hoặc vảy màu trắng đến trắng ngà, không mùi.",
   "Điểm đặc biệt: trong môi trường hơi chua, chitosan mang điện tích dương nên bám dính tốt vào các bề mặt mang điện tích âm (đó là lý do nó được xếp vào nhóm chất “bám niêm mạc”). Chitosan có trong mỹ phẩm, và theo Handbook (2009) được đăng ký là thực phẩm bổ sung ở một số nước."
  ],
  "vai-tro": [
   "Handbook ghi nhận chitosan có thể làm nhiều việc: dính kết bột thành viên, giúp viên rã, tạo màng bao, làm đặc dung dịch, và bám vào niêm mạc.",
   "Tuy vậy, ở thời điểm 2009, phần lớn ứng dụng trong thuốc vẫn đang ở giai đoạn nghiên cứu: viên giải phóng thuốc từ từ, thuốc bám vào niêm mạc để tác dụng lâu tại chỗ, thuốc đưa đến tận ruột già, hay giúp đưa các thuốc dạng protein vào cơ thể. Lý do người ta quan tâm là vì nó bám dính tốt và bị cơ thể phân huỷ dần được."
  ],
  "thuoc-nao": [
   "Chủ yếu gặp trong mỹ phẩm và thực phẩm bổ sung. Trong thuốc, chitosan đã được thử ở dạng gel, màng mỏng, hạt, vi cầu, viên nén và lớp bao."
  ],
  "an-toan": [
   "Handbook xem chitosan nói chung là không độc, không gây kích ứng, hợp với cả da lành lẫn da đang bị nhiễm khuẩn, và có thể bị phân huỷ sinh học. Thử nghiệm trên chuột cho thấy độc tính khi uống rất thấp.",
   "Ở dạng bột nguyên liệu, bụi chitosan có thể gây kích ứng mắt, da và đường hô hấp; đây là lưu ý cho người làm việc trực tiếp với nguyên liệu, không phải cho người dùng thuốc."
  ],
  "hoi-nhanh": [
   "Chitosan làm từ vỏ tôm cua, người dị ứng hải sản có cần lo không? Handbook (2009) không đề cập đến dị ứng hải sản với chitosan. Nếu bạn từng dị ứng nặng với tôm cua, hãy hỏi bác sĩ hoặc dược sĩ trước khi dùng sản phẩm có chitosan cho chắc."
  ],
  "page": 159
 },
 "clorhexidin": {
  "la-gi": [
   "Clorhexidin là một chất sát khuẩn rất quen thuộc trong bệnh viện: dung dịch sát khuẩn da, dung dịch rửa tay phẫu thuật, nước súc miệng, gel nha khoa. Chất gốc là bột trắng, vị đắng; trong thực tế người ta thường dùng các muối của nó như clorhexidin gluconat, acetat hoặc hydroclorid."
  ],
  "vai-tro": [
   "Khi là tá dược, clorhexidin chủ yếu được dùng làm chất bảo quản cho thuốc nhỏ mắt, với nồng độ rất thấp (khoảng 0,01%). Lý do: lọ thuốc nhỏ mắt được mở ra đóng vào nhiều lần, mỗi lần mở là một lần vi khuẩn có cơ hội lọt vào. Chất bảo quản giữ cho lọ thuốc không bị nhiễm khuẩn trong suốt thời gian dùng, vì mắt rất dễ bị tổn thương nếu nhỏ thuốc nhiễm khuẩn.",
   "Ở nồng độ thấp, clorhexidin diệt vi khuẩn nhanh, nhưng kém với một số vi khuẩn như Proteus, Pseudomonas, không diệt được bào tử vi khuẩn và một số nấm. Nó hoạt động tốt nhất trong môi trường gần trung tính, và bị xà phòng hoặc nhiều chất khác làm mất tác dụng."
  ],
  "thuoc-nao": [
   "Là tá dược: thuốc nhỏ mắt, dung dịch khử khuẩn kính áp tròng mềm (nồng độ rất thấp, khoảng 0,002–0,006%). Là hoạt chất: dung dịch sát khuẩn da, nước súc miệng, gel nha khoa, kem sát khuẩn, bột rắc, băng gạc tẩm thuốc, dung dịch rửa bàng quang."
  ],
  "an-toan": [
   "Theo Handbook, nuốt phải clorhexidin ít độc vì ruột hấp thu rất ít, nhưng nó thường không được đưa vào thuốc uống. Bôi lên da thì lượng thấm vào người quá ít để gây hại toàn thân. Ở nồng độ 0,05%, chất này không kích ứng niêm mạc và không làm chậm lành vết thương.",
   "Các rủi ro Handbook nêu rõ:",
   [
    "dị ứng nặng, kể cả sốc phản vệ, đã xảy ra sau khi bôi, tuy hiếm so với mức độ dùng rộng rãi;",
    "thuốc nhỏ mắt nồng độ trên 0,1% gây kích ứng kết mạc; dung dịch 4% dây vào mắt có thể làm hỏng giác mạc;",
    "nhỏ trực tiếp vào tai giữa có thể gây hại cho thính giác;",
    "dùng trong các chế phẩm nha khoa có thể làm răng bị ố màu và gây tổn thương trong miệng;",
    "dùng lên não hoặc màng não là cực kỳ nguy hiểm."
   ]
  ],
  "luu-y": [
   "Người từng bị dị ứng với clorhexidin (nổi mẩn, khó thở sau khi được sát khuẩn da) cần báo với nhân viên y tế trước mỗi lần tiêm, mổ hay làm răng.",
   "Không dùng dung dịch sát khuẩn da 4% để nhỏ mắt hay nhỏ tai; nếu lỡ dây vào mắt, hãy rửa ngay bằng nhiều nước sạch và đi khám."
  ],
  "hoi-nhanh": [
   "Dùng nước súc miệng clorhexidin lâu ngày thấy răng bị ố màu, có phải do thuốc? Có thể. Handbook ghi nhận ố răng khi dùng trong nha khoa. Hãy hỏi nha sĩ về thời gian dùng phù hợp và cách làm sạch vết ố."
  ],
  "page": 162,
  "vnPage": 180
 },
 "clorobutanol": {
  "la-gi": [
   "Clorobutanol là tinh thể không màu hoặc trắng, dễ bay hơi, có mùi hơi giống long não. Nó được tổng hợp từ aceton và cloroform. Ngày xưa chất này từng được dùng làm thuốc an thần nhẹ và giảm đau tại chỗ trong nha khoa; nay vai trò chính của nó là chất bảo quản."
  ],
  "vai-tro": [
   "Clorobutanol được thêm vào thuốc nhỏ mắt và thuốc tiêm, ở nồng độ tối đa khoảng 0,5%. Lý do: thuốc dạng nước là môi trường dễ cho vi khuẩn, nấm phát triển; chất bảo quản giúp ngăn điều đó.",
   "Nó kìm hãm được cả vi khuẩn lẫn một số nấm, nhưng chủ yếu là làm chúng ngừng phát triển chứ không giết nhanh. Nó cũng có những điểm yếu: dễ bay hơi, kém bền khi môi trường bớt chua, và bị nút cao su, chai nhựa “hút” mất một phần. Vì vậy nhà sản xuất phải chọn bao bì phù hợp, và nguyên liệu cũng cần đựng kín, giữ ở nơi mát (khoảng 8–15 °C).",
   "Ngoài ra, nó còn được dùng làm chất hoá dẻo cho một số màng bao gốc cellulose, và làm chất bảo quản trong mỹ phẩm."
  ],
  "thuoc-nao": [
   "Thuốc nhỏ mắt, thuốc tiêm (Handbook nêu ví dụ dung dịch epinephrin/adrenalin, dịch chiết thuỳ sau tuyến yên, thuốc nhỏ mắt dùng để làm co đồng tử), và các chế phẩm không chứa nước."
  ],
  "an-toan": [
   "Dù thử nghiệm trên động vật cho thấy clorobutanol có thể gây hại cho mắt, trên thực tế nó đã được dùng rất rộng rãi trong thuốc nhỏ mắt mà ít có báo cáo tác dụng phụ.",
   "Các phản ứng đã được ghi nhận gồm: ảnh hưởng tim mạch khi tiêm tĩnh mạch heparin có chứa clorobutanol; ảnh hưởng thần kinh khi truyền morphin liều lớn có chất bảo quản này; và dị ứng, nhưng hiếm."
  ],
  "luu-y": [
   "Người phải dùng thuốc tiêm liều lớn có chứa clorobutanol là nhóm Handbook ghi nhận có phản ứng; đây là việc bác sĩ cân nhắc khi chọn loại thuốc.",
   "Nếu bạn từng dị ứng với một lọ thuốc nhỏ mắt, hãy ghi lại tên thuốc và báo cho bác sĩ, vì nguyên nhân có thể là chất bảo quản chứ không phải hoạt chất."
  ],
  "page": 166,
  "vnPage": 185
 },
 "clorocresol": {
  "la-gi": [
   "Clorocresol là tinh thể không màu, có mùi đặc trưng giống phenol (mùi “thuốc sát trùng”). Nó được làm bằng cách gắn thêm clo vào cresol, một chất cùng họ với phenol. Ở nồng độ cao, nó là chất sát khuẩn; ở nồng độ thấp, nó là chất bảo quản trong thuốc và mỹ phẩm."
  ],
  "vai-tro": [
   "Clorocresol giữ cho kem, nhũ tương bôi da, dầu gội và một số thuốc tiêm, thuốc nhỏ mắt không bị vi khuẩn, nấm mốc, nấm men làm hỏng. Nó diệt được nhiều loại vi khuẩn (kể cả Pseudomonas aeruginosa), bào tử, nấm mốc và nấm men.",
   "Nó hoạt động tốt nhất trong môi trường hơi chua. Nhưng nó dễ bị một số chất khác trong công thức (như polysorbat 80, các dẫn chất cellulose) hay nút cao su, nhựa “giữ lại” làm yếu tác dụng, nên nhà sản xuất phải tính toán khi phối hợp.",
   "Nồng độ thường dùng khoảng 0,05% trong thuốc nhỏ mắt, 0,1% trong thuốc tiêm và 0,075–0,12% trong kem bôi.",
   "Nhược điểm dễ thấy: mùi rất khó che, kể cả ở nồng độ thấp."
  ],
  "thuoc-nao": [
   "Chủ yếu là kem và nhũ tương bôi ngoài da. Ngoài ra đã được dùng trong một số thuốc tiêm ở châu Âu, thuốc nhỏ mắt và dung dịch khí dung. Theo Handbook (2009), nó thường không được dùng trong thuốc uống hay thuốc tiếp xúc niêm mạc, và không được dùng trong thuốc tiêm vào tuỷ sống hoặc ngoài màng cứng."
  ],
  "an-toan": [
   "Clorocresol ít độc hơn phenol, nhưng có thể gây kích ứng da, mắt và niêm mạc. Bôi dung dịch đặc lâu ngày có thể gây mẫn cảm; tuy vậy, thử áp da cho thấy ở nồng độ đến 0,2% nó không trực tiếp gây kích ứng.",
   "Handbook ghi nhận nó là nguyên nhân hiếm gặp của viêm da dị ứng do tiếp xúc, và có thể dị ứng chéo với cloroxylenol (một chất sát khuẩn cùng họ). Khi dùng trong thuốc tiêm heparin, đã có báo cáo phản ứng kích ứng và dị ứng xuất hiện muộn.",
   "Trên tế bào niêm mạc mũi trong ống nghiệm, clorocresol làm chậm hoặc làm ngừng chuyển động của các lông chuyển (những “sợi lông” nhỏ đẩy chất nhầy ra khỏi mũi), nên phải thận trọng khi dùng trong thuốc nhỏ mũi."
  ],
  "luu-y": [
   "Người từng bị dị ứng da với kem bôi, nhất là người đã dị ứng với cloroxylenol (có trong một số dung dịch sát khuẩn), nên xem kỹ thành phần và báo cho bác sĩ."
  ],
  "page": 168,
  "vnPage": 188
 },
 "clorodifluoroethan-hcfc": {
  "la-gi": [
   "Clorodifluoroethan là một khí hoá lỏng thuộc nhóm HCFC (hydrocloroflorocarbon), họ hàng gần với CFC. Trong bình kín có áp suất, nó ở dạng lỏng; khi xịt ra ngoài không khí, nó lập tức bay hơi thành khí. Chất này gần như không màu, không mùi, nhưng dễ cháy."
  ],
  "vai-tro": [
   "Nó từng được dùng làm “khí đẩy” trong bình xịt thuốc bôi ngoài da (có khi phối hợp với difluoroethan để được hỗn hợp đẩy có tỷ trọng phù hợp): khi bạn nhấn van, khí đẩy đang bị nén sẽ đẩy thuốc ra thành tia hoặc bụi sương, rồi tự bay hơi hết, chỉ để lại thuốc trên da.",
   "Tuy nhiên, theo Handbook (2009), chất này không còn được phép dùng trong thuốc nữa vì gây hại cho môi trường (làm suy giảm tầng ozon)."
  ],
  "thuoc-nao": [
   "Trước đây: bình xịt bôi ngoài da. Hiện tại không còn dùng cho thuốc mới."
  ],
  "an-toan": [
   "Handbook xem chất này về cơ bản không độc và không gây kích ứng khi dùng đúng cách.",
   "Nguy hiểm thật sự nằm ở việc cố ý hít bình xịt: hít một lượng lớn khí đẩy loại này có thể gây tử vong. Vì vậy nhãn bình xịt phải có cảnh báo không được hít, không xịt vào mắt và niêm mạc. Bình có áp suất nên không được đâm thủng, đốt, để gần nguồn nhiệt; và chất này dễ cháy."
  ],
  "luu-y": [
   "Cất bình xịt xa tầm tay trẻ em; tuyệt đối không hít khí từ bình xịt."
  ],
  "page": 171,
  "vnPage": 191
 },
 "clorofluorocarbon-cfc": {
  "la-gi": [
   "CFC là tên chung của một nhóm khí hoá lỏng chứa clo và flo, có các tên thương mại quen thuộc như Freon. Trong thuốc, ba chất thường gặp là diclorodifluoromethan, diclorotetrafluoroethan và tricloromonofluoromethan. Trong ngành, ba chất này còn được gọi là khí đẩy 12, 114 và 11. Bạn có thể đã nghe về CFC qua chuyện “thủng tầng ozon”: đây chính là nhóm chất đó."
  ],
  "vai-tro": [
   "Trong hơn 50 năm, CFC là khí đẩy chính của bình xịt định liều (bình hít định liều, kiểu “nhấn là xịt”), bình xịt mũi và bình xịt ngoài da. Khi nhấn van, khí đẩy bị nén đẩy một lượng thuốc đã định sẵn ra ngoài rồi bay hơi gần hết ngay, để thuốc đi vào miệng, phổi hay lên da.",
   "Vì CFC phá huỷ tầng ozon, Nghị định thư Montreal đã cấm dùng chúng, chỉ chừa ngoại lệ cho những thuốc thiết yếu chưa có sản phẩm thay thế. Theo Handbook (2009), CFC không còn dùng trong bình hít mới, trừ một vài sản phẩm cũ, và ở Mỹ bị cấm sau cuối năm 2008, kèm lộ trình loại bỏ hoàn toàn. Chúng có thể vẫn còn trong vài sản phẩm cũ."
  ],
  "thuoc-nao": [
   "Trước đây: bình hít định liều, bình xịt mũi, bình xịt miệng và ngoài da, bình xịt bột talc vô khuẩn dùng trong điều trị bệnh màng phổi."
  ],
  "an-toan": [
   "Khi dùng đúng cách, Handbook xem các CFC này là không độc và không gây kích ứng. Với bình hít, phần lớn khí đẩy bay hơi và thoát ra ngoài; một lượng nhỏ theo thuốc vào phổi nhưng không gây vấn đề độc tính và được thải khỏi phổi nhanh.",
   "Nguy hiểm thật sự là cố ý hít một lượng lớn khí từ bình xịt: việc này có thể gây tử vong. Vì vậy nhãn bình xịt phải ghi cảnh báo không hít, không xịt vào mắt (bình dùng để hít qua miệng thì không cần dòng cảnh báo không hít). Bình có áp suất, không được đâm thủng, đốt hay để nơi nóng."
  ],
  "luu-y": [
   "Cất bình xịt xa tầm tay trẻ em; tuyệt đối không hít khí từ bình xịt."
  ],
  "hoi-nhanh": [
   "Bình hít định liều bây giờ còn dùng CFC không? Theo Handbook (2009), CFC không còn dùng trong bình hít mới (trừ vài ngoại lệ cho sản phẩm đã có) vì hại tầng ozon. Bạn cứ dùng theo hướng dẫn của bác sĩ, không cần lo về chuyện này."
  ],
  "page": 173,
  "vnPage": 193
 },
 "cloroxylenol": {
  "la-gi": [
   "Cloroxylenol (còn gọi là PCMX) là tinh thể trắng hoặc màu kem, có mùi đặc trưng kiểu phenol. Đây là thành phần quen thuộc của nhiều dung dịch sát khuẩn da và vết thương bán sẵn trên thị trường."
  ],
  "vai-tro": [
   "Khi là tá dược, cloroxylenol được thêm với nồng độ thấp vào kem, thuốc mỡ bôi ngoài da và thuốc nhỏ tai để làm chất bảo quản: nó ngăn vi khuẩn và nấm phát triển trong thuốc. Nó cũng có trong nhiều loại mỹ phẩm.",
   "Ở nồng độ cao hơn, nó là hoạt chất sát khuẩn, và có trong một số thuốc bôi trị nấm, trị mụn, trị gàu, viêm da tiết bã."
  ],
  "thuoc-nao": [
   "Kem, thuốc mỡ bôi da, thuốc nhỏ tai, bột rắc sát khuẩn, dung dịch sát khuẩn da và vết thương, mỹ phẩm."
  ],
  "an-toan": [
   "Handbook xem cloroxylenol tương đối không độc và không gây kích ứng khi dùng làm tá dược trong thuốc bôi. Tuy vậy:",
   [
    "nó gây kích ứng mắt mạnh, được xếp vào nhóm độc tính cao nhất về kích ứng mắt;",
    "đã có báo cáo dị ứng da;",
    "nuốt phải thì độc ở mức nhẹ, nhưng đã có trường hợp uống dung dịch sát khuẩn chứa cloroxylenol bị ngộ độc nặng, thậm chí tử vong."
   ]
  ],
  "luu-y": [
   "Gia đình có trẻ nhỏ: cất chai dung dịch sát khuẩn thật kỹ, vì uống nhầm có thể rất nguy hiểm. Nếu lỡ uống phải, gọi cấp cứu 115 hoặc đến cơ sở y tế ngay.",
   "Tránh để dung dịch dây vào mắt; nếu dây vào, rửa ngay bằng nhiều nước sạch.",
   "Người đã dị ứng với clorocresol có thể dị ứng chéo với cloroxylenol (mục clorocresol trong Handbook có ghi nhận dị ứng chéo giữa hai chất này)."
  ],
  "page": 176
 },
 "cholesterol": {
  "la-gi": [
   "Cholesterol là chất mà bạn thường nghe khi đi xét nghiệm mỡ máu. Đó là loại sterol (một dạng chất béo) chính trong cơ thể động vật bậc cao, có mặt ở mọi mô, nhiều nhất ở não và tuỷ sống; nó cũng là thành phần chính của sỏi mật.",
   "Cholesterol làm tá dược là bột, vảy hoặc tinh thể hình kim màu trắng đến hơi vàng, gần như không mùi. Theo Handbook, nó thường được chiết từ tuỷ sống bò hoặc từ mỡ lông cừu, và cũng có thể tổng hợp hoàn toàn."
  ],
  "vai-tro": [
   "Trong kem và thuốc mỡ, cholesterol giúp:",
   [
    "nhũ hoá, tức giữ cho phần dầu và phần nước trộn đều, không tách lớp;",
    "giúp thuốc mỡ “ngậm” được nước, để kem mềm, dễ bôi;",
    "làm mềm da."
   ],
   "Lượng dùng nhỏ, khoảng 0,3–5% trong công thức."
  ],
  "thuoc-nao": [
   "Chủ yếu là kem, thuốc mỡ bôi da và mỹ phẩm. Theo Handbook (2009), nó cũng có trong một số thuốc tiêm, thuốc nhỏ mắt và thuốc đặt âm đạo."
  ],
  "an-toan": [
   "Ở lượng dùng làm tá dược, Handbook xem cholesterol về cơ bản không độc và không gây kích ứng.",
   "Một mối lo được nêu: cholesterol lấy từ bò từng gây quan ngại về nguy cơ nhiễm tác nhân bệnh bò điên (BSE). Vì vậy nguồn động vật phải đạt tiêu chuẩn như thực phẩm cho người, và đã có cách sản xuất cholesterol tổng hợp. Handbook cũng ghi nhận có dữ liệu thí nghiệm về ảnh hưởng sinh sản và đột biến, nhưng không nêu đó là rủi ro ở lượng dùng trong thuốc."
  ],
  "hoi-nhanh": [
   "Tôi bị mỡ máu cao, bôi kem có cholesterol có sao không? Handbook xem cholesterol về cơ bản không độc ở lượng dùng làm tá dược, và trong kem nó chỉ chiếm vài phần trăm. Nếu còn băn khoăn, hãy hỏi bác sĩ của bạn."
  ],
  "page": 178,
  "vnPage": 178
 },
 "acid-citric-monohydrat": {
  "la-gi": [
   "Acid citric là chất tạo vị chua của chanh. Nước chanh chứa vài phần trăm acid citric; ngoài chiết từ chanh, ngày nay người ta chủ yếu sản xuất nó bằng cách cho một loại nấm mốc lên men dung dịch đường như rỉ mật. “Monohydrat” nghĩa là mỗi phân tử acid đi kèm một phân tử nước trong tinh thể.",
   "Nó là tinh thể không màu hoặc bột trắng, không mùi, vị rất chua. Trên nhãn thực phẩm, bạn sẽ thấy nó với mã E330. Cơ thể bạn cũng tự có acid citric, nhiều nhất ở xương."
  ],
  "vai-tro": [
   "Trong thuốc, acid citric làm nhiều việc:",
   [
    "Điều chỉnh độ chua (pH) của dung dịch: nhiều hoạt chất chỉ bền, chỉ tan tốt ở một độ chua nhất định. Acid citric giữ dung dịch ở mức đó, giống như chỉnh nồi canh cho vừa vị. Lượng dùng làm dung dịch đệm thường chỉ khoảng 0,1–0,2%.",
    "Tạo sủi bọt: trong viên sủi và cốm sủi, acid citric gặp natri bicarbonat khi thả vào nước sẽ sinh khí CO2, làm viên tan nhanh và nước uống dễ chịu hơn.",
    "Tạo vị chua: trong thực phẩm nó được dùng để tăng hương vị nhờ vị chua đặc trưng.",
    "Hỗ trợ chống oxy hoá: nó “bắt giữ” các ion kim loại vốn thúc đẩy thuốc bị oxy hoá, giúp các chất chống oxy hoá khác làm việc hiệu quả hơn."
   ]
  ],
  "thuoc-nao": [
   "Rất phổ biến: viên sủi, cốm sủi, siro, dung dịch uống, hỗn dịch, viên nén, viên nang, thuốc tiêm, thuốc nhỏ mắt, thuốc hít, thuốc bôi, thuốc đặt âm đạo. Nó cũng là thành phần của dung dịch citrat chống đông."
  ],
  "an-toan": [
   "Acid citric có sẵn trong cơ thể và trong khẩu phần ăn hằng ngày. Khi uống, nó được hấp thu và thường được xem là không độc ở lượng dùng làm tá dược. Theo Handbook (2009), nó nằm trong danh sách GRAS của Mỹ (nhóm chất “nhìn chung được công nhận là an toàn”).",
   "Rủi ro Handbook nêu: dùng quá nhiều hoặc quá thường xuyên các thứ chứa acid citric có liên quan đến mòn men răng."
  ],
  "luu-y": [
   "Người suy thận đang uống thuốc chứa nhôm (loại dùng để giảm hấp thu phosphat): acid citric và các muối citrat làm ruột hấp thu nhôm nhiều hơn, có thể khiến nhôm trong máu tăng đến mức có hại. Handbook nêu ý kiến rằng nhóm bệnh nhân này không nên được kê thêm sản phẩm chứa acid citric hay citrat. Nếu bạn ở trong trường hợp này, hãy hỏi bác sĩ trước khi dùng viên sủi.",
   "Ai uống viên sủi, nước chua thường xuyên: nên súc miệng bằng nước lọc sau khi uống để hạn chế mòn men răng."
  ],
  "hoi-nhanh": [
   "Acid citric trong thuốc có giống trong nước chanh không? Có, cùng một chất. Thứ trong thuốc là loại tinh khiết, đạt tiêu chuẩn dược điển."
  ],
  "page": 181,
  "vnPage": 45
 },
 "dau-dua": {
  "la-gi": [
   "Đây chính là dầu dừa, ép từ cùi dừa khô (cơm dừa) rồi tinh chế. Dầu dừa thay đổi theo nhiệt độ: khoảng 28 đến 30 °C thì là chất lỏng vàng nhạt hoặc không màu, ở nhiệt độ mát hơn thì sệt lại, lạnh hơn nữa thì đông cứng, giòn. Đó là lý do chai dầu dừa ở nhà bạn hay bị đông trắng vào mùa lạnh."
  ],
  "vai-tro": [
   "Trong dược phẩm, dầu dừa chủ yếu được dùng làm nền thuốc mỡ dễ thấm và làm mềm da. Điểm hay của nó: thuốc ở dạng rắn khi còn trong lọ, nhưng chảy ra khi chạm vào da ấm, nên đặc biệt hợp với thuốc bôi da đầu.",
   "Dầu dừa dễ tác dụng với kiềm để thành xà phòng, nên cũng là nguyên liệu làm xà phòng, dầu gội. Ngoài ra nó đã được dùng trong nhũ tương, dung dịch nhỏ mũi, viên đặt hậu môn.",
   "Handbook cũng ghi nhận dầu dừa từng được dùng trong lotion trị chấy, và có báo cáo về tác dụng chống một số nấm Candida trong ống nghiệm."
  ],
  "thuoc-nao": [
   "Thuốc mỡ bôi da, đặc biệt là thuốc bôi da đầu; dầu gội trị liệu; xà phòng; kem, dung dịch bôi; một số viên nén, viên nang uống."
  ],
  "an-toan": [
   "Khi uống, dầu dừa về cơ bản không độc, nhưng uống nhiều có thể gây khó chịu, rối loạn tiêu hoá. Khi bôi, nó có thể gây kích ứng da và mắt ở một số người.",
   "Dầu dừa để tiếp xúc không khí lâu sẽ bị oxy hoá, ôi khét, mùi khó chịu và vị chua gắt. Sản phẩm có dầu dừa nên được đậy kín, tránh ánh sáng, để nơi không quá 25 °C."
  ],
  "luu-y": [
   "Handbook có lưu ý: dầu dừa không chống được tia cực tím, nên không dùng thay kem chống nắng."
  ],
  "hoi-nhanh": [
   "Bôi dầu dừa thay kem chống nắng được không? Không. Handbook ghi rõ dầu dừa không bảo vệ da khỏi tia UV."
  ],
  "page": 184
 },
 "silicon-dioxyd-keo": {
  "la-gi": [
   "Silicon dioxyd keo (thường gặp với tên thương mại Aerosil) là bột silica cực mịn, mỗi hạt chỉ khoảng 15 nanomet. Bột rất nhẹ, xốp, trắng hơi xanh, không mùi, không vị. Nó được làm bằng cách đốt hợp chất của silic trong ngọn lửa rất nóng rồi làm nguội nhanh, nên ở dạng vô định hình, khác với cát hay thạch anh (là silica dạng tinh thể)."
  ],
  "vai-tro": [
   "Việc chính của nó là giúp bột thuốc chảy trơn tru. Khi làm viên nén hay đóng nang, bột phải chảy đều vào khuôn để mỗi viên có cùng lượng thuốc. Bột thuốc lại hay dính, vón như bột mì ẩm. Thêm một ít silicon dioxyd keo, các hạt siêu nhỏ này chen vào giữa các hạt bột, giúp chúng trượt lên nhau dễ dàng hơn.",
   "Ngoài ra nó còn giúp viên nén rã tốt hơn, và:",
   [
    "chống vón cục và hút ẩm cho bột;",
    "làm đặc gel, kem và giữ cho hỗn dịch không lắng cứng dưới đáy;",
    "giữ nhũ tương không tách lớp;",
    "trong viên đặt hậu môn, làm nền sệt hơn để hoạt chất không lắng xuống khi đổ khuôn;",
    "trong bình xịt (không phải loại để hít), giữ hạt thuốc lơ lửng và giúp đầu xịt không bị tắc."
   ]
  ],
  "thuoc-nao": [
   "Rất phổ biến trong viên nén và viên nang; ngoài ra có trong hỗn dịch uống, gel, kem bôi, viên đặt hậu môn và âm đạo, miếng dán qua da. Nó cũng có trong thực phẩm và mỹ phẩm."
  ],
  "an-toan": [
   "Handbook xem chất này về cơ bản không độc và không gây kích ứng khi dùng trong thuốc uống và thuốc bôi. Theo Handbook (2009), nó nằm trong danh sách GRAS và được FDA chấp thuận làm phụ gia thực phẩm.",
   "Nó không được dùng trong thuốc tiêm, vì khi tiêm vào cơ thể nó có thể gây phản ứng tại chỗ hoặc tạo u hạt.",
   "Hít bụi của nó có thể gây kích ứng đường thở, nhưng không gây xơ phổi (bệnh bụi phổi silic) như silica dạng tinh thể. Đây là lưu ý cho người làm việc với nguyên liệu, không phải cho người uống thuốc."
  ],
  "hoi-nhanh": [
   "Silica trong thuốc có phải là cát không? Không hẳn. Cát là silica dạng tinh thể; silicon dioxyd keo là dạng vô định hình, siêu mịn, được tổng hợp tinh khiết. Handbook xem nó về cơ bản không độc khi uống."
  ],
  "page": 185,
  "vnPage": 595
 },
 "chat-tao-mau": {
  "la-gi": [
   "“Chất tạo màu” không phải một chất mà là cả một nhóm: từ màu tự nhiên như nghệ (curcumin), caramel, diệp lục, beta-caroten, carmin (cochineal, màu đỏ), đến màu tổng hợp như tartrazin (vàng), vàng hoàng hôn (sunset yellow), allura red (đỏ), indigo carmin (xanh lam), và các bột màu vô cơ như titan dioxyd, oxyd sắt.",
   "Nhiều chất trong số này có mã E (danh sách màu được phép dùng cho thuốc ở châu Âu), ví dụ E102 là tartrazin, E110 là vàng hoàng hôn, E129 là allura red, E171 là titan dioxyd, E172 là oxyd sắt.",
   "Có hai loại chính: phẩm màu tan trong nước (dùng cho thuốc nước trong suốt) và bột màu không tan (dùng cho lớp bao viên, vỏ nang). Một dạng trung gian là “lake”: phẩm màu tan được gắn lên hạt nhôm hydroxyd siêu mịn để thành bột màu không tan."
  ],
  "vai-tro": [
   "Màu trong thuốc không phải để cho đẹp mà có lý do thực tế:",
   [
    "Giúp nhận ra thuốc, và giúp nhà sản xuất dễ phân biệt sản phẩm của mình với hãng khác: người phải uống nhiều loại thuốc một ngày thường nhớ thuốc theo màu. Các hàm lượng khác nhau của cùng một thuốc được làm khác màu để tránh nhầm.",
    "Chống hàng giả, hàng nhái: màu kết hợp với hình dạng và chữ in trên viên giúp phân biệt hàng thật.",
    "Giúp thuốc dễ uống hơn và trông đồng đều giữa các lô, khi một nguyên liệu có màu thay đổi từ lô này sang lô khác.",
    "Che ánh sáng: các bột màu như titan dioxyd, oxyd sắt làm lớp bao viên hay vỏ nang trở nên đục, như tấm rèm che nắng, bảo vệ những hoạt chất dễ hỏng khi gặp ánh sáng."
   ],
   "Bột màu không tan được ưa dùng cho lớp bao viên vì không bị loang màu, che phủ tốt và bền màu hơn."
  ],
  "thuoc-nao": [
   "Viên nén (cả lõi lẫn lớp bao), vỏ nang cứng và nang mềm (hoặc hạt bao trong nang), thuốc nước uống, kem và thuốc mỡ bôi da."
  ],
  "an-toan": [
   "Phẩm màu là nhóm tá dược đặc biệt: hầu hết các nước có “danh sách được phép”, chỉ màu có tên trong danh sách mới được dùng cho thuốc, kèm tiêu chuẩn tinh khiết và đôi khi giới hạn lượng. Các tổ chức như WHO, FDA (Mỹ) và Uỷ ban châu Âu liên tục xem xét độc tính; nói chung các màu được phép được xem là không gây hại nghiêm trọng. Tuy nhiên, cùng một màu có thể được phép ở nước này mà bị hạn chế ở nước khác.",
   "Các vấn đề Handbook (2009) nêu:",
   [
    "Phản ứng quá mẫn (dị ứng) với một số màu, xảy ra ở số ít người.",
    "Tartrazin (E102) có thể gây mề đay ở dưới 1 trên 10.000 người; ở Mỹ, thuốc kê đơn có tartrazin phải in cảnh báo rằng nó có thể gây phản ứng kiểu dị ứng, kể cả cơn hen, ở người nhạy cảm. Nhạy cảm với tartrazin hay gặp ở người cũng nhạy cảm với aspirin.",
    "Một nghiên cứu năm 2007 liên hệ sáu màu (E102, E104, E110, E122, E124, E129) với các vấn đề hành vi, hiếu động ở trẻ em; sau khi xem xét, cơ quan an toàn thực phẩm châu Âu kết luận chưa cần đổi luật.",
    "Erythrosin dạng lake (FD&C red #3) đã bị Mỹ rút khỏi danh sách từ năm 1990 sau nghiên cứu trên chuột gợi ý khả năng gây ung thư."
   ]
  ],
  "luu-y": [
   "Người từng bị hen hoặc nổi mề đay sau khi dùng aspirin: hãy hỏi dược sĩ xem thuốc có tartrazin (E102) không, vì hai kiểu nhạy cảm này hay đi cùng nhau.",
   "Người bị dị ứng, mề đay mạn tính, và người phải uống thuốc lâu dài: ở châu Âu, việc dùng tartrazin và các màu azo khác trong thuốc dùng lâu dài, nhất là thuốc chữa bệnh dị ứng, bị hạn chế. Nếu bạn nghi mình phản ứng với màu thuốc, hãy hỏi xem có loại cùng hoạt chất nhưng khác màu hoặc không màu không.",
   "Trẻ hiếu động: phụ huynh lo ngại có thể hỏi dược sĩ về loại thuốc không có phẩm màu tổng hợp."
  ],
  "hoi-nhanh": [
   "Thuốc khác màu so với lần trước có phải là thuốc giả không? Không nhất thiết. Màu giúp nhận diện, nhưng cùng hoạt chất có thể có nhiều nhà sản xuất với màu khác nhau, hoặc khác hàm lượng. Nếu thấy lạ, hãy hỏi lại dược sĩ trước khi uống."
  ],
  "page": 189,
  "vnPage": 170
 },
 "copovidon": {
  "la-gi": [
   "Copovidon là một loại nhựa tổng hợp (polyme) tạo thành từ hai “viên gạch” nhỏ là vinylpyrrolidon và vinyl acetat. Nó là họ hàng gần của povidon (PVP), có tên thương mại quen thuộc như Kollidon VA 64 hay Plasdone S-630. Dạng nguyên liệu là bột trắng đến trắng ngà, rất mịn, hơi có mùi, vị nhạt."
  ],
  "vai-tro": [
   "Copovidon chủ yếu làm “keo dính” cho viên nén: bột thuốc vốn rời rạc như cát khô, cần chất dính để khi nén lại thành viên chắc, không vỡ vụn khi đóng gói, vận chuyển. Nó dùng được cả khi dập viên trực tiếp từ bột lẫn khi tạo hạt ướt trước khi dập.",
   "Nó cũng được thêm vào dung dịch bao phim để tạo màng: màng bám chắc vào viên, dẻo, cứng, và giúp ngăn ẩm. So với povidon, copovidon ít hút ẩm hơn, dẻo hơn và ít dính tay hơn khi tạo màng. Ngoài ra nó còn là một phần của khung thuốc trong viên giải phóng kéo dài."
  ],
  "thuoc-nao": [
   "Viên nén, viên bao phim, viên giải phóng kéo dài dùng đường uống."
  ],
  "an-toan": [
   "Handbook ghi nhận copovidon được dùng rộng rãi và nhìn chung được xem là không độc, không gây kích ứng hay dị ứng trên da. Nuốt phải lượng lớn có thể gây khó chịu dạ dày. Nghiên cứu dài hạn trên chuột và chó cho ăn lượng rất cao không thấy tác hại đáng kể nào."
  ],
  "page": 196
 },
 "dau-ngo": {
  "la-gi": [
   "Dầu ngô (dầu bắp) là dầu ép hoặc chiết từ mầm hạt ngô, phần chứa gần một nửa là dầu, rồi tinh chế. Đây cũng chính là loại dầu ăn quen thuộc trong bếp. Dầu ngô dùng làm thuốc là chất lỏng trong, vàng nhạt, mùi nhẹ, vị hơi bùi ngọt như ngô luộc."
  ],
  "vai-tro": [
   "Nhiều hoạt chất không tan trong nước nhưng tan trong dầu. Dầu ngô được dùng để hoà tan những thuốc đó, giống như dầu ăn hoà tan được các gia vị mà nước không hoà tan được. Cụ thể:",
   [
    "làm dung môi cho thuốc tiêm bắp dạng dầu;",
    "làm chất dẫn cho thuốc bôi;",
    "làm thành phần của nhũ tương dinh dưỡng đường uống (có thể chứa tới 67% dầu ngô);",
    "dùng trong viên nang, viên nén uống."
   ],
   "Dầu ngô giàu acid béo không no nên đã được dùng thay cho mỡ giàu chất béo no trong chế độ ăn của người bị cholesterol máu cao."
  ],
  "thuoc-nao": [
   "Thuốc tiêm bắp dạng dầu, viên nang uống, hỗn dịch uống, viên nén, thuốc bôi; nhũ tương dinh dưỡng uống. Ngoài ra còn dùng trong vắc xin thú y."
  ],
  "an-toan": [
   "Handbook xem dầu ngô là tương đối không độc và không gây kích ứng, với lịch sử dùng làm thực phẩm rất lâu đời.",
   "Dầu ngô để lâu ngoài không khí sẽ đặc lại và bị ôi, nên được bảo quản kín, tránh ánh sáng, nơi mát."
  ],
  "page": 199,
  "vnPage": 219
 },
 "tinh-bot-ngo-va-tinh-bot-tien-gelatin-hoa": {
  "la-gi": [
   "Đây là một nguyên liệu “hai trong một”: chủ yếu là tinh bột ngô, trộn với một phần tinh bột tiền gelatin hoá (tinh bột đã được xử lý trước để thay đổi tính chất), rồi phun sấy chung thành một loại bột trắng, chảy tơi, ít bụi. Tên thương mại trong Handbook là StarCap 1500.",
   "Việc chế biến chung giúp nguyên liệu có những tính chất tốt hơn so với chỉ trộn hai loại bột với nhau."
  ],
  "vai-tro": [
   "Một nguyên liệu này làm được ba việc cho viên nén và viên nang:",
   [
    "Làm tá dược độn: nhiều thuốc chỉ có vài miligam hoạt chất, quá nhỏ để làm thành viên. Tá dược độn thêm khối lượng cho viên có kích thước vừa cầm, vừa uống.",
    "Giúp bột chảy đều vào khuôn và giúp viên nén cứng chắc hơn.",
    "Giúp viên rã nhanh: khi gặp nước trong dạ dày, ruột, viên vỡ ra thành các hạt nhỏ để hoạt chất tan nhanh. Theo Handbook, khả năng rã này không phụ thuộc độ chua, nên viên rã tốt ở mọi đoạn trong ống tiêu hoá."
   ],
   "Nó được thiết kế để dùng cho viên nang và viên nén dập thẳng (nén trực tiếp từ hỗn hợp bột, không qua bước tạo hạt)."
  ],
  "thuoc-nao": [
   "Viên nang và viên nén uống."
  ],
  "an-toan": [
   "Cả hai thành phần, tinh bột và tinh bột tiền gelatin hoá, đều được Handbook xem là không độc. Theo Handbook (2009), tinh bột nằm trong danh sách GRAS (nhóm chất “nhìn chung được công nhận là an toàn”) của Mỹ."
  ],
  "hoi-nhanh": [
   "Tinh bột trong thuốc có giống bột bắp nấu chè không? Về bản chất là cùng loại tinh bột ngô, nhưng loại dùng làm thuốc được sản xuất và kiểm tra theo tiêu chuẩn dược phẩm."
  ],
  "page": 200
 },
 "dau-hat-bong": {
  "la-gi": [
   "Dầu hạt bông được ép từ hạt cây bông vải, rồi tinh chế kỹ. Dầu thô có màu đỏ sẫm và trong hạt sống có gossypol, một chất màu độc. Theo Handbook, gossypol không còn trong dầu đã tinh chế. Thành phẩm là dầu lỏng trong, vàng nhạt đến vàng óng, gần như không mùi, vị bùi nhẹ.",
   "Dầu thuốc trong suốt ở nhiệt độ phòng nhưng khi lạnh dưới khoảng 10 °C có thể vẩn đục, và đông cứng ở quãng −5 đến 0 °C; muốn dùng lại phải đun chảy và trộn đều. Ngoài thuốc, dầu hạt bông được dùng làm xà phòng, bơ thực vật, mỡ thay thế, mỹ phẩm."
  ],
  "vai-tro": [
   "Vai trò chính của dầu hạt bông trong thuốc là hoà tan những hoạt chất tan trong dầu mà không tan trong nước, để làm thuốc tiêm bắp dạng dầu. Nó cũng làm chất dẫn mềm da cho thuốc bôi, và đã được dùng làm chất dính cho viên nén, làm lớp bao.",
   "Trước đây dầu hạt bông từng được dùng làm nhũ tương truyền tĩnh mạch để cung cấp chất béo cho người không ăn được, nhưng đã được thay bằng nhũ tương dầu đậu nành (xem phần an toàn)."
  ],
  "thuoc-nao": [
   "Thuốc tiêm bắp dạng dầu; viên nang, viên nén, thuốc ngậm dưới lưỡi; thuốc bôi."
  ],
  "an-toan": [
   "Handbook ghi nhận: khi truyền tĩnh mạch nhũ tương dầu hạt bông lâu dài, từng xuất hiện một nhóm phản ứng gọi là “hội chứng quá tải”: chán ăn, buồn nôn, đau bụng, nhức đầu, sốt, đau họng; có cả dấu hiệu tổn thương gan, thiếu máu, gan lách to, giảm tiểu cầu và chảy máu. Vì vậy với mục đích nuôi dưỡng qua đường tĩnh mạch, nó đã được thay bằng dầu đậu nành, đặc biệt ở phụ nữ mang thai. Có thể một phần nguyên nhân là hạt dầu trong nhũ tương cũ to hơn nhiều.",
   "Những vấn đề này gắn với việc truyền tĩnh mạch kéo dài; Handbook không nêu vấn đề tương tự với lượng nhỏ dùng làm dung môi trong thuốc tiêm bắp hay thuốc uống. Uống lượng lớn (khoảng 30 ml trở lên) thì dầu hạt bông có tác dụng nhuận tràng nhẹ."
  ],
  "page": 202,
  "vnPage": 214
 },
 "cresol": {
  "la-gi": [
   "Cresol là hỗn hợp các chất cùng họ với phenol, chủ yếu là m-cresol (metacresol), lấy từ hắc ín than đá, dầu mỏ hoặc tổng hợp từ toluen. Nó là chất lỏng không màu đến vàng nâu nhạt hoặc hồng, mùi giống phenol nhưng nồng mùi hắc ín hơn, để lâu ngoài không khí và ánh sáng sẽ sẫm màu."
  ],
  "vai-tro": [
   "Cresol được thêm vào thuốc tiêm với nồng độ rất thấp (vài phần nghìn) làm chất bảo quản. Lý do: thuốc tiêm dạng nước là môi trường dễ cho vi khuẩn phát triển; chất bảo quản giúp ngăn điều đó.",
   "Nó cũng là chất bảo quản trong một số thuốc bôi, và ở nồng độ cao là chất khử trùng. Cresol không dùng cho các chế phẩm đông khô."
  ],
  "thuoc-nao": [
   "Thuốc tiêm bắp, tiêm dưới da, tiêm trong da (Handbook nhắc đến m-cresol trong một chế phẩm insulin); một số thuốc bôi."
  ],
  "an-toan": [
   "Cresol giống phenol nhưng ít ăn da và ít độc hơn. Tuy vậy, nó vẫn đủ ăn da để không dùng sát khuẩn da và vết thương. Trong ba dạng cresol, m-cresol được xem là ít độc nhất.",
   "Phần lớn phản ứng có hại được báo cáo là do tiếp xúc với nguyên liệu nguyên chất hoặc với các dung dịch khử trùng chứa nhiều cresol, chứ không phải do lượng nhỏ dùng làm chất bảo quản. Đã có người uống phải lượng lớn cresol và bị ngộ độc nặng.",
   "Handbook cũng ghi nhận một trường hợp dị ứng da kiểu chậm với thành phần m-cresol trong thuốc insulin."
  ],
  "luu-y": [
   "Người dùng insulin mà bị đỏ, ngứa, sưng kéo dài ở chỗ tiêm: hãy báo bác sĩ. Nguyên nhân đôi khi là chất bảo quản như m-cresol chứ không phải insulin; bác sĩ có thể làm xét nghiệm để tìm ra.",
   "Các dung dịch khử trùng chứa cresol phải được cất xa tầm tay trẻ em."
  ],
  "page": 203,
  "vnPage": 196
 },
 "natri-croscarmellose": {
  "la-gi": [
   "Natri croscarmellose là một dạng cellulose (chất xơ lấy từ bột gỗ hoặc sợi bông) đã được biến đổi hoá học rồi “đan chéo” các chuỗi lại với nhau. Nhờ được đan chéo, nó không tan trong nước mà chỉ hút nước và phồng lên. Thành phẩm là bột trắng hoặc trắng xám, không mùi. Tên thương mại hay gặp là Ac-Di-Sol."
  ],
  "vai-tro": [
   "Đây là tá dược rã: chất giúp viên thuốc vỡ ra nhanh sau khi uống. Viên nén được nén rất chặt để không vỡ vụn trong vỉ; nhưng vào dạ dày, viên lại cần vỡ ra để hoạt chất tan và được hấp thu.",
   "Natri croscarmellose làm việc theo hai cách: nó hút nước vào trong viên như bấc đèn hút dầu, rồi phồng lên, đẩy các hạt bột tách ra. Chỉ cần một lượng nhỏ, thường vài phần trăm khối lượng viên (hay dùng khoảng 2% khi dập thẳng và 3% khi xát hạt ướt)."
  ],
  "thuoc-nao": [
   "Viên nén (kể cả viên ngậm dưới lưỡi), viên nang, cốm uống."
  ],
  "an-toan": [
   "Handbook xem natri croscarmellose về cơ bản không độc và không gây kích ứng. Ăn uống lượng lớn có thể gây nhuận tràng, nhưng lượng có trong viên thuốc khó gây ra chuyện này.",
   "Với chất họ hàng là carboxymethylcellulose natri (phụ gia thực phẩm), WHO không đặt mức giới hạn hấp thu hằng ngày, vì lượng cần dùng không đủ để gây hại sức khoẻ. Theo Handbook (2009), ở Anh natri croscarmellose được chấp nhận dùng trong thực phẩm bổ sung."
  ],
  "hoi-nhanh": [
   "Thuốc có chữ “natri”, người ăn kiêng muối có cần lo không? Lượng natri croscarmellose trong một viên chỉ vài phần trăm khối lượng viên, nên phần natri nó mang theo rất nhỏ. Nếu bạn phải kiêng muối nghiêm ngặt, hãy hỏi dược sĩ về tổng lượng natri của thuốc."
  ],
  "page": 206,
  "vnPage": 452
 },
 "crospovidon": {
  "la-gi": [
   "Crospovidon là povidon (PVP) đã được “đan chéo” các chuỗi phân tử lại với nhau, nên không tan trong nước. Tên thương mại hay gặp là Kollidon CL hay Polyplasdone XL. Trên nhãn thực phẩm, nó có mã E1202."
  ],
  "vai-tro": [
   "Crospovidon là tá dược rã, giúp viên nén vỡ ra nhanh khi gặp nước trong dạ dày để hoạt chất tan ra và được hấp thu. Nó hút nước vào viên rất nhanh qua các khe nhỏ, ngậm nước mạnh nhưng ít tạo gel, nên không làm viên bị bết lại. Thường chỉ cần vài phần trăm khối lượng viên (khoảng 2–5%), dùng được cả khi dập thẳng lẫn xát hạt ướt.",
   "Nó còn được dùng để giúp những hoạt chất khó tan, tan nhanh hơn: hoạt chất được bám lên bề mặt các hạt crospovidon, nhờ đó tiếp xúc với nước tốt hơn."
  ],
  "thuoc-nao": [
   "Chủ yếu là viên nén và viên nang uống. Theo Handbook (2009), nó cũng có trong một số thuốc tiêm bắp, thuốc bôi, miếng dán qua da và thuốc đặt âm đạo."
  ],
  "an-toan": [
   "Handbook xem crospovidon nhìn chung là không độc và không gây kích ứng. Các nghiên cứu ngắn hạn trên động vật không thấy tác dụng có hại. Vì thiếu dữ liệu, WHO chưa đặt mức hấp thu hằng ngày chấp nhận được cho người. Theo Handbook (2009), châu Âu chấp nhận nó làm phụ gia thực phẩm."
  ],
  "page": 208,
  "vnPage": 200
 },
 "cyclodextrin": {
  "la-gi": [
   "Cyclodextrin là dẫn chất của tinh bột: 6, 7 hoặc 8 phân tử glucose nối với nhau thành một vòng, gọi lần lượt là alpha, beta và gamma-cyclodextrin. Chúng là bột kết tinh trắng, mịn, gần như không mùi, vị hơi ngọt. Ngoài thuốc, cyclodextrin còn có trong mỹ phẩm và thực phẩm.",
   "Hình dạng của nó giống một cái vòng rỗng: bên ngoài ưa nước, còn khoang bên trong lại ưa dầu. Một phân tử thuốc khó tan trong nước có thể chui vào khoang đó, tạo thành một “phức hợp” mà cả khối lại tan được trong nước."
  ],
  "vai-tro": [
   "Nhờ cái khoang rỗng ấy, cyclodextrin được dùng để:",
   [
    "làm thuốc khó tan trở nên tan được trong nước, nhờ đó có thể pha thuốc tiêm bằng nước thay vì dùng dung môi khác;",
    "làm thuốc bền hơn;",
    "trong thuốc nhỏ mắt: giúp các thuốc như corticosteroid tan trong nước, thấm vào mắt tốt hơn, bền hơn và đỡ gây xót."
   ],
   "Mỗi loại hợp với kích thước thuốc khác nhau: alpha có khoang nhỏ nhất nên chỉ “ôm” được ít phân tử nhỏ; gamma có khoang lớn nhất, hợp với phân tử to. Beta-cyclodextrin cũng được dùng làm viên nén (do kém trơn chảy nên thường cần thêm khoảng 0,1% magnesi stearat khi dập thẳng).",
   "Cyclodextrin còn có thể giúp che vị khó chịu của thuốc. Các dẫn chất của beta-cyclodextrin như hydroxypropyl-beta-cyclodextrin có xu hướng không độc, kể cả khi dùng trong thuốc tiêm."
  ],
  "thuoc-nao": [
   "Thuốc uống (viên nén, dung dịch), thuốc tiêm, thuốc nhỏ mắt, thuốc bôi, viên đặt hậu môn."
  ],
  "an-toan": [
   "Handbook xem cyclodextrin về cơ bản không độc và không gây kích ứng da, mắt hay khi hít; không có bằng chứng gây đột biến hay dị tật thai. Khi uống, chúng được vi khuẩn ở ruột già phân giải dần thành các loại đường rồi cuối cùng thành khí CO2 và nước. Một nghiên cứu năm 1957 từng cho rằng chúng rất độc khi uống, nhưng các nghiên cứu sau trên chuột và chó cho thấy không phải vậy; theo Handbook (2009), nhiều nước đã cho phép dùng trong thực phẩm và thuốc uống.",
   "Điểm cần biết: beta-cyclodextrin khi tiêm vào cơ thể không được chuyển hoá mà tích tụ ở thận, gây độc nặng cho thận. Vì vậy loại dùng trong thuốc tiêm phải được chọn kỹ; Handbook ghi nhận alpha-cyclodextrin là loại được dùng chủ yếu trong thuốc tiêm."
  ],
  "page": 210,
  "vnPage": 202
 },
 "cyclomethicon": {
  "la-gi": [
   "Cyclomethicon là một loại silicon dạng vòng: chất lỏng trong, không màu, không vị, rất dễ bay hơi. Theo Handbook (2009), đây là silicon được dùng nhiều nhất trong ngành mỹ phẩm, có mặt từ cuối thập niên 1970."
  ],
  "vai-tro": [
   "Khi bôi lên da, cyclomethicon bay hơi rất nhanh, để lại cảm giác khô ráo, không nhờn rít. Vì thế nó được dùng trong kem và lotion để kem dễ tán, mềm da mà không để lại lớp bóng dầu. Nó cũng giúp giữ ẩm và làm đặc sản phẩm, và có trong các loại kem dạng “nước trong dầu”."
  ],
  "thuoc-nao": [
   "Chủ yếu là kem, lotion, nhũ tương bôi ngoài da và mỹ phẩm; theo Handbook (2009), cũng có trong một số bột pha hỗn dịch uống."
  ],
  "an-toan": [
   "Handbook xem cyclomethicon tương đối không độc và không gây kích ứng. Các nghiên cứu trên động vật và người cho thấy nó không kích ứng và không thấm qua da; khi uống chỉ một lượng nhỏ được hấp thu."
  ],
  "page": 215
 },
 "denatonium-benzoat": {
  "la-gi": [
   "Denatonium benzoat (tên thương mại Bitrex) được xem là một trong những chất đắng nhất từng biết: chỉ vài phần tỷ là lưỡi đã nhận ra vị đắng. Nó là bột hoặc hạt kết tinh trắng, không mùi, được tổng hợp từ những năm 1950. Dung dịch của nó giữ được vị đắng nhiều năm, kể cả khi để ngoài ánh sáng."
  ],
  "vai-tro": [
   "Người ta cố tình cho chất đắng này vào sản phẩm để ngăn việc nuốt nhầm. Cụ thể:",
   [
    "thêm vào một số sản phẩm (dược phẩm và công nghiệp) để ngăn uống nhầm: chỉ cần nhấp một chút là thấy đắng và nhổ ra ngay;",
    "làm biến tính cồn: cho vào cồn (thay các chất đắng cũ như brucin, quassin) để cồn không uống được;",
    "trong thuốc bôi chống cắn móng tay: bôi lên móng, ai đưa tay lên miệng sẽ thấy đắng mà bỏ thói quen;",
    "từng được dùng làm chất tạo vị cho viên giả dược."
   ]
  ],
  "thuoc-nao": [
   "Gel và dung dịch bôi ngoài da (như thuốc chống cắn móng tay), cồn biến tính, viên giả dược, và một số sản phẩm cần ngăn uống nhầm."
  ],
  "an-toan": [
   "Handbook xem denatonium benzoat nhìn chung không gây kích ứng và không gây đột biến. Chỉ có một báo cáo về một người đàn ông bị mề đay, ngứa và lên cơn hen sau khi dùng bình xịt diệt côn trùng có chứa chất này.",
   "Ở dạng nguyên liệu, nó độc ở mức vừa phải nếu nuốt phải lượng đáng kể và có thể gây mẫn cảm; lượng cho vào sản phẩm thì rất nhỏ."
  ],
  "hoi-nhanh": [
   "Có vị đắng rồi thì có thể yên tâm để sản phẩm gần trẻ không? Không. Vị đắng chỉ giúp giảm nguy cơ trẻ uống nhiều, không thay được việc cất kỹ hoá chất và thuốc xa tầm tay trẻ em."
  ],
  "page": 217
 },
 "dextrat": {
  "la-gi": [
   "Dextrat là hỗn hợp đường tinh khiết thu được khi cho enzym cắt tinh bột một cách có kiểm soát. Thành phần chủ yếu là dextrose (glucose), thêm khoảng 3–5% maltose và các đường chuỗi dài hơn. Nó là những hạt cầu nhỏ, xốp, màu trắng, chảy tơi, không mùi, vị ngọt bằng khoảng một nửa đường mía. Tên thương mại: Emdex, Candex."
  ],
  "vai-tro": [
   "Dextrat chủ yếu làm tá dược độn cho viên nén dập thẳng, tức là nén trực tiếp từ hỗn hợp bột thành viên. Tá dược độn tạo đủ khối lượng cho viên khi lượng hoạt chất quá nhỏ.",
   "Vì bột tự chảy tơi tốt, công thức không cần thêm chất trơn chảy; chỉ cần một ít magnesi stearat (khoảng 0,5–1%) để viên không dính khuôn. Thêm nước vào thì dextrat còn tự làm chất dính, không cần chất dính riêng. Vị ngọt nhẹ giúp nó hợp với viên nhai."
  ],
  "thuoc-nao": [
   "Viên nhai, viên nén thường, viên hoà tan, viên phân tán, viên sủi và viên giải phóng kéo dài dùng đường uống."
  ],
  "an-toan": [
   "Handbook xem dextrat tương đối không độc và không gây kích ứng. Theo Handbook (2009), nó nằm trong danh sách GRAS (nhóm chất “nhìn chung được công nhận là an toàn”) của Mỹ."
  ],
  "luu-y": [
   "Dextrat thực chất là đường (chủ yếu là glucose). Handbook không nêu nhóm người cần tránh, nhưng nếu bạn đang phải tính lượng đường mỗi ngày, có thể hỏi dược sĩ về lượng đường trong viên nhai, viên sủi bạn dùng."
  ],
  "page": 218,
  "vnPage": 243
 },
 "dextrin": {
  "la-gi": [
   "Dextrin là tinh bột (ngô, khoai tây hoặc sắn) đã bị cắt ngắn một phần bằng cách rang khô, có hoặc không có thêm acid. Nó là bột trắng, vàng nhạt hoặc nâu, mùi nhẹ đặc trưng. Có loại dextrin trắng và dextrin vàng. Nó còn có tên gọi khác là “starch gum” (gôm tinh bột) hay “British gum”."
  ],
  "vai-tro": [
   "Trong dược phẩm, dextrin làm được nhiều việc:",
   [
    "làm tá dược độn cho viên nén và viên nang, để viên đủ khối lượng;",
    "làm chất dính khi tạo hạt trước khi dập viên;",
    "trong lớp bao đường: làm lớp bao dẻo hơn và bám chắc vào viên;",
    "làm đặc hỗn dịch để hoạt chất lơ lửng đều, không lắng nhanh;",
    "làm chất keo, làm cứng cho băng gạc phẫu thuật."
   ]
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, viên bao đường, hỗn dịch, thuốc bôi, băng gạc phẫu thuật. Theo Handbook (2009), nó cũng có trong một số thuốc tiêm tĩnh mạch."
  ],
  "an-toan": [
   "Ở lượng dùng làm tá dược, Handbook xem dextrin không độc và không gây kích ứng. Lượng lớn hơn còn được dùng làm thực phẩm bổ sung năng lượng mà không thấy tác hại, dù nuốt lượng cực lớn thì có thể có hại. Theo Handbook (2009), dextrin nằm trong danh sách GRAS của Mỹ."
  ],
  "page": 220,
  "vnPage": 245
 },
 "dextrose": {
  "la-gi": [
   "Dextrose chính là glucose, loại đường mà khi đi xét nghiệm người ta gọi là “đường huyết”. Nó có tự nhiên trong nhiều loại cây (nên còn gọi là “đường nho”), và được sản xuất số lượng lớn bằng cách thuỷ phân tinh bột, thường là tinh bột ngô. Nó là tinh thể không màu hoặc bột trắng, không mùi, vị ngọt."
  ],
  "vai-tro": [
   "Trong thuốc, dextrose có nhiều vai trò:",
   [
    "Làm dung dịch “đẳng trương”: dung dịch tiêm cần có độ đậm đặc gần bằng dịch cơ thể, nếu không sẽ gây xót, đau hoặc hại tế bào. Dextrose được thêm vào để chỉnh độ đậm đặc này.",
    "Tạo vị ngọt cho siro, thuốc nước.",
    "Làm tá dược độn và chất dính cho viên nén, chủ yếu là viên nhai (khi dập thẳng cần nhiều chất trơn hơn so với lactose, và viên có xu hướng cứng lên).",
    "Giúp bảo vệ một số hoạt chất dễ bị oxy hoá trong viên."
   ],
   "Ngoài vai trò tá dược, dextrose còn là nguồn đường được ưu tiên trong dịch truyền nuôi dưỡng cho người không ăn được."
  ],
  "thuoc-nao": [
   "Dịch truyền, thuốc tiêm (tĩnh mạch, bắp, dưới da), siro, dung dịch uống, viên nén, viên nang, thuốc hít."
  ],
  "an-toan": [
   "Dextrose được hấp thu nhanh từ ruột và được cơ thể đốt thành CO2 và nước để tạo năng lượng. Handbook nêu một số tác dụng không mong muốn:",
   [
    "uống dung dịch dextrose đậm đặc có thể gây buồn nôn, nôn;",
    "truyền tĩnh mạch dung dịch đậm đặc hơn 5% có thể gây kích ứng tĩnh mạch tại chỗ;",
    "viêm tĩnh mạch đã gặp khi truyền dung dịch có độ chua cao, có thể do các chất phân huỷ sinh ra khi tiệt trùng quá nhiệt."
   ]
  ],
  "luu-y": [
   "Dextrose là đường. Handbook không bàn về bệnh đái tháo đường, nhưng nếu bạn bị tiểu đường, hãy hỏi dược sĩ về lượng đường trong siro hoặc viên nhai mà bạn dùng thường xuyên."
  ],
  "hoi-nhanh": [
   "Dextrose có khác glucose không? Không. Đây là hai tên của cùng một loại đường; dược điển Anh, châu Âu gọi là glucose, dược điển Mỹ gọi là dextrose."
  ],
  "page": 222,
  "vnPage": 248
 },
 "dibutyl-phthalat": {
  "la-gi": [
   "Dibutyl phthalat (viết tắt DBP) là chất lỏng sánh như dầu, không màu hoặc hơi vàng, không mùi. Nó thuộc nhóm “phthalat”, những chất thường được dùng để làm nhựa mềm dẻo. Ngoài thuốc, nó được dùng làm dung môi trong mỹ phẩm như lăn khử mùi, dầu gội, keo xịt tóc, và cả làm thuốc chống côn trùng."
  ],
  "vai-tro": [
   "Trong thuốc, DBP chủ yếu là chất hoá dẻo cho lớp màng bao viên. Màng bao làm từ polyme khi khô dễ cứng và giòn, dễ nứt như lớp sơn cũ. Chất hoá dẻo chen vào giữa các chuỗi polyme, giúp màng mềm và dẻo hơn, không bị nứt vỡ khi đóng gói, vận chuyển.",
   "Nó cũng đã được thử làm chất tạo lỗ trong một số hệ phóng thích thuốc mới."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): viên nang, viên bao tan trong ruột, viên giải phóng có kiểm soát; ở Anh có cả cốm, kem và dung dịch bôi."
  ],
  "an-toan": [
   "Handbook xem DBP nhìn chung là tương đối không độc, nhưng thỉnh thoảng có báo cáo gây phản ứng quá mẫn (dị ứng). Nó được dùng rộng rãi trong mỹ phẩm bôi ngoài và một số thuốc uống."
  ],
  "page": 225
 },
 "dibutyl-sebacat": {
  "la-gi": [
   "Dibutyl sebacat (DBS) là chất lỏng sánh như dầu, trong, không màu, gần như không mùi. Nó được tạo ra từ acid sebacic và butanol. Ngoài thuốc, nó còn được dùng làm hương liệu tổng hợp với lượng rất nhỏ trong kem lạnh và nước giải khát, và trong mỹ phẩm như kem dưỡng, sản phẩm chăm sóc tóc."
  ],
  "vai-tro": [
   "DBS là chất hoá dẻo cho lớp màng bao ở viên nén, vi hạt và cốm. Màng bao polyme khi khô dễ giòn, dễ nứt; chất hoá dẻo giúp màng mềm và dẻo hơn. Lượng dùng thường khoảng 10–30% (w/v). Điều này đặc biệt quan trọng với viên giải phóng có kiểm soát và vi nang: nếu màng nứt, thuốc có thể thoát ra quá nhanh."
  ],
  "thuoc-nao": [
   "Viên nén bao phim, viên giải phóng kéo dài, viên nang, cốm uống."
  ],
  "an-toan": [
   "Handbook xem DBS không độc và không gây kích ứng. Khi uống, cơ thể chuyển hoá nó giống như chất béo. Ở người, để chất này dây trực tiếp vào mắt hoặc tiếp xúc da lặp lại lâu ngày có thể gây kích ứng rất nhẹ. Các thử nghiệm trên động vật, kể cả cho ăn lâu dài, không thấy tác hại nghiêm trọng."
  ],
  "page": 227,
  "vnPage": 251
 },
 "diethanolamin": {
  "la-gi": [
   "Diethanolamin (viết tắt DEA) là một hợp chất có tính kiềm (dung dịch 0,1 N có pH khoảng 11). Ở nhiệt độ phòng nó là chất rắn trắng hút ẩm mạnh; ấm hơn một chút thì thành chất lỏng sánh, trong, hơi có mùi khai như amoniac. Nó có trong cả thuốc và mỹ phẩm."
  ],
  "vai-tro": [
   "Trong thuốc, DEA chủ yếu dùng để:",
   [
    "điều chỉnh và giữ độ pH (độ chua, kiềm) của sản phẩm;",
    "cùng với acid béo tạo thành chất nhũ hoá, giữ cho dầu và nước trong nhũ tương không tách lớp;",
    "tạo muối dễ tan cho một số hoạt chất, ví dụ một số thuốc cản quang có iod;",
    "giữ cho một số dung dịch không bị đổi màu."
   ]
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc bôi và thuốc tiêm (dịch truyền tĩnh mạch dùng đến khoảng 1,5%); mỹ phẩm."
  ],
  "an-toan": [
   "DEA nguyên chất hoặc đậm đặc gây kích ứng da, mắt và niêm mạc; dung dịch loãng chỉ gây kích ứng nhẹ trên thỏ. Ở chó, tiêm tĩnh mạch liều lớn gây ngủ lịm, hôn mê và tử vong.",
   "Handbook cũng nêu: DEA được cho là gây ung thư gan ở chuột nhắt; chương trình độc chất học quốc gia Mỹ xác định nó là chất có thể gây ung thư khi bôi trên da ở loài gặm nhấm, tuy các nghiên cứu này có những điểm gây nhiễu và chưa rõ có áp dụng cho người hay không. Theo Handbook (2009), DEA không được phép dùng trong mỹ phẩm bán ở EU.",
   "Một hội đồng chuyên gia mỹ phẩm Mỹ kết luận DEA an toàn trong mỹ phẩm dùng ngắt quãng, trong thời gian ngắn rồi rửa sạch; với sản phẩm để lâu trên da thì tổng lượng ethanolamin không được vượt 5%. DEA không được dùng chung với các chất có thể tạo nitrosamin."
  ],
  "luu-y": [
   "Đây là chất mà bằng chứng còn tranh cãi. Nếu bạn muốn tránh, hãy đọc thành phần mỹ phẩm dùng hằng ngày và để lâu trên da (kem dưỡng, sữa dưỡng) xem có “diethanolamine” hay “DEA” không."
  ],
  "page": 228,
  "vnPage": 253
 },
 "diethylphtalat": {
  "la-gi": [
   "Diethylphtalat (DEP) là chất lỏng sánh như dầu, trong, không màu, gần như không mùi, vị đắng khó chịu. Nó thuộc nhóm phthalat. Ngoài thuốc, nó được dùng để làm biến tính cồn (cho cồn có vị khó uống), làm dung môi trong sản xuất vecni, và làm chất giữ mùi cho nước hoa."
  ],
  "vai-tro": [
   "Trong thuốc, DEP là chất hoá dẻo cho lớp màng bao trên viên nén, vi hạt và cốm. Lượng dùng thường khoảng 10–30% (w/w). Nó giúp màng bao mềm dẻo, không nứt, để lớp bao làm đúng việc của nó, ví dụ giữ viên không tan trong dạ dày (viên bao tan trong ruột) hay cho thuốc thấm ra từ từ (viên giải phóng kéo dài)."
  ],
  "thuoc-nao": [
   "Viên nang, viên bao tan trong ruột, viên giải phóng kéo dài dùng đường uống."
  ],
  "an-toan": [
   "Ở lượng dùng làm tá dược, Handbook xem DEP nhìn chung không độc và không gây kích ứng. Nuốt phải lượng lớn thì nó có thể gây mê và làm liệt hệ thần kinh trung ương. Một số nghiên cứu trên động vật gợi ý nồng độ cao có thể gây dị tật thai, nhưng các nghiên cứu khác không thấy tác hại."
  ],
  "page": 230,
  "vnPage": 256
 },
 "difluoroethan-hfc": {
  "la-gi": [
   "Difluoroethan là một khí hoá lỏng thuộc nhóm HFC (hydrofluorocarbon). Trong bình kín có áp suất, nó ở dạng lỏng; khi xịt ra, nó bay hơi thành khí. Chất lỏng gần như không màu, không mùi, không ăn mòn, nhưng dễ cháy. Nó cũng là chất làm lạnh."
  ],
  "vai-tro": [
   "Nó làm khí đẩy cho bình xịt thuốc bôi ngoài da: khí bị nén đẩy thuốc ra khỏi bình rồi tự bay hơi, chỉ để lại thuốc trên da. Nó cũng giúp phân tán thuốc dạng hỗn dịch, nhũ tương trong bình, và thường được phối hợp với clorodifluoroethan hoặc khí đẩy hydrocarbon.",
   "Khác với CFC và HCFC, chất này không chứa clo. Theo Handbook (2009), nó không làm suy giảm tầng ozon và không phải là khí nhà kính, nên không bị kiểm soát vì lý do môi trường. Nó cũng trộn với nước tốt hơn một số khí đẩy cùng họ."
  ],
  "thuoc-nao": [
   "Bình xịt thuốc bôi ngoài da."
  ],
  "an-toan": [
   "Handbook xem difluoroethan về cơ bản không độc và không gây kích ứng khi dùng đúng cách.",
   "Nguy hiểm thật sự là cố ý hít: hít một lượng lớn khí đẩy có thể gây tử vong. Vì vậy nhãn bình xịt phải có cảnh báo không hít và không xịt vào mắt, niêm mạc. Bình có áp suất và khí dễ cháy, nên không được đâm thủng, đốt hay để gần lửa, nơi nóng."
  ],
  "luu-y": [
   "Cất bình xịt xa tầm tay trẻ em; tuyệt đối không hít khí từ bình xịt."
  ],
  "page": 232,
  "vnPage": 259
 },
 "dimethicon": {
  "la-gi": [
   "Dimethicon là dầu silicon: chất lỏng trong, không màu, có nhiều độ sánh khác nhau. Nó có mã E900. Nó được dùng rộng rãi trong mỹ phẩm và dược phẩm, ví dụ trong kem, lotion và thuốc mỡ."
  ],
  "vai-tro": [
   "Dimethicon “ghét nước”, nên được dùng vào những việc sau:",
   [
    "Làm kem bảo vệ da: nó tạo một lớp màng chống thấm mỏng trên da, giống như lớp áo mưa, ngăn nước và các chất kích ứng tiếp xúc với da.",
    "Chống tạo bọt trong kem, nhũ tương khi sản xuất.",
    "Làm mềm da.",
    "Phủ lên mặt trong chai lọ thuỷ tinh để tạo lớp chống thấm nước."
   ],
   "Ngoài vai trò tá dược, dimethicon còn được dùng cùng simethicon trong thuốc uống trị đầy hơi."
  ],
  "thuoc-nao": [
   "Kem, nhũ tương, lotion bôi da, kem bảo vệ da, miếng dán qua da; viên nén, viên nang uống; mỹ phẩm và một số thực phẩm."
  ],
  "an-toan": [
   "Handbook xem dimethicon tương đối không độc và không gây kích ứng, dù nó có thể gây cay mắt tạm thời. Theo Handbook (2009), châu Âu chấp nhận nó làm phụ gia thực phẩm, và WHO đã đặt một mức hấp thu hằng ngày tạm thời cho một loại dimethicon.",
   "Điều Handbook cảnh báo rõ là tiêm silicon vào mô có thể gây phản ứng u hạt, và tiêm nhầm vào mạch máu đã gây tử vong. Đây là chuyện tiêm silicon, không liên quan đến việc bôi kem hay uống thuốc có dimethicon."
  ],
  "page": 233
 },
 "dimethyl-ether": {
  "la-gi": [
   "Dimethyl ether là một khí hoá lỏng: trong bình có áp suất nó ở dạng lỏng, khi xịt ra thì bay hơi thành khí. Nó trong, không màu, gần như không mùi; ở nồng độ cao có mùi ether thoang thoảng. Ngoài thuốc, nó là khí đẩy trong keo xịt tóc, bình xịt thơm phòng, bình xịt ruồi, và cũng là chất làm lạnh."
  ],
  "vai-tro": [
   "Nó được dùng làm khí đẩy và dung môi cho bình xịt thuốc bôi ngoài da, thường phối hợp với khí đẩy khác vì áp suất hơi của nó quá cao để dùng một mình.",
   "Điểm đặc biệt: nó tan trong nước khá nhiều so với các khí đẩy khác, nên hợp với các bình xịt có chứa nước. Tia xịt tạo ra thường to hạt và ướt."
  ],
  "thuoc-nao": [
   "Bình xịt thuốc bôi ngoài da."
  ],
  "an-toan": [
   "Khi dùng trong bình xịt thuốc bôi, Handbook xem dimethyl ether về cơ bản không độc và không gây kích ứng. Lúc xịt lên da bạn có thể thấy mát lạnh; nếu dùng đúng hướng dẫn, khí bay hơi nhanh và không gây kích ứng.",
   "Tuy vậy, hít hơi ở nồng độ cao là có hại. Dimethyl ether dạng lỏng dính lên da có thể làm da đông cứng, gây bỏng lạnh nặng."
  ],
  "luu-y": [
   "Không xịt quá gần hay xịt liên tục một chỗ trên da; không hít khí từ bình xịt; cất xa tầm tay trẻ em."
  ],
  "page": 235,
  "vnPage": 260
 },
 "dimethyl-phthalat": {
  "la-gi": [
   "Dimethyl phthalat (viết tắt DMP) là một chất lỏng sánh như dầu, không màu hoặc hơi có màu, gần như không mùi. Nó thuộc họ “phthalat”, nhóm hoá chất hay được dùng để làm nhựa mềm dẻo hơn.",
   "Ngoài ngành dược, DMP còn được dùng nhiều trong công nghiệp và làm thuốc chống côn trùng bôi ngoài da (dạng kem, dạng lotion), có lúc còn được tẩm vào vải lều trại."
  ],
  "vai-tro": [
   "Trong thuốc, DMP chủ yếu làm chất hoá dẻo và dung môi cho lớp màng bao viên, ví dụ màng làm từ HPMC hay cellulose acetat.",
   "Vì sao màng bao cần chất hoá dẻo? Lớp màng polymer khi khô dễ giòn, dễ nứt như lớp sơn cũ. Chất hoá dẻo chen vào giữa các chuỗi polymer giúp màng mềm dẻo hơn, bám đều quanh viên và không bị rạn khi đóng gói, vận chuyển."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009), DMP có trong một số chế phẩm bôi ngoài da và trong danh mục tá dược của FDA cho viên nén giải phóng kéo dài. Đây không phải tá dược phổ biến; bạn ít khi thấy nó trên vỏ hộp thuốc thông thường."
  ],
  "an-toan": [
   "Ở dạng dùng trong thuốc (màng bao) và thuốc chống côn trùng bôi da, DMP được dùng khá rộng rãi. Tuy vậy, khi tiếp xúc trực tiếp lượng lớn, DMP có thể kích ứng mắt, niêm mạc và đường hô hấp; nuốt phải có thể gây rát miệng, nôn, tiêu chảy.",
   "Vì tan trong mỡ hơn trong nước, DMP có thể tích tụ trong mô nếu bị phơi nhiễm kéo dài, và khi đó có thể gây ức chế thần kinh trung ương. Một số thí nghiệm trên động vật ở nồng độ cao gợi ý nguy cơ dị tật, nhưng các nghiên cứu khác không thấy tác hại; Handbook ghi chưa có báo cáo xác nhận ảnh hưởng sinh sản ở người, và DMP thường không được xem là chất gây ung thư."
  ],
  "hoi-nhanh": [
   "Phthalat có phải chất độc trong nhựa mà báo chí hay nói không? DMP cùng họ phthalat, nhưng Handbook ghi nó ít kích ứng hơn diethyl phthalat và chủ yếu gây hại khi tiếp xúc lượng lớn hoặc kéo dài. Lượng dùng trong lớp màng bao viên rất nhỏ."
  ],
  "page": 236
 },
 "dimethyl-sulfoxid-dmso": {
  "la-gi": [
   "Dimethyl sulfoxid, thường gọi tắt là DMSO, là một chất lỏng sánh không màu (hoặc tinh thể không màu khi lạnh), trộn lẫn được với nước và cồn. Vị hơi đắng rồi để lại hậu vị ngọt. DMSO hút ẩm rất mạnh và toả nhiệt khi gặp nước.",
   "Đây là một dung môi “mạnh tay”: hoà tan được rất nhiều loại chất, cả hữu cơ lẫn vô cơ."
  ],
  "vai-tro": [
   "DMSO có hai việc chính trong thuốc:",
   [
    "Dung môi: hoà tan những hoạt chất khó tan, ví dụ trong một dung dịch tiêm có allopurinol.",
    "Chất tăng thấm qua da: DMSO đẩy nước ra khỏi lớp sừng ngoài cùng của da và làm lớp này “lỏng” ra, nhờ vậy hoạt chất đi sâu vào da dễ hơn. Ví dụ đã được dùng với diclofenac bôi ngoài da và idoxuridin dạng sơn trên da."
   ],
   "Vì sao cần tăng thấm? Lớp sừng của da giống bức tường chắn, giữ cho nhiều thuốc bôi chỉ nằm trên bề mặt. Muốn thuốc vào tới chỗ đau hay chỗ bệnh bên dưới, đôi khi phải “mở cửa” bức tường này. Handbook lưu ý tác dụng này giảm nhiều khi DMSO bị pha loãng, và các phân tử quá lớn vẫn khó đi qua."
  ],
  "thuoc-nao": [
   "Gel, dung dịch bôi giảm đau xương khớp (như diclofenac bôi), dung dịch bôi idoxuridin, một số dung dịch tiêm truyền và que cấy dưới da. Theo Handbook (2009), dung dịch DMSO 50% còn được bơm vào bàng quang để điều trị viêm bàng quang kẽ."
  ],
  "an-toan": [
   "Handbook ghi DMSO ít độc toàn thân nhưng gây tác dụng tại chỗ. Trên da, nó có thể gây đỏ, rát, ngứa, bong vảy và nổi mề đay. Toàn thân có thể gây buồn nôn, nôn, ớn lạnh, chuột rút, lừ đừ và tăng nhãn áp. Dùng bằng đường nào thì hơi thở cũng có thể có mùi giống tỏi.",
   "Đã có báo cáo phản ứng quá mẫn với DMSO. Sau tiêm tĩnh mạch từng ghi nhận tan máu và rối loạn thần kinh có hồi phục, dù chưa chắc là do chính DMSO hay do thuốc dùng kèm."
  ],
  "luu-y": [
   "Vì DMSO giúp thuốc khác thấm qua da, nó cũng có thể kéo theo tác dụng phụ của chính các thuốc đó. Đừng tự pha DMSO với thuốc bôi khác ở nhà."
  ],
  "hoi-nhanh": [
   "Sao bôi thuốc có DMSO xong lại thấy miệng có mùi tỏi? Đây là hiện tượng Handbook mô tả: dùng DMSO bằng bất kỳ đường nào cũng có thể làm hơi thở có mùi giống tỏi."
  ],
  "page": 238
 },
 "dimethylacetamid": {
  "la-gi": [
   "Dimethylacetamid (viết tắt DMA hoặc DMAC) là một chất lỏng trong, không màu, hơi hút ẩm, có mùi nhẹ giống amoniac hoặc mùi tanh như cá. Nó được sản xuất từ acid acetic và dimethylamin."
  ],
  "vai-tro": [
   "DMA được dùng làm dung môi và đồng dung môi, tức là chất giúp hoà tan những hoạt chất khó tan trong nước.",
   "Vì sao cần? Thuốc tiêm phải ở dạng dung dịch trong suốt mới tiêm vào mạch máu được. Nếu hoạt chất không chịu tan trong nước, nhà sản xuất phải pha thêm một dung môi khác để “kéo” nó vào dung dịch.",
   "DMA cũng đã được thử làm chất tăng thấm qua da trong thuốc bôi."
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc tiêm (tiêm bắp, tiêm và truyền tĩnh mạch); ngoài ra có trong một số thuốc uống và thuốc bôi."
  ],
  "an-toan": [
   "Khi dùng làm tá dược, Handbook xem DMA nhìn chung là không độc. Nghiên cứu trên động vật cho thấy nó dễ hấp thu vào máu qua đường hít hoặc qua da. Phơi nhiễm lặp đi lặp lại có thể gây hại, kể cả tổn thương gan, và liều tiêm tĩnh mạch rất cao có thể gây ảo giác.",
   "Ở dạng nguyên chất, DMA gây kích ứng da và mắt; đây là mối lo chủ yếu của người làm việc trực tiếp với hoá chất, không phải người dùng thuốc."
  ],
  "page": 241
 },
 "dinatri-edetat-edta-dinatri": {
  "la-gi": [
   "Dinatri edetat là muối natri của EDTA, dạng bột tinh thể trắng, không mùi, vị hơi chua. Trên nhãn bạn có thể gặp tên “disodium EDTA” hoặc “edetate disodium”.",
   "Chất này được dùng rất rộng rãi trong thuốc, mỹ phẩm và thực phẩm."
  ],
  "vai-tro": [
   "Dinatri edetat là chất tạo phức (chelat). Hãy hình dung nó như một chiếc kẹp: nó kẹp chặt các ion kim loại (canxi, magie, sắt, đồng...) đang trôi nổi trong dung dịch, khiến các ion này gần như “mất tác dụng”.",
   "Vì sao thuốc cần điều đó? Kim loại tự do trong dung dịch có thể làm một số hoạt chất kém bền; kẹp chúng lại giúp thuốc ổn định hơn (Handbook nêu ví dụ gel captopril được dinatri edetat ổn định rõ rệt). Nó còn làm “mềm” nước cứng vì bắt canxi, magie.",
   "Cũng nhờ bắt canxi, dinatri edetat ngăn máu đông trong ống nghiệm, nên được dùng trong ống lấy máu xét nghiệm."
  ],
  "thuoc-nao": [
   "Thuốc nhỏ mắt, nước súc miệng, thuốc bôi ngoài da, thuốc uống và thuốc tiêm. Lượng dùng làm tá dược thường rất nhỏ."
  ],
  "an-toan": [
   "Handbook ghi dinatri edetat hấp thu kém qua đường tiêu hoá và ít gây tác dụng phụ khi dùng làm tá dược. Tổ chức Y tế Thế giới (WHO) đặt mức ăn vào chấp nhận được hằng ngày trong thực phẩm đến 2,5 mg cho mỗi kg cân nặng.",
   "Vì bắt canxi, dùng liều lớn kéo dài hoặc truyền tĩnh mạch quá nhanh có thể làm hạ canxi máu. Trong sản phẩm dùng cho miệng, nó còn có thể rút canxi khỏi men răng.",
   "Thuốc xịt mũi chứa cả benzalkonium clorid và dinatri edetat từng gây phản ứng viêm niêm mạc mũi, nhưng các tổn thương này sau đó được chứng minh là hồi phục được."
  ],
  "luu-y": [
   "Handbook khuyên dùng thận trọng ở người suy thận, người bệnh lao và người có chức năng tim kém."
  ],
  "page": 242
 },
 "natri-docusat": {
  "la-gi": [
   "Natri docusat (còn gọi dioctyl natri sulfosuccinat, viết tắt DSS) là một chất rắn trắng, dạng như sáp, có mùi giống octanol. Nó là một chất diện hoạt anion, tức là một loại “xà phòng” giúp nước và dầu, nước và bột hoà lẫn với nhau.",
   "Điều thú vị là docusat vừa là tá dược, vừa là một hoạt chất: ở liều cao hơn, nó là thuốc nhuận tràng làm mềm phân."
  ],
  "vai-tro": [
   "Trong viên nén và viên nang, natri docusat giúp bột thuốc thấm nước nhanh hơn và tan nhanh hơn.",
   "Vì sao cần? Nhiều hoạt chất là bột “kỵ nước”, gặp nước thì vón lại như bột mì rắc lên mặt nước. Chất làm ướt giúp nước len vào từng hạt, nhờ đó viên rã và hoạt chất tan ra để cơ thể hấp thu.",
   "Ở liều cao hơn, các muối docusat được dùng làm thuốc nhuận tràng, làm mềm phân."
  ],
  "thuoc-nao": [
   "Viên nang, viên nén dập thẳng; một số thuốc tiêm bắp, hỗn dịch uống, thuốc bôi; và các thuốc nhuận tràng làm mềm phân (khi đó docusat là hoạt chất)."
  ],
  "an-toan": [
   "Ở liều làm thuốc, tác dụng phụ có thể gặp là tiêu chảy, buồn nôn, nôn, co thắt bụng và phát ban. Lạm dụng lâu ngày, giống các thuốc nhuận tràng khác, có thể làm hạ magie máu.",
   "Vì chính nó là thuốc nhuận tràng, Handbook lưu ý lượng docusat dùng làm tá dược trong thuốc uống phải được kiểm soát để không gây nhuận tràng ngoài ý muốn."
  ],
  "luu-y": [
   "Không nên dùng docusat cùng dầu khoáng (dầu parafin uống), vì nó có thể làm cơ thể hấp thu dầu nhiều hơn.",
   "Docusat có thể làm thay đổi sự hấp thu của một số thuốc khác, đôi khi làm tăng tác dụng và cả độc tính. Nếu đang dùng nhiều thuốc, hãy hỏi dược sĩ."
  ],
  "page": 244,
  "vnPage": 458
 },
 "acid-edetic-edta": {
  "la-gi": [
   "Acid edetic chính là EDTA, một bột tinh thể trắng. EDTA và các muối của nó (dinatri edetat, calci dinatri edetat...) có mặt trong thuốc, mỹ phẩm và thực phẩm. Trên nhãn thực phẩm, dạng calci dinatri edetat có mã E385."
  ],
  "vai-tro": [
   "EDTA là chất tạo phức: nó “kẹp” lấy các ion kim loại như đồng, sắt, mangan trong dung dịch.",
   [
    "Hỗ trợ chống oxy hoá: lượng vết kim loại có thể xúc tác làm hoạt chất bị oxy hoá. Kẹp chúng lại giúp thuốc bền hơn. EDTA thường đi kèm với chất chống oxy hoá thật sự để tăng hiệu quả.",
    "Hỗ trợ chất bảo quản: EDTA tự nó diệt khuẩn yếu, nhưng khi đi cùng chất bảo quản như benzalkonium clorid hay paraben thì hiệu quả tăng rõ rệt. Vì vậy nhiều dung dịch rửa và ngâm kính áp tròng có EDTA.",
    "Làm mềm nước: bắt canxi, magie trong nước cứng; nhiều loại xà phòng có EDTA vì lý do này.",
    "Khả năng “kẹp” kim loại này cũng là lý do các muối edetat còn được dùng làm thuốc giải độc chì."
   ],
   "Handbook liệt kê nhiều chất đã được EDTA giúp ổn định, như acid ascorbic (vitamin C), epinephrin, acid folic, penicilin và oxytetracyclin."
  ],
  "thuoc-nao": [
   "Thuốc bôi, thuốc dùng cho tai và trực tràng, thuốc uống; dung dịch cho kính áp tròng; mỹ phẩm và xà phòng."
  ],
  "an-toan": [
   "Handbook xem acid edetic về cơ bản là không độc và không gây kích ứng. Tuy nhiên, khi dùng làm chất bảo quản trong dung dịch khí dung (dung dịch cho máy xông), nó từng gây co thắt phế quản, mức độ tăng theo liều.",
   "Giống các muối EDTA khác, dùng liều lớn có thể làm giảm canxi trong máu."
  ],
  "luu-y": [
   "Người hen: Handbook khuyến cáo dung dịch xông giãn phế quản không nên chứa acid edetic. Nếu bạn dùng máy xông, hãy hỏi dược sĩ về thành phần dung dịch.",
   "EDTA có thể làm mất tác dụng một số loại insulin vì nó bắt kẽm, nên không được trộn tuỳ tiện."
  ],
  "page": 247,
  "vnPage": 49
 },
 "acid-erythorbic": {
  "la-gi": [
   "Acid erythorbic (còn gọi acid isoascorbic) là “anh em sinh đôi” về cấu trúc của vitamin C (acid ascorbic): cùng công thức, chỉ khác cách sắp xếp trong không gian. Nó là tinh thể hoặc bột trắng đến hơi vàng, sẫm màu dần khi gặp ánh sáng.",
   "Trên nhãn thực phẩm, acid erythorbic mang mã E315, còn muối natri erythorbat là E316."
  ],
  "vai-tro": [
   "Trong thuốc uống, acid erythorbic là chất chống oxy hoá: nó “hy sinh” bị oxy hoá trước để bảo vệ hoạt chất hoặc các thành phần dễ hỏng khác.",
   "Dù giống vitamin C, nó chỉ có khoảng 5% hoạt tính vitamin C, nên không dùng để bổ sung vitamin."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009), có trong thuốc uống dạng viên nén và dung dịch đậm đặc; và rất phổ biến trong thực phẩm."
  ],
  "an-toan": [
   "Handbook xem acid erythorbic là không độc và không gây kích ứng khi dùng làm tá dược. Nó được cơ thể chuyển hoá nhanh và không ảnh hưởng tới việc đào thải vitamin C qua nước tiểu.",
   "WHO đặt mức ăn vào chấp nhận được hằng ngày cho acid erythorbic và muối natri của nó là đến 5 mg cho mỗi kg cân nặng."
  ],
  "page": 250
 },
 "erythritol": {
  "la-gi": [
   "Erythritol là một loại “đường rượu” (polyol), có tự nhiên, dạng bột hoặc tinh thể trắng. Vị ngọt dễ chịu, bằng khoảng 60–70% đường kính. Khi tan trong miệng, nó hút nhiệt nên tạo cảm giác mát lạnh rõ rệt.",
   "Erythritol được làm từ tinh bột: tinh bột được cắt thành glucose rồi cho nấm men lên men thành erythritol. Trên nhãn thực phẩm, nó mang mã E968, hay có trong kẹo và đồ ngọt “không đường”."
  ],
  "vai-tro": [
   [
    "Tạo ngọt và che vị: làm thuốc dễ uống hơn, che hậu vị khó chịu của hoạt chất hoặc của chất tạo ngọt mạnh.",
    "Tá dược độn và dính trong viên nén: viên thuốc chứa rất ít hoạt chất cần thêm “phần thân” để đủ to mà cầm, nén được. Erythritol không hút ẩm nên hợp với hoạt chất dễ hỏng vì ẩm.",
    "Tạo cảm giác mát trong kẹo cao su thuốc và viên ngậm."
   ],
   "Vì sao chọn erythritol thay vì đường? Nó không gây sâu răng và hầu như không cung cấp năng lượng."
  ],
  "thuoc-nao": [
   "Viên ngậm không đường, kẹo cao su thuốc, siro, viên nén (kể cả viên rã nhanh), lớp bao viên; kem đánh răng và nước súc miệng."
  ],
  "an-toan": [
   "Handbook xem erythritol là không độc, không gây dị ứng và không kích ứng. Hơn 90% lượng ăn vào được hấp thu nhanh ở ruột non, không bị chuyển hoá và thải nguyên dạng qua nước tiểu. WHO xếp mức ăn vào hằng ngày là “không cần quy định”.",
   "Khác nhiều đường rượu khác, ăn nhiều erythritol không gây nhuận tràng. Nó gần như không làm tăng đường huyết, nên phù hợp với người tiểu đường. Erythritol không gây sâu răng, và nghiên cứu sơ bộ gợi ý nó có thể hạn chế mảng bám.",
   "Handbook ghi nhận một ca mề đay do erythritol."
  ],
  "hoi-nhanh": [
   "Người tiểu đường dùng thuốc có erythritol được không? Theo Handbook, erythritol hầu như không làm tăng đường huyết và được xem là phù hợp cho người tiểu đường."
  ],
  "page": 251
 },
 "ethyl-acetat": {
  "la-gi": [
   "Ethyl acetat là chất lỏng trong, không màu, bay hơi nhanh, có mùi thơm như trái cây, hơi chua. Đây là chất rất dễ cháy.",
   "Trong thực phẩm, ethyl acetat được dùng làm hương liệu, làm tinh dầu trái cây nhân tạo, và làm dung môi chiết xuất trong chế biến thực phẩm."
  ],
  "vai-tro": [
   "Trong thuốc, ethyl acetat chủ yếu là dung môi: hoà tan các thành phần trong quá trình sản xuất rồi bay hơi đi. Nó có trong dung dịch và gel bôi ngoài da, và trong mực in ăn được dùng để in chữ lên viên thuốc. Đôi khi nó cũng được dùng để tạo hương.",
   "Trong nghiên cứu bào chế, ethyl acetat được dùng để làm vi cầu (hạt thuốc siêu nhỏ) và điều chỉnh dạng tinh thể của một số hoạt chất."
  ],
  "thuoc-nao": [
   "Dung dịch và gel bôi da, mực in trên viên thuốc, một số thuốc uống; và thực phẩm có hương trái cây."
  ],
  "an-toan": [
   "Khi dùng làm tá dược, Handbook xem ethyl acetat tương đối không độc và không gây kích ứng. WHO đặt mức ăn vào chấp nhận được hằng ngày đến 25 mg cho mỗi kg cân nặng.",
   "Ở nồng độ cao (chủ yếu khi hít hơi), ethyl acetat có thể kích ứng mắt, mũi, họng, gây viêm da, và gây ức chế thần kinh trung ương (lơ mơ, mê). Handbook ghi chưa có bằng chứng nó gây ung thư hay gây hại sinh sản ở người."
  ],
  "page": 253
 },
 "ethyl-lactat": {
  "la-gi": [
   "Ethyl lactat là chất lỏng trong, không màu, mùi hắc đặc trưng. Nó là ester của acid lactic (chất có trong sữa chua) với cồn ethylic, và dễ cháy.",
   "Ethyl lactat có trong thực phẩm như một hương liệu. Vì dễ bị phân huỷ sinh học, nó đang thay thế nhiều dung môi khác trong đồ gia dụng: sơn, chất tẩy dầu mỡ, chất tẩy rửa, keo dán."
  ],
  "vai-tro": [
   "Trong thuốc, ethyl lactat là dung môi hoặc đồng dung môi trong các chế phẩm lỏng, nhũ tương và vi nhũ tương, tức là giúp hoà tan hoạt chất khó tan.",
   "Nó cũng từng được bôi lên da để trị mụn trứng cá: ethyl lactat tích tụ trong tuyến bã nhờn, bị tách thành cồn và acid lactic, làm giảm pH da và diệt vi khuẩn."
  ],
  "thuoc-nao": [
   "Một số thuốc dạng lỏng, nhũ tương, sản phẩm bôi trị mụn; thực phẩm có hương liệu."
  ],
  "an-toan": [
   "Độc tính qua đường uống và qua da thấp. Nhóm ester lactat có thể kích ứng mắt và da khi tiếp xúc lâu, nhưng không gây dị ứng kiểu mẫn cảm. Nuốt lượng lớn có thể gây buồn nôn, đau họng, đau dạ dày; hít hơi đậm đặc có thể kích ứng niêm mạc và gây buồn ngủ.",
   "Handbook ghi ethyl lactat độc vừa phải khi tiêm (tiêm phúc mạc, dưới da, tĩnh mạch)."
  ],
  "page": 256
 },
 "ethyl-maltol": {
  "la-gi": [
   "Ethyl maltol là chất rắn kết tinh trắng, có mùi và vị ngọt rất đậm như caramel. Khi pha loãng, nó cho mùi vị ngọt giống trái cây.",
   "Khác với maltol (có trong tự nhiên), ethyl maltol hoàn toàn do tổng hợp. Nó được dùng trong thực phẩm và cả nước hoa."
  ],
  "vai-tro": [
   "Ethyl maltol là chất tạo hương và chất tăng hương vị: nó làm cho mùi vị sẵn có trở nên “tròn” và ngọt ngào hơn.",
   "Vì sao thuốc cần? Siro và thuốc nước thường có vị đắng, khó uống, nhất là với trẻ em. Chỉ cần một lượng rất nhỏ, vì mùi vị của ethyl maltol mạnh gấp khoảng 4–6 lần maltol."
  ],
  "thuoc-nao": [
   "Chủ yếu là siro uống; ngoài ra có trong thực phẩm và nước hoa."
  ],
  "an-toan": [
   "Trong các nghiên cứu cho động vật ăn, ethyl maltol được dung nạp tốt, không thấy độc tính, không ảnh hưởng sinh sản hay bào thai. WHO đặt mức ăn vào chấp nhận được hằng ngày đến 2 mg cho mỗi kg cân nặng.",
   "Bụi ethyl maltol có thể gây kích ứng; đây là lưu ý cho người làm việc trực tiếp với nguyên liệu."
  ],
  "page": 257,
  "vnPage": 284
 },
 "ethyl-oleat": {
  "la-gi": [
   "Ethyl oleat là chất lỏng dạng dầu, màu vàng nhạt đến gần như không màu, chảy loãng, vị giống dầu ô liu. Nó là ester của cồn ethylic với các acid béo, chủ yếu là acid oleic (acid béo chính trong dầu ô liu)."
  ],
  "vai-tro": [
   "Ethyl oleat chủ yếu là “dầu dẫn” trong một số thuốc tiêm bắp: hoạt chất được hoà tan trong dầu rồi tiêm vào cơ.",
   "Vì sao không dùng nước? Nhiều hoạt chất, như các steroid, tan trong dầu chứ không tan trong nước. Ethyl oleat hoà tan chúng tốt như dầu hạnh nhân hay dầu lạc, nhưng có ưu điểm là loãng hơn (dễ tiêm) và được mô hấp thu nhanh hơn.",
   "Nó cũng được dùng trong vi nhũ tương, gel bôi và miếng dán qua da.",
   "Ethyl oleat còn được dùng làm dung môi cho viên nang cấy dưới da và cho nhũ dịch có ciclosporin."
  ],
  "thuoc-nao": [
   "Thuốc tiêm bắp dạng dầu, miếng dán qua da, một số gel bôi."
  ],
  "an-toan": [
   "Handbook xem ethyl oleat có độc tính thấp, gây kích ứng mô rất ít, và chưa có báo cáo kích ứng khi tiêm bắp trong thực tế. Dù vậy, không nên nuốt ethyl oleat."
  ],
  "page": 259,
  "vnPage": 285
 },
 "ethyl-vanilin": {
  "la-gi": [
   "Ethyl vanilin là tinh thể trắng hoặc hơi vàng, có mùi và vị vani rất đậm. Nó không có trong tự nhiên mà được tổng hợp, theo cách tương tự vanilin.",
   "Ethyl vanilin được dùng thay vanilin trong thực phẩm, đồ uống, bánh kẹo và nước hoa."
  ],
  "vai-tro": [
   "Ethyl vanilin tạo mùi vani để thuốc dễ uống hơn. Mùi vị của nó mạnh gấp khoảng ba lần vanilin, nên chỉ cần ít hơn; nhờ vậy thuốc ít bị đổi màu và nhà sản xuất tiết kiệm nguyên liệu.",
   "Nhưng dùng quá tay thì thuốc lại có vị khó chịu, hơi đắng, vì mùi quá gắt."
  ],
  "thuoc-nao": [
   "Siro uống, hỗn dịch uống, viên nang; thực phẩm và bánh kẹo."
  ],
  "an-toan": [
   "Handbook xem ethyl vanilin về cơ bản là không độc và không gây kích ứng. WHO đặt mức ăn vào chấp nhận được hằng ngày đến 3 mg cho mỗi kg cân nặng."
  ],
  "luu-y": [
   "Người đã từng dị ứng với vanilin hoặc các chất có cấu trúc giống vanilin có thể bị dị ứng chéo với ethyl vanilin.",
   "Ethyl vanilin gặp sắt hoặc thép sẽ tạo ra chất màu đỏ, không mùi, nên cần giữ trong bình kín, tránh ánh sáng."
  ],
  "page": 261,
  "vnPage": 288
 },
 "ethylcellulose": {
  "la-gi": [
   "Ethylcellulose là bột trắng đến hơi nâu nhạt, không vị, chảy tơi. Nó được làm từ cellulose, chất xơ của thực vật, gắn thêm nhóm ethyl để không tan trong nước.",
   "Trên nhãn thực phẩm, ethylcellulose có mã E462. Nó cũng có trong mỹ phẩm."
  ],
  "vai-tro": [
   "Công việc chính của ethylcellulose là làm lớp bao “không thấm nước” cho viên nén và hạt thuốc:",
   [
    "Kéo dài giải phóng: thuốc phải thấm từ từ qua lớp màng ra ngoài, nên được phóng thích đều trong nhiều giờ thay vì ồ ạt một lúc. Giống như nước rỉ qua túi lọc trà chứ không đổ ào ra.",
    "Che vị đắng của hoạt chất.",
    "Bảo vệ hoạt chất khỏi bị oxy hoá."
   ],
   "Ngoài ra, ethylcellulose còn làm tá dược dính giúp viên nén cứng chắc, làm khung (cốt) cho viên giải phóng kéo dài, làm vỏ vi nang, và làm đặc kem, gel bôi ngoài da."
  ],
  "thuoc-nao": [
   "Viên nén và viên nang giải phóng kéo dài, hạt và vi hạt bao phim, kem, gel bôi da."
  ],
  "an-toan": [
   "Handbook xem ethylcellulose là không độc, không gây dị ứng và không kích ứng. Cơ thể không chuyển hoá nó nên nó không cung cấp năng lượng; vì không được xem là mối nguy cho sức khoẻ, WHO không đặt giới hạn ăn vào hằng ngày.",
   "Cũng vì không bị chuyển hoá, ethylcellulose không được khuyên dùng trong thuốc tiêm, vì có thể hại thận."
  ],
  "page": 262,
  "vnPage": 290
 },
 "ethylen-glycol-stearat": {
  "la-gi": [
   "Ethylen glycol stearat là chất rắn dạng sáp, trắng. Nó là hỗn hợp các ester của ethylen glycol với acid stearic và acid palmitic (hai acid béo phổ biến trong mỡ động vật và dầu thực vật), có nguồn gốc thực vật hoặc động vật.",
   "Trong mỹ phẩm, nó tạo hiệu ứng óng ánh như ngọc trai trong dầu gội dạng kem, làm “thân mỡ” cho son môi."
  ],
  "vai-tro": [
   "Trong thuốc bôi, ethylen glycol stearat:",
   [
    "làm mềm da (chất làm mềm, emollient), giúp da bớt khô ráp;",
    "giúp ổn định nhũ tương dạng nước-trong-dầu, dù khả năng tự tạo nhũ tương của nó kém;",
    "làm đặc, làm đục và giúp phân tán các thành phần."
   ],
   "Vì sao kem cần chất ổn định? Kem là hỗn hợp dầu và nước, để lâu dễ tách lớp. Chất ổn định giúp hai pha giữ nguyên trạng thái trộn đều."
  ],
  "thuoc-nao": [
   "Kem và thuốc bôi ngoài da; dầu gội, son môi, sản phẩm dùng khi tắm nắng."
  ],
  "an-toan": [
   "Handbook xem ethylen glycol stearat tương đối không độc và không gây kích ứng khi dùng trong mỹ phẩm và thuốc bôi."
  ],
  "page": 267
 },
 "ethylen-vinyl-acetat-eva": {
  "la-gi": [
   "Ethylen vinyl acetat, gọi tắt là EVA, là một loại nhựa (polymer) ghép từ ethylen và vinyl acetat. Nó có dạng hạt hoặc bột trắng như sáp; khi làm thành màng thì trong mờ.",
   "Ngoài ngành dược, EVA có rất nhiều ứng dụng công nghiệp."
  ],
  "vai-tro": [
   "Trong thuốc, EVA chủ yếu dùng cho miếng dán qua da:",
   [
    "Làm lớp lót mặt ngoài (lớp lưng) của miếng dán, che chắn bảo vệ thuốc.",
    "Làm màng kiểm soát tốc độ: thuốc đi qua màng EVA từ từ để vào da với tốc độ đều đặn."
   ],
   "Độ thấm ẩm và oxy của màng EVA thay đổi theo lượng vinyl acetat và độ dày màng, nên nhà sản xuất có thể “chỉnh” tốc độ phóng thích. EVA cũng được thử làm khung giải phóng có kiểm soát cho atenolol, furosemid."
  ],
  "thuoc-nao": [
   "Miếng dán qua da."
  ],
  "an-toan": [
   "Handbook xem EVA tương đối không độc và không gây kích ứng khi dùng làm màng hoặc lớp lót trong thuốc dùng ngoài da."
  ],
  "page": 268
 },
 "ethylparaben": {
  "la-gi": [
   "Ethylparaben là bột tinh thể trắng, không mùi. Nó thuộc nhóm paraben, cùng họ với methylparaben và propylparaben. Trên nhãn thực phẩm, ethylparaben có mã E214, còn muối natri của nó là E215.",
   "Paraben được dùng rất rộng rãi trong mỹ phẩm, thực phẩm và thuốc; ethylparaben là một trong những chất bảo quản hay gặp nhất trong mỹ phẩm."
  ],
  "vai-tro": [
   "Ethylparaben là chất bảo quản: nó ngăn nấm men, nấm mốc và vi khuẩn phát triển trong thuốc.",
   "Vì sao cần? Siro, kem, thuốc nước có chứa nước và thường được mở ra dùng nhiều lần, rất dễ bị vi sinh vật xâm nhập. Không có chất bảo quản, thuốc có thể bị mốc, hỏng và gây hại khi dùng.",
   "Paraben diệt nấm men và nấm mốc tốt hơn vi khuẩn. Vì vậy ethylparaben thường được phối hợp với methylparaben, propylparaben: kết hợp nhiều paraben giúp hiệu quả mạnh hơn và rộng hơn."
  ],
  "thuoc-nao": [
   "Thuốc uống dạng lỏng, thuốc nhỏ tai, kem và thuốc bôi da; mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Handbook ghi chưa có báo cáo phản ứng có hại toàn thân do paraben, nhưng paraben có liên quan đến phản ứng quá mẫn (dị ứng). WHO đặt tổng mức ăn vào chấp nhận được hằng ngày của methyl-, ethyl- và propylparaben đến 10 mg cho mỗi kg cân nặng.",
   "Ở cá, paraben từng cho thấy tác dụng giống estrogen trong thí nghiệm; Handbook chỉ nêu dữ liệu này trên cá."
  ],
  "luu-y": [
   "Người đã từng dị ứng với paraben (thường phát hiện qua mỹ phẩm, kem bôi) nên đọc kỹ thành phần và báo cho dược sĩ."
  ],
  "page": 270,
  "vnPage": 293
 },
 "fructose": {
  "la-gi": [
   "Fructose là “đường trái cây” (fruit sugar), loại đường có sẵn trong các sản phẩm tự nhiên. Ở dạng nguyên liệu, nó là tinh thể không màu hoặc bột trắng, rất ngọt, không mùi.",
   "Fructose ngọt hơn các đường rượu như mannitol, sorbitol hay dùng trong viên nén."
  ],
  "vai-tro": [
   [
    "Tạo ngọt và tạo hương: vị ngọt của fructose đến nhanh hơn đường kính, nên nó làm nổi mùi trái cây và che được vị khó chịu của vitamin, khoáng chất.",
    "Giữ siro không kết tinh: fructose tan tốt hơn đường kính, nên siro để tủ lạnh ít bị lắng cặn, và nắp chai ít bị “dính chặt” do đường kết tinh quanh miệng chai.",
    "Tạo ngọt cho thuốc có cồn, vì fructose tan trong cồn tốt hơn.",
    "Tá dược độn cho viên nén; fructose dạng bột còn được phủ lên bề mặt viên nhai, viên ngậm để tăng vị ngọt."
   ],
   "Fructose cũng có thể giúp một số hoạt chất khó tan (như digoxin) dễ thấm nước và tan nhanh hơn."
  ],
  "thuoc-nao": [
   "Siro, dung dịch, hỗn dịch uống; viên nén, viên nhai, viên ngậm; thuốc đặt trực tràng; dịch truyền tĩnh mạch."
  ],
  "an-toan": [
   "Fructose được hấp thu chậm hơn glucose nhưng chuyển hoá nhanh hơn, chủ yếu ở gan, và quá trình vào gan không cần insulin.",
   "Ăn quá nhiều (trên 75 g mỗi ngày) mà không kèm các loại đường, tinh bột khác có thể gây kém hấp thu ở người nhạy cảm, dẫn tới đầy hơi, đau bụng, tiêu chảy. Ngoài bệnh không dung nạp fructose di truyền, Handbook ghi chưa có bằng chứng fructose ở mức tiêu thụ thông thường là yếu tố nguy cơ của bệnh nào, trừ sâu răng."
  ],
  "luu-y": [
   "Người mắc bệnh không dung nạp fructose di truyền cần tránh fructose; hãy báo bác sĩ, dược sĩ để chọn thuốc không chứa fructose.",
   "Người tiểu đường: Handbook (2009) ghi fructose không được xem là nguồn đường bột phù hợp cho chế độ ăn tiểu đường, dù có giá trị làm chất tạo ngọt; Hội Tiểu đường Anh khi đó khuyên giới hạn 25 g mỗi ngày."
  ],
  "page": 273,
  "vnPage": 297
 },
 "acid-fumaric": {
  "la-gi": [
   "Acid fumaric là hạt hoặc bột tinh thể trắng, gần như không mùi, hầu như không hút ẩm. Nó là một acid hữu cơ có sẵn trong cơ thể, và có thể được sản xuất từ glucose nhờ nấm mốc.",
   "Trên nhãn thực phẩm, acid fumaric mang mã E297. Nó là phụ gia tạo vị chua trong thực phẩm."
  ],
  "vai-tro": [
   [
    "Tạo vị chua và tạo hương cho thuốc dạng lỏng.",
    "Làm phần “acid” trong viên sủi, dù ít dùng vì acid fumaric rất khó tan trong nước. (Viên sủi cần acid phản ứng với bột kiềm để tạo bọt khí.)",
    "Bắt ion kim loại, giúp các chất chống oxy hoá làm việc hiệu quả hơn.",
    "Tạo môi trường acid quanh hạt thuốc để một số hoạt chất tan tốt hơn."
   ],
   "Ngoài vai trò tá dược, acid fumaric và các dẫn chất của nó còn được dùng làm thuốc điều trị vảy nến."
  ],
  "thuoc-nao": [
   "Viên nang, hỗn dịch, siro uống, viên nhai giải phóng kéo dài; thực phẩm."
  ],
  "an-toan": [
   "Khi dùng trong thuốc uống và thực phẩm, Handbook xem acid fumaric tương đối không độc và không gây kích ứng. WHO cho rằng không cần đặt mức ăn vào hằng ngày vì đây là thành phần bình thường của mô cơ thể.",
   "Khi dùng làm thuốc trị vảy nến (liều điều trị, không phải lượng tá dược), acid fumaric và dẫn chất từng gây suy thận cấp, rối loạn chức năng gan, rối loạn tiêu hoá và đỏ bừng mặt."
  ],
  "page": 276,
  "vnPage": 53
 },
 "gelatin": {
  "la-gi": [
   "Gelatin là protein được chiết từ collagen của động vật: xương và da bò, da và xương lợn, hoặc da cá. Nó có dạng tấm, mảnh, hạt hoặc bột, màu hổ phách nhạt đến hơi vàng, gần như không mùi, không vị.",
   "Gelatin cũng được dùng rộng rãi trong thực phẩm. Trên nhãn thực phẩm, gelatin mang mã E441."
  ],
  "vai-tro": [
   "Gelatin nổi tiếng nhất là làm vỏ viên nang, cả nang cứng (hai nửa lồng vào nhau) và nang mềm (vỏ liền, thường chứa dầu hoặc dịch lỏng; vỏ mềm có thêm chất làm dẻo như glycerin hoặc sorbitol).",
   "Vì sao lại dùng gelatin? Gelatin tan trong nước ấm. Khi vào dạ dày, vỏ nang trương lên rồi tan, nhả thuốc ra nhanh.",
   "Ngoài ra, gelatin còn làm tá dược dính và tá dược bao cho viên nén, làm đặc dung dịch, và dùng trong viên ngậm, viên đặt âm đạo, viên đặt hậu môn. Trong y tế, gelatin còn dùng làm băng vết thương và miếng xốp cầm máu."
  ],
  "thuoc-nao": [
   "Viên nang cứng, viên nang mềm (ví dụ chứa dầu cá, vitamin tan trong dầu), viên ngậm, viên đặt; một số thuốc tiêm."
  ],
  "an-toan": [
   "Trong thuốc uống, Handbook xem gelatin là không độc và không kích ứng. Hiếm khi viên nang gelatin dính vào thành thực quản và gây kích ứng tại chỗ.",
   "Với thuốc tiêm có gelatin, đã có báo cáo phản ứng quá mẫn, kể cả phản ứng dạng phản vệ nặng.",
   "Về lo ngại bệnh bò điên (BSE), Handbook (2009) ghi rằng quy trình sản xuất gelatin dược dụng loại bỏ các mô có nguy cơ và kiểm soát nguồn gốc động vật."
  ],
  "luu-y": [
   "Người ăn chay, hoặc kiêng thịt bò, thịt lợn vì lý do tôn giáo: gelatin có nguồn gốc động vật (bò, lợn hoặc cá). Nếu bạn quan tâm, hãy hỏi dược sĩ hoặc nhà sản xuất về nguồn gốc vỏ nang."
  ],
  "page": 278,
  "vnPage": 301
 },
 "glucose-long": {
  "la-gi": [
   "Glucose lỏng, còn gọi siro glucose hay siro ngô, là một dung dịch sánh, ngọt, không mùi, từ không màu đến màu vàng rơm. Thành phần chủ yếu là glucose (dextrose), dextrin, fructose và maltose.",
   "Nó được làm bằng cách cắt tinh bột thành các mảnh đường nhỏ bằng acid hoặc enzym, nhưng không cắt hết. Glucose lỏng rất quen thuộc trong làm bánh kẹo.",
   "Người ta chia glucose lỏng thành bốn loại theo chỉ số DE (mức dextrose tương đương, từ 20–38 đến trên 73): DE càng cao thì tinh bột bị cắt càng nhỏ."
  ],
  "vai-tro": [
   [
    "Làm nền cho siro và dung dịch uống: tạo vị ngọt và độ sánh.",
    "Làm tá dược dính khi tạo hạt: giúp bột thuốc kết lại thành hạt trước khi dập viên.",
    "Trong dung dịch đường để bao viên: glucose lỏng làm chậm sự kết tinh của đường kính, giúp lớp bao mịn đẹp, không bị sần."
   ]
  ],
  "thuoc-nao": [
   "Siro, dung dịch uống, viên nén bao đường; một số nhũ tương và gel bôi; bánh kẹo."
  ],
  "an-toan": [
   "Handbook xem glucose lỏng là không độc và không gây kích ứng khi dùng trong thuốc uống và bánh kẹo."
  ],
  "page": 282,
  "vnPage": 304
 },
 "glycerin": {
  "la-gi": [
   "Glycerin (còn gọi glycerol) là chất lỏng trong, không màu, không mùi, sánh, vị ngọt (khoảng 0,6 lần đường kính) và hút ẩm. Glycerin có tự nhiên trong dầu mỡ động vật và thực vật mà ta vẫn ăn hằng ngày.",
   "Trên nhãn thực phẩm, glycerin mang mã E422. Nó rất quen thuộc trong mỹ phẩm."
  ],
  "vai-tro": [
   "Glycerin là tá dược “đa năng”, có mặt ở hầu hết dạng thuốc:",
   [
    "Giữ ẩm và làm mềm da trong kem, thuốc bôi: glycerin hút và giữ nước, giúp da không khô.",
    "Dung môi, đồng dung môi: hoà tan hoạt chất trong thuốc uống, kem, thuốc tiêm.",
    "Tạo ngọt, làm sánh và góp phần bảo quản trong thuốc nước uống.",
    "Chất hoá dẻo: giúp vỏ nang mềm và viên đặt bằng gelatin dẻo, không giòn vỡ; cũng dùng trong màng bao viên.",
    "Điều chỉnh độ đẳng trương trong thuốc nhỏ mắt và thuốc tiêm, để thuốc không gây xót."
   ]
  ],
  "thuoc-nao": [
   "Siro, thuốc nước uống, viên nang mềm, viên đặt, kem và gel bôi da, thuốc nhỏ tai, thuốc nhỏ mắt, thuốc tiêm, miếng dán, kem đánh răng."
  ],
  "an-toan": [
   "Khi dùng làm tá dược hoặc phụ gia thực phẩm, Handbook ghi glycerin thường không gây tác dụng có hại và được xem là không độc, không kích ứng. Cơ thể hấp thu và chuyển hoá glycerin như một chất dinh dưỡng.",
   "Ở liều lớn hơn nhiều, tác dụng phụ chủ yếu là do glycerin kéo nước: uống vào có tác dụng làm dịu và nhuận tràng nhẹ; liều lớn có thể gây nhức đầu, khát nước, buồn nôn và tăng đường huyết. Truyền tĩnh mạch liều rất lớn quá nhanh (dùng để giảm áp lực sọ não) có thể gây tan máu và suy thận; truyền chậm hơn thì không thấy hại."
  ],
  "luu-y": [
   "Glycerin bị sẫm màu khi gặp sắt hoặc ánh sáng, và khi đun nóng mạnh sẽ phân huỷ tạo ra acrolein độc; nên giữ trong bình kín, nơi khô mát."
  ],
  "hoi-nhanh": [
   "Glycerin trong thuốc có làm tăng đường huyết không? Ở lượng tá dược thì Handbook ghi glycerin thường không gây tác dụng có hại; tăng đường huyết được mô tả khi dùng liều lớn."
  ],
  "page": 283,
  "vnPage": 306
 },
 "glyceryl-behenat": {
  "la-gi": [
   "Glyceryl behenat là chất béo rắn, dạng bột mịn trắng ngà, khối sáp hoặc vảy trơn tay, mùi nhẹ. Nó là ester của glycerin với acid behenic (một acid béo mạch dài). Tên thương mại hay gặp là Compritol 888 ATO.",
   "Glyceryl behenat thuộc nhóm phụ gia thực phẩm E471, và có trong mỹ phẩm như một chất dưỡng da."
  ],
  "vai-tro": [
   [
    "Tá dược trơn cho viên nén, viên nang: giúp bột không dính vào máy dập và viên trượt ra khỏi khuôn dễ dàng. Ưu điểm là nó không làm đổi độ cứng của viên và không bị ảnh hưởng bởi thông số trộn hay sản xuất.",
    "Tạo khung (cốt) mỡ cho viên giải phóng kéo dài: hoạt chất bị “nhốt” trong khung sáp và thoát ra từ từ.",
    "Bao nóng chảy: phun lên hạt thuốc để tạo lớp bao, kể cả để che vị đắng.",
    "Làm đặc pha dầu trong nhũ tương và các chế phẩm bôi."
   ],
   "Vì sao viên nén cần chất trơn? Bột thuốc khi bị nén mạnh dễ dính vào chày và khuôn dập, làm viên sứt mẻ, bề mặt sần và máy chạy chậm. Chất trơn giống lớp dầu chống dính trên chảo."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, viên giải phóng kéo dài, viên rã trong miệng, hỗn dịch uống; mỹ phẩm và chế phẩm bôi."
  ],
  "an-toan": [
   "Handbook xem glyceryl behenat tương đối không độc và không gây kích ứng. Hội đồng chuyên gia đánh giá thành phần mỹ phẩm của Mỹ kết luận nó an toàn trong mỹ phẩm ở cách dùng và nồng độ hiện hành (thời điểm Handbook 2009)."
  ],
  "page": 286
 },
 "glyceryl-monooleat": {
  "la-gi": [
   "Glyceryl monooleat (còn gọi monoolein) là chất lỏng sánh màu hổ phách, có thể đông lại một phần ở nhiệt độ phòng, mùi đặc trưng. Nó là hỗn hợp chủ yếu gồm glycerin gắn với acid oleic (acid béo chính của dầu ô liu), lấy từ dầu thực vật hoặc mỡ động vật."
  ],
  "vai-tro": [
   [
    "Làm mềm da và làm chất nhũ hoá cho kem nước-trong-dầu; loại tự nhũ hoá (có thêm chất diện hoạt) dùng cho nhũ tương dầu-trong-nước.",
    "Kéo dài giải phóng: khi gặp nhiều nước, glyceryl monooleat tạo thành một dạng gel có cấu trúc rất trật tự, giữ thuốc tan trong nước và nhả ra từ từ.",
    "Bám dính niêm mạc: làm nền cho thuốc cần bám lâu ở niêm mạc (như trong miệng).",
    "Tăng thấm thuốc qua da và niêm mạc má."
   ],
   "Vì sao kem cần chất nhũ hoá? Dầu và nước tự nhiên không hoà vào nhau. Chất nhũ hoá đứng ở ranh giới hai pha, giữ cho những giọt nhỏ phân tán đều, nhờ vậy kem mịn và không tách lớp."
  ],
  "thuoc-nao": [
   "Kem bôi, miếng dán giải phóng có kiểm soát, viên nang, viên nén và bột uống."
  ],
  "an-toan": [
   "Handbook xem glyceryl monooleat tương đối không độc và không gây kích ứng khi dùng trong thuốc uống và thuốc bôi."
  ],
  "luu-y": [
   "Loại tự nhũ hoá không dùng chung với chất diện hoạt cation. Nguyên liệu nên giữ trong bình kín, tránh ánh sáng, nơi khô mát."
  ],
  "page": 288,
  "vnPage": 310
 },
 "glyceryl-monostearat": {
  "la-gi": [
   "Glyceryl monostearat (viết tắt GMS) là chất béo rắn dạng sáp, gồm glycerin gắn với acid stearic, một acid béo rất phổ biến trong mỡ và dầu thực vật. Nó được dùng rộng rãi trong thực phẩm, mỹ phẩm và thuốc."
  ],
  "vai-tro": [
   [
    "Chất làm mềm và ổn định trong kem: nó đóng vai trò “dung môi chung” cho cả thành phần ưa nước lẫn ưa dầu, giúp kem không tách lớp. Tự nó là chất nhũ hoá yếu, nhưng là chất làm mềm da tốt.",
    "Tá dược trơn khi dập viên nén.",
    "Tạo khung sáp cho viên, vi hạt và viên đặt giải phóng kéo dài.",
    "Che vị: Handbook nêu ví dụ GMS được dùng để che vị đắng của clarithromycin trong thuốc cho trẻ em."
   ]
  ],
  "thuoc-nao": [
   "Kem, thuốc mỡ bôi da; viên nén, vi hạt giải phóng kéo dài; viên đặt; thực phẩm và mỹ phẩm."
  ],
  "an-toan": [
   "Handbook xem glyceryl monostearat là không độc và không gây kích ứng khi dùng trong mỹ phẩm, thực phẩm, thuốc uống và thuốc bôi."
  ],
  "luu-y": [
   "Để lâu ở nơi ẩm, glyceryl monostearat bị biến đổi dần; nên giữ trong thùng kín, nơi khô mát, tránh ánh sáng."
  ],
  "page": 290,
  "vnPage": 312
 },
 "glyceryl-palmitostearat": {
  "la-gi": [
   "Glyceryl palmitostearat là bột mịn trắng, mùi nhẹ, được làm bằng cách gắn hai acid béo phổ biến là acid palmitic và acid stearic vào glycerin."
  ],
  "vai-tro": [
   [
    "Tá dược trơn cho viên nén: giúp viên không dính khuôn dập. Handbook lưu ý trộn càng lâu thì viên càng mềm và rã càng chậm, nên thời gian trộn phải được kiểm soát.",
    "Tạo khung mỡ cho viên nén, viên nang giải phóng kéo dài: càng nhiều glyceryl palmitostearat thì thuốc giải phóng càng chậm.",
    "Làm vi cầu, hạt và gel phân huỷ sinh học chứa thuốc.",
    "Che vị khó chịu của hoạt chất."
   ]
  ],
  "thuoc-nao": [
   "Viên nén, viên nang (đặc biệt loại giải phóng kéo dài), hỗn dịch uống."
  ],
  "an-toan": [
   "Handbook xem glyceryl palmitostearat về cơ bản là không độc và không gây kích ứng khi dùng trong thuốc uống."
  ],
  "luu-y": [
   "Không để ở trên 35 độ C; nếu cất trên một tháng thì giữ trong thùng kín, tránh ánh sáng và hơi ẩm, ở 5–15 độ C. Chất này tương kỵ với cetoprofen và naproxen."
  ],
  "page": 293,
  "vnPage": 316
 },
 "glycin": {
  "la-gi": [
   "Glycin là acid amin đơn giản nhất, một trong những “viên gạch” tạo nên protein trong cơ thể. Nó là bột tinh thể trắng, không mùi, vị ngọt. Trên nhãn thực phẩm, glycin mang mã E640."
  ],
  "vai-tro": [
   [
    "Tá dược cho thuốc đông khô: nhiều thuốc tiêm dạng protein (như vắc xin, enzym) được sấy đông khô thành bột để bảo quản lâu, khi dùng mới pha nước. Glycin giúp tạo thành một “bánh” bột xốp, chắc, đẹp, dễ hoà tan lại.",
    "Chất đệm: giữ pH ổn định; trong quá trình đông khô, glycin giúp hạn chế pH bị tụt, điều có thể làm hỏng protein.",
    "Giúp viên rã nhanh nhờ khả năng làm ướt tốt."
   ],
   "Glycin còn được dùng kèm thuốc kháng acid, và trong một số chế phẩm aspirin để giảm kích ứng dạ dày. Dung dịch glycin vô khuẩn dùng để rửa trong phẫu thuật tiết niệu."
  ],
  "thuoc-nao": [
   "Thuốc tiêm dạng bột đông khô, vắc xin, viên rã trong miệng, bột pha dung dịch uống, bột hít; dung dịch rửa niệu đạo – bàng quang."
  ],
  "an-toan": [
   "Glycin được dùng làm chất tạo ngọt, chất đệm và thực phẩm bổ sung. Handbook ghi glycin tinh khiết độc vừa phải khi tiêm tĩnh mạch và độc nhẹ khi nuốt.",
   "Khi dung dịch rửa glycin bị hấp thu vào máu (trong phẫu thuật), có thể gây rối loạn cân bằng nước và điện giải, cùng các rối loạn tim mạch và phổi. Đây là nguy cơ trong bệnh viện, không liên quan tới lượng nhỏ glycin trong thuốc uống."
  ],
  "page": 295
 },
 "glycofurol": {
  "la-gi": [
   "Glycofurol là chất lỏng trong, không màu, gần như không mùi, vị đắng và tạo cảm giác ấm trên lưỡi. Nó được tổng hợp từ rượu tetrahydrofurfurylic và ethylen oxyd. Loại dùng trong dược là Glycofurol 75, đã qua tinh chế đặc biệt."
  ],
  "vai-tro": [
   "Glycofurol chủ yếu làm dung môi trong thuốc tiêm tĩnh mạch và tiêm bắp, giúp hoà tan những hoạt chất khó tan trong nước.",
   "Nó cũng đã được thử (chủ yếu trên động vật) làm dung môi và chất tăng thấm trong thuốc bôi và thuốc xịt mũi, và đã được dùng trong một chế phẩm đặt trực tràng."
  ],
  "thuoc-nao": [
   "Một số thuốc tiêm; theo Handbook (2009), có trong thuốc tiêm lưu hành ở châu Âu."
  ],
  "an-toan": [
   "Ở lượng dùng làm tá dược, Handbook xem glycofurol tương đối không độc và không gây kích ứng; mức dung nạp tương tự propylen glycol. Dùng nguyên chất, không pha loãng thì có thể gây kích ứng.",
   "Glycofurol có thể ảnh hưởng tới chức năng gan, và có khả năng thấp tương tác với các chất độc cho gan hoặc các thuốc được gan chuyển hoá nhiều."
  ],
  "luu-y": [
   "Glycofurol bền khi cất trong bình kín nạp đầy khí nitơ, tránh ánh sáng, nơi khô mát; nó tương kỵ với chất oxy hoá."
  ],
  "page": 297,
  "vnPage": 318
 },
 "nhua-guar-gom-guar": {
  "la-gi": [
   "Nhựa guar (còn gọi gôm guar) là một loại chất xơ hoà tan (polysaccharid gồm đường galactose và mannose) lấy từ hạt cây đậu guar. Khi gặp nước, nó trương lên và tạo dung dịch rất sánh.",
   "Trên nhãn thực phẩm, nhựa guar mang mã E412; nó có mặt trong kem, nước sốt và nhiều thực phẩm chế biến, cũng như trong mỹ phẩm."
  ],
  "vai-tro": [
   [
    "Làm đặc và giữ cho hỗn dịch không lắng: các hạt thuốc lơ lửng đều trong chai, mỗi muỗng có cùng lượng thuốc.",
    "Ổn định nhũ tương, làm đặc kem, lotion.",
    "Tá dược dính và tá dược rã trong viên nén: vừa giúp bột kết thành viên, vừa giúp viên trương nở và vỡ ra khi gặp nước.",
    "Tạo khung giải phóng kéo dài, và đã được nghiên cứu để đưa thuốc tới đại tràng."
   ],
   "Về mặt điều trị, nhựa guar từng được dùng trong chế độ ăn của người tiểu đường."
  ],
  "thuoc-nao": [
   "Hỗn dịch, siro uống, viên nén, viên đặt âm đạo, kem và thuốc bôi."
  ],
  "an-toan": [
   "Handbook xem nhựa guar nói chung không độc và không gây kích ứng. Ăn quá nhiều có thể gây rối loạn tiêu hoá: đầy hơi, tiêu chảy, buồn nôn.",
   "Nhựa guar từng được bán dưới dạng viên giảm cân, vì nó trương lên trong dạ dày gây cảm giác no. Nhưng viên có thể trương nở quá sớm, gây tắc hoặc tổn thương thực quản. Vì vậy, viên giảm cân chứa nhựa guar đã bị cấm ở Anh."
  ],
  "luu-y": [
   "Người đang dùng hoặc định dùng sản phẩm giảm cân dạng viên chứa nhựa guar: Handbook ghi viên có thể trương nở sớm và gây tắc thực quản; hãy hỏi dược sĩ trước."
  ],
  "page": 298,
  "vnPage": 484
 },
 "hectorit": {
  "la-gi": [
   "Hectorit là một loại khoáng sét tự nhiên, thành phần chính của đất sét bentonit. Nó là bột mịn màu trắng đến kem, không mùi, gồm các tinh thể cực nhỏ. Hectorit được khai thác từ mỏ rồi tinh chế, hoặc được sản xuất tổng hợp (ví dụ Laponite).",
   "Hectorit trương nở khi gặp nước, giống nhiều loại đất sét khác."
  ],
  "vai-tro": [
   [
    "Làm đặc và giữ cho hỗn dịch không lắng.",
    "Ổn định nhũ tương dầu-trong-nước, giúp nhũ tương không tách lớp.",
    "Hấp phụ: giữ lại các chất khác trên bề mặt.",
    "Tạo tính xúc biến: hỗn dịch đặc lại khi để yên nhưng loãng ra khi lắc, giống tương cà trong chai."
   ]
  ],
  "thuoc-nao": [
   "Hỗn dịch, nhũ tương dầu trong nước và các hệ phân tán dùng trong dược phẩm; mỹ phẩm."
  ],
  "an-toan": [
   "Hectorit là khoáng sét tự nhiên, không được xem là độc cấp tính. Tuy nhiên, nó có thể chứa một lượng nhỏ silica tinh thể (thạch anh). Bụi hectorit có thể kích ứng đường hô hấp và mắt, tiếp xúc có thể làm khô da; hít bụi silica tinh thể lâu dài có thể hại hệ hô hấp. Đây chủ yếu là lưu ý cho người làm việc với nguyên liệu dạng bột."
  ],
  "page": 301
 },
 "heptafluoropropan-hfc": {
  "la-gi": [
   "Heptafluoropropan (còn gọi HFA 227, HFC 227) là một khí hoá lỏng: nằm trong bình chịu áp thì nó là chất lỏng, thoát ra ngoài thì thành khí. Nó gần như không màu, không mùi, không ăn mòn, không kích ứng và không cháy. Khí này còn được dùng làm chất chữa cháy.",
   "Phân tử chỉ gồm carbon, flo và hydro, không có clo, nên không phá tầng ozon như khí CFC đời cũ."
  ],
  "vai-tro": [
   "Heptafluoropropan là chất đẩy trong bình xịt hít định liều (thuốc hít đưa vào phổi), và phải giữ trong bình kim loại, nơi khô mát.",
   "Vì sao cần chất đẩy? Bạn hãy hình dung bình xịt như một bình xịt nước hoa: khi nhấn, chất đẩy hoá hơi đột ngột, đẩy một liều thuốc chính xác ra thành màn sương hạt nhỏ để hít sâu vào phổi. Nó được dùng thay khí CFC, loại đã bị loại bỏ vì hại tầng ozon."
  ],
  "thuoc-nao": [
   "Bình xịt hít định liều; theo Handbook (2009), một số bình loại này chứa hoạt chất là steroid."
  ],
  "an-toan": [
   "Khi dùng đúng hướng dẫn, Handbook xem heptafluoropropan là không độc và không kích ứng, không gây hại cấp hay mạn tính.",
   "Hít hơi đậm đặc thì có hại, giống mọi chất đẩy khác. Cố ý hít để “phê” có thể gây tử vong."
  ],
  "luu-y": [
   "Cố ý hít khí từ bình xịt để “phê” rất nguy hiểm, có thể gây tử vong."
  ],
  "page": 303,
  "vnPage": 320
 },
 "hexetidin": {
  "la-gi": [
   "Hexetidin là chất lỏng sánh như dầu, không màu hoặc hơi vàng, mùi amin đặc trưng. Nó là chất kháng khuẩn không phải kháng sinh, tác dụng trên cả vi khuẩn lẫn nấm như Candida albicans."
  ],
  "vai-tro": [
   "Hexetidin có hai vai trò:",
   [
    "Làm hoạt chất trong nước súc miệng (thường 0,1%): để phòng và điều trị nhiễm khuẩn nhẹ tại chỗ trong miệng, viêm lợi và loét miệng. Nhiều nghiên cứu cho thấy nó giúp giảm mảng bám răng.",
    "Làm chất bảo quản trong mỹ phẩm và thuốc không tiêm, để ngăn vi sinh vật phát triển."
   ]
  ],
  "thuoc-nao": [
   "Nước súc miệng; mỹ phẩm."
  ],
  "an-toan": [
   "Ở nồng độ đến 0,1%, Handbook xem hexetidin tương đối không độc và không kích ứng. Thỉnh thoảng có báo cáo viêm da tiếp xúc dị ứng, và thay đổi cảm nhận mùi, vị.",
   "Dung dịch đậm đặc (5–10% trong dầu) gây kích ứng mạnh trên da. Hexetidin độc khi tiêm tĩnh mạch, nên chỉ dùng tại chỗ."
  ],
  "hoi-nhanh": [
   "Súc miệng xong thấy vị giác lạ đi có sao không? Handbook ghi đôi khi hexetidin làm thay đổi cảm nhận mùi, vị. Nếu khó chịu kéo dài hoặc nổi mẩn, hãy ngưng dùng và hỏi dược sĩ."
  ],
  "page": 304
 },
 "hydrocarbon-hc": {
  "la-gi": [
   "Propan, butan và isobutan là các hydrocarbon (hợp chất chỉ gồm carbon và hydro). Chúng được lấy từ dầu mỏ và khí thiên nhiên bằng chưng cất phân đoạn dưới áp suất, rồi tinh chế kỹ.",
   "Trong bình xịt, chúng là chất lỏng không màu, không mùi (đôi khi hơi có mùi ete); thoát ra ngoài thì thành khí. Trên nhãn thực phẩm, butan là E943a, isobutan E943b, propan E944."
  ],
  "vai-tro": [
   "Các khí này là chất đẩy cho bình xịt, dùng riêng hoặc pha trộn với nhau. Khi nhấn van, chất đẩy hoá hơi và đẩy thuốc ra thành tia xịt hoặc bọt.",
   "Thuốc dạng bọt thường chỉ cần vài phần trăm chất đẩy; thuốc xịt dạng phun sương cần nhiều hơn hẳn. Chỉ loại hydrocarbon tinh khiết cao mới được dùng trong thuốc, vì tạp chất có thể gây mùi và làm hỏng các thành phần khác.",
   "Ưu điểm: rẻ, không độc, không hại tầng ozon và không gây hiệu ứng nhà kính. Nhược điểm lớn là rất dễ cháy."
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc xịt và bọt dùng ngoài da; ngoài ra là mỹ phẩm và thực phẩm dạng xịt."
  ],
  "an-toan": [
   "Handbook xem hydrocarbon là không độc khi dùng làm chất đẩy. Tuy vậy, cố ý hít bình xịt chứa các khí này có thể gây tử vong, vì chúng chiếm chỗ oxy trong phổi.",
   "Khí hoá lỏng chạm trực tiếp vào da có thể gây bỏng lạnh nặng."
  ],
  "luu-y": [
   "Bình xịt chứa hydrocarbon rất dễ cháy: không xịt gần lửa, không để bình nơi nóng.",
   "Cố ý hít khí từ bình xịt có thể gây tử vong."
  ],
  "page": 306,
  "vnPage": 322
 },
 "acid-hydrocloric": {
  "la-gi": [
   "Acid hydrocloric (acid clohydric, HCl) là dung dịch khí hydro clorid trong nước: trong suốt, không màu, bốc khói và có mùi hắc. Dạng đậm đặc dùng trong dược chứa khoảng 35–39% HCl.",
   "Trên nhãn thực phẩm, acid hydrocloric mang mã E507."
  ],
  "vai-tro": [
   "Acid hydrocloric là chất acid hoá: thêm một lượng rất nhỏ để đưa độ pH của thuốc về đúng mức cần thiết.",
   "Vì sao pH quan trọng? Nhiều hoạt chất chỉ tan tốt hoặc chỉ bền ở một khoảng pH nhất định. Trong thực tế bào chế, người ta thường dùng acid hydrocloric loãng thay cho dạng đậm đặc.",
   "Acid hydrocloric loãng còn có công dụng điều trị, như truyền tĩnh mạch để xử trí nhiễm kiềm chuyển hoá, hoặc uống khi dạ dày thiếu acid."
  ],
  "thuoc-nao": [
   "Rất nhiều dạng: thuốc tiêm (tiêm bắp, tĩnh mạch, dưới da, ngoài màng cứng), dung dịch dùng trong nha khoa, thuốc hít, chế phẩm dùng cho mắt, mũi, tai và trực tràng, dung dịch uống, thuốc bôi; và thực phẩm."
  ],
  "an-toan": [
   "Ở dạng pha loãng, nồng độ thấp như trong thuốc, acid hydrocloric thường không gây tác dụng có hại. Dung dịch đậm đặc thì ăn mòn, có thể gây tổn thương nặng khi dính vào mắt, da hoặc khi nuốt phải. Mối nguy này thuộc về người làm việc với hoá chất, không phải người dùng thuốc thành phẩm."
  ],
  "hoi-nhanh": [
   "Thuốc có acid hydrocloric có làm “cháy” dạ dày không? Không. Lượng dùng trong thuốc chỉ để chỉnh pH và đã được pha loãng; Handbook ghi ở nồng độ thấp nó thường không gây tác dụng có hại."
  ],
  "page": 308,
  "vnPage": 56
 },
 "silic-dioxyd-keo-ky-nuoc": {
  "la-gi": [
   "Đây là silic dioxyd (silica) dạng hạt siêu mịn, cỡ nano, nhưng bề mặt hạt đã được xử lý bằng hoá chất để “sợ nước” (kỵ nước). Nhờ vậy nó không thấm nước: rắc lên nước thì bột nổi chứ không ướt. Nó là một loại bột trắng, rất nhẹ, không có cấu trúc tinh thể (vô định hình).",
   "Một tên thương mại hay gặp là Aerosil R972; chữ R viết tắt của “repellent”, nghĩa là đẩy nước. Nó là “anh em” của silic dioxyd keo thông thường (loại ưa nước), chỉ khác lớp bề mặt."
  ],
  "vai-tro": [
   "Hạt cực nhỏ nên tổng diện tích bề mặt rất lớn. Khi trộn một lượng nhỏ vào bột thuốc, các hạt này bám lên bề mặt hạt bột khác và làm bột trơn, chảy đều hơn. Điều này quan trọng vì máy dập viên và máy đóng nang phải rót bột vào khuôn thật đều, mỗi viên mới có lượng thuốc như nhau.",
   "Vì hút ẩm ít hơn loại ưa nước, loại kỵ nước có lợi khi hoạt chất dễ hỏng do ẩm.",
   "Ngoài ra nó còn được dùng để làm đặc và giữ ổn định nhũ tương (nhất là pha dầu), làm chất treo trong gel và thuốc bán rắn, và có thể tạo gel trong suốt khi phối với thành phần có chiết suất tương tự."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009), nó có trong thuốc không tiêm được cấp phép ở Anh, gồm viên nén uống và viên đặt hậu môn. Nói chung, nó gặp ở bột dập viên, bột đóng nang, gel và thuốc bán rắn."
  ],
  "an-toan": [
   "Handbook cho biết độ an toàn của loại kỵ nước giống loại silica keo ưa nước, vì lớp bề mặt được xử lý không làm thay đổi đáng kể tính độc.",
   "Rủi ro chính là bụi trong nhà máy: hít bụi có thể kích ứng đường hô hấp, nhưng không gây xơ phổi (bệnh bụi phổi silic) như silica dạng tinh thể. Người cầm viên thuốc không gặp vấn đề này.",
   "Theo Handbook (2009), loại kỵ nước chưa được xem xét để dùng làm phụ gia thực phẩm cho người, chỉ được phép trong vật liệu tiếp xúc thực phẩm."
  ],
  "page": 309
 },
 "hydroxyethyl-cellulose": {
  "la-gi": [
   "Đây là cellulose (chất xơ của thực vật) đã được biến đổi hoá học bằng cách gắn thêm nhóm hydroxyethyl, để tan được trong nước. Nó là bột trắng hoặc ngà, không mùi, không vị, dễ hút ẩm.",
   "Khi hoà vào nước nóng hay lạnh, HEC tạo dung dịch trong, mịn, sánh lại. HEC cũng được dùng nhiều trong mỹ phẩm."
  ],
  "vai-tro": [
   "Việc chính của HEC là làm đặc. Thuốc dùng cho mắt hay thuốc bôi da cần một độ sánh vừa phải để không chảy tuột ngay khỏi mắt hoặc da, nhờ vậy thuốc lưu lại lâu hơn ở chỗ cần tác dụng.",
   "Ngoài ra HEC còn được dùng làm tá dược dính trong viên nén (giúp bột kết lại thành viên chắc) và làm màng bao viên.",
   "Vì dung dịch HEC có thể bị vi khuẩn, nấm mốc “ăn” mất độ sánh, nhà sản xuất phải thêm chất bảo quản khi cần để lâu. Dung dịch HEC chịu được hấp tiệt trùng."
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc dùng cho mắt và thuốc dùng ngoài. Theo Handbook (2009), nó còn có trong siro và viên nén uống, chế phẩm dùng cho tai."
  ],
  "an-toan": [
   "Handbook xếp HEC vào loại về cơ bản không độc và không gây kích ứng. Thử trên chuột cho thấy HEC không được hấp thu qua đường tiêu hoá và không gây độc khi uống.",
   "Một chi tiết đáng chú ý: dù có trong thuốc uống, HEC chưa được phép cho trực tiếp vào thực phẩm ở châu Âu và Mỹ (theo Handbook, 2009). Lý do là quá trình sản xuất để lại dư lượng ethylen glycol. Handbook cũng không khuyên dùng HEC trong thuốc tiêm.",
   "Loại HEC được xử lý bằng glyoxal (để dễ hoà tan) không nên dùng trong thuốc uống hay thuốc bôi lên niêm mạc."
  ],
  "page": 311,
  "vnPage": 327
 },
 "hydroxyethylmethyl-cellulose-hemc": {
  "la-gi": [
   "Đây là cellulose (chất xơ thực vật) được gắn thêm cả nhóm methyl lẫn nhóm hydroxyethyl. Nó là bột hoặc hạt màu trắng đến ngà, hút ẩm.",
   "HEMC giống methylcellulose, nhưng nhờ nhóm hydroxyethyl nên tan trong nước dễ hơn và dung dịch chịu được muối tốt hơn. Nó tan trong nước lạnh, không tan trong nước nóng."
  ],
  "vai-tro": [
   "HEMC làm đặc chất lỏng, giữ cho hỗn dịch (thuốc nước có bột lơ lửng) không bị lắng nhanh, và làm tá dược dính giúp bột kết thành viên. Nó cũng có thể dùng để bao viên."
  ],
  "thuoc-nao": [
   "Viên nén uống, hỗn dịch uống và gel bôi ngoài da. Theo Handbook (2009), nó có trong thuốc không tiêm được cấp phép ở châu Âu."
  ],
  "an-toan": [
   "Handbook xem HEMC về cơ bản là không độc, không gây kích ứng. Theo Handbook (2009), nó có trong danh sách GRAS của Mỹ (nhóm chất “được công nhận chung là an toàn”)."
  ],
  "page": 314
 },
 "hydroxypropyl-betadex-hp-cyclodextrin": {
  "la-gi": [
   "Betadex (beta-cyclodextrin) là một phân tử đường có dạng vòng khép kín, giữa vòng có một khoang rỗng. Hydroxypropyl betadex là betadex được gắn thêm nhóm hydroxypropyl. Nó là bột trắng, tan rất tốt trong nước, và đó chính là ưu điểm so với betadex gốc."
  ],
  "vai-tro": [
   "Nhiều hoạt chất “kỵ nước”, rất khó tan, mà thuốc không tan thì cơ thể khó hấp thu. Hydroxypropyl betadex giải quyết bằng cách ôm phân tử hoạt chất vào khoang giữa vòng, tạo một “phức hợp”. Bạn có thể hình dung nó như chiếc phao: bên ngoài thân nước nên cả phức hợp hoà được vào nước, kéo theo hoạt chất.",
   "Nó còn giúp hoạt chất bền hơn trong lúc sản xuất và bảo quản, và đã được nghiên cứu như chất giúp thuốc thấm qua niêm mạc hoặc da tốt hơn."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009), nó được dùng hoặc nghiên cứu trong thuốc nước uống, viên uống, thuốc tiêm, thuốc xịt hít và bột hít, thuốc dùng ngoài. Ở Anh có thuốc tiêm (tiêm bắp hoặc tĩnh mạch) chứa chất này."
  ],
  "an-toan": [
   "Các tổng quan độc tính cho thấy nhìn chung chất này có độc tính thấp.",
   "Có một giả thuyết cần biết: vì làm tăng độ tan và mức hấp thu, nó có thể làm tăng tác hại của một số chất độc (ví dụ chất gây ung thư) nếu đi cùng. Đây mới là ý kiến được nêu ra, không phải tác hại đã thấy ở thuốc."
  ],
  "page": 315
 },
 "hydroxypropyl-cellulose": {
  "la-gi": [
   "Đây là cellulose (chất xơ thực vật) được gắn thêm nhóm hydroxypropyl. Nó là bột trắng đến hơi vàng, không mùi, không vị, hút ẩm từ không khí. Trên nhãn thực phẩm, bạn có thể gặp nó với mã E463. HPC cũng được dùng nhiều trong mỹ phẩm."
  ],
  "vai-tro": [
   "HPC làm được nhiều việc, tuỳ lượng dùng:",
   [
    "Tá dược dính (khoảng 2–6%): giúp các hạt bột dính lại thành viên chắc, không vỡ vụn.",
    "Bao phim: tạo lớp áo mỏng quanh viên thuốc.",
    "Kéo dài giải phóng (khoảng 15–35%): khi gặp nước, HPC trương lên thành lớp gel quanh viên, thuốc phải thấm dần qua lớp gel đó nên được nhả ra từ từ trong nhiều giờ.",
    "Làm đặc trong thuốc dùng ngoài, và giúp ổn định, nhũ hoá hỗn hợp dầu nước."
   ]
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, viên giải phóng kéo dài. Ngoài da và mắt: miếng dán qua da và thuốc dùng cho mắt, kể cả dạng miếng đặt vào mắt."
  ],
  "an-toan": [
   "Handbook xem HPC về cơ bản là không độc, không kích ứng. Ở chuột, HPC không được hấp thu qua đường tiêu hoá mà ra hết theo phân. Nó không gây kích ứng hay dị ứng da trong thử nghiệm. WHO đặt mức ăn vào chấp nhận được hằng ngày (ADI) tới 1.500 mg cho mỗi kg cân nặng.",
   "Phản ứng có hại rất hiếm. Ăn uống quá nhiều có thể gây nhuận tràng (đi ngoài lỏng)."
  ],
  "luu-y": [
   "Người dùng miếng đặt mắt chứa HPC: hiếm khi có cảm giác khó chịu, kích ứng, kể cả dị ứng và sưng mí mắt.",
   "Đã có báo cáo một bệnh nhân bị viêm da tiếp xúc do HPC trong miếng dán estradiol. Nếu da dưới miếng dán đỏ, ngứa kéo dài, hãy báo bác sĩ."
  ],
  "page": 317,
  "vnPage": 330
 },
 "hydroxypropyl-cellulose-thay-the-bac-thap-l-hpc": {
  "la-gi": [
   "Đây là họ hàng của hydroxypropyl cellulose (HPC), nhưng chỉ một phần nhỏ cellulose được gắn nhóm hydroxypropyl (“thế thấp”). Khác biệt này làm nó không tan mà chỉ trương nở trong nước. Nó là bột hoặc hạt trắng đến trắng ngà, gần như không mùi, không vị."
  ],
  "vai-tro": [
   "Việc chính của L-HPC là làm viên thuốc rã ra. Viên nén được nén rất chặt; nếu không có gì “phá” nó ra, viên có thể đi qua ruột mà thuốc chưa kịp hoà tan. L-HPC hút nước, trương lên và đẩy các hạt bột tách khỏi nhau, giống miếng bọt biển khô gặp nước thì phồng to.",
   "Nó cũng làm tá dược dính trong quá trình tạo hạt, giúp viên không bị tách lớp khi dập. Nó đã được dùng làm viên rã nhanh và làm vi hạt (pellet). Lượng dùng thường khoảng 5–50% khối lượng. Nếu viên có chất kiềm, để lâu viên có thể rã chậm hơn."
  ],
  "thuoc-nao": [
   "Thuốc uống dạng rắn: viên nén, viên nang, vi hạt."
  ],
  "an-toan": [
   "Handbook xem L-HPC là không độc, không kích ứng. Chuột được cho ăn lượng lớn mỗi ngày trong 6 tháng không thấy tác hại, và không thấy gây dị tật thai ở chuột và thỏ."
  ],
  "page": 322,
  "vnPage": 336
 },
 "tinh-bot-hydroxypropyl": {
  "la-gi": [
   "Đây là tinh bột biến tính: tinh bột tự nhiên (theo tiêu chuẩn Nhật là tinh bột ngô) được xử lý bằng propylen oxyd để gắn thêm nhóm hydroxypropyl. Nó là bột trắng đến trắng ngà, chảy tự do.",
   "Bạn có thể gặp nó trên nhãn thực phẩm với mã E1440. Nó được dùng rộng rãi trong thực phẩm và mỹ phẩm."
  ],
  "vai-tro": [
   "Trong thuốc, nó được dùng phối với carrageenan để làm vỏ nang mềm. Dạng tiền gelatin hoá rã tốt, nên dùng được làm tá dược rã và tá dược dính khi tạo hạt ướt. Nó cũng đã được thử nghiệm làm khung cho viên giải phóng có kiểm soát.",
   "Nó bền ở độ ẩm cao và trong nhũ tương có pH từ 3 đến 9, nên giữ ổn định tốt."
  ],
  "thuoc-nao": [
   "Viên nang mềm và thuốc uống; ngoài ra có trong một số sản phẩm sát khuẩn."
  ],
  "an-toan": [
   "WHO đặt mức ăn vào hằng ngày chấp nhận được là “không giới hạn”, vì chất này được dung nạp tốt khi ăn uống. Theo Handbook (2009), nó có trong danh sách GRAS của Mỹ và được phép làm phụ gia thực phẩm ở châu Âu."
  ],
  "page": 325
 },
 "hypromellose-hydroxypropyl-methylcellulose": {
  "la-gi": [
   "Đây là cellulose (chất xơ thực vật) được gắn thêm nhóm methyl và hydroxypropyl, thường gọi tắt là HPMC. Trên nhãn thực phẩm nó mang mã E464. HPMC được dùng rộng rãi trong thực phẩm và mỹ phẩm.",
   "Dung dịch HPMC có tính chất lạ: đun nóng tới một nhiệt độ nhất định (khoảng 50–90°C tuỳ loại) thì đông lại thành gel, để nguội lại lỏng ra."
  ],
  "vai-tro": [
   "HPMC là một trong những tá dược “đa năng” nhất:",
   [
    "Bao phim: tạo lớp áo mỏng bao quanh viên. Các hỗn hợp bao phim pha sẵn như Opadry có chứa HPMC.",
    "Tá dược dính (2–5%): giúp bột kết thành viên.",
    "Kéo dài giải phóng (10–80%, loại có độ nhớt cao): HPMC trương thành lớp gel quanh viên, thuốc thấm ra từ từ.",
    "Làm đặc thuốc nước, thuốc nhỏ mắt và nước mắt nhân tạo (0,45–1,0%), chế phẩm dạng lỏng dùng cho mũi.",
    "Làm vỏ viên nang."
   ]
  ],
  "thuoc-nao": [
   "Rất phổ biến: viên nén bao phim, viên giải phóng kéo dài, viên nang, hỗn dịch, siro, thuốc nhỏ mắt, nước mắt nhân tạo, chế phẩm dạng lỏng dùng cho mũi, thuốc dùng ngoài và chế phẩm dùng đường âm đạo."
  ],
  "an-toan": [
   "Handbook xem HPMC là không độc, không kích ứng. WHO không đặt mức giới hạn hằng ngày, vì lượng ăn vào không được xem là nguy hại.",
   "Dùng đường uống quá nhiều có thể gây nhuận tràng. Lượng có trong một viên thuốc nhỏ hơn rất nhiều."
  ],
  "hoi-nhanh": [
   "Thấy “HPMC” trên hộp thuốc nhỏ mắt, đó có phải hoạt chất không? Thường là không. Trong thuốc nhỏ mắt, HPMC làm dung dịch sánh hơn để thuốc lưu lại trên mắt lâu hơn."
  ],
  "page": 326,
  "vnPage": 338
 },
 "hypromellose-acetat-succinat-hpmcas": {
  "la-gi": [
   "Đây là HPMC (hypromellose) được gắn thêm nhóm acetat và succinat. Nó là bột hoặc hạt trắng đến trắng ngà, thoảng mùi giống giấm, gần như không vị.",
   "Điểm đặc biệt: nó không tan trong dịch acid của dạ dày, nhưng trương lên và tan nhanh khi xuống đoạn đầu ruột non, nơi môi trường bớt acid."
  ],
  "vai-tro": [
   "Nhờ tính chất trên, HPMCAS được dùng làm lớp bao tan ở ruột: viên đi qua dạ dày mà lớp áo còn nguyên, xuống ruột mới tan và nhả thuốc ra. Có nhiều loại HPMCAS khác nhau, mỗi loại bắt đầu tan ở một mức pH riêng.",
   "Nó còn giúp hoạt chất khó tan dễ tan hơn (bằng cách trộn phân tán hoạt chất vào trong polyme), và dùng làm hạt giải phóng kéo dài, với tốc độ nhả thuốc phụ thuộc pH."
  ],
  "thuoc-nao": [
   "Viên nén, cốm và viên nang uống, nhất là loại bao tan ở ruột hoặc giải phóng chậm. Theo Handbook (2009), nó đã được dùng trong thuốc thương mại ở Mỹ và Nhật."
  ],
  "an-toan": [
   "Handbook cho biết độ an toàn của nó tương tự các dẫn xuất cellulose khác. Các nghiên cứu trên động vật không thấy cơ quan nào bị tổn hại, không ảnh hưởng khả năng sinh sản ở chuột, không gây dị tật thai ở chuột và thỏ."
  ],
  "page": 330
 },
 "hypromellose-phthalat-hpmcp": {
  "la-gi": [
   "Đây là HPMC (hypromellose) được gắn thêm nhóm phthalat. Nó ở dạng vảy hoặc bột hạt màu trắng, không mùi hoặc hơi chua, gần như không vị.",
   "Giống HPMCAS, nó không tan trong dịch dạ dày nhưng trương và tan nhanh ở đoạn đầu ruột non."
  ],
  "vai-tro": [
   "Việc chính là làm lớp bao tan ở ruột cho viên nén và cốm: thuốc đi qua dạ dày mà chưa tan, xuống ruột mới nhả ra.",
   "Vì không vị và không tan trong nước bọt, nó còn được dùng làm lớp bao che vị đắng của viên thuốc. Ngoài ra nó được dùng làm hạt giải phóng kéo dài và giúp hoạt chất khó tan hoà tan tốt hơn.",
   "Handbook ghi nhận nó bền hơn cellulose acetat phthalat, một chất bao tan ở ruột khác: viên bao bằng HPMCP rã nhanh hơn và không bị vi khuẩn tấn công trong điều kiện thường."
  ],
  "thuoc-nao": [
   "Viên nén và viên nang uống, nhất là viên bao tan ở ruột."
  ],
  "an-toan": [
   "Nhiều nghiên cứu cho động vật ăn lâu dài không thấy độc tính hay dị tật thai. Handbook xem nó là không kích ứng, không độc."
  ],
  "page": 333,
  "vnPage": 333
 },
 "imidurea": {
  "la-gi": [
   "Imidurea (còn gọi imidazolidinyl urea, tên thương mại Germall 115) là một chất bảo quản dạng bột trắng, không mùi. Trong mỹ phẩm, bạn có thể gặp nó dưới tên “imidazolidinyl urea”."
  ],
  "vai-tro": [
   "Thuốc bôi và mỹ phẩm có chứa nước là nơi vi khuẩn và nấm dễ mọc, nhất là khi mở nắp dùng nhiều lần. Imidurea được thêm vào để ngăn chuyện đó. Nó chủ yếu diệt vi khuẩn, có một phần tác dụng chống nấm, và hiệu quả hơn khi đi cùng paraben.",
   "Lượng dùng thường từ 0,03 đến 0,5%, hoạt động được trong khoảng pH từ 3 đến 9, hiệu quả nhất ở môi trường acid nhẹ."
  ],
  "thuoc-nao": [
   "Thuốc dùng ngoài da và rất nhiều mỹ phẩm."
  ],
  "an-toan": [
   "Handbook xem imidurea nhìn chung không độc, không kích ứng. Tuy nhiên đã có một số báo cáo viêm da tiếp xúc, dù ít nếu so với mức độ dùng rộng rãi trong mỹ phẩm.",
   "Imidurea giải phóng formaldehyd, nhưng theo Handbook nó dường như không gây dị ứng chéo với formaldehyd hay các chất giải phóng formaldehyd khác."
  ],
  "luu-y": [
   "Người có làn da hay bị viêm da tiếp xúc: nếu bôi thuốc hay mỹ phẩm có imidurea mà da đỏ, ngứa, nổi mụn nước, hãy ngưng và hỏi bác sĩ."
  ],
  "page": 337,
  "vnPage": 344
 },
 "inulin": {
  "la-gi": [
   "Inulin là một loại đường đa (polysaccharid) có sẵn trong tự nhiên, nhiều ở các cây họ Cúc. Người ta chiết nó từ củ cây thược dược hoặc cây thuộc chi hướng dương, theo cách gần giống chiết đường từ củ cải đường. Nó là bột trắng, không mùi, vị trung tính đến hơi ngọt.",
   "Trong đời sống, inulin quen thuộc như chất xơ: nó được bán làm “prebiotic” (thức ăn cho vi khuẩn có lợi trong ruột) và chất xơ không năng lượng, và dùng trong thực phẩm để tạo ngọt, ổn định."
  ],
  "vai-tro": [
   "Trong viên nén, inulin làm tá dược độn và dính: giúp viên đủ khối lượng và kết chắc. Nó còn có thể giữ protein trị liệu ổn định, và giúp một số hoạt chất khó tan hoà tan nhanh hơn.",
   "Ngoài vai trò tá dược, inulin còn được dùng làm chất chẩn đoán để đo mức lọc của thận."
  ],
  "thuoc-nao": [
   "Viên nén; ngoài ra có trong thực phẩm chức năng bổ sung chất xơ."
  ],
  "an-toan": [
   "Handbook ghi inulin được khuyên dùng cho người tiểu đường, vì có vị ngọt nhẹ nhưng không được hấp thu và không ảnh hưởng đường huyết. Theo Handbook (2009), nó có trong danh sách GRAS của Mỹ.",
   "Bột inulin có thể gây kích ứng nhẹ da và mắt khi tiếp xúc trực tiếp (vấn đề của người sản xuất)."
  ],
  "page": 339
 },
 "oxyd-sat": {
  "la-gi": [
   "Oxyd sắt là các hợp chất của sắt với oxy, được tổng hợp nhân tạo, ở dạng bột màu vàng, đỏ, đen hoặc nâu. Màu phụ thuộc kích thước, hình dạng và cấu trúc tinh thể của hạt. Một trong các tên gọi khác của loại màu vàng là “đất son vàng” (yellow ochre).",
   "Trên nhãn thực phẩm, oxyd sắt mang mã E172; trong mỹ phẩm hay ghi CI 77491 (đỏ), CI 77492 (vàng), CI 77499 (đen)."
  ],
  "vai-tro": [
   "Oxyd sắt tạo màu cho viên thuốc, thường trộn vào lớp bao phim hoặc vỏ nang. Màu giúp nhận ra viên thuốc dễ hơn. Oxyd sắt còn có khả năng hấp thụ tia UV.",
   "Là chất màu vô cơ, nó ngày càng được ưa chuộng khi một số phẩm màu tổng hợp hữu cơ bị hạn chế. Nhược điểm là ít màu để chọn."
  ],
  "thuoc-nao": [
   "Viên nén bao phim, viên nang (vỏ nang cứng gelatin) và thuốc dùng ngoài; ngoài ra có trong mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Handbook xem oxyd sắt là tá dược không độc, không kích ứng. Một số nước giới hạn lượng ăn vào; ví dụ ở Mỹ, lượng oxyd sắt dùng làm màu không được vượt quá mức tương đương 5 mg sắt mỗi ngày."
  ],
  "hoi-nhanh": [
   "Oxyd sắt trong viên thuốc có bổ sung sắt cho cơ thể không? Không nên trông vào đó. Nó chỉ có mặt với lượng nhỏ để tạo màu, không phải thuốc bổ sắt."
  ],
  "page": 340
 },
 "isomalt": {
  "la-gi": [
   "Isomalt là một loại đường rượu (polyol), làm từ đường củ cải (sucrose) qua hai bước: dùng enzym biến đổi rồi hydro hoá. Nó là bột, hạt hoặc tinh thể màu trắng, vị giống đường nhưng chỉ ngọt khoảng một nửa đến hơn một nửa so với đường kính.",
   "Trên nhãn kẹo, kẹo cao su “không đường”, bạn có thể gặp nó với mã E953."
  ],
  "vai-tro": [
   "Isomalt vừa làm ngọt, vừa làm tá dược độn (tạo khối cho viên). Điểm cộng lớn: nó không gây sâu răng, vì vậy được chọn cho những thuốc phải ngậm hoặc nhai lâu trong miệng.",
   "Với viên nhai, nó được ưa chuộng vì ngọt dịu, cảm giác trong miệng dễ chịu và hầu như không gây cảm giác mát lạnh khi tan. Khi dập viên, cần thêm chất trơn (như magnesi stearat), nếu không bột dễ dính vào khuôn."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, viên nhai, viên sủi, viên ngậm, gói bột, hỗn dịch và lớp bao viên. Ngoài thuốc, nó có trong kẹo ngậm, kẹo cao su không đường, kẹo cứng và bánh kẹo cho người tiểu đường."
  ],
  "an-toan": [
   "Handbook xem isomalt là không độc, không gây dị ứng, không kích ứng. Ủy ban chuyên gia FAO/WHO đặt mức ăn vào hằng ngày ở mức “không cần quy định”.",
   "Isomalt hấp thu rất ít ở ruột non, phần lớn xuống ruột già và được vi khuẩn lên men. Vì vậy đường huyết gần như không tăng sau khi uống, nên phù hợp với người tiểu đường."
  ],
  "luu-y": [
   "Nhìn chung isomalt được dung nạp rất tốt, nhưng ăn quá nhiều (ví dụ nhiều kẹo “không đường” một lúc) có thể gây nhuận tràng, đi ngoài lỏng."
  ],
  "page": 342
 },
 "alcol-isopropylic": {
  "la-gi": [
   "Alcol isopropylic (alcol isopropylic, cồn isopropyl, IPA, tiếng Anh còn gọi “rubbing alcohol”) là một loại cồn khác với cồn uống được (ethanol). Nó là chất lỏng trong, không màu, bay hơi nhanh, rất dễ cháy, mùi như hỗn hợp cồn và aceton, vị hơi đắng."
  ],
  "vai-tro": [
   "Trong thuốc bôi, nó chủ yếu làm dung môi, tức chất lỏng để hoà tan các thành phần khác. Dung dịch 70% được dùng làm thuốc sát khuẩn ngoài da, vì nó diệt vi khuẩn (nhưng không diệt được bào tử vi khuẩn).",
   "Trong nhà máy, nó còn là dung môi khi bao phim và tạo hạt cho viên nén; sau đó được làm bay hơi hết. Vì vậy dù viên thuốc uống có ghi alcol isopropylic trong quy trình, nó không nhằm để lại trong viên.",
   "Nhược điểm: alcol isopropylic tẩy chất béo trên da rất mạnh, nên bôi nhiều lần dễ làm khô da."
  ],
  "thuoc-nao": [
   "Thuốc bôi ngoài da, lotion, cồn sát khuẩn; mỹ phẩm. Theo Handbook (2009), nó còn có trong danh mục tá dược của viên nang và viên nén uống ở Mỹ."
  ],
  "an-toan": [
   "Không được uống. Alcol isopropylic độc khoảng gấp đôi ethanol, vị lại khó chịu. Ngộ độc giống say rượu nhưng không có giai đoạn hưng phấn, và hay gây viêm dạ dày, nôn nhiều hơn. Chỉ khoảng 20 mL đã có thể gây triệu chứng ngộ độc.",
   "Bôi ngoài da, nó có thể gây kích ứng tại chỗ. Nó được hấp thu chậm qua da lành; để da tiếp xúc trực tiếp kéo dài có thể ảnh hưởng tim và thần kinh. Dính vào mắt có thể gây bỏng giác mạc."
  ],
  "luu-y": [
   [
    "Trẻ sơ sinh: đã có báo cáo bỏng hoá chất sau khi bôi alcol isopropylic lên da.",
    "Trẻ nhỏ trong nhà: cồn sát khuẩn trông giống nước, hãy cất xa tầm tay vì uống nhầm rất nguy hiểm.",
    "Mắt: tránh để dính vào mắt.",
    "Lửa: alcol isopropylic rất dễ cháy, tránh xa bếp lửa và tia lửa.",
    "Bảo quản: giữ trong bình kín, nơi khô mát; không để chung với chất oxy hoá mạnh như hydro peroxyd hay acid nitric vì dễ bị phân huỷ."
   ]
  ],
  "hoi-nhanh": [
   "Cồn 70% sát khuẩn có phải cồn uống không? Không. Nếu thành phần ghi alcol isopropylic (isopropyl alcohol) thì đó là loại cồn độc khoảng gấp đôi cồn ethanol. Tuyệt đối không uống."
  ],
  "page": 346,
  "vnPage": 92
 },
 "isopropyl-myristat": {
  "la-gi": [
   "Isopropyl myristat là một este, tạo từ alcol isopropylic và acid béo (chủ yếu acid myristic). Nó là chất lỏng trong, không màu, gần như không mùi, loãng, đông lại ở khoảng 5 °C. Bạn thường thấy tên “isopropyl myristate” trên nhãn kem dưỡng, son môi, đồ trang điểm."
  ],
  "vai-tro": [
   "Nó là chất làm mềm da “không nhờn”: được da hút vào nhanh, nên kem bôi mướt mà không để lại lớp dầu bóng. Nó còn làm dung môi hoà tan nhiều hoạt chất bôi ngoài da, và làm thành phần nền của kem.",
   "Ngoài ra nó giúp hoạt chất thấm qua da tốt hơn, nên được dùng trong miếng dán qua da. Dạng dung dịch 50% đã được dùng như một chất trị chấy (chí) trên đầu."
  ],
  "thuoc-nao": [
   "Kem, lotion, thuốc bôi, miếng dán qua da, hỗn dịch dùng cho tai, kem dùng đường âm đạo. Trong mỹ phẩm: dầu tắm, đồ trang điểm, son môi, sản phẩm tóc và móng, kem cạo râu, lăn khử mùi."
  ],
  "an-toan": [
   "Handbook xem isopropyl myristat nhìn chung là không độc, không gây kích ứng, dù được dùng rất rộng rãi trong mỹ phẩm và thuốc bôi. Lưu ý nhỏ: nó làm mềm cao su và một số chất dẻo, và không hợp với parafin rắn hay chất oxy hoá mạnh."
  ],
  "page": 348,
  "vnPage": 346
 },
 "isopropyl-palmitat": {
  "la-gi": [
   "Isopropyl palmitat là este của alcol isopropylic và acid palmitic. Nó là chất lỏng sánh, trong, không màu đến vàng nhạt, gần như không mùi, đông đặc khi dưới 16 °C. Nó “anh em” rất gần với isopropyl myristat.",
   "Ưu điểm: nó không bị oxy hoá hay thuỷ phân dễ dàng, nên không bị ôi, khét như nhiều loại dầu mỡ."
  ],
  "vai-tro": [
   "Nó làm mềm da mà không gây nhờn, và dàn trải trên da rất tốt, nên kem bôi dễ tán đều. Nó còn là dung môi trong thuốc bôi, và giúp hoạt chất thấm qua da, vì vậy được dùng trong miếng dán qua da và màng bôi giải phóng kéo dài."
  ],
  "thuoc-nao": [
   "Kem, lotion, thuốc bôi, miếng dán qua da. Trong mỹ phẩm: dầu tắm, sản phẩm dùng khi tắm nắng, đồ trang điểm, phấn nén, son môi, sản phẩm tóc, lăn khử mùi."
  ],
  "an-toan": [
   "Handbook xem isopropyl palmitat nhìn chung là tương đối không độc và không gây kích ứng, ở mức dùng trong mỹ phẩm và thuốc bôi. Lưu ý nhỏ: nên giữ trong bình kín, tránh ánh sáng và không để lạnh dưới 16 °C; nó làm phồng, chảy cao su và chất dẻo, và không hợp với parafin rắn hay chất oxy hoá mạnh."
  ],
  "page": 350,
  "vnPage": 349
 },
 "kaolin-cao-lanh": {
  "la-gi": [
   "Kaolin là một loại đất sét trắng tự nhiên, về hoá học là nhôm silicat ngậm nước, khai thác từ mỏ rồi nghiền và lọc bỏ hạt thô. Tiếng Việt quen gọi là cao lanh, tiếng Anh gọi “China clay” hay “porcelain clay”, vì đây là nguyên liệu làm đồ sứ. Trên nhãn thực phẩm nó mang mã E559.",
   "Nó là bột trắng đến trắng xám, mịn, sờ trơn tay, có vị đất sét; khi thấm nước thì sẫm màu lại và có mùi đất."
  ],
  "vai-tro": [
   "Trong thuốc uống, kaolin từng được dùng làm tá dược độn cho viên nén, viên nang, và làm chất treo trong thuốc nước. Handbook ghi nhận ở hầu hết các nước, nó nay được xem là tá dược độn “lỗi thời”.",
   "Ngoài da, kaolin đã tiệt trùng được dùng trong thuốc đắp và bột rắc. Bản thân kaolin còn từng được dùng làm thuốc trị tiêu chảy, nhờ khả năng hấp phụ (giữ các chất trên bề mặt hạt)."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, bột, siro uống, thuốc bôi, thuốc đắp, bột rắc ngoài da."
  ],
  "an-toan": [
   "Handbook xem kaolin về cơ bản là không độc, không kích ứng khi uống hoặc bôi.",
   "Vì là khoáng tự nhiên, kaolin thô thường lẫn vi khuẩn (kể cả vi khuẩn uốn ván). Do đó kaolin dùng ngoài da phải được tiệt trùng bằng nhiệt trước (sấy trên 160 °C ít nhất 1 giờ là đủ để diệt khuẩn).",
   "Hít bụi kaolin lâu ngày có thể gây bệnh phổi; đây là rủi ro của công nhân khai thác, chế biến, không phải người dùng thuốc."
  ],
  "page": 352,
  "vnPage": 363
 },
 "acid-lactic": {
  "la-gi": [
   "Acid lactic (tiếng Anh còn gọi “milk acid”, tức acid sữa) là một acid hữu cơ có sẵn trong cơ thể bạn: khi tế bào phân giải đường trong điều kiện thiếu oxy, sản phẩm cuối là acid lactic.",
   "Người ta sản xuất nó bằng cách cho vi khuẩn lên men đường (từ váng sữa, tinh bột ngô, khoai tây, mật rỉ), hoặc tổng hợp hoá học. Nó là chất lỏng sánh, không màu đến hơi vàng, gần như không mùi. Trên nhãn thực phẩm nó mang mã E270."
  ],
  "vai-tro": [
   "Trong thuốc, nước uống, thực phẩm và mỹ phẩm, acid lactic dùng để điều chỉnh độ chua (pH) cho phù hợp. Trong mỹ phẩm, nó còn làm mềm và dưỡng da. Trong thực phẩm, nó là chất bảo quản.",
   "Nó còn là nguyên liệu làm polyme tự phân huỷ (poly acid lactic) dùng trong các hệ đưa thuốc.",
   "Ngoài vai trò tá dược, acid lactic và muối lactat còn được dùng làm thuốc: lactat trong dịch truyền giúp chữa tình trạng máu bị nhiễm acid, thuốc đặt âm đạo trị khí hư, thuốc bôi trị mụn cóc."
  ],
  "thuoc-nao": [
   "Thuốc tiêm (tiêm bắp, tĩnh mạch, dưới da), siro và viên nén uống, thuốc bôi, thuốc đặt âm đạo; nhiều sản phẩm dưỡng da."
  ],
  "an-toan": [
   "Ở dạng đậm đặc, acid lactic gây hại (ăn mòn, kích ứng). Nhưng ở lượng dùng làm tá dược thì được xem là không độc; ví dụ dung dịch 1% bôi lên da là vô hại. Không có bằng chứng nó gây ung thư, dị tật thai hay đột biến gen."
  ],
  "luu-y": [
   "Trẻ sơ sinh: có bằng chứng trẻ mới sinh khó chuyển hoá một dạng của acid lactic (dạng R). Vì vậy dạng này và dạng hỗn hợp không nên dùng trong thực phẩm cho trẻ dưới 3 tháng tuổi.",
   "Cần giữ acid lactic trong bình kín, nơi khô mát. Nó không hợp với chất oxy hoá và iodid, nên đừng pha lẫn."
  ],
  "page": 355,
  "vnPage": 58
 },
 "lactitol": {
  "la-gi": [
   "Lactitol là một loại đường rượu (polyol), làm bằng cách hydro hoá lactose (đường sữa). Nó là tinh thể trắng, không mùi, vị ngọt kèm cảm giác mát nhẹ trong miệng, độ ngọt chỉ khoảng một phần ba đường kính. Trên nhãn thực phẩm nó mang mã E966."
  ],
  "vai-tro": [
   "Lactitol được dùng thay đường kính vì không gây sâu răng: vi khuẩn trong miệng hầu như không lên men được nó. Trong viên nén và viên nang, nó làm tá dược độn, tức phần tạo khối giúp viên đủ to để cầm và nuốt khi lượng hoạt chất rất nhỏ. Có loại lactitol dập thẳng được, không cần tạo hạt.",
   "Nó bền với nhiệt và không bị phản ứng hoá nâu (phản ứng Maillard) như một số loại đường khác.",
   "Bản thân lactitol còn là thuốc: dùng làm thuốc nhuận tràng và trong điều trị bệnh não do gan."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang; ngoài ra có trong thực phẩm dùng thay đường."
  ],
  "an-toan": [
   "Handbook xem lactitol là không độc, không kích ứng. Nó không được hấp thu ở ruột non mà bị vi khuẩn ruột già phân giải, và được chuyển hoá không cần insulin. Theo Handbook (2009), nó có trong danh sách GRAS của Mỹ và được phép làm phụ gia thực phẩm ở châu Âu."
  ],
  "luu-y": [
   "Liều lớn gây nhuận tràng; khi dùng làm thuốc nhuận tràng, người ta uống 10–20 g một lần mỗi ngày. Lượng trong một viên thuốc nhỏ hơn rất nhiều, nhưng ăn nhiều thực phẩm chứa lactitol có thể gây đi ngoài lỏng."
  ],
  "page": 357,
  "vnPage": 369
 },
 "lactose-khan": {
  "la-gi": [
   "Lactose là đường sữa. “Khan” nghĩa là dạng không ngậm nước trong tinh thể. Nó là bột hoặc hạt tinh thể màu trắng đến trắng ngà."
  ],
  "vai-tro": [
   "Lactose khan được dùng nhiều để dập thẳng viên nén (trộn bột rồi dập luôn, không qua bước tạo hạt ướt), và làm tá dược độn, tá dược dính cho viên nén, viên nang. Tá dược độn cần thiết vì lượng hoạt chất trong mỗi viên thường rất nhỏ, không đủ để thành một viên cầm được.",
   "Vì chứa rất ít nước, nó hợp với những hoạt chất dễ hỏng do ẩm.",
   "Lưu ý về độ bền: lactose là đường khử, khi để lâu ở nơi nóng ẩm có thể phản ứng với một số hoạt chất (phản ứng Maillard) và làm viên ngả màu nâu."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang; theo Handbook (2009) còn có trong thuốc tiêm tĩnh mạch, thuốc ngậm dưới lưỡi, bột hít và chế phẩm dùng đường âm đạo."
  ],
  "an-toan": [
   "Tác dụng không mong muốn của lactose chủ yếu do không dung nạp lactose: người thiếu men lactase ở ruột không tiêu hoá được nó. Theo Handbook, điều này thường xảy ra với lượng lớn hơn nhiều so với lượng có trong viên nén, viên nang."
  ],
  "luu-y": [
   "Người không dung nạp lactose: phần lớn không gặp vấn đề với lượng nhỏ trong viên thuốc, nhưng nếu bạn rất nhạy cảm hoặc phải uống nhiều viên mỗi ngày, hãy hỏi dược sĩ."
  ],
  "page": 359,
  "vnPage": 371
 },
 "lactose-dung-cho-thuoc-hit": {
  "la-gi": [
   "Đây vẫn là lactose (đường sữa), nhưng được nghiền, rây và phân loại để có cỡ hạt đúng yêu cầu của thuốc hít dạng bột. Nó là bột trắng, không mùi, hơi ngọt.",
   "Lactose là một trong rất ít tá dược được dùng trong các bình hít bột khô đang bán trên thị trường."
  ],
  "vai-tro": [
   "Trong mỗi lần hít, lượng hoạt chất rất nhỏ. Lactose làm “chất mang” và chất độn: nó tạo đủ khối bột và giúp bột chảy đều, nhờ vậy mỗi lần hít nhận đúng một liều. Cỡ hạt và bề mặt hạt lactose ảnh hưởng nhiều đến việc thuốc được phát tán ra khi hít."
  ],
  "thuoc-nao": [
   "Thuốc hít dạng bột khô, gồm loại đựng trong viên nang, trong vỉ và loại bình chứa nhiều liều."
  ],
  "an-toan": [
   "Lượng lactose mỗi lần hít rất nhỏ, nên lượng nuốt vào ít hơn nhiều so với viên uống. Vì đi vào đường hô hấp, lactose dùng cho thuốc hít phải được kiểm tra vi sinh chặt chẽ hơn, ví dụ nội độc tố vi khuẩn."
  ],
  "luu-y": [
   "Người dị ứng sữa bò nặng: đã có báo cáo bình hít bột chứa lactose lẫn protein sữa, có thể gây sốc phản vệ ở người dị ứng sữa nặng. Nếu bạn dị ứng sữa, hãy báo bác sĩ trước khi được kê thuốc hít.",
   "Người không dung nạp lactose: phản ứng chủ yếu do thiếu men lactase, nhưng với lượng rất nhỏ trong thuốc hít thì ít có khả năng gây vấn đề."
  ],
  "page": 362
 },
 "lactose-monohydrat": {
  "la-gi": [
   "Lactose là đường sữa, có trong sữa của hầu hết các loài thú. Mỗi phân tử gồm một đơn vị galactose và một đơn vị glucose. Lactose dùng trong thuốc được sản xuất từ váng sữa bò (whey). “Monohydrat” nghĩa là mỗi phân tử ngậm kèm một phân tử nước trong tinh thể.",
   "Nó là bột trắng, không mùi, ngọt nhẹ: chỉ khoảng 20% độ ngọt của đường kính."
  ],
  "vai-tro": [
   "Lactose monohydrat là một trong những tá dược độn phổ biến nhất. Nhiều thuốc chỉ chứa vài miligam hoạt chất, quá nhỏ để thành viên; lactose tạo khối cho viên nén, viên nang đủ lớn để sản xuất, cầm và nuốt được. Có nhiều loại cỡ hạt khác nhau để chọn cho từng cách làm viên.",
   "Nó còn được dùng trong thuốc đông khô (giúp khối bột sau đông khô chắc lại), làm dung dịch bao đường cùng với đường kính, trong bột pha dịch bao phim, trong bột hít và cả thuốc tiêm tĩnh mạch."
  ],
  "thuoc-nao": [
   "Rất nhiều viên nén và viên nang; ngoài ra thuốc tiêm dạng bột, thuốc hít, chế phẩm dùng đường âm đạo."
  ],
  "an-toan": [
   "Tác dụng không mong muốn của lactose chủ yếu do không dung nạp lactose. Người thiếu men lactase ở ruột không tiêu hoá được lactose; lactose đi xuống ruột già kéo nước vào ruột và bị vi khuẩn lên men sinh hơi, gây đau quặn bụng, tiêu chảy, đầy bụng, xì hơi.",
   "Men lactase thường cao lúc mới sinh rồi giảm dần, thường từ khoảng 4–8 tuổi trở đi; mức độ khác nhau giữa các dân tộc. Khi tiêm tĩnh mạch, lactose được đào thải nguyên vẹn."
  ],
  "luu-y": [
   "Người không dung nạp lactose: trong hai nghiên cứu, khoảng 10–20% người không dung nạp có triệu chứng sau khi uống 3–5 g lactose; liều càng thấp thì càng ít triệu chứng, và uống cùng bữa ăn thì dễ chịu hơn. Một viên thuốc thường chứa ít hơn mức này nhiều, nhưng nếu bạn rất nhạy cảm hoặc uống nhiều viên mỗi ngày, hãy hỏi dược sĩ."
  ],
  "hoi-nhanh": [
   "Không dung nạp lactose thì có phải tránh mọi thuốc có lactose không? Thường là không cần. Lượng lactose trong một viên nhỏ hơn nhiều so với lượng thường gây triệu chứng. Nếu từng bị khó chịu khi uống thuốc, hãy nói với dược sĩ để chọn loại không có lactose."
  ],
  "page": 364,
  "vnPage": 371
 },
 "lactose-monohydrat-va-tinh-bot-ngo": {
  "la-gi": [
   "Đây là một tá dược “đồng chế biến”: lactose monohydrat (khoảng 85%) và tinh bột ngô (khoảng 15%) được phun sấy cùng nhau thành hạt tròn. Tên thương mại là StarLac. Nó là bột trắng, không mùi, chảy rất tốt nhờ hạt có dạng cầu."
  ],
  "vai-tro": [
   "Mỗi thành phần đóng một vai: lactose làm tá dược độn và giúp bột nén chặt; tinh bột giúp viên rã nhanh khi gặp nước. Khi chế biến chung, hỗn hợp chảy tốt hơn, nén chặt hơn và rã nhanh hơn so với trộn hai thứ riêng lẻ. Nhờ vậy viên có thể dập thẳng, không cần tạo hạt."
  ],
  "thuoc-nao": [
   "Viên nén dập thẳng có lượng hoạt chất thấp đến trung bình, và thuốc vi lượng đồng căn (homeopathy)."
  ],
  "an-toan": [
   "Cả hai thành phần đều được xem là không độc. Theo Handbook (2009), cả lactose monohydrat và tinh bột đều có trong danh sách GRAS của Mỹ."
  ],
  "luu-y": [
   "Người không dung nạp lactose: giống các thuốc có lactose khác, lượng trong một viên thường nhỏ; nếu bạn rất nhạy cảm, hãy hỏi dược sĩ."
  ],
  "page": 370
 },
 "lactose-monohydrat-va-cellulose-vi-tinh-the": {
  "la-gi": [
   "Đây là một tá dược “đồng chế biến”: lactose monohydrat (khoảng ba phần tư) và cellulose vi tinh thể (khoảng một phần tư) được phun sấy cùng nhau thành một loại bột trắng, không mùi. Tên thương mại là MicroceLac 100."
  ],
  "vai-tro": [
   "Lactose làm phần độn tạo khối, cellulose vi tinh thể giúp viên kết dính chắc. Khi chế biến chung, bột chảy đều và dính tốt hơn so với trộn hai thứ riêng lẻ, nên viên có thể dập thẳng mà không cần tạo hạt.",
   "Nó được thiết kế cho những viên nhỏ nhưng chứa nhiều hoạt chất, mà hoạt chất đó lại khó chảy: tá dược giúp “gánh” phần bột khó chảy ấy để máy dập vẫn rót đều vào khuôn."
  ],
  "thuoc-nao": [
   "Viên nén dập thẳng."
  ],
  "an-toan": [
   "Cả hai thành phần đều được xem là không độc. Theo Handbook (2009), lactose monohydrat có trong danh sách GRAS của Mỹ."
  ],
  "luu-y": [
   "Người không dung nạp lactose: lượng lactose trong một viên thường nhỏ; nếu bạn rất nhạy cảm, hãy hỏi dược sĩ."
  ],
  "page": 371
 },
 "lactose-monohydrat-va-povidon": {
  "la-gi": [
   "Đây là dạng hạt trắng, chảy tốt, không mùi, vị trung tính, gồm khoảng 96,5% lactose monohydrat và khoảng 3,5% povidon (PVP, loại K30), được kết tụ với nhau bằng một quy trình riêng của nhà sản xuất. Tên thương mại là Ludipress LCE."
  ],
  "vai-tro": [
   "Lactose làm phần độn tạo khối cho viên, còn povidon là chất dính giúp viên kết chắc. Gộp sẵn hai thứ vào cùng một hạt giúp dập thẳng viên được, không cần bước tạo hạt ướt. Loại này hợp với thuốc có lượng hoạt chất thấp."
  ],
  "thuoc-nao": [
   "Viên nhai, viên ngậm, viên sủi và viên giải phóng có kiểm soát, làm bằng cách dập thẳng."
  ],
  "an-toan": [
   "Cả hai thành phần đều được xem là không độc. Theo Handbook (2009), lactose monohydrat có trong danh sách GRAS của Mỹ, còn povidon được phép làm phụ gia thực phẩm ở châu Âu."
  ],
  "luu-y": [
   "Người không dung nạp lactose: lượng lactose trong một viên thường nhỏ; nếu bạn rất nhạy cảm, hãy hỏi dược sĩ."
  ],
  "page": 373
 },
 "lactose-monohydrat-va-bot-cellulose": {
  "la-gi": [
   "Đây là bột trắng, không mùi, gồm khoảng ba phần tư lactose monohydrat và một phần tư bột cellulose, được chế biến chung thành một tá dược. Tên thương mại là Cellactose 80."
  ],
  "vai-tro": [
   "Nó được thiết kế riêng cho dập thẳng viên nén. So với trộn đơn giản hai thành phần, nó nén thành viên chắc hơn, “gánh” được nhiều hoạt chất hơn, và ít bị ảnh hưởng bởi chất trơn. Nó còn giúp cải thiện cảm giác trong miệng (mouthfeel) khi uống viên."
  ],
  "thuoc-nao": [
   "Viên nén dập thẳng."
  ],
  "an-toan": [
   "Cả hai thành phần đều được xem là không độc."
  ],
  "luu-y": [
   "Người không dung nạp lactose: lượng lactose trong một viên thường nhỏ; nếu bạn rất nhạy cảm, hãy hỏi dược sĩ."
  ],
  "page": 374
 },
 "lactose-phun-say": {
  "la-gi": [
   "Đây là lactose (đường sữa) được làm bằng cách phun hỗn dịch tinh thể lactose trong dung dịch lactose thành giọt nhỏ rồi sấy khô. Kết quả là hạt gồm phần lớn (khoảng 80–90%) tinh thể lactose monohydrat, phần còn lại là lactose vô định hình (không có cấu trúc tinh thể). Nó là bột trắng, không mùi, hơi ngọt.",
   "Lactose phun sấy là một trong những tá dược dập thẳng đầu tiên."
  ],
  "vai-tro": [
   "Nó được dùng rộng rãi làm tá dược độn, tá dược dính và giúp bột chảy đều khi dập thẳng viên nén (không qua bước tạo hạt ướt). Bột chảy đều thì máy dập rót bột vào khuôn đều, mỗi viên có lượng thuốc như nhau.",
   "Lưu ý về độ bền: phần lactose vô định hình dễ phản ứng hơn lactose tinh thể, nên dễ gây phản ứng hoá nâu (Maillard) với một số hoạt chất."
  ],
  "thuoc-nao": [
   "Viên nén dập thẳng và viên nang."
  ],
  "an-toan": [
   "Lactose được dùng rất rộng rãi trong thuốc uống và cả thuốc tiêm tĩnh mạch. Tác dụng không mong muốn chủ yếu do không dung nạp lactose, ở người thiếu men lactase."
  ],
  "luu-y": [
   "Người không dung nạp lactose: lượng lactose trong một viên thường nhỏ; nếu bạn rất nhạy cảm hoặc uống nhiều viên mỗi ngày, hãy hỏi dược sĩ."
  ],
  "page": 376
 },
 "lanolin": {
  "la-gi": [
   "Lanolin là chất giống sáp lấy từ lông cừu, sau khi được làm sạch, tẩy màu và khử mùi. Nó màu vàng nhạt, mềm và trơn như mỡ, có mùi nhẹ đặc trưng. Trên nhãn thực phẩm nó mang mã E913. Lanolin cũng được dùng nhiều trong mỹ phẩm."
  ],
  "vai-tro": [
   "Lanolin trộn được với lượng nước khoảng gấp đôi khối lượng của nó mà không bị tách lớp. Nhờ vậy nó là nền tốt để làm kem và thuốc mỡ dạng “nước trong dầu”, và nhũ tương tạo ra khó bị ôi khi bảo quản.",
   "Khi phối với dầu thực vật hoặc vaselin, lanolin tạo kem làm mềm da, thấm vào da và giúp hoạt chất được hấp thu tốt hơn."
  ],
  "thuoc-nao": [
   "Thuốc mỡ, kem bôi da, chế phẩm dùng cho mắt, tai và đường âm đạo; rất nhiều mỹ phẩm."
  ],
  "an-toan": [
   "Handbook xem lanolin nhìn chung là không độc, không kích ứng. Tuy vậy, lanolin và các dẫn xuất của nó có liên quan đến dị ứng da, dù dị ứng tương đối hiếm gặp. Người ta cho rằng dị ứng liên quan đến các rượu béo tự do trong lanolin; hiện có loại lanolin tinh chế cao “ít gây dị ứng”.",
   "Lanolin tự oxy hoá dần khi để lâu, vì vậy cần đựng đầy, đậy kín, tránh sáng và thường có thêm chất chống oxy hoá; nếu bị nóng lâu nó sẽ khan, sẫm màu và có mùi khét. Cũng từng có lo ngại về dư lượng thuốc trừ sâu, nên có các loại lanolin được kiểm soát dư lượng thấp."
  ],
  "luu-y": [
   "Người đã biết dị ứng lanolin hoặc “mỡ lông cừu” (wool fat, wool alcohol): nên tránh thuốc và mỹ phẩm có thành phần này, và đọc kỹ nhãn."
  ],
  "page": 378,
  "vnPage": 375
 },
 "lanolin-ngam-nuoc": {
  "la-gi": [
   "Đây là lanolin (mỡ lông cừu) đã được trộn sẵn với nước tinh khiết: người ta đun chảy lanolin rồi từ từ thêm nước, khuấy liên tục. Nó màu vàng nhạt, mềm trơn như mỡ, mùi nhẹ. Khi đun cách thuỷ, nó tách ra thành một lớp dầu trong và một lớp nước trong.",
   "Cẩn thận dễ nhầm: trước đây Dược điển Mỹ gọi loại ngậm nước này là “lanolin”, còn loại không nước là “lanolin khan”; từ bản USP 32 thì tên “lanolin” dành cho loại khan."
  ],
  "vai-tro": [
   "Công dụng giống lanolin: làm nền cho kem và thuốc mỡ dạng “nước trong dầu”. Loại ngậm nước còn nhận thêm được nhiều nước hơn so với lanolin khan."
  ],
  "thuoc-nao": [
   "Kem và thuốc mỡ bôi da, chế phẩm dùng cho mắt, miếng dán qua da, chế phẩm dùng đường âm đạo; mỹ phẩm."
  ],
  "an-toan": [
   "Handbook xem lanolin ngậm nước nhìn chung là không độc, không kích ứng, nhưng có liên quan đến phản ứng dị ứng, giống lanolin."
  ],
  "luu-y": [
   "Người đã biết dị ứng lanolin: nên tránh, và đọc kỹ nhãn."
  ],
  "page": 380,
  "vnPage": 378
 },
 "alcol-lanolin": {
  "la-gi": [
   "Alcol lanolin (còn gọi “wool wax alcohols”, rượu của sáp lông cừu) được làm bằng cách xà phòng hoá lanolin rồi tách lấy phần chứa cholesterol và các rượu béo khác. Nó là chất rắn vàng nhạt đến nâu vàng, mềm dẻo khi ấm và giòn khi lạnh, có mùi nhẹ."
  ],
  "vai-tro": [
   "Nó là nền kỵ nước có tác dụng làm mềm da, dùng trong sản phẩm cho da khô và mắt khô. Chỉ cần khoảng 2% là đã làm được kem, thuốc mỡ dạng “nước trong dầu”. Thêm 5% alcol lanolin vào vaselin giúp vaselin giữ được lượng nước gấp ba lần.",
   "Ưu điểm so với lanolin: nhũ tương làm từ alcol lanolin không bị sẫm màu trên bề mặt và không bốc mùi khó chịu khi trời nóng, cũng không bị tách khi thêm các acid như acid citric, lactic."
  ],
  "thuoc-nao": [
   "Kem và thuốc mỡ bôi da, chế phẩm dùng cho mắt; mỹ phẩm cho da khô."
  ],
  "an-toan": [
   "Handbook xem alcol lanolin nhìn chung là không độc. Tuy nhiên nó có thể kích ứng da, và một số người bị dị ứng."
  ],
  "luu-y": [
   "Người đã biết dị ứng lanolin hoặc “wool alcohols”: nên tránh, và đọc kỹ nhãn.",
   "Alcol lanolin bị oxy hoá dần khi để lâu, nên giữ trong lọ kín, tránh ánh sáng, nơi khô mát."
  ],
  "page": 382,
  "vnPage": 95
 },
 "acid-lauric": {
  "la-gi": [
   "Acid lauric là một acid béo có trong mỡ và dầu thực vật, động vật; dầu dừa và dầu hạt cọ chứa rất nhiều chất này. Người ta thuỷ phân dầu mỡ, tách các acid béo rồi chưng cất để lấy riêng acid lauric. Nó là bột tinh thể trắng, mùi nhẹ giống dầu nguyệt quế.",
   "Hằng ngày bạn tiếp xúc với nó qua thức ăn, và qua mỹ phẩm, xà phòng, chất tẩy rửa."
  ],
  "vai-tro": [
   "Trong thuốc, acid lauric giúp giữ ổn định nhũ tương dầu trong nước. Nó cũng đã được nghiên cứu nhiều như chất giúp hoạt chất thấm qua da, niêm mạc trực tràng, niêm mạc miệng và ruột, và thử trong dạng aerosol."
  ],
  "thuoc-nao": [
   "Chủ yếu là mỹ phẩm và thực phẩm; trong thuốc phần lớn ở mức nghiên cứu, như thuốc dùng ngoài da, miếng dán qua da, chế phẩm dùng đường trực tràng."
  ],
  "an-toan": [
   "Handbook cho biết acid lauric được xem là an toàn, không kích ứng khi dùng trong mỹ phẩm. Chuột ăn chế độ chứa rất nhiều acid lauric trong 2 năm không thấy tác hại. Tuy nhiên nó độc khi tiêm thẳng vào tĩnh mạch.",
   "Công nhân tiếp xúc nhiều có thể bị kích ứng mắt, mũi, họng, đường hô hấp."
  ],
  "page": 383
 },
 "lecithin": {
  "la-gi": [
   "Lecithin là hỗn hợp các chất béo chứa phospho (phospholipid), thành phần chính là phosphatidylcholin. Nó là một phần của màng tế bào, nên vẫn có trong bữa ăn hằng ngày của bạn. Lecithin dùng trong thuốc thường lấy từ đậu nành hoặc lòng đỏ trứng. Trên nhãn thực phẩm nó mang mã E322.",
   "Tuỳ loại, lecithin có thể là chất lỏng sánh hoặc bột, màu từ nâu đến vàng nhạt."
  ],
  "vai-tro": [
   "Việc chính của lecithin là giúp dầu và nước trộn được với nhau (nhũ hoá), và giữ cho các hạt nhỏ phân tán đều, ổn định trong thuốc.",
   "Nó còn được dùng trong nền thuốc đạn để viên đạn bớt giòn, làm thành phần của liposome (túi siêu nhỏ bọc thuốc), và trong dịch dinh dưỡng qua đường tiêu hoá hoặc đường truyền tĩnh mạch."
  ],
  "thuoc-nao": [
   "Thuốc tiêm bắp và tĩnh mạch, dịch truyền dinh dưỡng, kem và thuốc mỡ, thuốc đạn, viên nang và hỗn dịch uống, thuốc hít, chế phẩm dùng cho tai và đường âm đạo."
  ],
  "an-toan": [
   "Lecithin rất tương hợp với cơ thể. Dù ăn quá nhiều có thể có hại, người ta từng dùng tới 80 g mỗi ngày đường uống để điều trị một bệnh rối loạn vận động. Bôi ngoài da, lecithin nhìn chung không kích ứng và không gây dị ứng.",
   "Theo Handbook (2009), nó có trong danh sách GRAS của Mỹ và được phép làm phụ gia thực phẩm ở châu Âu."
  ],
  "page": 385,
  "vnPage": 380
 },
 "leucin": {
  "la-gi": [
   "Leucin là một acid amin thiết yếu, tức loại cơ thể không tự làm ra mà phải lấy từ thức ăn. Nó có sẵn trong protein của bữa ăn hằng ngày. Dạng dùng làm tá dược là bột tinh thể hoặc vảy óng ánh màu trắng."
  ],
  "vai-tro": [
   "Trong thuốc, leucin được dùng làm chất tạo hương vị. Nó cũng đã được thử làm chất trơn cho viên nén, và làm chất chống dính trong thuốc hít, giúp các hạt bột siêu nhỏ không vón vào nhau để tách ra dễ khi hít."
  ],
  "thuoc-nao": [
   "Viên nén uống và dịch truyền tĩnh mạch; thuốc hít dạng bột ở mức nghiên cứu."
  ],
  "an-toan": [
   "Handbook xem leucin nhìn chung là không độc, không kích ứng, vì đây là acid amin vẫn có trong bữa ăn bình thường. Nó chỉ độc ở mức vừa phải khi tiêm dưới da."
  ],
  "page": 387
 },
 "acid-linoleic": {
  "la-gi": [
   "Acid linoleic là một acid béo dạng dầu lỏng, không màu đến vàng nhạt. Người ta chiết nó từ dầu thực vật, ví dụ dầu hạt rum (safflower). Nói đơn giản, đây là một trong những “viên gạch” tạo nên dầu ăn thực vật.",
   "Chất này cũng được bán như thực phẩm bổ sung và dùng nhiều trong mỹ phẩm. Theo Handbook (2009), nó được xếp vào nhóm GRAS (Mỹ xem là an toàn trong thực phẩm) và được phép dùng trong thực phẩm ở châu Âu và Mỹ."
  ],
  "vai-tro": [
   "Trong thuốc, acid linoleic làm vài việc:",
   [
    "giúp hoạt chất thấm qua da tốt hơn trong miếng dán và thuốc bôi: da là bức tường chắn khá kín, nên muốn thuốc đi vào được thì cần chất “mở đường”;",
    "giúp dầu và nước trộn được với nhau (nhũ hoá) trong kem mỹ phẩm;",
    "trong thuốc uống, nó được nghiên cứu để giúp ruột hấp thu hoạt chất tốt hơn;",
    "là một thành phần của nhũ tương truyền tĩnh mạch nuôi dưỡng cho người không ăn được bằng miệng."
   ]
  ],
  "thuoc-nao": [
   "Miếng dán và thuốc bôi qua da, kem mỹ phẩm, vi nhũ tương, nhũ tương lipid truyền tĩnh mạch nuôi dưỡng, và một số thực phẩm bổ sung dạng uống."
  ],
  "an-toan": [
   "Handbook xem acid linoleic là chất không độc, được dùng rộng rãi trong mỹ phẩm và thuốc bôi. Khi dính vào mắt, da hoặc niêm mạc, nó có thể gây kích ứng nhẹ.",
   "Acid linoleic dễ hỏng khi gặp không khí, ánh sáng, độ ẩm và nhiệt, nên nhà sản xuất phải bảo quản kín và lạnh."
  ],
  "page": 389
 },
 "macrogol-15-hydroxystearat": {
  "la-gi": [
   "Macrogol 15 hydroxystearat (tên thương mại quen thuộc là Solutol HS 15) là một chất diện hoạt không ion: phân tử có một đầu ưa nước, một đầu ưa dầu. Nó được làm bằng cách gắn các chuỗi polyethylen glycol vào acid 12-hydroxystearic (một acid béo).",
   "Ở nhiệt độ phòng nó là khối sáp hoặc bột nhão màu trắng ngà, gần như không mùi, và hoá lỏng khi hơi ấm lên."
  ],
  "vai-tro": [
   "Nhiều hoạt chất gần như không tan trong nước, nên rất khó pha thành thuốc tiêm. Macrogol 15 hydroxystearat giải quyết việc này: trong nước, các phân tử của nó tụ lại thành những hạt cầu rất nhỏ (gọi là micelle), lõi ưa dầu bên trong “ôm” lấy hoạt chất, vỏ ưa nước bên ngoài giúp cả hạt hoà vào nước. Nhờ vậy dung dịch trông trong suốt dù hoạt chất vốn kỵ nước.",
   "Theo Handbook, nó hoà tan rất tốt các vitamin tan trong dầu (A, D, E, K) và có thể làm độ tan trong nước của một số thuốc tăng lên nhiều lần. Nó cũng được dùng như chất ổn định và chất đồng nhũ hoá."
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc tiêm, nhất là tiêm tĩnh mạch, ví dụ dung dịch tiêm vitamin K1. Nó cũng dùng được cho thuốc uống, đã được thử trong thuốc đạn, và rất hay gặp trong các công thức thử nghiệm thuốc mới."
  ],
  "an-toan": [
   "Handbook xem đây là tá dược tương đối không độc và không gây kích ứng. Các thử nghiệm trên vi khuẩn, tế bào và động vật không thấy nó gây đột biến gen."
  ],
  "page": 391
 },
 "magnesi-nhom-silicat": {
  "la-gi": [
   "Magnesi nhôm silicat là một loại đất sét tự nhiên đã được tinh chế, bỏ sạn và tạp chất. Thành phần chính là magnesi, nhôm, silic, oxy và nước, xếp thành những lớp mỏng chồng lên nhau. Tên thương mại hay gặp là Veegum.",
   "Khi cho vào nước, các lớp này trương lên và tạo thành một hệ keo sệt."
  ],
  "vai-tro": [
   "Thuốc dạng hỗn dịch (như siro “lắc kỹ trước khi dùng”) có bột thuốc lơ lửng trong nước. Nếu để yên, bột dễ lắng xuống đáy, rót ra thì liều đầu loãng, liều cuối đặc. Magnesi nhôm silicat làm nước sệt lại, giúp bột lơ lửng lâu hơn và đều hơn. Trộn chung với gôm xanthan thì độ sệt còn tăng mạnh hơn.",
   "Trong viên nén, nó vừa giúp bột dính lại thành viên (tá dược dính), vừa giúp viên rã ra khi gặp nước (tá dược rã). Nó còn giữ cho kem và thuốc mỡ ổn định, không bị tách lớp."
  ],
  "thuoc-nao": [
   "Hỗn dịch uống, kem, thuốc mỡ, thuốc bôi dạng lỏng, và viên nén (cả viên thường lẫn viên giải phóng chậm)."
  ],
  "an-toan": [
   "Ở lượng dùng làm tá dược, Handbook xem chất này không độc và không gây kích ứng. Chuột và chó ăn thức ăn có 10% chất này trong 90 ngày không thấy tổn thương.",
   "Điểm cần biết: giống các loại đất sét khác, nó có thể hút giữ một số hoạt chất trên bề mặt, làm cơ thể hấp thu ít thuốc hơn. Vì vậy nhà sản xuất phải kiểm tra kỹ khi phối hợp nó với từng hoạt chất. Ngoài ra, nó thường không hợp với dung dịch có tính acid mạnh (pH dưới 3,5)."
  ],
  "page": 393,
  "vnPage": 394
 },
 "magnesi-carbonat": {
  "la-gi": [
   "Magnesi carbonat là bột trắng, nhẹ và xốp, hơi có vị đất, không mùi. Nó dễ hút mùi xung quanh. Trong thực phẩm, nó mang mã phụ gia E504.",
   "Có hai loại: dạng nặng (hạt chắc) và dạng nhẹ (bột rất xốp)."
  ],
  "vai-tro": [
   "Vai trò chính là tá dược độn, tức phần “bột nền” giúp viên thuốc đủ to để cầm và nuốt khi lượng hoạt chất chỉ vài miligam. Dạng nặng có thể dập thẳng thành viên, cho viên cứng, ít vỡ vụn mà vẫn rã tốt. Khi dập thẳng, tỷ lệ của nó trong viên có thể lên tới khoảng 45%.",
   "Vì xốp và hút tốt, nó còn được dùng để thấm các chất lỏng (như hương liệu) vào bột trước khi dập viên.",
   "Ngoài vai trò tá dược, chính magnesi carbonat cũng là hoạt chất kháng acid dạ dày và nhuận tràng."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang và thuốc kháng acid dạng uống. Nó cũng là phụ gia thực phẩm."
  ],
  "an-toan": [
   "Handbook xem magnesi carbonat gần như không độc và không gây kích ứng khi dùng làm tá dược trong thuốc uống.",
   "Như các muối magnesi khác, uống nhiều có thể gây nhuận tràng, tiêu chảy. Gặp acid dạ dày, nó tạo ra khí CO2 nên có thể gây đầy hơi, ợ.",
   "Nó có thể làm thay đổi tốc độ tan hoặc mức hấp thu của một số thuốc, ví dụ vài kháng sinh như ciprofloxacin."
  ],
  "luu-y": [
   "Người bị suy thận: Handbook ghi rõ muối magnesi như magnesi carbonat là chống chỉ định, vì thận yếu không đào thải được magnesi.",
   "Người không chịu được cảm giác đầy hơi do khí CO2 sinh ra trong dạ dày thì không nên dùng nó làm thuốc kháng acid."
  ],
  "page": 397,
  "vnPage": 383
 },
 "magnesi-oxyd": {
  "la-gi": [
   "Magnesi oxyd là bột trắng mịn, không mùi. Ngoài tự nhiên nó có dạng khoáng vật periclase; trong công nghiệp người ta nung quặng magnesit hoặc chế từ nước biển. Mã phụ gia thực phẩm là E530.",
   "Có hai loại: dạng nhẹ (rất xốp) và dạng nặng (đặc hơn)."
  ],
  "vai-tro": [
   "Trong viên thuốc, magnesi oxyd làm mấy việc:",
   [
    "là tá dược độn có tính kiềm, giúp chỉnh độ pH bên trong viên cho hợp với hoạt chất;",
    "hút bớt nước thừa, giữ cho hạt bột khô: nhiều hoạt chất hỏng nhanh khi ẩm;",
    "phối hợp với silica để giúp bột trơn chảy và chống vón cục."
   ],
   "Bản thân magnesi oxyd cũng là hoạt chất: thuốc kháng acid, thuốc nhuận tràng thẩm thấu và thuốc bổ sung magnesi."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, viên ngậm áp má, thuốc kháng acid (đôi khi phối hợp với nhôm hydroxyd), thuốc bổ sung magnesi và thực phẩm."
  ],
  "an-toan": [
   "Ở lượng dùng làm tá dược, Handbook xem magnesi oxyd không độc. Uống liều cao có thể gây tác dụng nhuận tràng: theo sách tham khảo tiếng Việt, liều kháng acid chỉ cỡ vài trăm miligam, còn liều nhuận tràng thẩm thấu lên tới vài gam.",
   "Vì là chất kiềm và có bề mặt hút bám, nó có thể làm giảm hấp thu một số thuốc như kháng sinh nhóm tetracyclin, phenytoin, hoặc làm hỏng hoạt chất không chịu được kiềm. Đây là việc nhà sản xuất phải tính khi bào chế."
  ],
  "hoi-nhanh": [
   "Tôi đang uống kháng sinh, viên thuốc khác có magnesi oxyd thì sao? Lượng tá dược trong một viên thường nhỏ, nhưng magnesi oxyd dùng làm thuốc kháng acid hay nhuận tràng thì liều lớn hơn nhiều. Nếu bạn uống cùng lúc với kháng sinh, hãy hỏi dược sĩ nên uống cách nhau bao lâu."
  ],
  "page": 400,
  "vnPage": 386
 },
 "magnesi-silicat": {
  "la-gi": [
   "Magnesi silicat là hợp chất của magnesi oxyd và silic dioxyd, dạng bột, hơi hút ẩm, không tan trong nước. Nó có thể được tổng hợp hoặc có sẵn trong tự nhiên dưới dạng khoáng vật như sepiolit. Mã phụ gia thực phẩm là E553a."
  ],
  "vai-tro": [
   "Bột thuốc trước khi dập viên phải chảy đều vào khuôn thì mỗi viên mới nặng như nhau và có cùng lượng hoạt chất. Bột ẩm hoặc mịn quá dễ dính, vón cục. Magnesi silicat giúp bột trơn chảy (tá dược trơn chảy) và không vón cục (chống vón), giống như rắc ít bột vào hạt muối để muối không đóng tảng."
  ],
  "thuoc-nao": [
   "Viên nén và các dạng bột uống. Nó cũng dùng trong thực phẩm với vai trò chống vón."
  ],
  "an-toan": [
   "Handbook xem magnesi silicat gần như không độc và không gây kích ứng khi dùng trong thuốc uống.",
   "Handbook có nhắc đến các báo cáo sỏi thận ở người dùng magnesi silicat đều đặn trong nhiều năm. Đó là chuyện dùng lâu dài với lượng lớn, không phải lượng nhỏ làm tá dược trong viên thuốc."
  ],
  "page": 402
 },
 "magnesi-stearat": {
  "la-gi": [
   "Magnesi stearat là muối magnesi của acid stearic, một acid béo có trong mỡ và dầu. Nó là bột trắng rất mịn, nhẹ, sờ vào thấy trơn như phấn và dễ bám vào da, có mùi nhẹ của acid stearic.",
   "Đây là một trong những tá dược bạn gặp nhiều nhất trên vỏ hộp thuốc viên. Nó cũng được dùng trong thực phẩm và mỹ phẩm."
  ],
  "vai-tro": [
   "Khi sản xuất, bột thuốc được nén mạnh trong khuôn kim loại để thành viên, rồi viên bị đẩy ra ngoài. Nếu không có chất bôi trơn, bột sẽ dính vào chày và thành khuôn, viên bị sứt mẻ, máy kẹt. Magnesi stearat phủ một lớp mỏng quanh các hạt bột, giống như thoa dầu vào khuôn bánh để bánh dễ lấy ra.",
   "Nó cũng dùng cho viên nang, giúp bột đóng vào nang trơn tru hơn. Lượng dùng thường chỉ từ 0,25% đến 5% khối lượng viên.",
   "Vì magnesi stearat kỵ nước, cho nhiều quá hoặc trộn lâu quá có thể làm viên khó tan, chậm giải phóng thuốc. Do đó nhà sản xuất dùng lượng thấp nhất có thể và kiểm soát chặt thời gian trộn. Ngoài ra, nó không hợp với acid mạnh, kiềm mạnh và ion sắt, nên người ta tránh phối chung với aspirin hay một số vitamin."
  ],
  "thuoc-nao": [
   "Hầu hết các loại viên nén và viên nang; ngoài ra có trong kem bảo vệ da, thực phẩm và mỹ phẩm."
  ],
  "an-toan": [
   "Handbook xem magnesi stearat không độc khi uống. Thử nghiệm trên chuột cho thấy nó không gây kích ứng da và không độc khi uống hay hít phải.",
   "Chỉ khi uống một lượng lớn (nhiều hơn rất nhiều so với lượng trong viên thuốc) mới có thể gây nhuận tràng hoặc kích ứng niêm mạc."
  ],
  "hoi-nhanh": [
   "Magnesi stearat có phải là “chất độn rẻ tiền” cho vào để ăn gian không? Không. Mỗi viên chỉ có một lượng rất nhỏ, và nó có mặt vì máy dập viên cần nó để viên không dính khuôn, không vỡ."
  ],
  "page": 404,
  "vnPage": 389
 },
 "magnesi-trisilicat": {
  "la-gi": [
   "Magnesi trisilicat là bột trắng mịn, không mùi, không vị, không có sạn. Thành phần là magnesi oxyd, silic dioxyd và một lượng nước thay đổi. Mã phụ gia thực phẩm là E553a.",
   "Nhiều người biết đến nó như một hoạt chất trong thuốc kháng acid dạ dày."
  ],
  "vai-tro": [
   "Khi làm tá dược, nó giúp bột trơn chảy đều vào khuôn dập viên, để các viên đồng đều về khối lượng.",
   "Khi làm hoạt chất, nó trung hoà acid trong dạ dày: gặp acid, nó chuyển thành magnesi clorid và silic dioxyd. Handbook cũng ghi nhận nó được dùng để xử trí ngộ độc ciprofloxacin."
  ],
  "thuoc-nao": [
   "Viên nén và các dạng uống khác; thuốc kháng acid; thực phẩm."
  ],
  "an-toan": [
   "Handbook xem magnesi trisilicat gần như không độc và không gây kích ứng.",
   "Các tác dụng không mong muốn được ghi nhận chủ yếu khi dùng làm thuốc kháng acid: tiêu chảy ở người cao tuổi, và sỏi bàng quang, sỏi thận khi dùng lâu dài.",
   "Nó có thể bám giữ một số thuốc khác (như norfloxacin, tetracyclin, proguanil) làm cơ thể hấp thu ít đi, và có thể làm chất bảo quản paraben mất tác dụng."
  ],
  "luu-y": [
   "Người suy thận: một phần magnesi được hấp thu vào máu, nên cần thận trọng vì nguy cơ magnesi máu tăng cao.",
   "Người cao tuổi dùng thuốc kháng acid chứa chất này: có thể bị tiêu chảy."
  ],
  "page": 408,
  "vnPage": 391
 },
 "acid-maleic": {
  "la-gi": [
   "Acid maleic là bột tinh thể trắng, mùi chua nhẹ, vị chát. Nó là “anh em sinh đôi” của acid fumaric: cùng công thức, chỉ khác cách sắp xếp trong không gian, nên tính chất khác hẳn nhau.",
   "Có thể bạn đã thấy chữ “maleat” trong tên hoạt chất trên vỏ hộp: đó là muối của acid maleic. Ngành dược dùng acid này để tạo muối maleat cho nhiều thuốc, ví dụ một số thuốc kháng histamin."
  ],
  "vai-tro": [
   "Trong công thức thuốc, acid maleic dùng để chỉnh và giữ ổn định độ pH (chất đệm). Nhiều hoạt chất chỉ bền và tan tốt trong một khoảng pH nhất định, lệch ra ngoài là dễ hỏng hoặc kết tủa.",
   "Nó còn được thêm với lượng rất nhỏ vào dầu và mỡ để chậm bị ôi."
  ],
  "thuoc-nao": [
   "Thuốc uống (viên nén, viên nang), thuốc bôi và thuốc tiêm (tiêm bắp, tĩnh mạch). Nó cũng có trong thực phẩm."
  ],
  "an-toan": [
   "Ở lượng thấp dùng làm tá dược, Handbook xem acid maleic không độc và không gây kích ứng."
  ],
  "page": 410
 },
 "acid-malic": {
  "la-gi": [
   "Acid malic còn được gọi là “acid táo”, vì có tự nhiên trong táo và nhiều loại trái cây khác. Dạng dùng trong công nghiệp là bột hoặc hạt tinh thể trắng, vị rất chua, dễ hút ẩm. Mã phụ gia thực phẩm là E296."
  ],
  "vai-tro": [
   "Acid malic có vị chua thoang thoảng mùi táo, nên được dùng để:",
   [
    "tạo vị chua dễ chịu và che bớt vị đắng của hoạt chất;",
    "thay acid citric trong bột sủi bọt, nước súc miệng, viên làm sạch răng;",
    "điều chỉnh độ pH (chất đệm);",
    "hỗ trợ chống oxy hoá, ví dụ dùng chung với BHT để dầu thực vật lâu bị ôi."
   ]
  ],
  "thuoc-nao": [
   "Thuốc uống (bột sủi, viên làm sạch răng), thuốc bôi, thuốc tiêm, nước súc miệng; rất phổ biến trong thực phẩm và đồ uống."
  ],
  "an-toan": [
   "Handbook xem acid malic tương đối không độc và không gây kích ứng. Riêng dung dịch đậm đặc có thể gây kích ứng, nên người xử lý nguyên liệu cần đeo kính và găng tay. Dung dịch acid malic trong nước còn ăn mòn thép carbon."
  ],
  "page": 411,
  "vnPage": 62
 },
 "maltitol": {
  "la-gi": [
   "Maltitol là một loại đường rượu (polyol), bột tinh thể trắng, không mùi, ngọt gần bằng đường kính. Nó được làm từ tinh bột: thuỷ phân tinh bột thành siro maltose rồi gắn thêm hydro. Mã phụ gia thực phẩm là E965.",
   "Bạn hay gặp maltitol trên nhãn kẹo và bánh “không đường”."
  ],
  "vai-tro": [
   "Maltitol vừa tạo vị ngọt vừa làm phần bột nền (tá dược độn) cho thuốc uống. Nó còn dùng để bao đường cho viên thuốc theo kiểu “không đường”, và hợp để tạo hạt ướt.",
   "Lý do chọn maltitol thay vì đường thường: vi khuẩn trong miệng không lên men được nó, nên nó không gây sâu răng. Nó cũng bền với nhiệt, ít hút ẩm và không bị ngả màu nâu khi gặp acid amin."
  ],
  "thuoc-nao": [
   "Viên nén, viên bao đường không đường, các dạng thuốc uống; ngoài ra là bánh kẹo và thực phẩm."
  ],
  "an-toan": [
   "Handbook xem maltitol không độc, không gây dị ứng và không gây kích ứng. WHO không đặt giới hạn lượng ăn hằng ngày cho maltitol, vì lượng dùng trong thực phẩm không được xem là nguy hại.",
   "Một phần maltitol không được hấp thu ở ruột non mà xuống ruột già bị vi khuẩn lên men. Vì vậy ăn nhiều (trên 50 g mỗi ngày) có thể gây đầy hơi và tiêu chảy."
  ],
  "luu-y": [
   "Người bị đái tháo đường: maltitol làm tăng đường huyết ít hơn đường kính, nhưng vẫn có tính năng lượng. Handbook ghi rằng nó có thể có chỗ trong chế độ ăn của người bệnh, dưới sự theo dõi của bác sĩ, và phải tính vào tổng lượng đường bột mỗi ngày."
  ],
  "page": 414,
  "vnPage": 397
 },
 "maltitol-dung-dich": {
  "la-gi": [
   "Maltitol dung dịch (còn gọi siro maltitol, siro glucose hydro hoá) là chất lỏng trong suốt, sánh, không màu, không mùi. Thành phần chính là maltitol, kèm một ít sorbitol và các đường hydro hoá khác. Độ ngọt khoảng 3/4 đường kính. Mã phụ gia là E965, giống maltitol. Theo sách, dung dịch này ổn định ít nhất 2 năm ở nhiệt độ phòng trong khoảng pH 2 đến 9."
  ],
  "vai-tro": [
   "Trong siro và hỗn dịch uống, nó thay cho siro đường kính:",
   [
    "tạo vị ngọt nhưng ít gây sâu răng hơn đường kính và ít năng lượng hơn;",
    "làm nước sệt lại, giúp bột thuốc lơ lửng đều;",
    "không kết tinh, nên không đóng cặn đường quanh miệng chai làm kẹt nắp."
   ],
   "Vì là dung dịch có đường, sản phẩm chứa nó thường phải có thêm chất bảo quản như natri benzoat hoặc paraben để vi sinh vật không phát triển."
  ],
  "thuoc-nao": [
   "Siro, hỗn dịch uống, thuốc ngậm, cùng bánh kẹo và thực phẩm."
  ],
  "an-toan": [
   "Handbook xem maltitol dung dịch không độc, không gây dị ứng và không gây kích ứng. WHO không đặt giới hạn lượng ăn hằng ngày.",
   "Dùng quá nhiều (trên 50 g mỗi ngày) có thể gây đầy hơi và tiêu chảy."
  ],
  "page": 416,
  "vnPage": 400
 },
 "maltodextrin": {
  "la-gi": [
   "Maltodextrin là bột hoặc hạt trắng, không mùi, hầu như không ngọt. Nó được làm bằng cách cắt nhỏ tinh bột (bằng acid hoặc enzym) thành những chuỗi glucose ngắn hơn, rồi lọc và sấy khô.",
   "Đây là chất bột đường dễ tiêu, khoảng 4 kcal mỗi gram, gặp rất nhiều trong thực phẩm và các sản phẩm dinh dưỡng bổ sung dạng uống."
  ],
  "vai-tro": [
   "Trong viên nén, maltodextrin làm phần bột nền (tá dược độn) và giúp bột kết dính thành viên chắc (tá dược dính), dùng được cả khi dập thẳng lẫn khi tạo hạt ướt. Theo Handbook, nó gần như không làm chậm tốc độ tan của viên.",
   "Nó còn được dùng để tạo màng bao viên, làm dung dịch sệt hơn và ngăn siro bị kết tinh. Loại có độ ngọt cao hơn hợp với viên nhai."
  ],
  "thuoc-nao": [
   "Viên nén (kể cả viên nhai), cốm, siro; thực phẩm."
  ],
  "an-toan": [
   "Ở Mỹ, maltodextrin được công nhận là an toàn (GRAS) khi dùng trực tiếp trong thực phẩm. Khi làm tá dược, Handbook xem nó không độc và không gây kích ứng. Trong một số điều kiện pH và nhiệt độ, nó có thể phản ứng với acid amin làm sẫm màu, và chế phẩm chứa nó cần có chất bảo quản kháng khuẩn."
  ],
  "luu-y": [
   "Người cần tính lượng đường bột (như người đái tháo đường): maltodextrin là chất bột đường dễ tiêu, dù không có vị ngọt. Lượng trong một viên thuốc thường nhỏ."
  ],
  "page": 418,
  "vnPage": 403
 },
 "maltol": {
  "la-gi": [
   "Maltol là chất rắn kết tinh màu trắng, mùi và vị giống caramel. Khi pha loãng, nó cho mùi vị ngọt như dâu hoặc dứa. Maltol có tự nhiên trong vỏ cây thông rụng lá (larch), lá thông, rau diếp xoăn và nhựa gỗ; cũng có thể tổng hợp."
  ],
  "vai-tro": [
   "Maltol là chất tạo hương và chất “khuếch đại” hương vị: thêm một lượng rất nhỏ, vị ngọt và mùi trái cây nghe rõ hơn. Trong thực phẩm, nó còn cho mùi bánh mới nướng. Nhờ vậy nhà sản xuất có thể giảm bớt đường (theo sách, ở nồng độ 5–75 ppm là có thể bớt tới 15% đường) mà vẫn giữ độ ngọt.",
   "Trong thuốc, việc này giúp siro và dung dịch uống dễ uống hơn."
  ],
  "thuoc-nao": [
   "Dung dịch uống và siro; ngoài ra có trong thực phẩm và nước hoa."
  ],
  "an-toan": [
   "Handbook xem maltol gần như không độc và không gây kích ứng. Chuột và chó ăn maltol mỗi ngày trong 2 năm không thấy độc tính hay ảnh hưởng đến sinh sản. WHO đặt lượng ăn chấp nhận được hằng ngày đến 1 mg cho mỗi kg cân nặng.",
   "Handbook ghi nhận một trường hợp viêm da tiếp xúc dị ứng do maltol trong son dưỡng môi."
  ],
  "page": 421,
  "vnPage": 405
 },
 "maltose": {
  "la-gi": [
   "Maltose (đường mạch nha) là một loại đường đôi, gồm hai phân tử glucose nối với nhau. Nó là tinh thể hoặc bột trắng, không mùi, ngọt khoảng 30% so với đường kính. Maltose được làm bằng cách dùng enzym phân giải tinh bột."
  ],
  "vai-tro": [
   "Maltose dạng tinh thể dùng làm bột nền (tá dược độn) để dập thẳng viên nén, cả viên nhai lẫn viên nuốt. Loại được sấy phun thành hạt tròn chảy rất tốt, ít hút ẩm và dễ nén thành viên. Nó cũng góp phần tạo vị ngọt nhẹ.",
   "Trong một số thuốc tiêm truyền, maltose được dùng làm nguồn đường, kể cả cho người bệnh đái tháo đường."
  ],
  "thuoc-nao": [
   "Viên nén, viên nhai, dung dịch uống và một số thuốc tiêm truyền."
  ],
  "an-toan": [
   "Handbook xem maltose gần như không độc và không gây kích ứng. Ở Mỹ, FDA xem maltose là thực phẩm.",
   "Handbook chỉ nêu một báo cáo riêng lẻ: một bệnh nhân ghép gan kèm suy thận bị giảm natri máu sau khi truyền tĩnh mạch chế phẩm có 10% maltose, có lẽ do maltose tích tụ trong máu."
  ],
  "page": 422,
  "vnPage": 407
 },
 "manitol": {
  "la-gi": [
   "Manitol là một loại đường rượu (polyol), bột tinh thể trắng hoặc hạt, không mùi. Nó ngọt ngang glucose, khoảng một nửa đường kính, và tạo cảm giác mát trong miệng. Manitol có tự nhiên với lượng nhỏ trong hầu hết các loại rau; công nghiệp sản xuất bằng cách khử đường đơn như glucose. Mã phụ gia thực phẩm là E421."
  ],
  "vai-tro": [
   "Manitol là tá dược độn rất được ưa chuộng trong viên nén, vì nó gần như không hút ẩm. Nhờ vậy nó hợp với những hoạt chất dễ hỏng khi gặp ẩm. Nó dùng được cả khi dập thẳng lẫn tạo hạt ướt (hạt manitol dễ sấy khô).",
   [
    "Viên nhai: manitol được chọn vì ngọt, mát miệng và cho cảm giác dễ chịu khi nhai. Cảm giác mát là do nó hút nhiệt khi tan.",
    "Thuốc tiêm đông khô (dạng bột trong lọ, pha nước trước khi tiêm): manitol tạo thành một “bánh” bột chắc, đều, đẹp mắt trong lọ.",
    "Viên tan nhanh trong miệng, bột hít khô, và để hỗn dịch kháng acid không bị đặc quánh."
   ],
   "Ngoài ra, khi truyền tĩnh mạch với liều lớn, manitol là thuốc lợi tiểu thẩm thấu, dùng để giảm áp lực trong sọ hoặc trong mắt."
  ],
  "thuoc-nao": [
   "Viên nén, viên nhai, viên ngậm dưới lưỡi, viên tan trong miệng, bột hít, bột pha tiêm, thuốc nhỏ mắt; thực phẩm."
  ],
  "an-toan": [
   "Manitol hầu như không được ruột hấp thu. WHO không đặt giới hạn lượng ăn hằng ngày khi dùng làm chất tạo ngọt.",
   "Phần lớn tác dụng phụ được báo cáo là khi truyền manitol liều điều trị. Lượng dùng làm tá dược nhỏ hơn nhiều nên ít gặp tác dụng phụ hơn.",
   "Ăn uống nhiều manitol có thể gây tiêu chảy do nó kéo nước vào ruột. Theo Handbook, thực phẩm có thể khiến người ăn trên 20 g manitol mỗi ngày phải ghi trên nhãn rằng dùng quá nhiều có thể gây nhuận tràng."
  ],
  "page": 424,
  "vnPage": 410
 },
 "triglycerid-chuoi-trung-binh-mct": {
  "la-gi": [
   "Triglycerid chuỗi trung bình, hay dầu MCT (còn gọi là dầu dừa phân đoạn), là chất lỏng dạng dầu không màu đến vàng nhạt, gần như không mùi không vị. Nó được tách từ dầu dừa: thuỷ phân dầu, chưng cất lấy các acid béo có chuỗi ngắn hơn (chủ yếu acid caprylic và capric), rồi gắn lại với glycerin."
  ],
  "vai-tro": [
   "Nhiều hoạt chất không tan trong nước hoặc dễ hỏng khi gặp nước, ví dụ vitamin D. Dầu MCT là dung môi dầu để hoà tan hoặc phân tán những chất này, làm nền cho nhũ tương, dung dịch dầu và hỗn dịch uống.",
   "So với dầu thường, dầu MCT thoa lên da dễ tán, không để lại lớp nhờn bóng, thấm tốt và bền, ít bị ôi. Người ta tránh đựng nó trong bao bì polystyren (PS) vì chất này làm bao bì nứt, và cũng tránh PE tỷ trọng cao vì dầu dễ thấm ra ngoài; bao bì an toàn là thuỷ tinh, kim loại, PE tỷ trọng thấp hay PP. Trong thuốc tiêm truyền, nó là một phần của nhũ tương nuôi dưỡng tĩnh mạch.",
   "Dầu MCT còn được dùng làm thức ăn cho người kém hấp thu chất béo (ví dụ bệnh xơ nang), vì nó dễ tiêu hơn dầu ăn thường."
  ],
  "thuoc-nao": [
   "Viên nang và viên bao đường (làm chất độn), nhũ tương, dung dịch và hỗn dịch uống, thuốc tiêm truyền, thuốc đạn, các chế phẩm dùng ngoài da."
  ],
  "an-toan": [
   "Handbook xem dầu MCT gần như không độc và không gây kích ứng. Thử dán lên da hơn 100 người, cả da lành lẫn da chàm, không thấy kích ứng; nó cũng không kích ứng mắt.",
   "Ở người ăn theo chế độ dựa trên dầu MCT (lượng lớn hơn rất nhiều so với trong thuốc), có báo cáo đau bụng và tiêu chảy."
  ],
  "page": 429,
  "vnPage": 642
 },
 "meglumin": {
  "la-gi": [
   "Meglumin là một base hữu cơ, dạng bột tinh thể trắng đến hơi vàng. Nó được làm từ glucose và methylamin, nên về cấu tạo nó gần với đường.",
   "Bạn có thể thấy chữ “meglumin” trong tên một số thuốc cản quang dùng khi chụp X-quang."
  ],
  "vai-tro": [
   "Meglumin dùng để điều chỉnh pH và giúp hoạt chất tan được trong nước. Nhiều hoạt chất là acid, khó tan; khi kết hợp với meglumin, chúng tạo thành muối tan tốt hơn nhiều.",
   "Ứng dụng chính là làm các muối tan được của thuốc cản quang chứa iod. Thuốc cản quang phải tan hoàn toàn mới tiêm vào mạch máu được."
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc tiêm, đặc biệt là thuốc cản quang; ngoài ra có trong một số viên nén."
  ],
  "an-toan": [
   "Meglumin được dùng rộng rãi trong thuốc tiêm. Handbook xem nó không độc ở lượng thường dùng làm tá dược.",
   "Về bảo quản, meglumin không hợp với nhôm, đồng, acid vô cơ và chất oxy hoá, nên nguyên liệu thường được đựng trong thùng thép không gỉ."
  ],
  "page": 431,
  "vnPage": 413
 },
 "menthol": {
  "la-gi": [
   "Menthol là tinh thể không màu có mùi bạc hà rất đặc trưng. Menthol tự nhiên (dạng l-menthol) là thành phần chính của tinh dầu bạc hà và được chiết từ đó; người ta cũng tổng hợp được.",
   "Menthol có mặt khắp nơi: kem đánh răng, nước súc miệng, bánh kẹo, kẹo cao su, nước hoa và nhiều sản phẩm vệ sinh cá nhân."
  ],
  "vai-tro": [
   "Menthol vừa tạo mùi vị bạc hà vừa tạo cảm giác mát. Cảm giác mát này không phải do nhiệt độ thật sự giảm: menthol tác động thẳng vào các thụ thể cảm nhận lạnh trên da và niêm mạc, khiến não “tưởng” là đang lạnh.",
   "Vì vậy nó được thêm vào thuốc uống để dễ uống hơn, và vào thuốc bôi để tạo cảm giác dễ chịu. Trong viên nén, menthol thường được hoà vào cồn rồi phun lên hạt bột. Nó cũng được nghiên cứu như chất giúp thuốc thấm qua da. Menthol không hợp với một số chất như phenol, camphor, cloral hydrat và thymol (trộn chung dễ chảy lỏng)."
  ],
  "thuoc-nao": [
   "Thuốc hít, siro, hỗn dịch uống, viên nén, kem, lotion và thuốc mỡ bôi da; kem đánh răng, nước súc miệng, xịt miệng."
  ],
  "an-toan": [
   "Ở lượng dùng làm hương liệu, menthol hầu như không gây kích ứng. WHO đặt lượng ăn chấp nhận được hằng ngày đến 0,4 mg cho mỗi kg cân nặng.",
   "Hít hoặc nuốt một lượng lớn có thể gây phản ứng nặng: đau bụng dữ dội, buồn nôn, nôn, chóng mặt, buồn ngủ, mất điều hoà vận động, thậm chí hôn mê. Một số người bị dị ứng khi bôi menthol lên da; một nghiên cứu ở Ba Lan thấy khoảng 1% người được thử nhạy cảm với menthol."
  ],
  "luu-y": [
   "Trẻ sơ sinh và trẻ nhỏ: Handbook ghi nhận các trường hợp trẻ ngừng thở và lả đi ngay sau khi bôi menthol vào lỗ mũi. Đừng bôi dầu hay kem có menthol vào mũi trẻ.",
   "Người từng dị ứng với menthol hoặc bạc hà nên đọc kỹ thành phần trước khi dùng thuốc bôi, thuốc uống."
  ],
  "page": 433,
  "vnPage": 416
 },
 "methionin": {
  "la-gi": [
   "Methionin là một acid amin thiết yếu, tức là cơ thể không tự làm ra được mà phải lấy từ thức ăn. Nó là bột tinh thể trắng hoặc tinh thể không màu."
  ],
  "vai-tro": [
   "Trong thuốc uống, methionin được dùng làm chất tạo vị. Trong thuốc tiêm, nó giúp giữ pH ổn định. Nó cũng được thử nghiệm làm chất chống oxy hoá, giúp bảo vệ các thuốc kháng thể khỏi bị hỏng.",
   "Ngoài vai trò tá dược, methionin còn là hoạt chất: nó được dùng trong ngộ độc paracetamol để bảo vệ gan, và vì thế đôi khi được cho sẵn vào viên paracetamol. Nó cũng có trong dịch truyền acid amin nuôi dưỡng."
  ],
  "thuoc-nao": [
   "Viên nén uống, thuốc tiêm và bột pha tiêm, dịch truyền nuôi dưỡng."
  ],
  "an-toan": [
   "Methionin được dùng trong thuốc uống. Handbook ghi rằng dạng tinh khiết hơi độc nếu nuốt hoặc tiêm vào ổ bụng với lượng lớn, nhưng đó là liều thử trên động vật, cao hơn rất nhiều so với lượng làm tá dược."
  ],
  "page": 436
 },
 "methylcellulose": {
  "la-gi": [
   "Methylcellulose được làm từ cellulose của bột gỗ, xử lý để gắn thêm nhóm methyl. Nó là bột hoặc hạt dạng sợi màu trắng, gần như không mùi không vị. Trong nước lạnh, nó trương lên từ từ thành dung dịch keo sánh. Mã phụ gia thực phẩm là E461.",
   "Có nhiều loại methylcellulose, khác nhau ở độ nhớt khi pha thành dung dịch."
  ],
  "vai-tro": [
   "Methylcellulose là tá dược “đa năng”:",
   [
    "trong viên nén: loại nhớt thấp làm tá dược dính giữ bột thành viên; loại nhớt cao giúp viên rã ra, hoặc tạo khung giúp thuốc giải phóng từ từ;",
    "bao viên: lớp màng mỏng che vị khó chịu của thuốc, hoặc bịt kín nhân viên trước khi bao đường;",
    "trong hỗn dịch và siro: làm nước nhớt hơn để bột thuốc chậm lắng, thay cho siro đường;",
    "trong kem, gel: làm đặc; trong nhũ tương: giúp dầu và nước trộn đều."
   ],
   "Ngoài ra, methylcellulose liều lớn chính là thuốc nhuận tràng tạo khối: nó không bị tiêu hoá, hút nước làm phân mềm và nhiều hơn."
  ],
  "thuoc-nao": [
   "Viên nén, viên bao, hỗn dịch uống, kem, gel, thuốc nhỏ mắt, thuốc tiêm, thuốc nhỏ mũi; thực phẩm và mỹ phẩm."
  ],
  "an-toan": [
   "Handbook xem methylcellulose không độc, không gây dị ứng và không gây kích ứng. Nó không được tiêu hoá hay hấp thu, nên không cung cấp năng lượng. WHO không đặt giới hạn lượng ăn hằng ngày.",
   "Ăn quá nhiều có thể gây đầy hơi, chướng bụng tạm thời. Các tác dụng phụ này chủ yếu gặp khi dùng làm thuốc nhuận tràng liều lớn, không đáng kể khi chỉ làm tá dược. Về bào chế, methylcellulose không hợp với một số chất như phenol, tanin và các paraben (methylparaben, propylparaben); dung dịch của nó cũng nên có chất bảo quản kháng khuẩn."
  ],
  "luu-y": [
   "Khi uống methylcellulose làm thuốc nhuận tràng, hãy uống kèm đủ nước. Nuốt mà thiếu nước có thể gây tắc thực quản, vì chất này trương phồng lên."
  ],
  "page": 438,
  "vnPage": 420
 },
 "methylparaben": {
  "la-gi": [
   "Methylparaben là tinh thể không màu hoặc bột trắng, gần như không mùi, vị hơi cay nóng. Nó thuộc họ paraben, được làm từ acid p-hydroxybenzoic và methanol. Mã phụ gia thực phẩm là E218.",
   "Đây là chất bảo quản được dùng nhiều nhất trong mỹ phẩm, và rất hay gặp trên nhãn thuốc, thực phẩm."
  ],
  "vai-tro": [
   "Siro, kem, thuốc nhỏ mũi… thường được mở ra dùng nhiều lần. Mỗi lần mở nắp, vi khuẩn và nấm mốc từ không khí, từ tay, từ muỗng có thể lọt vào. Methylparaben được thêm vào để kìm sự phát triển của chúng, giữ thuốc an toàn cho đến hết hạn.",
   "Paraben tác dụng mạnh nhất với nấm men và nấm mốc. Methylparaben là loại yếu nhất trong họ paraben, nên thường được phối hợp với propylparaben hoặc các paraben khác để mạnh hơn. Nó bền ở pH khoảng 3 đến 6 (chịu được hấp tiệt trùng) nhưng bị thuỷ phân nhanh khi pH trên 8, và tác dụng giảm khi có polysorbat 80."
  ],
  "thuoc-nao": [
   "Siro, hỗn dịch, dung dịch uống, kem, thuốc mỡ, thuốc nhỏ mũi, thuốc đặt âm đạo, viên nén, viên nang; mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Handbook ghi rằng paraben không gây đột biến gen, không gây quái thai và không gây ung thư. Dị ứng với paraben ít gặp so với mức độ phổ biến của chúng.",
   "Phản ứng hay gặp nhất là viêm da tiếp xúc (ngứa, đỏ da chỗ bôi) xuất hiện chậm, chủ yếu khi bôi ngoài da. Hiếm hơn, có phản ứng dị ứng tức thì sau khi tiêm thuốc có paraben.",
   "Theo Handbook (2009), paraben ngày nay thường được xem là không phù hợp cho thuốc tiêm và thuốc nhỏ mắt vì có thể gây kích ứng. WHO đặt tổng lượng ăn chấp nhận được hằng ngày cho methyl-, ethyl- và propylparaben đến 10 mg cho mỗi kg cân nặng."
  ],
  "luu-y": [
   "Người từng bị dị ứng hoặc viêm da với paraben nên đọc kỹ thành phần trước khi dùng kem, thuốc bôi.",
   "Trẻ sơ sinh bị vàng da: Handbook nêu lo ngại về methylparaben trong thuốc tiêm cho trẻ sơ sinh, vì nó có thể ảnh hưởng đến cách bilirubin (chất gây vàng da) gắn trong máu."
  ],
  "page": 441,
  "vnPage": 424
 },
 "dau-vo-co-parafin-long": {
  "la-gi": [
   "Dầu vô cơ (còn gọi parafin lỏng, dầu vô cơ) là chất lỏng dạng dầu trong suốt, không màu, sánh, gần như không mùi không vị. Nó là hỗn hợp các hydrocarbon được chưng cất và tinh chế kỹ từ dầu mỏ.",
   "Nó có mặt trong rất nhiều mỹ phẩm và một số thực phẩm."
  ],
  "vai-tro": [
   "Công dụng chính là trong thuốc bôi: dầu vô cơ tạo một lớp mỏng trên da, giữ nước không bốc hơi, nên da mềm hơn (tác dụng làm mềm da). Nó là thành phần của nền thuốc mỡ, kem và nhũ tương.",
   "Nó cũng dùng làm dung môi, làm chất bôi trơn khi sản xuất viên nén và viên nang, và giúp thuốc đạn bơ cacao dễ tách khuôn. Trong thuốc mắt, nó giúp bôi trơn bề mặt mắt.",
   "Khi uống, dầu vô cơ là thuốc nhuận tràng làm trơn và mềm phân, vì ruột gần như không hấp thu nó."
  ],
  "thuoc-nao": [
   "Thuốc mỡ tra mắt, thuốc nhỏ tai, kem, sữa dưỡng, thuốc mỡ bôi da; một số viên nén, viên nang; thuốc nhuận tràng."
  ],
  "an-toan": [
   "Dùng ngoài da, dầu vô cơ rất hiếm khi gây dị ứng.",
   "Dùng đường uống lâu ngày có thể làm ăn kém ngon và cản trở hấp thu các vitamin tan trong dầu (A, D, E, K). Uống hoặc thụt liều cao có thể làm dầu rỉ ra hậu môn và gây kích ứng. Handbook ghi rằng dùng nó làm thuốc nhuận tràng đường uống là không nên. Sách tiếng Việt cũng ghi liều nhuận tràng thường là 45 đến 120 ml mỗi ngày và nay đang được bỏ dần.",
   "Tác dụng phụ nặng nhất là viêm phổi do hít phải dầu: dầu có thể lọt vào phế quản mà không gây phản xạ ho. Nguy cơ này đã giảm nhiều từ khi ít dùng dầu vô cơ trong thuốc nhỏ mũi."
  ],
  "luu-y": [
   "Trẻ rất nhỏ, người cao tuổi và người bệnh nặng, suy kiệt: Handbook khuyên không nên dùng sản phẩm có dầu vô cơ cho các nhóm này, vì nguy cơ hít phải dầu vào phổi."
  ],
  "page": 445,
  "vnPage": 228
 },
 "dau-vo-co-nhe-parafin-long-nhe": {
  "la-gi": [
   "Dầu vô cơ nhẹ (còn gọi parafin lỏng nhẹ) là loại dầu loãng hơn và nhẹ hơn dầu vô cơ thường. Nó là chất lỏng trong suốt, không màu, gần như không mùi không vị, được chưng cất và tinh chế từ dầu mỏ."
  ],
  "vai-tro": [
   "Công dụng giống dầu vô cơ thường: chủ yếu làm mềm da trong nền thuốc mỡ, vì nó giữ một lớp mỏng trên da để nước không bay hơi. Nó còn được dùng:",
   [
    "trong thuốc mắt;",
    "trong kem dạng nhũ tương;",
    "làm dung môi và chất bôi trơn cho viên nén, viên nang;",
    "làm dung môi và chất giúp thuốc thấm qua da trong miếng dán."
   ]
  ],
  "thuoc-nao": [
   "Thuốc mỡ tra mắt, thuốc nhỏ tai, kem, sữa dưỡng, thuốc mỡ, miếng dán qua da, viên nén, viên nang; mỹ phẩm và một số thực phẩm."
  ],
  "an-toan": [
   "FDA (Mỹ) xem dầu vô cơ là an toàn khi dùng trực tiếp trong thực phẩm. Tuy vậy, uống liều lớn hoặc dùng lâu có thể có hại: làm ăn kém ngon và cản trở hấp thu các vitamin tan trong dầu. Dầu này dễ bị oxy hoá khi gặp nhiệt và ánh sáng, nên có thể thêm chất chống oxy hoá như BHT hoặc alpha-tocopherol; nó tiệt trùng được bằng nhiệt khô."
  ],
  "luu-y": [
   "Trẻ nhũ nhi và trẻ em: Handbook khuyên không cho trẻ uống hoặc nhỏ mũi sản phẩm có dầu vô cơ, vì có thể gây viêm phổi do hít phải dầu."
  ],
  "page": 447,
  "vnPage": 231
 },
 "dau-vo-co-va-alcol-lanolin": {
  "la-gi": [
   "Đây là hỗn hợp có sẵn: alcol lanolin (chiết từ mỡ lông cừu) được hoà tan trong dầu vô cơ. Nó là chất lỏng dạng dầu màu vàng nhạt, có mùi nhẹ đặc trưng."
  ],
  "vai-tro": [
   "Kem là hỗn hợp dầu và nước, hai thứ vốn không chịu trộn lẫn. Hỗn hợp này giúp chúng hoà vào nhau và giữ không tách lớp (chất nhũ hoá), đồng thời làm mềm da.",
   "Nó là chất nhũ hoá chính trong kem và sữa dưỡng kiểu “nước trong dầu” (cảm giác béo, đậm), và là chất nhũ hoá phụ, giúp ổn định, trong kem kiểu “dầu trong nước” (cảm giác nhẹ, dễ tán)."
  ],
  "thuoc-nao": [
   "Kem, sữa dưỡng và thuốc bôi ngoài da; mỹ phẩm."
  ],
  "an-toan": [
   "Handbook xem hỗn hợp này gần như không độc và không gây kích ứng."
  ],
  "luu-y": [
   "Người dị ứng với lanolin (mỡ lông cừu): phần alcol lanolin có thể gây kích ứng da và dị ứng ở một số người.",
   "Về bào chế, alcol lanolin không hợp với than hoạt, ichthammol, phenol và resorcinol."
  ],
  "page": 449,
  "vnPage": 233
 },
 "monoethanolamin": {
  "la-gi": [
   "Monoethanolamin là chất lỏng trong, không màu hoặc vàng nhạt, độ nhớt vừa phải, có mùi giống amoniac nhẹ. Nó được sản xuất trong công nghiệp hoá chất từ ethylen oxyd và amoniac."
  ],
  "vai-tro": [
   "Trong thuốc, nó chủ yếu dùng để điều chỉnh pH (tính kiềm) và giúp tạo nhũ tương. Nó cũng là dung môi cho chất béo và giúp ổn định một số dung dịch tiêm.",
   "Monoethanolamin còn được dùng để tạo muối với hoạt chất. Phổ biến nhất là ethanolamin oleat, một thuốc tiêm làm xơ hoá tĩnh mạch. Muối với vitamin C từng được dùng để tiêm bắp, còn salicylat của nó dùng chữa đau khớp."
  ],
  "thuoc-nao": [
   "Thuốc tiêm và thuốc bôi, thường ở dạng đã được trung hoà."
  ],
  "an-toan": [
   "Ở dạng nguyên chất, monoethanolamin là chất ăn mòn và gây kích ứng. Nhưng khi đã được trung hoà trong thuốc tiêm hoặc thuốc bôi, Handbook ghi rằng nó thường không gây tác dụng phụ, dù đã có báo cáo phản ứng dị ứng. Các muối của nó được xem là ít độc hơn chính nó.",
   "Về bảo quản, monoethanolamin rất hút ẩm và kém bền khi gặp ánh sáng; người ta thường đựng trong thùng thép không gỉ vì đồng, kẽm, sắt bị nó ăn mòn."
  ],
  "page": 450,
  "vnPage": 429
 },
 "natri-glutamat-bot-ngot": {
  "la-gi": [
   "Đây chính là bột ngọt (mì chính) trong bếp nhà bạn: tinh thể hoặc bột trắng, gần như không mùi, vị umami như vị thịt. Nó là muối natri của acid glutamic, một acid amin có trong tự nhiên, và thường được sản xuất bằng cách lên men nguồn đường như rỉ đường củ cải, mía hay sắn. Mã phụ gia thực phẩm là E621."
  ],
  "vai-tro": [
   "Trong thuốc uống, natri glutamat dùng để tăng vị và làm chất đệm giữ pH. Ví dụ:",
   [
    "dùng cùng đường để thuốc đắng dễ uống hơn;",
    "làm giảm vị tanh kim loại của siro chứa sắt."
   ],
   "Nó cũng có mặt trong một số vắc xin sống tiêm dưới da, ví dụ vắc xin sởi – quai bị – rubella – thuỷ đậu."
  ],
  "thuoc-nao": [
   "Siro, dung dịch uống, một số vắc xin; và rất nhiều thực phẩm."
  ],
  "an-toan": [
   "Bột ngọt từng gây tranh cãi vì “hội chứng nhà hàng Trung Hoa”: một số người kể bị tê, nóng rát, căng mặt, tức ngực sau khi ăn. Tuy vậy, các thử nghiệm mù có đối chứng không tái hiện được hội chứng này như mô tả ban đầu, và triệu chứng có thể chỉ do khó tiêu.",
   "Theo Handbook (2009), FDA (Mỹ) cho rằng bột ngọt an toàn với hầu hết mọi người ở mức dùng thông thường, và hiện chưa có bằng chứng lâm sàng thuyết phục rằng nó có hại ở mức có trong thực phẩm. Một số phản ứng có thể phụ thuộc liều khi ăn nhiều gram một lúc."
  ],
  "luu-y": [
   "Người phải ăn nhạt (bệnh tim, thận, tăng huyết áp): mỗi gram natri glutamat chứa khoảng 5,3 mmol natri, nên cũng cần tính vào tổng lượng muối."
  ],
  "page": 452
 },
 "monothioglycerol": {
  "la-gi": [
   "Monothioglycerol là chất lỏng sánh, không màu hoặc vàng nhạt, hút ẩm, có mùi lưu huỳnh nhẹ. Về cấu tạo, nó giống glycerin nhưng có một nhóm chứa lưu huỳnh."
  ],
  "vai-tro": [
   "Một số hoạt chất trong thuốc tiêm bị oxy hoá, tức là “gỉ” đi khi gặp oxy, làm thuốc mất tác dụng hoặc đổi màu. Monothioglycerol được thêm vào để bị oxy hoá trước, che chắn cho hoạt chất. Nó cũng có một ít tác dụng kháng khuẩn.",
   "Trong mỹ phẩm, nó được dùng nhiều trong kem tẩy lông."
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc tiêm (tiêm bắp, tiêm tĩnh mạch); ngoài ra là thuốc bôi và mỹ phẩm."
  ],
  "an-toan": [
   "Ở nồng độ dùng làm tá dược, Handbook xem monothioglycerol tương đối không độc và không gây kích ứng.",
   "Ở dạng nguyên chất chưa pha loãng, nó được xem là chất độc khi tiêm vào tĩnh mạch hoặc ổ bụng, và đã có báo cáo gây đột biến gen. Đây là mối lo về an toàn khi xử lý nguyên liệu, không phải lượng nhỏ trong thuốc."
  ],
  "page": 454
 },
 "acid-myristic": {
  "la-gi": [
   "Acid myristic là một acid béo, dạng chất rắn kết tinh màu trắng, hơi nhờn, mùi nhẹ. Nó có tự nhiên trong bơ hạt nhục đậu khấu và trong hầu hết mỡ động vật, dầu thực vật."
  ],
  "vai-tro": [
   "Trong thuốc, acid myristic dùng để:",
   [
    "giúp dầu và nước trộn đều (nhũ hoá) trong kem;",
    "giúp hoạt chất thấm qua da tốt hơn, đã được thử trong miếng dán và thuốc bôi;",
    "làm chất bôi trơn cho viên nén và viên nang."
   ]
  ],
  "thuoc-nao": [
   "Viên nang uống, kem và thuốc bôi ngoài da."
  ],
  "an-toan": [
   "Ở lượng dùng làm tá dược, Handbook xem acid myristic không độc và không gây kích ứng. Ở nồng độ cao, nó có thể kích ứng mắt và da; tiêm thẳng vào tĩnh mạch thì độc."
  ],
  "page": 455
 },
 "alcol-myristylic": {
  "la-gi": [
   "Alcol myristylic là một “alcol béo”: chất rắn kết tinh màu trắng, mùi sáp. Dù tên có chữ alcol, nó không phải là cồn uống hay cồn sát trùng, mà là chất béo dạng sáp. Nó có tự nhiên trong sáp cá nhà táng và cũng được tổng hợp."
  ],
  "vai-tro": [
   "Trong kem và sữa dưỡng, alcol myristylic làm mềm da, làm đặc kem và giúp nhũ tương ổn định, không tách lớp.",
   "Nó cũng được nghiên cứu như chất giúp thuốc thấm qua da trong miếng dán, và để làm các túi siêu nhỏ chứa thuốc giải phóng chậm hơn."
  ],
  "thuoc-nao": [
   "Kem, sữa dưỡng, hỗn dịch bôi ngoài da; một số viên nén giải phóng kéo dài."
  ],
  "an-toan": [
   "Handbook ghi rằng alcol myristylic gây kích ứng da người. Ví dụ, khi thử dán ở nồng độ 10% đã thấy kích ứng, nên người ta khuyên chỉ thử ở 5%. Đã có một số báo cáo dị ứng tiếp xúc.",
   "Với chất nguyên chất, Handbook ghi nó hơi độc khi nuốt và có dữ liệu thử nghiệm gợi ý khả năng gây khối u. Những dữ liệu này nói về chất nguyên chất, không phải lượng nhỏ trong kem."
  ],
  "luu-y": [
   "Người có da nhạy cảm hoặc từng bị viêm da tiếp xúc: nếu bị đỏ, ngứa sau khi bôi một loại kem, hãy xem thành phần có alcol myristylic (myristyl alcohol) không."
  ],
  "page": 456
 },
 "neohesperidin-dihydrochalcon-nhdc": {
  "la-gi": [
   "Neohesperidin dihydrochalcon (viết tắt NHDC) là bột trắng hoặc trắng ngà, vị cực ngọt: khoảng 1.500–1.800 lần ngọt hơn đường kính. Nó được tổng hợp từ neohesperidin (chất đắng có trong cam đắng Seville) hoặc naringin, bằng cách hydro hoá. Mã phụ gia thực phẩm là E959."
  ],
  "vai-tro": [
   "NHDC là chất làm ngọt và chất tăng vị. Trong thuốc, nó đặc biệt có ích để che vị đắng của một số hoạt chất như kháng sinh, vitamin và thuốc kháng acid. Vì quá ngọt, chỉ cần một lượng cực nhỏ.",
   "Vị ngọt của nó kéo dài và hơi giống vị bạc hà ở hậu vị. Dùng chung với chất ngọt khác (aspartam, acesulfam K, saccharin, đường rượu) thì độ ngọt tăng hơn cộng lại."
  ],
  "thuoc-nao": [
   "Thuốc uống như thuốc kháng acid, kháng sinh dạng uống, vitamin; thực phẩm và kẹo cao su."
  ],
  "an-toan": [
   "Các nghiên cứu trên động vật cho thấy NHDC không độc, không gây quái thai và không gây ung thư ở mức dùng trong thực phẩm và thuốc. Ở châu Âu, lượng ăn chấp nhận được hằng ngày là đến 5 mg cho mỗi kg cân nặng."
  ],
  "page": 458
 },
 "neotam": {
  "la-gi": [
   "Neotam là bột trắng, không mùi, vị cực ngọt: khoảng 7.000–13.000 lần ngọt hơn đường kính và 30–60 lần ngọt hơn aspartam. Theo Handbook (2009), đây là chất ngọt nhân tạo ngọt nhất hiện có. Nó được làm từ aspartam."
  ],
  "vai-tro": [
   "Neotam tạo vị ngọt “sạch”, không để lại hậu vị đắng hay tanh kim loại như saccharin. Vì chỉ cần lượng cực nhỏ, nó gần như không cung cấp năng lượng.",
   "Ở lượng chưa đủ để thấy ngọt, nó còn làm hương bạc hà hay dâu rõ hơn."
  ],
  "thuoc-nao": [
   "Chủ yếu là đồ uống và thực phẩm; theo Handbook (2009), Ấn Độ đã cho phép dùng trong thuốc."
  ],
  "an-toan": [
   "Các nghiên cứu trên động vật và người cho thấy neotam tương đối không độc, không gây quái thai và không gây ung thư. Handbook ghi rằng nó được xem là an toàn cho phụ nữ mang thai, cho con bú, trẻ em và người đái tháo đường.",
   "Cơ thể chuyển neotam thành dạng mất nhóm ester và một ít methanol, rồi thải gần hết qua nước tiểu và phân."
  ],
  "hoi-nhanh": [
   "Neotam làm từ aspartam, vậy người bị phenylceton niệu (PKU) có phải tránh không? Theo Handbook, neotam không phải ghi nhãn cảnh báo riêng cho người PKU như aspartam, vì nó không phân huỷ theo cách của aspartam. Dù vậy, người PKU vẫn nên hỏi bác sĩ về chế độ ăn của mình."
  ],
  "page": 460
 },
 "nitrogen-nito": {
  "la-gi": [
   "Nitơ là chất khí không màu, không mùi, không vị, không cháy và rất ít phản ứng. Nó chiếm khoảng 78% không khí bạn đang thở. Người ta lấy nitơ bằng cách hoá lỏng không khí rồi chưng cất tách ra. Mã phụ gia thực phẩm là E941."
  ],
  "vai-tro": [
   "Nitơ có hai việc chính trong thuốc:",
   [
    "Đuổi oxy ra ngoài: nhiều hoạt chất bị oxy trong không khí làm hỏng. Nhà sản xuất sục nitơ vào dung dịch và bơm nitơ vào khoảng trống trên miệng ống tiêm, lọ thuốc trước khi hàn kín. Giống như gói bánh snack được bơm khí nitơ để bánh lâu ôi.",
    "Làm khí đẩy cho bình xịt bôi ngoài da: khí nén trong bình đẩy thuốc ra khi bạn bấm van. Áp suất khí giảm dần khi dùng, và nếu cầm bình ngược chiều thì khí có thể xả hết mà thuốc vẫn còn đọng trong bình."
   ],
   "Nitơ không tan trong nước và dung môi nên nằm riêng, không lẫn vào thuốc."
  ],
  "thuoc-nao": [
   "Ống và lọ thuốc tiêm, xịt mũi, dung dịch uống, bình xịt và bọt bôi ngoài da; nhiều thực phẩm đóng gói."
  ],
  "an-toan": [
   "Handbook xem nitơ không độc và không gây kích ứng. Nguy hiểm duy nhất là gây ngạt khi hít phải lượng lớn, vì nó chiếm chỗ của oxy. Đây là chuyện của người làm việc với bình khí, không phải người dùng thuốc."
  ],
  "page": 461,
  "vnPage": 494
 },
 "dinito-oxyd-khi-cuoi": {
  "la-gi": [
   "Dinitơ oxyd, thường gọi là “khí cười”, là chất khí không màu, không mùi, vị hơi ngọt, không cháy. Nó được điều chế bằng cách đun nóng amoni nitrat. Mã phụ gia thực phẩm là E942."
  ],
  "vai-tro": [
   "Khi làm tá dược, khí cười là khí nén dùng để đẩy thuốc ra khỏi bình xịt bôi ngoài da. Khí nén có ưu điểm rẻ, ít độc, gần như không mùi vị. Nhược điểm là áp suất giảm dần khi dùng, nên tia xịt cuối bình yếu hơn đầu bình; nếu cầm bình sai chiều thì khí xịt hết mà thuốc vẫn còn trong bình.",
   "Nhưng khí cười được biết đến nhiều hơn với vai trò là thuốc: một thuốc gây mê và giảm đau dạng hít. Hỗn hợp 50% khí cười và 50% oxy được dùng phổ biến để giảm đau. Khi dùng làm thuốc mê, nó còn làm giãn cơ nhẹ."
  ],
  "thuoc-nao": [
   "Bình xịt bôi ngoài da; khí gây mê, giảm đau dạng hít trong bệnh viện."
  ],
  "an-toan": [
   "Các báo cáo tác dụng phụ chủ yếu liên quan đến dùng khí cười làm thuốc gây mê, giảm đau, khi người bệnh hít một lượng lớn, chứ không phải khi nó làm khí đẩy.",
   "Biến chứng chính là thiếu oxy, vì thế khi dùng làm thuốc nó luôn được trộn với oxy. Hít kéo dài cũng có thể gây hại."
  ],
  "page": 463,
  "vnPage": 496
 },
 "octyldodecanol": {
  "la-gi": [
   "Octyldodecanol là một chất lỏng sánh như dầu, trong, không màu hoặc hơi vàng. Về hoá học, đây là một “alcol béo”: phân tử dài giống chất béo nhưng có một đầu alcol. Người ta tạo ra nó bằng cách ghép hai phân tử alcol decylic lại với nhau; một lượng nhỏ cũng có sẵn trong cây cỏ.",
   "Bạn dễ gặp tên này trên nhãn kem dưỡng và mỹ phẩm, vì nó được dùng rất nhiều trong ngành mỹ phẩm."
  ],
  "vai-tro": [
   "Trong thuốc, octyldodecanol chủ yếu có mặt trong các dạng bôi ngoài da, với các việc chính:",
   [
    "làm mềm và làm trơn da (tá dược làm mềm): để lại một lớp mỏng giúp da bớt khô, kem tán đều, dễ xoa;",
    "giúp dầu và nước trộn được vào nhau (nhũ hoá) và làm kem đục, mịn hơn;",
    "làm dung môi hoà tan một số hoạt chất khó tan trong nước."
   ],
   "Các nhà nghiên cứu cũng đã thử dùng nó để giúp thuốc bôi thấm qua da tốt hơn, nhưng đó mới là hướng nghiên cứu."
  ],
  "thuoc-nao": [
   "Kem, thuốc mỡ, nhũ tương bôi da; theo Handbook (2009), ở Mỹ nó có trong cả chế phẩm qua da và đặt âm đạo."
  ],
  "an-toan": [
   "Handbook xếp octyldodecanol vào nhóm thường được xem là không độc và không gây kích ứng ở lượng dùng làm tá dược. Thử trên động vật cho thấy độc tính khi uống và khi bôi đều thấp, và chỉ gây kích ứng mắt nhẹ, thoáng qua hoặc không gây kích ứng.",
   "Tuy vậy, một số nguồn mô tả octyldodecanol ở dạng nguyên chất, chưa pha loãng, có thể kích ứng mắt và kích ứng da mạnh. Trong thuốc, nó luôn được pha cùng các thành phần khác."
  ],
  "page": 465
 },
 "acid-oleic": {
  "la-gi": [
   "Acid oleic là một acid béo tự nhiên, dạng chất lỏng sánh như dầu, màu vàng nhạt đến nâu nhạt, có mùi và vị giống mỡ lợn. Đây là acid béo chiếm phần lớn trong dầu ô liu. Acid oleic dùng làm thuốc thường lẫn thêm ít acid béo khác như acid stearic, acid palmitic.",
   "Để ngoài không khí, acid oleic từ từ hút oxy, sẫm màu và nặng mùi hơn, nên phải đựng trong lọ đầy, kín, tránh ánh sáng."
  ],
  "vai-tro": [
   "Acid oleic là chất nhũ hoá, tức là chất giúp dầu và nước hoà vào nhau. Nó được dùng như vậy trong thực phẩm và trong thuốc bôi.",
   "Việc thứ hai là giúp thuốc thấm qua da. Lớp ngoài cùng của da là hàng rào chắn rất chặt; acid oleic làm hàng rào này “lỏng” ra một chút để hoạt chất trong miếng dán hay gel đi vào được. Vì vậy nó hay có mặt trong thuốc qua da.",
   "Ngoài ra, acid oleic còn là một phần của dịch dầu bên trong viên nang mềm và của các hệ tự nhũ hoá, giúp thuốc khó tan trong nước được hấp thu tốt hơn."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): bình xịt hít, xịt mũi, viên nén, viên nang, kem, gel và miếng dán qua da."
  ],
  "an-toan": [
   "Acid oleic được dùng trong thuốc uống và thuốc bôi, và có trong thực phẩm. WHO không đặt giới hạn lượng ăn vào hằng ngày cho các muối calci, natri, kali của acid oleic, vì lượng có sẵn trong thức ăn không gây hại cho sức khoẻ.",
   "Những điểm Handbook lưu ý: trong ống nghiệm, acid oleic làm vỡ hồng cầu, nên tiêm vào tĩnh mạch hoặc nuốt một lượng lớn có thể gây hại. Nó cũng kích ứng da ở mức vừa phải và không được dùng trong thuốc nhỏ mắt."
  ],
  "page": 466,
  "vnPage": 64
 },
 "alcol-oleylic": {
  "la-gi": [
   "Alcol oleylic là một alcol béo dạng lỏng sánh, màu vàng nhạt. Nó là hỗn hợp các alcol béo mạch dài, có thể lấy từ mỡ động vật hoặc từ dầu thực vật. Về cấu tạo, nó là “họ hàng” của acid oleic: cùng bộ khung, chỉ khác đầu phân tử."
  ],
  "vai-tro": [
   "Alcol oleylic chủ yếu dùng trong thuốc bôi ngoài da. Nó làm mềm da, giúp dầu và nước trộn vào nhau, và giúp hoạt chất thấm qua da tốt hơn. Vì vậy nó được dùng trong các thuốc qua da (miếng dán, gel đưa thuốc qua da).",
   "Handbook còn ghi nó từng được dùng trong bình xịt hít có insulin và albuterol (salbutamol), và trong một số dạng tiêm phân huỷ sinh học đang được phát triển."
  ],
  "thuoc-nao": [
   "Nhũ tương và thuốc mỡ bôi da là chỗ thường gặp nhất (theo danh mục FDA)."
  ],
  "an-toan": [
   "Handbook xem alcol oleylic là không độc và không kích ứng ở lượng dùng làm tá dược. Tuy vậy, đã có báo cáo viêm da tiếp xúc, tức là da đỏ, ngứa ở chỗ bôi."
  ],
  "luu-y": [
   "Nếu bạn từng bị viêm da tiếp xúc với kem bôi, hãy đọc thành phần và báo cho dược sĩ biết."
  ],
  "page": 468
 },
 "dau-o-liu": {
  "la-gi": [
   "Đây chính là dầu ô liu trong bếp: dầu ép từ quả ô liu chín. Dầu ô liu dùng làm thuốc thường là loại đã tinh chế, trong, không màu đến vàng, đôi khi có thêm chất chống oxy hoá để dầu khỏi bị ôi.",
   "Khi để lạnh, dầu ô liu bị đục, và lạnh hơn nữa thì đặc lại như bơ. Đây là hiện tượng bình thường."
  ],
  "vai-tro": [
   "Nhiều hoạt chất tan trong dầu mà không tan trong nước. Dầu ô liu được dùng làm “dầu nền” để hoà tan hoặc chở những chất ấy. Cụ thể, Handbook ghi dầu ô liu có trong:",
   [
    "thuốc mỡ, dầu xoa bóp, cao dán, thuốc thụt;",
    "viên nang và dung dịch uống;",
    "thuốc tiêm dạng dầu."
   ],
   "Bản thân dầu ô liu cũng làm mềm da, làm dịu da bị viêm, làm mềm vảy da khi bị chàm, và làm mềm ráy tai trước khi lấy ráy."
  ],
  "thuoc-nao": [
   "Thuốc bôi, thuốc thụt, viên nang và dung dịch uống, dầu làm mềm ráy tai, một số thuốc tiêm dầu. Dầu ô liu trộn với dầu đậu nành còn được dùng làm nhũ tương chất béo truyền cho trẻ sinh non."
  ],
  "an-toan": [
   "Dầu ô liu là dầu ăn, và khi làm tá dược thì được xem là tương đối không độc, không kích ứng. Uống vào nó có tác dụng nhuận tràng nhẹ.",
   "Rất ít khi, người quá nhạy cảm có thể bị phản ứng với dầu ô liu. Handbook ghi đây là chất hiếm khi gây dị ứng."
  ],
  "hoi-nhanh": [
   "Dầu ô liu trong thuốc có giống dầu ô liu “extra virgin” mua ở siêu thị không? Cùng nguồn gốc là quả ô liu, nhưng dầu dùng cho thuốc uống và thuốc tiêm thường là loại đã tinh chế để sạch và đồng đều hơn."
  ],
  "page": 470
 },
 "acid-palmitic": {
  "la-gi": [
   "Acid palmitic là một acid béo no, dạng vảy tinh thể màu trắng, hơi có mùi và vị đặc trưng. Nó có sẵn trong mọi loại mỡ động vật và trong dầu cọ (tên “palmitic” bắt nguồn từ cây cọ). Người ta có thể lấy nó từ dầu ô liu hoặc sáp ong, hoặc tổng hợp."
  ],
  "vai-tro": [
   "Trong viên nén và viên nang, acid palmitic làm tá dược trơn: một lớp mỏng giúp bột thuốc không dính vào khuôn dập viên và chảy đều hơn. Thiếu tá dược trơn, viên dễ bị dính, sứt hoặc nứt khi sản xuất.",
   "Trong thuốc bôi, nó giúp dầu và nước trộn vào nhau (nhũ hoá) và giúp hoạt chất thấm vào da."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009), acid palmitic có trong viên nén uống và trong thuốc bôi."
  ],
  "an-toan": [
   "Ở lượng dùng làm tá dược, acid palmitic được xem là không độc và không kích ứng. Nó cũng là chất phụ gia thực phẩm được Mỹ công nhận là an toàn (GRAS).",
   "Ở nồng độ cao, nó có thể kích ứng mắt và da, và gây độc nếu tiêm vào tĩnh mạch, nhưng thuốc không dùng nó theo cách đó."
  ],
  "page": 473
 },
 "parafin-ran": {
  "la-gi": [
   "Parafin rắn (còn gọi là sáp cứng, parafin cứng) chính là loại sáp nến trắng quen thuộc: chất rắn trong mờ, không màu hoặc trắng, không mùi, không vị, sờ hơi trơn. Nó là hỗn hợp hydrocarbon lấy từ dầu mỏ hoặc dầu đá phiến rồi tinh chế lại."
  ],
  "vai-tro": [
   "Trong thuốc mỡ và kem, parafin rắn làm cho thuốc cứng hơn và chảy ở nhiệt độ cao hơn. Nhờ vậy thuốc mỡ không bị nhão, chảy lỏng khi trời nóng hay khi để trong túi.",
   "Parafin còn được dùng để bọc ngoài viên nén và viên nang, và lớp bọc sáp này có thể làm thuốc nhả ra chậm hơn."
  ],
  "thuoc-nao": [
   "Thuốc mỡ, kem bôi da; một số viên nén, viên nang. Parafin cũng được dùng trong vài loại thực phẩm."
  ],
  "an-toan": [
   "Handbook xem parafin về cơ bản là không độc, không kích ứng khi dùng trong thuốc mỡ bôi và làm lớp bọc viên.",
   "Các tác hại được ghi nhận đều do dùng sai cách: tiêm parafin vào mô (để làm đẹp hoặc giảm đau) có thể gây u hạt; hít parafin dạng bụi sương lâu ngày có thể gây bệnh phổi; và đã có một ca tắc ruột do nuốt nhiều vaselin."
  ],
  "page": 474,
  "vnPage": 499
 },
 "dau-lac": {
  "la-gi": [
   "Dầu lạc (dầu đậu phộng) là dầu ép từ hạt lạc, lỏng, không màu hoặc vàng nhạt, thơm nhẹ mùi lạc. Ngoài việc là dầu ăn quen thuộc, nó còn được dùng làm thuốc. Dưới khoảng 3 °C dầu bị đục, lạnh hơn thì đông lại một phần. Để lâu ngoài không khí, dầu sẽ đặc và khét dần, nên phải đựng trong lọ đầy, đậy kín, để nơi mát."
  ],
  "vai-tro": [
   "Việc chính của dầu lạc là làm dung môi cho thuốc tiêm bắp tác dụng kéo dài. Khi hoạt chất được hoà trong dầu rồi tiêm vào cơ, dầu nhả thuốc ra từ từ, nên một mũi tiêm có thể kéo dài tác dụng.",
   "Dầu lạc còn dùng để hoà tan vitamin và hormon tan trong dầu, và làm nền cho thuốc bôi. Khi dùng làm thuốc, nó có trong thuốc thụt làm mềm phân và thuốc nhỏ tai làm mềm ráy tai."
  ],
  "thuoc-nao": [
   "Thuốc tiêm bắp dạng dầu, dầu vitamin, thuốc bôi, thuốc nhỏ tai, thuốc thụt."
  ],
  "an-toan": [
   "Dầu lạc là dầu ăn. Uống liều lớn (khoảng vài chục mL) thì nhuận tràng nhẹ. Không được tiêm dầu lạc vào tĩnh mạch.",
   "Vấn đề lớn nhất là dị ứng lạc. Đã có nhiều báo cáo phản ứng với dầu lạc trong thực phẩm và thuốc, từ phát ban nặng đến sốc phản vệ. Một số tác giả lo rằng dùng sản phẩm có dầu lạc cho trẻ nhỏ (sữa bột, kem bôi) có thể làm trẻ dễ bị dị ứng lạc về sau; vì thế đã có đề nghị không dùng dầu lạc trong thuốc và thực phẩm cho trẻ em; số khác phản bác vì dầu lạc trong thuốc đã được tinh chế kỹ, lẽ ra không còn protein gây dị ứng. Vấn đề này đến nay vẫn còn tranh cãi."
  ],
  "luu-y": [
   "Người bị dị ứng lạc (đậu phộng): hãy đọc kỹ thành phần, tìm chữ “peanut oil”, “arachis oil” hoặc “dầu lạc”, và luôn báo cho bác sĩ, dược sĩ về dị ứng của mình.",
   "Cha mẹ có con nhỏ, nhất là nhà có người dị ứng lạc, nên hỏi dược sĩ trước khi bôi kem có dầu lạc cho bé."
  ],
  "hoi-nhanh": [
   "Tôi dị ứng lạc, thuốc có dầu lạc tinh chế có dùng được không? Dầu tinh chế lẽ ra không còn protein gây dị ứng, nhưng giới chuyên môn chưa thống nhất. Đừng tự quyết, hãy hỏi bác sĩ hoặc dược sĩ."
  ],
  "page": 476,
  "vnPage": 217
 },
 "pectin": {
  "la-gi": [
   "Pectin là chất xơ có sẵn trong trái cây, được chiết từ phần cùi trắng bên trong vỏ cam, chanh, bưởi hoặc từ bã táo. Nó ở dạng bột màu trắng ngà, không mùi, tan trong nước tạo dịch nhầy.",
   "Trên nhãn thực phẩm, pectin có mã E440."
  ],
  "vai-tro": [
   "Pectin có thể làm đặc dung dịch, tạo gel và giữ cho nhũ tương (dầu trộn nước) không bị tách lớp.",
   "Bản thân pectin còn hút nước và hút bám các chất khác (chất hấp phụ), làm phân có khối hơn. Vì vậy nó có trong một số thuốc phối hợp chữa tiêu chảy, táo bón hoặc hỗ trợ giảm cân.",
   "Các nhà nghiên cứu cũng dùng gel pectin để làm thuốc nhả từ từ trong ruột hoặc nhả đúng ở đại tràng, nhưng phần lớn mới ở mức thử nghiệm."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): bột uống, bột nhão nha khoa, bột nhão bôi da và một số thuốc tiêu chảy."
  ],
  "an-toan": [
   "Pectin được dùng trong thuốc uống và thực phẩm, và được xem là về cơ bản không độc, không kích ứng. Mỹ xếp pectin vào danh sách chất an toàn cho thực phẩm (GRAS), châu Âu cho phép dùng làm phụ gia thực phẩm."
  ],
  "page": 478
 },
 "acid-pentetic": {
  "la-gi": [
   "Acid pentetic (thường viết tắt là DTPA) là chất rắn kết tinh màu trắng, gần như không mùi. Đây là một chất tạo phức, nghĩa là phân tử của nó “ôm” chặt lấy các ion kim loại, giống một cái càng cua kẹp lấy kim loại."
  ],
  "vai-tro": [
   "Nhờ khả năng kẹp kim loại, acid pentetic có các vai trò:",
   [
    "giữ ion kim loại phóng xạ hoặc kim loại dùng làm thuốc cản quang trong thuốc chẩn đoán hình ảnh (xạ hình, chụp cộng hưởng từ);",
    "bắt các vết kim loại lẫn trong thuốc, vì kim loại tự do làm thuốc dễ bị oxy hoá và hỏng; nhờ vậy nó vừa chống oxy hoá vừa hỗ trợ chất bảo quản."
   ]
  ],
  "thuoc-nao": [
   "Gần như chỉ gặp trong thuốc tiêm: thuốc tiêm tĩnh mạch, tiêm vào khoang tuỷ sống, tiêm khớp, đặc biệt là thuốc dùng cho chẩn đoán hình ảnh. Bạn khó gặp nó trong thuốc mua ở nhà thuốc."
  ],
  "an-toan": [
   "Acid pentetic có trong thuốc tiêm tĩnh mạch và tiêm vào khoang tuỷ sống. Ở dạng tinh khiết, nó độc ở mức vừa phải khi tiêm vào ổ bụng động vật thí nghiệm. Lượng dùng trong thuốc nhỏ hơn rất nhiều."
  ],
  "page": 480
 },
 "vaselin": {
  "la-gi": [
   "Vaselin (petrolatum, “mỡ khoáng”, còn gọi là gel dầu mỏ) là khối mềm, trơn, trong mờ, không mùi, không vị. Nó là hỗn hợp hydrocarbon lấy từ dầu mỏ rồi tinh chế. Có loại vàng và loại trắng; loại trắng được tinh chế kỹ hơn.",
   "Vaselin cũng được dùng rất nhiều trong mỹ phẩm và trong một số thực phẩm."
  ],
  "vai-tro": [
   "Vaselin là nền thuốc mỡ phổ biến nhất. “Nền” là phần chiếm nhiều nhất trong tuýp thuốc mỡ, giữ và chở hoạt chất. Vaselin hợp làm nền vì:",
   [
    "nó trơ, gần như không phản ứng với hoạt chất nên thuốc bền;",
    "nó tạo một lớp màng phủ lên da giữ ẩm, làm mềm da (tá dược làm mềm);",
    "nó rất ít thấm vào da, nên ở lại trên bề mặt nơi cần thuốc."
   ],
   "Gạc tẩm vaselin vô khuẩn còn được dùng băng vết thương vì không dính vào vết thương."
  ],
  "thuoc-nao": [
   "Thuốc mỡ (vaselin có thể chiếm gần hết thành phần), kem, nhũ tương bôi da, miếng dán qua da, gạc băng vết thương."
  ],
  "an-toan": [
   "Vaselin được xem là không độc và không kích ứng. Dù dùng rất rộng rãi, các báo cáo kích ứng rất ít.",
   "Handbook ghi nhận vài vấn đề hiếm gặp: dị ứng (có vẻ do tạp chất trong vaselin, gặp ít hơn với vaselin trắng); nổi mụn khi bôi lặp đi lặp lại lên mặt ở người dễ bị; viêm phổi do hít phải khi bôi quá nhiều quanh mũi; u hạt khi bị tiêm vào mô. Uống vào thì nhuận tràng nhẹ và có thể làm giảm hấp thu chất béo và các chất tan trong dầu."
  ],
  "luu-y": [
   "Không nên bôi quá nhiều vaselin quanh lỗ mũi, nhất là thường xuyên, vì có thể hít phải.",
   "Ai dễ nổi mụn trên mặt nên để ý khi bôi vaselin lên mặt hằng ngày."
  ],
  "page": 481,
  "vnPage": 648
 },
 "vaselin-va-alcol-lanolin": {
  "la-gi": [
   "Đây là hỗn hợp trộn sẵn giữa vaselin và alcol lanolin (alcol lấy từ mỡ lông cừu). Nó là khối mềm màu ngà, có mùi nhẹ đặc trưng."
  ],
  "vai-tro": [
   "Vaselin một mình thì không giữ được nước. Thêm alcol lanolin giúp nền thuốc mỡ hút và giữ được một ít nước, nên dễ pha thêm thành phần nước vào và cũng hút được dịch rỉ từ vết thương. Hỗn hợp này dùng làm nền thuốc mỡ, làm mềm da, và để làm kem, sữa dưỡng. Khi pha chế, alcol lanolin không hợp với hắc ín than, ichthammol, phenol và resorcinol."
  ],
  "thuoc-nao": [
   "Thuốc mỡ, kem và sữa bôi da; mỹ phẩm dưỡng da."
  ],
  "an-toan": [
   "Hỗn hợp được xem là về cơ bản không độc và không kích ứng. Tuy nhiên alcol lanolin có thể kích ứng da và gây dị ứng ở một số người."
  ],
  "luu-y": [
   "Người từng bị dị ứng với lanolin (mỡ lông cừu) hoặc kem có lanolin nên đọc thành phần và hỏi dược sĩ trước khi dùng."
  ],
  "page": 484,
  "vnPage": 651
 },
 "phenol": {
  "la-gi": [
   "Phenol (còn gọi là acid carbolic) là tinh thể hình kim không màu đến hồng nhạt, có mùi đặc trưng, ăn da mạnh. Để ra không khí và ánh sáng, nó chuyển dần sang màu đỏ hoặc nâu. Phenol là một chất sát khuẩn, tẩy uế lâu đời."
  ],
  "vai-tro": [
   "Trong thuốc, phenol chủ yếu là chất bảo quản cho thuốc tiêm. Lọ thuốc tiêm dùng nhiều lần bị kim chọc qua nắp nhiều lần, vi khuẩn có thể lọt vào; chất bảo quản giúp ngăn vi khuẩn mọc trong lọ.",
   "Phenol còn có trong thuốc bôi, mỹ phẩm, nước súc miệng, và bản thân nó được dùng làm thuốc sát khuẩn, tẩy uế, gây tê tại chỗ. Nó không dùng để bảo quản thuốc đông khô."
  ],
  "thuoc-nao": [
   "Thuốc tiêm (với nồng độ rất thấp), nước súc miệng, thuốc bôi, dung dịch sát khuẩn."
  ],
  "an-toan": [
   "Phenol nguyên chất rất ăn mòn và độc, chủ yếu tác động lên hệ thần kinh. Nó hấp thu được qua đường tiêu hoá, qua da và niêm mạc. Liều uống gây tử vong ở người lớn khoảng 1 g. Phần lớn ca ngộ độc là do uống nhầm hoặc do dùng phenol làm thuốc ở nồng độ cao.",
   "Khi chỉ làm chất bảo quản, lượng phenol rất nhỏ nên ít gây hại hơn nhiều. Tuy vậy, Handbook lưu ý rằng nếu truyền một thể tích lớn thuốc có phenol bảo quản thì tổng lượng phenol vào cơ thể có thể vượt mức khuyến cáo."
  ],
  "luu-y": [
   "Người phải dùng nhiều thuốc tiêm, truyền liên tục: nhân viên y tế cần tính đến tổng lượng chất bảo quản. Ở nhà, hãy cất dung dịch sát khuẩn có phenol xa tầm tay trẻ em và không để dính vào da."
  ],
  "page": 485,
  "vnPage": 501
 },
 "phenoxyethanol": {
  "la-gi": [
   "Phenoxyethanol là chất lỏng không màu, hơi sánh, thơm nhẹ, vị cay. Nó được tạo ra từ phenol và ethylen oxyd. Bạn rất hay gặp tên này trên nhãn mỹ phẩm, vì nó là chất bảo quản phổ biến trong kem, sữa rửa mặt và đồ trang điểm."
  ],
  "vai-tro": [
   "Kem và dung dịch có nước là môi trường tốt cho vi khuẩn, nấm mốc. Mỗi lần mở nắp, chấm tay vào hũ là thêm vi khuẩn. Phenoxyethanol được thêm vào để chặn vi sinh vật mọc trong sản phẩm suốt thời gian dùng.",
   "Phenoxyethanol chỉ diệt được một số loại vi sinh vật, nên thường được phối hợp với chất bảo quản khác để che phủ rộng hơn. Trong thuốc bôi và mỹ phẩm, nồng độ hay dùng là 0,5–1%. Tác dụng của nó có thể yếu đi khi pha cùng chất diện hoạt không ion hoặc dẫn chất cellulose, và bị nhựa PVC hút bớt. Nó cũng được dùng làm chất bảo quản trong vắc xin, và ở nồng độ cao hơn thì dùng làm thuốc sát khuẩn vết thương nông, vết bỏng nhẹ."
  ],
  "thuoc-nao": [
   "Kem, gel, dung dịch bôi da; mỹ phẩm; một số vắc xin."
  ],
  "an-toan": [
   "Phenoxyethanol nguyên chất kích ứng da và mắt ở mức vừa phải, nhưng ở nồng độ pha loãng thì thử trên động vật không thấy kích ứng. Nó làm tê nhẹ môi, lưỡi khi tiếp xúc. Đã có báo cáo nổi mề đay khi dùng mỹ phẩm có phenoxyethanol. Phơi nhiễm lâu dài với lượng lớn, như trong môi trường làm việc, có thể ảnh hưởng thần kinh.",
   "Theo Handbook (2009), quy định mỹ phẩm châu Âu khi đó cho phép tối đa 1% phenoxyethanol."
  ],
  "luu-y": [
   "Mẹ đang cho con bú: FDA (Mỹ) từng khuyên không dùng một loại kem bôi đầu ti có phenoxyethanol, vì lo bé vô tình nuốt phải. Nếu cần bôi kem vào vùng bé bú, hãy hỏi dược sĩ chọn loại phù hợp.",
   "Ai từng nổi mề đay với mỹ phẩm nên kiểm tra thành phần này."
  ],
  "page": 488,
  "vnPage": 505
 },
 "alcol-phenylethyl": {
  "la-gi": [
   "Alcol phenylethyl (phenylethanol) là chất lỏng trong, không màu, có mùi hoa hồng. Vì mùi này, nó còn được dùng làm hương liệu và nước hoa, nhất là nước hoa hương hồng."
  ],
  "vai-tro": [
   "Trong thuốc, nó là chất bảo quản cho thuốc nhỏ mũi, nhỏ mắt, nhỏ tai. Lọ thuốc nhỏ mở ra dùng nhiều lần nên dễ nhiễm vi khuẩn; chất bảo quản giữ cho thuốc sạch đến hết lọ.",
   "Một mình nó diệt khuẩn khá chậm và yếu, nên thường được phối hợp với chất bảo quản khác (như benzalkonium clorid, chlorhexidin), khi đó hiệu quả mạnh hơn. Trong thuốc bôi, đôi khi nó được dùng một mình ở nồng độ cao hơn. Nồng độ bảo quản thường dùng là 0,25–0,5%. Khi pha chế, nó bị polysorbat làm giảm tác dụng một phần."
  ],
  "thuoc-nao": [
   "Thuốc nhỏ mắt, thuốc nhỏ/xịt mũi, thuốc nhỏ tai, một số thuốc bôi."
  ],
  "an-toan": [
   "Handbook xem alcol phenylethyl nhìn chung là không độc và không kích ứng. Tuy vậy, ở nồng độ dùng trong thuốc nhỏ mắt hoặc cao hơn, nó có thể gây kích ứng mắt."
  ],
  "luu-y": [
   "Nếu nhỏ mắt thấy xót, đỏ mắt kéo dài, hãy ngưng và hỏi bác sĩ hoặc dược sĩ; có thể do chất bảo quản."
  ],
  "page": 490,
  "vnPage": 97
 },
 "acetat-phenylmercuric": {
  "la-gi": [
   "Acetat phenylmercuric là bột tinh thể màu trắng, là một hợp chất hữu cơ có chứa thuỷ ngân. Nó thuộc nhóm “muối phenylmercuric”, cùng với phenylmercuric borat và phenylmercuric nitrat."
  ],
  "vai-tro": [
   "Nó là chất bảo quản diệt khuẩn, dùng với nồng độ rất thấp trong thuốc tiêm và thuốc nhỏ mắt, và trong một số ít mỹ phẩm. So với phenylmercuric nitrat, nó tan tốt hơn nên đôi khi được chọn thay.",
   "Nồng độ bảo quản thường là 0,001–0,002%. Khi pha chế, nó không hợp với halid, tinh bột, talc, edetat, nhôm và một số kim loại. Ở nồng độ cao hơn (khoảng 0,02%), nó từng là hoạt chất diệt tinh trùng trong viên đặt và gel âm đạo."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc mỡ tra mắt, kem bôi, kem âm đạo, và thuốc nhỏ mắt, nhỏ mũi, nhỏ tai."
  ],
  "an-toan": [
   "Do chứa thuỷ ngân, nhóm chất bảo quản này đã có nhiều báo cáo phản ứng có hại; Handbook mô tả chi tiết ở mục phenylmercuric nitrat (kích ứng da, dị ứng, và tác hại khi nhỏ mắt dài ngày).",
   "Theo Handbook (2009), ở Canada nó chỉ được phép trong thuốc nhỏ mắt, mũi, tai ở nồng độ rất thấp và khi không có chất bảo quản nào khác thay được; ở Mỹ nó không còn được phép dùng làm thuốc trừ sâu."
  ],
  "luu-y": [
   "Người phải nhỏ mắt dài ngày nên hỏi bác sĩ về chất bảo quản trong thuốc. Không nên dùng sản phẩm âm đạo có hợp chất thuỷ ngân (xem phenylmercuric nitrat)."
  ],
  "page": 492,
  "vnPage": 31
 },
 "phenylmercuric-borat": {
  "la-gi": [
   "Phenylmercuric borat là vảy óng ánh không màu hoặc bột tinh thể trắng đến hơi vàng, không mùi. Nó là hợp chất hữu cơ có thuỷ ngân, cùng nhóm với phenylmercuric acetat và nitrat."
  ],
  "vai-tro": [
   "Nó là chất bảo quản diệt khuẩn, dùng ở nồng độ rất thấp trong thuốc nhỏ mắt và thuốc tiêm để ngăn vi khuẩn phát triển sau khi mở lọ (khoảng 0,002–0,004% trong thuốc nhỏ mắt, 0,002% trong thuốc tiêm). Nó không hợp với các halid, edetat, metabisulfit, tinh bột, talc và kim loại như nhôm. Nó được chọn thay cho hai “anh em” kia vì tan tốt hơn phenylmercuric nitrat và được cho là ít kích ứng hơn."
  ],
  "thuoc-nao": [
   "Thuốc nhỏ mắt và một số thuốc tiêm."
  ],
  "an-toan": [
   "Chất này vẫn gây kích ứng, dù nhẹ hơn hai muối kia. Cũng như mọi chất bảo quản chứa thuỷ ngân, đã có báo cáo phản ứng có hại (xem phenylmercuric nitrat). Một nghiên cứu cũ ghi nhận thuỷ ngân xuất hiện trong nước tiểu sau khi dùng xà phòng sát khuẩn có phenylmercuric borat."
  ],
  "luu-y": [
   "Người phải dùng thuốc nhỏ mắt kéo dài nên hỏi bác sĩ về chất bảo quản trong thuốc."
  ],
  "page": 494,
  "vnPage": 507
 },
 "phenylmercuric-nitrat": {
  "la-gi": [
   "Phenylmercuric nitrat là bột tinh thể trắng, mùi thơm nhẹ, là hợp chất hữu cơ có chứa thuỷ ngân. Loại dùng làm thuốc thực chất là hỗn hợp của phenylmercuric nitrat và phenylmercuric hydroxyd. Dung dịch của nó để ra ánh sáng lâu ngày sẽ đọng cặn đen là thuỷ ngân kim loại."
  ],
  "vai-tro": [
   "Nó là chất bảo quản diệt cả vi khuẩn lẫn nấm, dùng ở nồng độ rất thấp. Chỗ dùng chính là thuốc nhỏ mắt, ngoài ra có trong thuốc tiêm, thuốc bôi và mỹ phẩm. Nó thường được dùng ở pH kiềm, nhưng vẫn hiệu quả ở pH hơi acid. Trong thuốc có tính acid, nó được ưu tiên hơn muối acetat và borat vì không bị kết tủa.",
   "Handbook cũng ghi rằng với một số hoạt chất nhất định (như muối salicylat, nitrat), nhóm muối này được chọn thay cho chất bảo quản benzalkonium clorid."
  ],
  "thuoc-nao": [
   "Thuốc nhỏ mắt là chính; thuốc nhỏ mũi, nhỏ tai, một số thuốc tiêm và thuốc bôi."
  ],
  "an-toan": [
   "Người ta ngày càng lo về độc tính của thuỷ ngân, nhưng Handbook cũng nêu rằng nhóm này bảo quản hiệu quả và chỉ dùng với lượng rất nhỏ. Các tác hại đã ghi nhận:",
   [
    "kích ứng da, có thể đỏ da và phồng rộp sau vài giờ; có thể gây dị ứng da (mẫn cảm);",
    "nhỏ mắt liên tục nhiều năm có thể làm thuỷ tinh thể nhiễm sắc tố nâu; tình trạng này không làm giảm thị lực; cũng có báo cáo tổn thương giác mạc;",
    "thuỷ ngân có thể hấp thu qua niêm mạc âm đạo, nên khuyến cáo không dùng chất này trong thuốc đặt, gel âm đạo."
   ],
   "Theo Handbook (2009), châu Âu chỉ cho phép nó trong mỹ phẩm trang điểm mắt và tẩy trang mắt ở nồng độ rất thấp, Canada cấm trong mỹ phẩm."
  ],
  "luu-y": [
   "Người dùng thuốc nhỏ mắt có chất này trong thời gian dài: không nên nhỏ liên tục nhiều năm mà không có bác sĩ theo dõi.",
   "Phụ nữ: tránh sản phẩm âm đạo có hợp chất thuỷ ngân."
  ],
  "page": 496,
  "vnPage": 510
 },
 "phospholipid": {
  "la-gi": [
   "Phospholipid là thành phần chính của màng tế bào trong cơ thể mọi sinh vật. Mỗi phân tử có một đầu ưa nước và hai “đuôi” ưa dầu. Phospholipid dùng làm thuốc là bột trắng, được tinh chế từ lòng đỏ trứng hoặc đậu nành, hoặc tổng hợp. Lecithin mà bạn thấy trên nhãn thực phẩm là hỗn hợp phospholipid tự nhiên chưa tinh chế hết."
  ],
  "vai-tro": [
   "Vì vừa ưa nước vừa ưa dầu, phospholipid tự xếp thành những túi tròn rất nhỏ gọi là liposome, có lớp vỏ giống màng tế bào. Bên trong túi chứa được thuốc tan trong nước, còn lớp vỏ chứa được thuốc tan trong dầu. Liposome giống như những “bong bóng” chở thuốc đi trong máu, giúp thay đổi cách thuốc phân bố trong cơ thể.",
   "Ngoài ra, phospholipid còn giúp dầu và nước trộn vào nhau, làm tăng độ tan, và giữ cho hạt thuốc phân tán đều trong hỗn dịch."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc tiêm tĩnh mạch, tiêm bắp, gây tê ngoài màng cứng dạng liposome, thuốc hít, thuốc uống, nhỏ tai, bôi da, đặt âm đạo."
  ],
  "an-toan": [
   "Phospholipid hầu như không có độc tính cấp, cơ thể dung nạp được cả lượng lớn và chuyển hoá chúng theo các đường quen thuộc.",
   "Khi tiêm tĩnh mạch, các hạt liposome bị tế bào miễn dịch (đại thực bào) bắt giữ, mức độ tuỳ kích thước và thành phần hạt. Liposome có thêm chất mang điện tích dương (như stearylamin) độc hơn rõ rệt trong các thử nghiệm."
  ],
  "luu-y": [
   "Phospholipid có thể lấy từ trứng hoặc đậu nành. Handbook không nêu nguy cơ dị ứng, nhưng nếu bạn dị ứng trứng hay đậu nành, hãy báo bác sĩ để họ kiểm tra nguồn gốc."
  ],
  "page": 499
 },
 "acid-phosphoric": {
  "la-gi": [
   "Acid phosphoric đậm đặc là chất lỏng sánh như siro, không màu, không mùi. Nó được sản xuất từ quặng phosphat. Trên nhãn thực phẩm, nó có mã E338."
  ],
  "vai-tro": [
   "Nhiều hoạt chất chỉ bền hoặc chỉ tan tốt ở một độ chua (pH) nhất định. Acid phosphoric được thêm vào để chỉnh độ chua của thuốc. Khi đi cùng muối natri phosphat, nó tạo thành hệ đệm, giúp giữ pH ổn định suốt thời gian bảo quản.",
   "Trong thực phẩm, nó còn tạo vị chua và hỗ trợ chống oxy hoá."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc tiêm, dịch truyền, dung dịch uống, kem, sữa, thuốc mỡ, dung dịch bôi và thuốc âm đạo. Gel acid phosphoric còn được nha sĩ dùng để xử lý men răng."
  ],
  "an-toan": [
   "Acid phosphoric đậm đặc ăn mòn rất mạnh, gây bỏng da, mắt và niêm mạc. Nhưng trong thuốc, nó được pha loãng rất nhiều và được xem là về cơ bản không độc, không kích ứng. Mỹ xếp nó vào danh sách an toàn cho thực phẩm (GRAS), châu Âu cho phép làm phụ gia thực phẩm."
  ],
  "page": 503
 },
 "kali-polacrilin": {
  "la-gi": [
   "Kali polacrilin là bột màu kem, không mùi, chảy tơi. Nó là một loại nhựa trao đổi ion, tức một mạng polymer có thể đổi ion kali của mình lấy ion khác. Kali polacrilin không tan trong nước nhưng gặp nước là trương nở rất nhanh."
  ],
  "vai-tro": [
   "Kali polacrilin làm tá dược rã trong viên nén. Viên nén được nén chặt; nếu không có chất rã, viên có thể nằm nguyên trong dạ dày lâu, thuốc ra chậm. Khi viên gặp nước, các hạt polacrilin hút nước và phồng to, đẩy viên vỡ vụn ra, giống như hạt đậu ngâm nước nở bung vỏ. Thường chỉ cần một lượng nhỏ là đủ: khoảng 2–10% khối lượng viên, hay dùng nhất là 2%.",
   "Các loại nhựa cùng họ còn được dùng để làm bền thuốc, che vị đắng và làm thuốc nhả chậm."
  ],
  "thuoc-nao": [
   "Viên nén và viên nang uống."
  ],
  "an-toan": [
   "Kali polacrilin được xem là không độc, không kích ứng. Handbook chỉ lưu ý rằng nuốt quá nhiều nhựa loại này có thể làm rối loạn cân bằng điện giải của cơ thể, điều không xảy ra với lượng nhỏ trong một viên thuốc."
  ],
  "page": 504,
  "vnPage": 358
 },
 "poloxamer": {
  "la-gi": [
   "Poloxamer là một họ polymer tổng hợp, thường ở dạng hạt sáp trắng, gần như không mùi, không vị (riêng poloxamer 124 là chất lỏng). Mỗi phân tử có hai đoạn ưa nước kẹp một đoạn ưa dầu ở giữa. Các loại poloxamer khác nhau ở tỉ lệ hai đoạn này, được đánh số như poloxamer 188, 407. Tên thương mại hay gặp là Pluronic, Lutrol."
  ],
  "vai-tro": [
   "Nhờ vừa ưa nước vừa ưa dầu, poloxamer là chất diện hoạt, với nhiều việc:",
   [
    "nhũ hoá: giữ các giọt dầu phân tán đều trong nước, ví dụ trong nhũ tương chất béo truyền tĩnh mạch;",
    "hoà tan: giữ cho siro, cồn thuốc luôn trong, không bị vẩn đục;",
    "làm ướt bột thuốc, làm nền thuốc đạn, gel, thuốc mỡ; tạo gel ở nồng độ cao;",
    "làm tá dược dính và bao viên nén."
   ],
   "Poloxamer 188 còn được dùng làm thuốc nhuận tràng làm mềm phân, và poloxamer 338, 407 có trong dung dịch ngâm rửa kính áp tròng. Khi pha chế, nên nhớ poloxamer 188 có thể tương kỵ với phenol và paraben, tuỳ nồng độ."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc tiêm tĩnh mạch, thuốc hít, thuốc nhỏ mắt, bột, dung dịch, hỗn dịch, siro uống và thuốc bôi; ngoài ra có trong mỹ phẩm làm sạch da."
  ],
  "an-toan": [
   "Poloxamer được xem là không độc, không kích ứng, và cơ thể không chuyển hoá chúng. Thử trên động vật, poloxamer không gây kích ứng hay dị ứng khi bôi lên mắt, lợi, da, và không làm vỡ hồng cầu người trong ống nghiệm."
  ],
  "page": 506,
  "vnPage": 513
 },
 "polycarbophil": {
  "la-gi": [
   "Polycarbophil là bột màu trắng, chảy tơi, mùi hơi chua như giấm. Nó là polymer của acid acrylic được nối chéo thành mạng ba chiều, nên không tan mà hút nước và trương phồng thành gel. Nó cùng họ với carbomer."
  ],
  "vai-tro": [
   "Polycarbophil làm hai việc chính:",
   [
    "làm đặc: chỉ cần chưa đến 1% đã làm sữa, kem, gel và hỗn dịch uống sánh lại đúng độ mong muốn; nó cũng giúp dầu trộn vào nước trong kem;",
    "bám dính niêm mạc: gel polycarbophil bám chặt vào niêm mạc miệng, mắt, mũi, âm đạo, trực tràng, giúp thuốc ở lại tại chỗ lâu hơn thay vì bị nước bọt, nước mắt rửa trôi."
   ],
   "Dạng muối calci (calci polycarbophil) còn là hoạt chất nhuận tràng tạo khối: trong ruột nó hút nước, phồng thành gel và làm phân có khối, mềm hơn."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): viên ngậm áp má, thuốc nhỏ mắt, miếng dán bôi da, gel âm đạo; kem, gel bôi; viên nhuận tràng tạo khối."
  ],
  "an-toan": [
   "Polycarbophil được dùng lâu năm và an toàn trong gel, kem, sữa và thuốc mỡ bôi, rất ít kích ứng và không gây dị ứng khi dùng lặp lại. Viên ngậm áp má có polycarbophil cũng không gây kích ứng niêm mạc miệng trong thử nghiệm trên người. Mỹ xếp nó vào danh sách an toàn (GRAS).",
   "Bụi bột nguyên liệu có thể kích ứng mắt và đường hô hấp, nhưng đó là chuyện ở nơi sản xuất."
  ],
  "page": 509
 },
 "polydextrose": {
  "la-gi": [
   "Polydextrose là bột màu trắng ngà đến nâu nhạt, vị nhạt hơi ngọt. Nó được tạo ra bằng cách nấu chảy glucose với một ít sorbitol và acid citric (hoặc acid phosphoric) cho các phân tử nối lại thành chuỗi ngẫu nhiên. Đây là một loại chất xơ hoà tan mà ruột người tiêu hoá rất kém. Trên nhãn thực phẩm, nó có mã E1200."
  ],
  "vai-tro": [
   "Trong thuốc, polydextrose chủ yếu dùng cho viên nén:",
   [
    "dung dịch polydextrose làm tá dược dính, giúp các hạt bột kết lại khi tạo hạt ướt;",
    "nó làm tá dược độn, giúp viên đủ lớn để cầm, nuốt;",
    "nó tham gia lớp bao phim bên ngoài viên."
   ],
   "Ngoài tạo hạt ướt, nó còn dùng được trong dập thẳng. Nó còn là phần “thân” của kẹo ngậm thuốc không đường. Vì không kết tinh, nó giúp kẹo trong và mịn, không bị “lại đường”."
  ],
  "thuoc-nao": [
   "Viên nén uống, kẹo ngậm không đường, siro."
  ],
  "an-toan": [
   "Polydextrose được xem là tương đối không độc, không kích ứng, và được phép làm phụ gia thực phẩm ở hơn 60 nước, gồm châu Âu và Mỹ. Nó hầu như không làm tăng đường huyết, không cần insulin để chuyển hoá, và chỉ cho khoảng một phần tư năng lượng so với đường.",
   "Như mọi chất xơ không tiêu hoá được, ăn quá nhiều có thể gây khó chịu đường ruột. Theo đánh giá của chuyên gia WHO/FAO và châu Âu, ngưỡng gây nhuận tràng trung bình là khoảng 90 g mỗi ngày hoặc 50 g một lần, và polydextrose được dung nạp tốt hơn các polyol như sorbitol. Lượng trong một viên thuốc nhỏ hơn rất nhiều. Polydextrose hút ẩm đáng kể khi độ ẩm không khí trên 60%, nên cần đậy kín và để nơi khô mát."
  ],
  "hoi-nhanh": [
   "Người tiểu đường dùng thuốc có polydextrose được không? Theo Handbook, polydextrose gần như không làm tăng đường huyết. Lượng trong thuốc cũng rất nhỏ."
  ],
  "page": 513,
  "vnPage": 517
 },
 "acid-poly-dl-lactic-pla": {
  "la-gi": [
   "Acid poly-DL-lactic là một loại nhựa (polymer) dạng viên hoặc hạt màu trắng đến vàng kim. Nó được tạo từ acid lactic. Điểm đặc biệt: trong cơ thể và trong môi trường ẩm, nó tự phân huỷ dần thành acid lactic.",
   "Ngoài thuốc, loại nhựa này còn dùng làm chỉ khâu tự tiêu, nẹp vít xương, và túi, hộp phân huỷ sinh học."
  ],
  "vai-tro": [
   "Trong thuốc, PLA được dùng để thuốc nhả từ từ trong nhiều tuần, nhiều tháng. Hoạt chất được nhốt trong các hạt hoặc que PLA rồi tiêm hoặc cấy dưới da. Theo thời gian, PLA bị nước cắt nhỏ dần và thuốc thoát ra dần. Nhờ vậy bệnh nhân không phải tiêm mỗi ngày.",
   "Vì PLA giòn, nó thường được trộn hoặc ghép với polymer khác. Nó cũng được dùng làm lớp bao."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc tiêm bắp hoặc tiêm dưới da tác dụng kéo dài dạng bột pha hỗn dịch, que cấy."
  ],
  "an-toan": [
   "PLA phân huỷ thành acid lactic, một chất cơ thể dung nạp tốt. Nhiều nghiên cứu cho thấy nó không gây phản ứng miễn dịch đáng kể, dù một số nghiên cứu thấy phản ứng miễn dịch nhẹ. FDA (Mỹ) cũng ghi nhận vài ca viêm hiếm gặp ở người được tiêm PLA vì mục đích thẩm mỹ."
  ],
  "page": 515
 },
 "polyethylen-glycol-peg": {
  "la-gi": [
   "Polyethylen glycol, gọi tắt là PEG hay macrogol, là một họ polymer tổng hợp. Con số đi kèm (PEG 400, PEG 4000, PEG 6000...) cho biết phân tử dài hay ngắn. Loại 200 đến 600 là chất lỏng sánh, trong; loại từ 1000 trở lên là chất rắn trắng, từ dạng sệt đến vảy sáp hoặc bột.",
   "PEG tan tốt trong nước, không bị ôi và không nuôi vi khuẩn."
  ],
  "vai-tro": [
   "PEG làm được nhiều việc nên rất phổ biến:",
   [
    "nền thuốc mỡ: tan trong nước nên dễ rửa sạch khỏi da;",
    "nền thuốc đạn: tan vào dịch trực tràng thay vì phải chảy ra như chất béo, và chịu được trời nóng tốt hơn;",
    "dung môi: PEG lỏng hoà tan thuốc trong viên nang mềm và một số thuốc tiêm;",
    "trong viên nén: giúp viên dẻo, liên kết tốt hơn, làm tá dược trơn, và giúp thuốc khó tan hoà tan nhanh hơn;",
    "làm chất hoá dẻo cho lớp bao phim, làm đặc và ổn định hỗn dịch, nhũ tương."
   ]
  ],
  "thuoc-nao": [
   "Gần như mọi dạng: viên nén, viên nang, siro, dung dịch uống, thuốc tiêm, thuốc nhỏ mắt, thuốc mỡ, kem, thuốc đạn, thuốc âm đạo, thuốc nha khoa."
  ],
  "an-toan": [
   "PEG nhìn chung được xem là không độc, không kích ứng; loại phân tử nhỏ có độc tính cao hơn loại phân tử lớn, nhưng nhìn chung vẫn thấp. Bôi lên niêm mạc có thể gây xót. Đã có báo cáo dị ứng khi bôi, như nổi mề đay và dị ứng muộn.",
   "Tác hại nặng nhất được ghi nhận là khi bôi PEG trên vùng bỏng rộng: PEG thấm vào máu gây rối loạn nước, điện giải, nhiễm toan và suy thận."
  ],
  "luu-y": [
   "PEG còn làm giảm tác dụng kháng khuẩn của penicillin và bacitracin, và làm yếu chất bảo quản paraben, nên người pha chế phải tính đến điều này.",
   "Người bị bỏng rộng, có vết thương hở lớn hoặc suy thận nên thận trọng với thuốc bôi chứa PEG; hãy hỏi bác sĩ.",
   "Ai từng dị ứng với kem bôi nên báo bác sĩ, dược sĩ, vì PEG là thành phần rất phổ biến."
  ],
  "page": 517,
  "vnPage": 523
 },
 "polyethylen-oxyd": {
  "la-gi": [
   "Polyethylen oxyd là bột trắng chảy tơi, mùi hơi giống amoniac, tan trong nước. Về hoá học, nó cùng loại với PEG nhưng phân tử dài hơn rất nhiều. Tên thương mại hay gặp là Polyox."
  ],
  "vai-tro": [
   "Trong viên nén, polyethylen oxyd làm tá dược dính giữ các hạt bột lại với nhau. Loại phân tử lớn còn làm “khung nhả chậm”: khi viên gặp nước, mặt ngoài phồng thành một lớp gel dày, và thuốc phải đi chậm qua lớp gel đó mới ra ngoài. Nhờ vậy một viên có thể tác dụng suốt nhiều giờ.",
   "Làm tá dược dính trong viên nén, nó dùng ở nồng độ khoảng 5–85%. Nó còn bám dính tốt vào niêm mạc, làm đặc dung dịch, và trơn khi ướt nên được dùng để phủ dụng cụ y tế. Gel nối chéo từ polyethylen oxyd được dùng trong băng vết thương."
  ],
  "thuoc-nao": [
   "Chủ yếu là viên nén giải phóng kéo dài. Những viên này phải nuốt nguyên, không bẻ, nhai hay nghiền, vì làm vậy sẽ phá lớp gel kiểm soát tốc độ nhả thuốc."
  ],
  "an-toan": [
   "Nghiên cứu trên động vật cho thấy polyethylen oxyd ít độc dù đưa vào bằng đường nào, và nó hấp thu rất kém qua đường tiêu hoá."
  ],
  "page": 522,
  "vnPage": 529
 },
 "polymetacrylat-eudragit": {
  "la-gi": [
   "Polymetacrylat là một họ polymer tổng hợp từ acid metacrylic và các ester của nó. Tên thương mại nổi tiếng nhất là Eudragit. Chúng có dạng bột, hạt, dung dịch trong dung môi, hoặc hỗn dịch trong nước."
  ],
  "vai-tro": [
   "Việc chính là làm lớp áo phim bọc ngoài viên nén, viên nang. Tuỳ loại, lớp áo này có tính chất khác nhau:",
   [
    "tan ở dạ dày (như Eudragit E): chỉ để che vị đắng hoặc cách ẩm, thuốc vẫn ra ngay ở dạ dày;",
    "bao tan trong ruột (Eudragit L, S, FS): chịu được acid dạ dày, chỉ tan khi xuống ruột nơi môi trường bớt chua; dùng cho thuốc bị acid phá huỷ hoặc thuốc gây hại dạ dày;",
    "không tan, chỉ cho nước và thuốc thấm qua từ từ (Eudragit RL, RS, NE): dùng cho viên giải phóng kéo dài."
   ],
   "Ngoài ra, polymetacrylat còn làm tá dược dính, làm khung kiểm soát nhả thuốc trong viên, và làm lớp nền cho miếng dán qua da."
  ],
  "thuoc-nao": [
   "Viên bao tan trong ruột, viên giải phóng kéo dài, viên bao phim, viên nang. Những viên này thường phải nuốt nguyên, không nhai hay bẻ, để giữ nguyên lớp áo."
  ],
  "an-toan": [
   "Polymetacrylat được dùng rất rộng rãi làm lớp bao phim thuốc uống, cả trong thuốc bôi, và được xem là không độc, không kích ứng. Liều Eudragit uống mỗi ngày 2 mg/kg thể trọng (khoảng 150 mg cho người lớn) được coi là an toàn."
  ],
  "hoi-nhanh": [
   "Sao có thuốc ghi “không được nhai, bẻ”? Vì lớp áo polymetacrylat quyết định thuốc tan ở đâu và nhanh hay chậm. Bẻ hoặc nhai làm vỡ lớp áo, thuốc có thể bị acid dạ dày phá huỷ, gây hại dạ dày, hoặc ra ồ ạt một lúc."
  ],
  "page": 525,
  "vnPage": 531
 },
 "poly-methyl-vinyl-ether-anhydrid-maleic-gantrez": {
  "la-gi": [
   "Đây là một họ polymer tổng hợp, ở thể rắn là bột trắng hút ẩm, khi pha thành dung dịch thì sánh và hơi đục. Tên thương mại hay gặp là Gantrez. Gặp nước, phần anhydrid chuyển thành acid tan trong nước."
  ],
  "vai-tro": [
   "Chất này bám dính tốt vào niêm mạc và tạo được màng mỏng. Vì vậy nó được dùng trong:",
   [
    "keo dán răng giả, giúp hàm giả bám chặt;",
    "kem đánh răng và nước súc miệng;",
    "keo dán túi hậu môn nhân tạo, miếng dán và gel qua da;",
    "lớp bao viên, kể cả bao tan trong ruột và bao giải phóng kéo dài."
   ],
   "Nó còn giúp làm đặc dung dịch và giữ nhũ tương ổn định."
  ],
  "thuoc-nao": [
   "Sản phẩm nha khoa (keo dán răng giả, kem đánh răng, nước súc miệng), miếng dán, gel bôi, một số viên bao."
  ],
  "an-toan": [
   "Các polymer này được dùng nhiều trong thuốc uống và thuốc bôi, và được xem là không độc, không kích ứng. Bột khô và dung dịch nước không gây kích ứng, trừ một số loại (các dòng ES, MS và A) có thể kích ứng mắt. Mỹ xếp vào danh sách an toàn (GRAS).",
   "Đã có báo cáo viêm da dị ứng quanh lỗ hậu môn nhân tạo do keo dán có Gantrez."
  ],
  "luu-y": [
   "Người mang túi hậu môn nhân tạo bị đỏ, ngứa da quanh chỗ dán nên báo nhân viên y tế; có thể do thành phần keo dán."
  ],
  "page": 534
 },
 "polyoxyethylen-alkyl-ether": {
  "la-gi": [
   "Đây là một họ chất diện hoạt không ion hoá, tạo ra bằng cách gắn chuỗi ethylen oxyd vào alcol béo. Tuỳ loại, chúng có thể là chất lỏng, sệt hay sáp rắn, màu trắng đến vàng nhạt. Trên nhãn mỹ phẩm, bạn hay gặp chúng dưới tên laureth, ceteth, steareth kèm một con số (ví dụ steareth-20); trong thuốc có cetomacrogol 1000, hoặc tên thương mại Brij."
  ],
  "vai-tro": [
   "Mỗi phân tử có một đầu ưa dầu và một chuỗi ưa nước, nên chúng giúp dầu và nước hoà vào nhau, giữ kem và sữa bôi không tách lớp. Chúng cũng hoà tan được chất khó tan trong nước và giúp bột thuốc dễ thấm ướt.",
   "Một số loại còn giúp thuốc thấm qua da tốt hơn. Vài chất trong họ này (như nonoxynol 10) được dùng làm thuốc diệt tinh trùng. Khi pha chế, chúng không hợp với muối iod, muối thuỷ ngân, các hợp chất phenol, salicylat, sulfonamid, tanin và benzocain."
  ],
  "thuoc-nao": [
   "Chủ yếu là kem, sữa, thuốc bôi da và mỹ phẩm."
  ],
  "an-toan": [
   "Nhìn chung, họ chất này được xem là về cơ bản không độc, không kích ứng. Tuy vậy, một số loại, nhất là khi dùng ở nồng độ cao (trên 20%), có khả năng kích ứng hơn các loại khác. Khi uống, độc tính của chúng tương tự các chất diện hoạt khác, được xếp ở mức vừa phải trong thử nghiệm trên động vật."
  ],
  "page": 536,
  "vnPage": 538
 },
 "dan-chat-dau-thau-dau-polyoxyethylen-cremophor": {
  "la-gi": [
   "Đây là nhóm chất tạo ra khi cho dầu thầu dầu (hoặc dầu thầu dầu đã hydro hoá) phản ứng với ethylen oxyd. Loại nổi tiếng nhất là dòng Cremophor; trong dược điển có “polyoxyl 35 castor oil” và “polyoxyl 40 hydrogenated castor oil”."
  ],
  "vai-tro": [
   "Chúng là chất hoà tan và nhũ hoá mạnh. Nhiều hoạt chất gần như không tan trong nước; chúng giúp kéo những chất ấy vào dung dịch nước. Ví dụ, chúng giúp hoà tan các vitamin tan trong dầu (A, D, E, K), tinh dầu, và một số thuốc khó tan để làm được dung dịch uống hoặc thuốc tiêm.",
   "Trong thuốc uống, Cremophor RH 40 hay được ưa dùng hơn vì gần như không có vị. Chúng cũng được dùng trong thuốc bôi, thuốc uống và các hệ tự nhũ hoá giúp thuốc hấp thu tốt hơn."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc tiêm tĩnh mạch, thuốc nhỏ mắt, dung dịch uống, thuốc bôi."
  ],
  "an-toan": [
   "Khi dùng đường uống và bôi, đây là nhóm chất thông dụng. Nhưng Handbook ghi nhận ở người đã có một số ca phản vệ nặng, cùng các tác hại lên tim, thận, thần kinh và phổi; nhiều báo cáo liên quan đến thuốc tiêm có chứa chất này (ví dụ thuốc tiêm cyclosporin)."
  ],
  "luu-y": [
   "Người từng bị phản ứng dị ứng nặng khi tiêm, truyền thuốc cần báo bác sĩ trước mỗi lần dùng thuốc tiêm; nhân viên y tế sẽ kiểm tra thành phần và theo dõi khi truyền."
  ],
  "page": 542,
  "vnPage": 238
 },
 "ester-acid-beo-polyethylen-sorbitan-polysorbat-tween": {
  "la-gi": [
   "Polysorbat là họ chất diện hoạt không ion hoá, làm từ sorbitol (một loại đường alcol) gắn với acid béo như acid oleic hoặc acid stearic, rồi gắn thêm chuỗi ethylen oxyd. Chúng được đánh số: polysorbat 20, 40, 60, 80... Tên thương mại quen thuộc là Tween. Tên đầy đủ của cả họ là ester acid béo polyethylen sorbitan.",
   "Trên nhãn thực phẩm, chúng có mã E432 đến E436; chúng cũng có trong rất nhiều mỹ phẩm."
  ],
  "vai-tro": [
   "Polysorbat có một đầu ưa nước và một đuôi ưa dầu, nên làm được các việc:",
   [
    "nhũ hoá: giữ các giọt dầu phân tán đều trong nước để kem, nhũ tương không tách lớp;",
    "hoà tan: kéo tinh dầu và vitamin tan trong dầu vào dung dịch nước;",
    "làm ướt: giúp bột thuốc không tan thấm nước đều, nên hỗn dịch uống và hỗn dịch tiêm lắc lên là phân tán đều, không vón cục."
   ]
  ],
  "thuoc-nao": [
   "Rất phổ biến: thuốc tiêm (bắp, tĩnh mạch), hỗn dịch uống và tiêm, các dạng thuốc uống, thuốc đặt trực tràng, thuốc bôi, kem, thuốc đặt âm đạo."
  ],
  "an-toan": [
   "Polysorbat được dùng rất rộng rãi trong thực phẩm, mỹ phẩm và thuốc, và nhìn chung được xem là không độc, không kích ứng. WHO đặt mức ăn vào hằng ngày chấp nhận được cho tổng các polysorbat là đến 25 mg cho mỗi kg cân nặng.",
   "Handbook ghi nhận đôi khi có phản ứng dị ứng khi bôi hoặc tiêm bắp. Ngoài ra, đã có tác dụng có hại nặng, kể cả tử vong, ở trẻ sơ sinh nhẹ cân được tiêm tĩnh mạch một chế phẩm vitamin E có hỗn hợp polysorbat 20 và 80."
  ],
  "luu-y": [
   "Người pha chế cần nhớ polysorbat có thể làm mất màu hoặc gây tủa khi gặp phenol, tanin, hắc ín, và làm giảm tác dụng kháng khuẩn của paraben.",
   "Trẻ sinh non, nhẹ cân: việc dùng thuốc tiêm có polysorbat do bác sĩ cân nhắc.",
   "Người từng dị ứng với thuốc tiêm hoặc kem bôi nên báo bác sĩ, dược sĩ, vì polysorbat có mặt trong rất nhiều thuốc."
  ],
  "page": 549,
  "vnPage": 272
 },
 "polyoxyethylen-stearat": {
  "la-gi": [
   "Đây là họ chất diện hoạt không ion hoá, tạo ra bằng cách gắn chuỗi ethylen oxyd vào acid stearic (một acid béo). Con số trong tên, ví dụ “polyoxyl 40 stearat”, cho biết chuỗi ưa nước dài cỡ nào; chuỗi càng dài thì chất càng ưa nước. Tên khác: PEG stearat, macrogol stearat."
  ],
  "vai-tro": [
   "Chúng chủ yếu làm chất nhũ hoá cho kem và sữa bôi loại dầu trong nước, tức là giữ các giọt dầu phân tán đều trong nước để kem mịn, không tách lớp. Chúng đặc biệt hữu ích khi trong kem có muối hoặc chất điện ly mạnh, vốn hay làm hỏng nhũ tương. Có thể phối với chất diện hoạt khác để đạt đúng độ ưa nước/ưa dầu cần thiết. Khi pha chế, chúng không bền trong dung dịch kiềm nóng, và có thể đổi màu hoặc kết tủa khi gặp salicylat, hợp chất phenol, muối iod, muối bismuth, muối bạc và tanin.",
   "Một số loại, nhất là polyoxyl 40 stearat, còn được dùng trong thuốc uống và dịch truyền tĩnh mạch."
  ],
  "thuoc-nao": [
   "Kem, sữa, thuốc mỡ bôi da là chính; một số thuốc uống và thuốc tiêm."
  ],
  "an-toan": [
   "Nhóm chất này đã được thử độc tính rất nhiều trên động vật, được dùng rộng rãi và được xem là về cơ bản không độc, không kích ứng."
  ],
  "page": 554,
  "vnPage": 543
 },
 "polyoxylglycerid": {
  "la-gi": [
   "Polyoxylglycerid là hỗn hợp của glycerid (chất béo) và ester của PEG với acid béo. Tuỳ loại acid béo, chúng là chất lỏng hoặc sáp mềm. Tên thương mại hay gặp là Labrasol và Gelucire."
  ],
  "vai-tro": [
   "Nhiều thuốc tan rất kém trong nước, nên uống vào khó hấp thu. Polyoxylglycerid giúp giải quyết chuyện này: khi gặp dịch tiêu hoá, chúng tự nhũ hoá, tức là tự tạo thành những giọt dầu rất nhỏ mang theo hoạt chất. Thuốc nhờ đó được hoà tan và hấp thu tốt hơn.",
   "Chúng cũng có thể làm thuốc nhả chậm, giúp thuốc thấm qua da và niêm mạc, và có trong mỹ phẩm, thực phẩm."
  ],
  "thuoc-nao": [
   "Viên nang chứa dịch hoặc sáp, viên nén, thuốc bôi; ngoài ra còn được nghiên cứu cho đường mũi và dưới lưỡi."
  ],
  "an-toan": [
   "Polyoxylglycerid được xem là tương đối không kích ứng và không độc, và được dùng trong thuốc uống, thuốc bôi, mỹ phẩm và thực phẩm."
  ],
  "page": 557
 },
 "polyvinyl-acetat-phthalat": {
  "la-gi": [
   "Polyvinyl acetat phthalat là một polymer tổng hợp dùng để làm lớp áo bọc ngoài viên thuốc. Nó tạo màng chắc, bền và không bị dính khi bao."
  ],
  "vai-tro": [
   "Công việc chính là bao tan trong ruột. Lớp áo này không tan trong acid dạ dày, chỉ tan khi viên xuống ruột non nơi môi trường bớt chua. Bao kiểu này dùng khi hoạt chất bị acid dạ dày phá huỷ, hoặc khi hoạt chất kích ứng niêm mạc dạ dày.",
   "Nó còn dùng làm lớp lót bịt kín viên trước khi bao đường, để nước trong dịch bao đường không ngấm vào nhân viên. Người ta thường thêm chất hoá dẻo để màng liền, không nứt."
  ],
  "thuoc-nao": [
   "Viên bao tan trong ruột, viên bao đường, mực in trên viên nén và viên nang. Viên bao tan trong ruột phải nuốt nguyên, không bẻ hay nhai."
  ],
  "an-toan": [
   "Polyvinyl acetat phthalat dùng trong thuốc uống và được xem là về cơ bản không kích ứng, không độc ở lượng dùng làm tá dược."
  ],
  "page": 562
 },
 "alcol-polyvinyl": {
  "la-gi": [
   "Alcol polyvinyl (viết tắt PVA) là một loại nhựa tổng hợp tan được trong nước. Nó ở dạng bột hoặc hạt màu trắng. Người ta làm ra PVA bằng cách biến đổi hoá học một loại nhựa khác là polyvinyl acetat.",
   "“Polyme” nghĩa là phân tử rất dài, gồm nhiều đơn vị nhỏ nối với nhau thành chuỗi. Chuỗi càng dài thì dung dịch PVA càng sánh. Vì vậy có nhiều loại PVA, từ loại loãng đến loại rất sánh. PVA cũng được dùng trong mỹ phẩm."
  ],
  "vai-tro": [
   "PVA có mặt trong thuốc chủ yếu để làm mấy việc sau:",
   [
    "Làm dung dịch sánh hơn. Thuốc nhỏ mắt sánh hơn thì đọng lại trên mắt lâu hơn, không bị nước mắt rửa trôi ngay.",
    "Bôi trơn mắt. Đây là lý do PVA có trong nước mắt nhân tạo và dung dịch dành cho kính áp tròng: nó tạo một lớp mỏng, trơn, giúp mắt đỡ khô rát.",
    "Giữ nhũ tương ổn định. Nhũ tương là hỗn hợp dầu và nước (như kem dưỡng, lotion). Để lâu dầu và nước dễ tách lớp; PVA giúp chúng trộn đều lâu hơn."
   ],
   "Ngoài ra PVA còn được dùng làm lớp bao viên, trong viên uống giải phóng chậm và trong miếng dán qua da."
  ],
  "thuoc-nao": [
   "Bạn hay gặp PVA nhất trong thuốc nhỏ mắt, nước mắt nhân tạo, dung dịch ngâm rửa kính áp tròng và lotion bôi da. Nó cũng có trong một số viên nén uống và miếng dán."
  ],
  "an-toan": [
   "Theo Handbook (2009), PVA thường được xem là không độc. Nó không gây kích ứng da và mắt ở nồng độ đến 10%; mỹ phẩm dùng đến khoảng 7%.",
   "Lưu ý duy nhất được nêu đến từ thí nghiệm trên chuột: tiêm PVA dưới da có thể gây thiếu máu và PVA tích tụ trong các cơ quan. Đây là đường tiêm trên động vật, không phải cách dùng trong thuốc nhỏ mắt hay thuốc bôi."
  ],
  "hoi-nhanh": [
   "Nước mắt nhân tạo có PVA có phải thuốc chữa bệnh mắt không? Không. PVA chỉ làm ướt và bôi trơn bề mặt mắt cho đỡ khô, giống một lớp “dầu bôi trơn” cho mắt; nó không chữa nguyên nhân gây khô mắt."
  ],
  "page": 564,
  "vnPage": 99
 },
 "kali-alginat": {
  "la-gi": [
   "Kali alginat là muối kali của acid alginic, một chất lấy từ rong biển nâu. Nó là bột trắng đến hơi vàng, gần như không mùi, không vị.",
   "Trên nhãn thực phẩm, chất này có mã E402. Nó được dùng nhiều trong đồ ăn để làm đặc, giữ ổn định và giúp dầu – nước trộn đều."
  ],
  "vai-tro": [
   "Khi hoà vào nước, kali alginat tạo ra dung dịch sánh. Nếu có thêm ion calci, các chuỗi alginat nối lại với nhau và hỗn hợp đông thành gel, giống thạch.",
   "Tuy vậy, theo Handbook (2009), trong ngành dược kali alginat mới chỉ được thử nghiệm trong các hệ gel ở phòng thí nghiệm, chưa phải tá dược dùng phổ biến trong thuốc bán ra. Họ hàng gần của nó là natri alginat thì được dùng rộng rãi hơn nhiều."
  ],
  "thuoc-nao": [
   "Bạn gần như sẽ không thấy kali alginat trên vỏ hộp thuốc. Nếu gặp, nhiều khả năng là trong thực phẩm có mã E402."
  ],
  "an-toan": [
   "Handbook ghi kali alginat được dùng rộng rãi trong thực phẩm và được Mỹ xếp vào nhóm GRAS (thường được công nhận là an toàn), được chấp nhận làm phụ gia thực phẩm ở Mỹ và châu Âu (theo Handbook 2009). Bụi bột có thể gây kích ứng da, mắt, phổi cho công nhân khi xử lý nguyên liệu thô, nhưng đó là chuyện trong nhà máy."
  ],
  "page": 566
 },
 "phen-chua-kali-nhom-sulfat": {
  "la-gi": [
   "Kali nhôm sulfat chính là phèn chua, thứ nhiều nhà vẫn quen gọi. Nó là tinh thể trong suốt hoặc bột trắng, không mùi, vị hơi ngọt rồi chát mạnh.",
   "Chữ “se” (làm se) nghĩa là làm co mô lại. Khi bạn ngậm phèn chua và thấy miệng rít, chát, đó chính là tác dụng làm se."
  ],
  "vai-tro": [
   "Phèn chua làm đông vón protein. Nhờ vậy nó có mấy công dụng:",
   [
    "Làm se trong nước súc miệng, nước súc họng và thuốc bôi da.",
    "Cầm máu tại chỗ ở vết thương nhỏ, dùng dạng cục hoặc dung dịch.",
    "Trong sản xuất vắc-xin: protein tinh khiết được cho bám lên phèn, nhờ khả năng kết tủa protein của nó."
   ],
   "Trong bệnh viện, dung dịch phèn loãng từng được bơm vào bàng quang để cầm máu khi bàng quang chảy máu."
  ],
  "thuoc-nao": [
   "Nước súc miệng, nước súc họng, thuốc bôi da và một số vắc-xin."
  ],
  "an-toan": [
   "Ở lượng nhỏ trong nước súc miệng hay thuốc bôi, phèn chua được dùng lâu đời. Nhưng Handbook cảnh báo: liều lớn phèn chua gây kích ứng và có thể ăn mòn. Đã có trường hợp hoại tử lợi (nướu) và xuất huyết dạ dày – ruột.",
   "Cũng đã có báo cáo tổn thương não cấp sau khi bơm rửa bàng quang bằng dung dịch phèn."
  ],
  "luu-y": [
   "Người bị suy thận: Handbook nêu rằng nên tránh bơm rửa bàng quang bằng phèn ở nhóm này.",
   "Không tự ý ngậm hay nuốt nhiều phèn chua để “chữa” bệnh, vì liều lớn gây hại niêm mạc miệng và dạ dày."
  ],
  "page": 567
 },
 "kali-benzoat": {
  "la-gi": [
   "Kali benzoat là muối kali của acid benzoic. Nó là bột hoặc hạt tinh thể màu trắng, gần như không mùi. Trên nhãn nước ngọt và đồ ăn, bạn có thể thấy nó dưới mã E212."
  ],
  "vai-tro": [
   "Kali benzoat là chất bảo quản: nó ngăn vi khuẩn, nấm mốc mọc trong sản phẩm có nước. Sản phẩm chứa nước dễ bị vi khuẩn, nấm mốc xâm nhập, nên cần chất bảo quản.",
   "Chất này mạnh nhất trong môi trường chua (pH từ 4,5 trở xuống). Vì vậy nó hợp với nước ngọt có ga và đồ uống có vị chua.",
   "Nó làm cùng việc với natri benzoat, nhưng không chứa natri. Người ta chọn nó khi muốn giảm lượng muối natri trong sản phẩm. Ngoài ra, nó còn có thể làm chất trơn cho viên nén, viên nang."
  ],
  "thuoc-nao": [
   "Chủ yếu là nước giải khát và thực phẩm; trong thuốc thì chỉ gặp ở một số chế phẩm."
  ],
  "an-toan": [
   "Theo Handbook (2009), kali benzoat được dùng rộng rãi trong thực phẩm và thường được xem là không độc, không gây kích ứng. Ở nồng độ cao nó có thể kích ứng niêm mạc.",
   "WHO đặt mức ăn vào chấp nhận được mỗi ngày (ADI) cho tổng các benzoat, tính theo acid benzoic, là đến 5 mg cho mỗi kg cân nặng."
  ],
  "luu-y": [
   "Người có tiền sử dị ứng có thể bị dị ứng với kali benzoat.",
   "Người bị hen suyễn: Handbook khuyên không nên ăn uống chất này."
  ],
  "page": 569
 },
 "kali-bicarbonat": {
  "la-gi": [
   "Kali bicarbonat (còn gọi kali hydrocarbonat) là tinh thể trong suốt hoặc bột trắng, không mùi, vị hơi mặn. Nó là “anh em” của baking soda (natri bicarbonat), chỉ khác là chứa kali thay vì natri.",
   "Trong thực phẩm, nó là chất làm nở và là một thành phần của bột nở làm bánh. Mã E501 trên nhãn thực phẩm là nhóm các muối kali carbonat."
  ],
  "vai-tro": [
   "Việc chính của nó trong thuốc là tạo bọt cho viên sủi và cốm sủi. Kali bicarbonat được trộn với một acid như acid citric hoặc acid tartaric. Khi thả vào nước, hai chất phản ứng với nhau, giải phóng khí CO₂, làm viên sủi bọt và tan rã nhanh.",
   "Người ta chọn kali bicarbonat thay cho natri bicarbonat khi cần hạn chế natri trong thuốc, ví dụ với người phải ăn nhạt.",
   "Ngoài vai trò tá dược, kali bicarbonat còn được dùng làm thuốc: bổ sung kali, trung hoà acid dạ dày, và điều chỉnh tình trạng máu bị nhiễm acid."
  ],
  "thuoc-nao": [
   "Viên sủi, cốm sủi, viên nhai, viên ngậm, cốm uống, hỗn dịch uống và bột pha dung dịch uống."
  ],
  "an-toan": [
   "Handbook ghi kali bicarbonat được dùng trong mỹ phẩm, thực phẩm và thuốc uống, và khi làm tá dược thì tương đối không độc, không gây kích ứng.",
   "Tuy nhiên, ăn uống quá nhiều kali bicarbonat hoặc các muối kali khác có thể gây tăng kali máu, một tình trạng nguy hiểm."
  ],
  "luu-y": [
   "Người được bác sĩ dặn hạn chế kali nên đọc thành phần viên sủi và hỏi dược sĩ, vì viên sủi có thể chứa khá nhiều kali."
  ],
  "page": 570
 },
 "kali-clorid": {
  "la-gi": [
   "Kali clorid là một loại muối, giống muối ăn nhưng chứa kali thay vì natri. Nó là tinh thể không màu hoặc bột trắng, vị mặn khó chịu. Mã thực phẩm là E508.",
   "Các loại “muối ăn kiêng” cho người phải giảm muối thường chứa chủ yếu là kali clorid."
  ],
  "vai-tro": [
   "Trong thuốc tiêm và thuốc nhỏ mắt, kali clorid giúp dung dịch “đẳng trương”, nghĩa là có độ mặn tương đương dịch trong cơ thể. Handbook nêu công dụng chính trong thuốc tiêm và thuốc nhỏ mắt là tạo dung dịch đẳng trương.",
   "Kali clorid còn là một hoạt chất: nó được dùng để chữa hạ kali máu. Khi đó nó không còn là tá dược mà là thuốc chính."
  ],
  "thuoc-nao": [
   "Thuốc tiêm, thuốc nhỏ mắt, và nhiều dạng thuốc uống chứa kali clorid: viên nén, viên sủi, viên bao giải phóng chậm, viên giải phóng chậm kiểu cốt sáp, vi nang, viên nhỏ (pellet) và hệ bơm thẩm thấu. Ngoài ra nó còn dùng trong thực phẩm (ví dụ chỉnh pH, làm ổn định, làm đặc)."
  ],
  "an-toan": [
   "Kali clorid có mặt trong rất nhiều chế phẩm uống, tiêm và dùng ngoài da, vừa làm tá dược vừa làm hoạt chất. Mỗi gam kali clorid chứa khoảng 13,4 mmol kali.",
   "Handbook không nêu thêm cảnh báo cụ thể nào, nhưng sách tá dược tiếng Việt lưu ý thêm: kali clorid nồng độ cao có thể làm kích ứng đường tiêu hoá (buồn nôn, nôn, tiêu chảy), và tiêm nhanh dung dịch đặc có thể làm ngừng tim. Vì vậy liều thuốc kali để điều trị phải theo chỉ định của bác sĩ."
  ],
  "luu-y": [
   "Người phải hạn chế natri nên hỏi bác sĩ hoặc dược sĩ trước khi thay muối ăn bằng muối chứa kali clorid, nhất là khi đang dùng thuốc điều trị bệnh khác."
  ],
  "hoi-nhanh": [
   "Muối ăn kiêng có phải là kali clorid không? Phần lớn là vậy. Handbook nêu ví dụ một loại muối gồm khoảng 2 phần kali clorid và 1 phần natri clorid."
  ],
  "page": 572,
  "vnPage": 356
 },
 "kali-citrat": {
  "la-gi": [
   "Kali citrat là muối kali của acid citric (acid có trong chanh). Nó là tinh thể trong suốt hoặc bột hạt trắng, hút ẩm, không mùi, vị mặn mát. Mã thực phẩm là E332."
  ],
  "vai-tro": [
   "Trong thuốc, kali citrat có ba việc:",
   [
    "Chất đệm: giữ cho độ chua – kiềm (pH) của dung dịch ổn định. Nhiều hoạt chất chỉ bền ở một khoảng pH nhất định, lệch ra là dễ hỏng.",
    "Chất kiềm hoá: làm dung dịch bớt chua.",
    "Chất tạo phức: nó ôm lấy các ion kim loại có thể làm hỏng thuốc."
   ],
   "Kali citrat còn là một thuốc: dùng để kiềm hoá nước tiểu và làm dịu cảm giác buốt rát khi bị viêm bàng quang."
  ],
  "thuoc-nao": [
   "Đồ uống, thực phẩm và thuốc uống dạng dung dịch, hỗn dịch."
  ],
  "an-toan": [
   "Theo Handbook (2009), kali citrat đường uống thường được xem là không độc, không gây kích ứng. Dùng quá nhiều muối kali có thể gây tác dụng có hại, nhưng lượng dùng làm tá dược rất nhỏ so với liều điều trị. Sách tá dược tiếng Việt cho biết liều uống có thể tới 10 g mỗi ngày mà vẫn được coi là không độc."
  ],
  "page": 574,
  "vnPage": 354
 },
 "kali-hydroxyd": {
  "la-gi": [
   "Kali hydroxyd (còn gọi là potash ăn da) là một kiềm mạnh. Nó ở dạng viên nhỏ, vảy hoặc thỏi màu trắng, rất hút ẩm. Mã thực phẩm là E525."
  ],
  "vai-tro": [
   "Trong thuốc, kali hydroxyd được thêm một lượng rất nhỏ để chỉnh pH, tức độ chua – kiềm của dung dịch. Nhiều hoạt chất chỉ tan tốt và bền ở một mức pH nhất định, nên nhà sản xuất cần “nêm” cho vừa.",
   "Nó còn được dùng để biến một acid yếu thành muối, giúp hoạt chất dễ tan hơn. Trong điều trị, nó có mặt trong một số sản phẩm da liễu."
  ],
  "thuoc-nao": [
   "Thuốc tiêm, dịch truyền, viên nang và dung dịch uống, một số thuốc bôi da."
  ],
  "an-toan": [
   "Theo Handbook (2009), ở nồng độ thấp như trong thuốc, kali hydroxyd thường được xem là không độc. Sau khi đã được trung hoà trong công thức, nó không còn là “xút” nữa.",
   "Ở dạng nguyên chất hoặc đậm đặc, nó là chất ăn mòn: gây bỏng sâu da, mắt, niêm mạc và rất độc nếu nuốt phải. Đó là rủi ro của người làm việc với nguyên liệu thô."
  ],
  "page": 576
 },
 "kali-metabisulfit": {
  "la-gi": [
   "Kali metabisulfit là tinh thể hoặc bột trắng, thường có mùi hắc của khí lưu huỳnh dioxyd. Nó thuộc nhóm “sulfit”, rất quen trong làm rượu vang, bia và thực phẩm. Mã thực phẩm là E224."
  ],
  "vai-tro": [
   "Nó làm hai việc:",
   [
    "Chống oxy hoá: nhiều hoạt chất bị oxy trong không khí làm hỏng, đổi màu, mất tác dụng. Chất chống oxy hoá “hy sinh” để phản ứng với oxy trước, giữ cho thuốc còn nguyên.",
    "Bảo quản: hạn chế vi sinh vật phát triển."
   ],
   "Trong thuốc, nó được dùng giống như natri metabisulfit."
  ],
  "thuoc-nao": [
   "Thuốc tiêm bắp, tiêm tĩnh mạch, dung dịch nhỏ tai, thuốc đặt hậu môn dạng lỏng."
  ],
  "an-toan": [
   "Đa số người dùng không gặp vấn đề. Nhưng Handbook ghi nhận các phản ứng quá mẫn với sulfit, gồm co thắt phế quản và sốc phản vệ; đã có ca tử vong, nhất là ở người có tiền sử hen hoặc cơ địa dị ứng. Vì thế Mỹ đã hạn chế dùng sulfit trong thực phẩm, nhưng hạn chế này không áp dụng cho thuốc.",
   "WHO đặt mức ADI cho sulfit (tính theo SO₂) là đến 0,35 mg/kg cân nặng."
  ],
  "luu-y": [
   "Người bị hen, nhất là người từng phản ứng với rượu vang, trái cây sấy hay thực phẩm có sulfit, nên báo với bác sĩ và dược sĩ, và đọc kỹ thành phần thuốc."
  ],
  "hoi-nhanh": [
   "Bút tiêm adrenalin chữa sốc phản vệ cũng có sulfit, vậy người dị ứng sulfit có được dùng không? Handbook ghi nhận thuốc tiêm adrenalin có thể chứa sulfit. Trong cấp cứu sốc phản vệ, lợi ích cứu mạng của thuốc thường lớn hơn; hãy hỏi bác sĩ của bạn từ trước để được hướng dẫn cụ thể."
  ],
  "page": 577
 },
 "kali-sorbat": {
  "la-gi": [
   "Kali sorbat là muối kali của acid sorbic. Nó là bột tinh thể trắng, mùi nhẹ. Trên nhãn thực phẩm, bạn thường thấy nó dưới mã E202."
  ],
  "vai-tro": [
   "Kali sorbat là chất bảo quản, mạnh nhất với nấm men và nấm mốc, và cũng có tác dụng với vi khuẩn. Thuốc dạng lỏng hay kem bôi có nước là môi trường tốt cho nấm mốc mọc sau khi mở nắp, nên cần chất này.",
   "So với acid sorbic, kali sorbat tan trong nước tốt hơn nhiều nên được dùng trong thuốc nhiều gấp khoảng đôi. Nó hoạt động tốt trong môi trường hơi chua; khi pH trên 6 thì gần như mất tác dụng diệt khuẩn. Người ta hay phối hợp nó với chất bảo quản khác để tăng hiệu quả. Ngược lại, khi có chất diện hoạt không ion hoá (nonionic) trong công thức thì tác dụng kháng khuẩn của nó bị giảm bớt."
  ],
  "thuoc-nao": [
   "Thuốc uống dạng dung dịch, siro, hỗn dịch, viên nén, viên nang; thuốc xịt mũi; kem và lotion bôi da. Nó cũng có trong mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Theo Handbook (2009), kali sorbat tương đối không độc. Chưa có báo cáo phản ứng toàn thân khi uống. Một số người bị kích ứng da khi bôi, có thể do dị ứng.",
   "WHO đặt mức ADI tổng cho acid sorbic và các muối sorbat (tính theo acid sorbic) là đến 25 mg/kg cân nặng."
  ],
  "luu-y": [
   "Người có da nhạy cảm hoặc từng bị viêm da khi dùng kem có sorbat nên để ý thành phần này."
  ],
  "page": 579,
  "vnPage": 360
 },
 "povidon-pvp": {
  "la-gi": [
   "Povidon (viết tắt PVP, polyvinylpyrrolidon) là một polyme tổng hợp, tức phân tử dài gồm nhiều đơn vị nối lại. Nó là bột trắng đến trắng ngà, gần như không mùi, hút ẩm. Có nhiều loại, ký hiệu bằng “chỉ số K” (như K-30, K-90): số càng lớn thì chuỗi càng dài, dung dịch càng sánh. Mã thực phẩm là E1201.",
   "Có thể bạn đã quen povidon qua “povidon-iod”, dung dịch sát khuẩn màu nâu. Ở đó povidon ôm lấy iod và nhả ra từ từ."
  ],
  "vai-tro": [
   "Povidon được dùng nhiều nhất trong viên nén:",
   [
    "Tá dược dính: bột thuốc rời rạc khó nén thành viên chắc. Povidon pha thành dung dịch, trộn vào bột để các hạt dính lại thành cốm, rồi mới dập viên. Nó giống keo dán giúp viên không bị vỡ vụn.",
    "Tăng độ tan: một số hoạt chất khó tan, povidon giúp chúng tan nhanh hơn, nhờ đó thuốc dễ hấp thu hơn."
   ],
   "Ngoài ra, nó còn làm tá dược rã (giúp viên tan rã nhanh hơn trong nước), chất tạo hỗn dịch, làm sánh dung dịch và thuốc nhỏ mắt, và làm lớp bao."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, viên ngậm dưới lưỡi, cốm, hỗn dịch uống, thuốc nhỏ mắt, thuốc bôi và thuốc đặt âm đạo. Một số loại đặc biệt được dùng trong thuốc tiêm."
  ],
  "an-toan": [
   "Theo Handbook (2009), khi uống, povidon gần như không độc vì nó không được hấp thu qua đường tiêu hoá hay niêm mạc. Nó không gây kích ứng da và không gây dị ứng khi bôi. Sách tá dược tiếng Việt kể thêm rằng từ năm 1940, povidon từng được truyền như dịch thay thế thể dịch, về sau mới được thay bằng dextran.",
   "Các phản ứng có hại được báo cáo chủ yếu liên quan đến thuốc tiêm bắp có povidon: tạo cục u nhỏ (u hạt) dưới da chỗ tiêm, và povidon có thể tích tụ trong cơ quan.",
   "WHO đặt mức ADI tạm thời cho povidon là đến 25 mg/kg cân nặng."
  ],
  "page": 581,
  "vnPage": 549
 },
 "acid-propionic": {
  "la-gi": [
   "Acid propionic là chất lỏng sánh như dầu, mùi hăng, khó chịu, hơi ôi. Nó có mã thực phẩm E280 và được dùng chủ yếu để bảo quản thực phẩm (Handbook nêu cả sản phẩm từ bột mì và phô mai)."
  ],
  "vai-tro": [
   "Trong thuốc, acid propionic làm chất bảo quản (ngăn vi khuẩn, nấm) và chất chống oxy hoá. Nó cũng được dùng như một nguyên liệu để tạo ra các ester trong sản xuất."
  ],
  "thuoc-nao": [
   "Một số thuốc uống và thuốc bôi, nhưng chủ yếu là thực phẩm."
  ],
  "an-toan": [
   "Theo Handbook (2009), ở lượng thấp như khi làm tá dược, acid propionic thường được xem là không độc, không gây kích ứng, và cơ thể chuyển hoá nó nhanh. Trong thực phẩm có thể dùng đến 1% (riêng sản phẩm bột mì và phô mai đến 0,3%).",
   "Dạng nguyên chất thì ăn mòn, gây bỏng khi chạm vào và dễ cháy. Đó là nguy cơ khi xử lý nguyên liệu, không phải với lượng nhỏ trong thuốc."
  ],
  "page": 586
 },
 "propyl-gallat": {
  "la-gi": [
   "Propyl gallat là bột tinh thể trắng, gần như không mùi, vị đắng chát (nhưng ở lượng dùng thì không nếm thấy). Nó có mã thực phẩm E310 và được dùng trong mỹ phẩm, nước hoa, thực phẩm và thuốc từ những năm 1940."
  ],
  "vai-tro": [
   "Dầu và mỡ để lâu tiếp xúc với không khí sẽ bị oxy hoá, sinh mùi ôi khét. Propyl gallat ngăn quá trình này, giống như miếng chanh vắt lên táo cắt để táo khỏi thâm.",
   "Vì vậy nó được thêm vào thuốc và sản phẩm chứa dầu, mỡ để giữ chúng không bị ôi. Nó hay được phối hợp với các chất chống oxy hoá khác như BHA và BHT để hiệu quả hơn. Cần tránh để nó tiếp xúc với kim loại, vì chúng tạo phức màu sẫm; thêm acid citric có thể ngăn việc này."
  ],
  "thuoc-nao": [
   "Thuốc uống, thuốc bôi và một số thuốc tiêm bắp có dầu; mỹ phẩm và thực phẩm chứa chất béo."
  ],
  "an-toan": [
   "Handbook ghi nhận ít báo cáo phản ứng có hại. Những phản ứng đã gặp gồm viêm da tiếp xúc, viêm da dị ứng tiếp xúc, và methemoglobin máu ở trẻ sơ sinh (tình trạng máu kém mang oxy). Thí nghiệm trên động vật cho thấy nó có khả năng gây dị ứng tiếp xúc mạnh.",
   "WHO đặt mức ADI cho propyl gallat là đến 1,4 mg/kg cân nặng."
  ],
  "luu-y": [
   "Người hay bị viêm da khi dùng kem, son, mỹ phẩm nên để ý thành phần này.",
   "Trẻ sơ sinh: Handbook ghi nhận ca methemoglobin máu ở trẻ sơ sinh."
  ],
  "page": 587,
  "vnPage": 554
 },
 "propylen-carbonat": {
  "la-gi": [
   "Propylen carbonat là chất lỏng trong, không màu, mùi nhẹ, tan tốt trong nước. Nó cũng được dùng trong mỹ phẩm."
  ],
  "vai-tro": [
   "Nó chủ yếu là dung môi, tức chất dùng để hoà tan hoạt chất. Một số hoạt chất không tan trong nước, nên cần một dung môi khác để phân tán đều trong thuốc.",
   [
    "Trong thuốc bôi, nó được dùng cùng propylen glycol để hoà tan corticoid, rồi phân tán vào vaselin.",
    "Trong viên nang cứng có rất ít hoạt chất, người ta hoà hoạt chất vào propylen carbonat rồi phun lên đường, để mỗi viên nhận được lượng thuốc đều nhau."
   ]
  ],
  "thuoc-nao": [
   "Thuốc bôi ngoài da và thuốc uống, đặc biệt là viên nang cứng. Trong mỹ phẩm, nó còn được dùng để hoà tan polyme cellulose ở nhiệt độ cao."
  ],
  "an-toan": [
   "Theo Handbook (2009), khi dùng trong thuốc uống và thuốc bôi, propylen carbonat thường được xem là gần như không độc, không gây kích ứng. Trên động vật, tiêm nó vào cơ thể đã gây hoại tử mô, nên nó không dùng cho thuốc tiêm."
  ],
  "page": 590,
  "vnPage": 557
 },
 "propylen-glycol": {
  "la-gi": [
   "Propylen glycol là chất lỏng trong, không màu, sánh, gần như không mùi, vị ngọt hơi gắt, giống glycerin. Mã thực phẩm là E1520. Nó được dùng rất nhiều trong thực phẩm (làm chất mang hương liệu) và mỹ phẩm."
  ],
  "vai-tro": [
   "Propylen glycol là một trong những tá dược đa năng nhất:",
   [
    "Dung môi: hoà tan được rất nhiều hoạt chất mà nước không hoà tan nổi, như corticoid, vitamin A, D, thuốc tê. Nhờ vậy mới làm được thuốc dạng dung dịch chứa các chất này.",
    "Giữ ẩm: trong thuốc bôi ngoài da, nó giúp giữ nước cho sản phẩm.",
    "Bảo quản: nó có tác dụng sát khuẩn tương tự cồn.",
    "Chất hoá dẻo trong lớp bao phim của viên, giúp lớp bao không giòn, nứt."
   ]
  ],
  "thuoc-nao": [
   "Rất nhiều: thuốc tiêm, dung dịch uống, thuốc xịt/hít, thuốc nhỏ mắt, nhỏ tai, thuốc bôi ngoài da, thuốc đặt trực tràng và âm đạo, chế phẩm dùng cho răng miệng."
  ],
  "an-toan": [
   "Theo Handbook (2009), propylen glycol tương đối không độc và ít độc hơn các glycol khác. Bôi lên da thì ít kích ứng, nhưng kích ứng hơn glycerin; đã có báo cáo viêm da tiếp xúc. Tiêm ở nồng độ cao có thể gây đau.",
   "Dùng lượng lớn có thể gây tác dụng trên thần kinh trung ương; hiếm hơn là ảnh hưởng tim mạch, co giật, toan máu. Công thức chứa khoảng 35% propylen glycol có thể làm vỡ hồng cầu.",
   "WHO đặt mức ADI là đến 25 mg/kg cân nặng."
  ],
  "luu-y": [
   "Handbook nêu rõ tác dụng có hại dễ xảy ra hơn ở:",
   [
    "trẻ sơ sinh và trẻ dưới 4 tuổi;",
    "phụ nữ mang thai;",
    "người suy gan hoặc suy thận;",
    "người đang dùng disulfiram hoặc metronidazol."
   ],
   "Nếu thuộc các nhóm này và phải dùng thuốc nước hay thuốc tiêm liều cao, hãy hỏi bác sĩ, dược sĩ về lượng propylen glycol trong thuốc.",
   "Sách tá dược tiếng Việt còn lưu ý propylen glycol không hợp với chất oxy hoá như thuốc tím (kali permanganat)."
  ],
  "page": 592,
  "vnPage": 559
 },
 "propylen-glycol-alginat": {
  "la-gi": [
   "Propylen glycol alginat được làm từ acid alginic (lấy từ rong biển) gắn thêm propylen glycol. Nó là bột trắng đến hơi vàng, gần như không mùi, không vị. Mã thực phẩm là E405; nó cũng được dùng trong thực phẩm và mỹ phẩm."
  ],
  "vai-tro": [
   "Khi hoà vào nước, nó làm dung dịch sánh lại. Nhờ đó nó:",
   [
    "giữ cho bột thuốc lơ lửng đều trong hỗn dịch, không lắng hết xuống đáy;",
    "giữ cho dầu và nước trong nhũ tương không tách lớp;",
    "giữ bọt ổn định và có thể tạo gel."
   ],
   "Dung dịch của nó bền nhất trong môi trường hơi chua (khoảng pH 3–6); trong môi trường kiềm nó bị phân huỷ nhanh. Dung dịch của nó cũng dễ bị vi sinh vật nhiễm vào, nên cần tiệt trùng hoặc thêm chất bảo quản."
  ],
  "thuoc-nao": [
   "Thuốc uống dạng hỗn dịch, nhũ tương và thuốc bôi ngoài da."
  ],
  "an-toan": [
   "Theo Handbook (2009), nó thường được xem là không độc, không gây kích ứng, dù ăn quá nhiều có thể có hại. Một nghiên cứu cho người tình nguyện khoẻ mạnh dùng lượng lớn mỗi ngày trong hơn 3 tuần không thấy tác dụng có hại đáng kể.",
   "Công nhân sản xuất alginat từng bị hen nghề nghiệp, nhưng nguyên nhân có vẻ là bụi rong biển chứ không phải alginat tinh khiết."
  ],
  "page": 594,
  "vnPage": 563
 },
 "propylparaben": {
  "la-gi": [
   "Propylparaben là bột tinh thể trắng, không mùi, không vị, thuộc họ “paraben”. Nó có mã thực phẩm E216. Đây là một trong những chất bảo quản được dùng nhiều nhất trong mỹ phẩm."
  ],
  "vai-tro": [
   "Propylparaben ngăn vi sinh vật phát triển trong sản phẩm, mạnh nhất với nấm men và nấm mốc. Nó hoạt động được trong khoảng pH rộng (khoảng 4–8).",
   "Nó có thể dùng riêng, nhưng thường được phối hợp với paraben khác, nhất là methylparaben. Lý do: khi dùng chung, tác dụng của các paraben cộng lại nên chất bảo quản hiệu quả hơn.",
   "Cần biết thêm: tác dụng của nó giảm đi khi trong công thức có chất diện hoạt không ion hoá, và một số loại nhựa hay chất độn (như magnesi nhôm silicat) có thể hút bớt nó."
  ],
  "thuoc-nao": [
   "Siro, hỗn dịch uống, kem và thuốc bôi, thuốc đặt, thuốc xịt mũi; nhiều mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Theo Handbook (2009), chưa có báo cáo phản ứng có hại toàn thân với paraben, nhưng chúng có liên quan đến phản ứng quá mẫn (dị ứng).",
   "Do có khả năng gây kích ứng, paraben hiện được xem là không phù hợp cho thuốc tiêm và thuốc nhỏ mắt, dù trước đây từng được dùng.",
   "WHO đặt mức ADI tổng cho methyl-, ethyl- và propylparaben là đến 10 mg/kg cân nặng. Trong mỹ phẩm, EU (theo Handbook 2009) cho phép mỗi paraben đến 0,4% và tổng các paraben không quá 0,8%."
  ],
  "luu-y": [
   "Người từng dị ứng với paraben (thường biểu hiện ngứa, nổi mẩn ở da khi bôi kem) nên đọc kỹ thành phần thuốc và mỹ phẩm."
  ],
  "page": 596,
  "vnPage": 565
 },
 "propylparaben-natri": {
  "la-gi": [
   "Propylparaben natri là dạng muối natri của propylparaben. Nó là bột tinh thể trắng, gần như không mùi, mã thực phẩm E217."
  ],
  "vai-tro": [
   "Nó làm cùng việc với propylparaben là chống nấm và vi khuẩn. Điểm khác là nó tan trong nước tốt hơn nhiều, nên dễ pha vào thuốc nước. Đổi lại, nó có thể làm thuốc hơi kiềm hơn.",
   "Nó thường được dùng chung với các paraben khác. Một số thành phần như polysorbat 80, sorbitol, talc, sắt có thể làm giảm tác dụng của nó."
  ],
  "thuoc-nao": [
   "Thuốc uống dạng viên nang, viên nén, viên tan trong miệng, dung dịch, hỗn dịch; nhũ tương bôi da; nhiều mỹ phẩm chứa nước."
  ],
  "an-toan": [
   "Handbook ghi dạng nguyên chất độc khi tiêm tĩnh mạch và độc vừa khi nuốt lượng lớn. Ở lượng nhỏ trong thuốc uống và mỹ phẩm, nó được dùng rộng rãi.",
   "Handbook cũng ghi propylparaben natri có thể gây hen, phát ban và tăng động."
  ],
  "luu-y": [
   "Người bị hen hoặc từng dị ứng với paraben nên để ý thành phần này."
  ],
  "page": 599
 },
 "pyrrolidon": {
  "la-gi": [
   "Pyrrolidon là chất lỏng không màu hoặc tinh thể trắng, có mùi đặc trưng. Nó là một dung môi hữu cơ."
  ],
  "vai-tro": [
   "Theo Handbook (2009), pyrrolidon và họ hàng N-methylpyrrolidon được dùng chủ yếu làm dung môi trong thuốc tiêm thú y. Nó hoà tan thuốc tốt hơn glycerin, propylen glycol hay cồn.",
   "Ở thuốc cho người, nó mới được đề xuất làm dung môi, và làm chất giúp thuốc bôi thấm qua da tốt hơn."
  ],
  "thuoc-nao": [
   "Rất hiếm gặp trong thuốc cho người. Chủ yếu là thuốc tiêm thú y."
  ],
  "an-toan": [
   "Handbook ghi pyrrolidon độc nhẹ khi nuốt hoặc tiêm dưới da; trong cơ thể nó được biến đổi rồi thải qua nước tiểu. Dạng nguyên chất của một số pyrrolidon bị xem là độc, ăn mòn và dễ cháy. N-methylpyrrolidon được xem là chất độc khi tiêm tĩnh mạch và có thể gây dị tật thai trên thí nghiệm."
  ],
  "page": 600
 },
 "raffinose": {
  "la-gi": [
   "Raffinose là một loại đường gồm 3 đơn vị đường nhỏ nối lại. Nó là bột tinh thể trắng, không mùi, ngọt chỉ khoảng một phần mười đường kính. Raffinose có tự nhiên trong nhiều loại thực vật mà chúng ta ăn hằng ngày."
  ],
  "vai-tro": [
   "Raffinose được dùng chủ yếu trong thuốc đông khô. “Đông khô” là làm lạnh đông rồi rút hết nước, ra dạng bột khô. Quá trình này dễ làm hỏng các hoạt chất mỏng manh như protein. Raffinose giúp giữ chúng ổn định, vừa làm “khung” cho khối bột, vừa hút giữ nước còn sót.",
   "Một số sinh vật chịu được khô hạn cực độ có tích luỹ raffinose; đó là lý do người ta thử dùng nó để bảo vệ protein trong thuốc. Nó cũng được dùng để ngăn đường sucrose kết tinh trong dung dịch."
  ],
  "thuoc-nao": [
   "Thuốc dạng bột đông khô; theo Handbook (2009), nó mới ở giai đoạn được nghiên cứu cho các chế phẩm đông khô."
  ],
  "an-toan": [
   "Raffinose là đường tự nhiên có trong khẩu phần ăn bình thường. Người không tiêu hoá được nó vì thiếu enzym cần thiết; nó xuống ruột già và bị vi khuẩn lên men, sinh khí (CO₂, hydro, methan)."
  ],
  "page": 603
 },
 "saccharin": {
  "la-gi": [
   "Saccharin là chất tạo ngọt nhân tạo lâu đời. Nó là tinh thể hoặc bột trắng, không mùi, ngọt gấp khoảng 300–600 lần đường kính. Mã thực phẩm là E954. Handbook nêu nó dùng trong đồ uống, thực phẩm, đường ăn kiêng để bàn, kem đánh răng và nước súc miệng."
  ],
  "vai-tro": [
   "Nhiều hoạt chất có vị đắng hoặc khó uống. Chỉ cần một lượng rất nhỏ saccharin là che được vị khó chịu, không cần thêm nhiều đường. Nó hay có trong viên nhai. Trong thuốc uống, lượng dùng thường chỉ khoảng 0,02–0,5%.",
   "Khoảng một phần tư số người cảm thấy saccharin có hậu vị kim loại hoặc đắng. Vì thế nó thường được trộn với chất ngọt khác như aspartam để giảm lượng saccharin và bớt hậu vị.",
   "Lưu ý: saccharin chỉ cho vị ngọt; nếu bỏ đường ra khỏi công thức, nó không thay được phần khối lượng, độ đặc và khả năng bảo quản mà đường mang lại."
  ],
  "thuoc-nao": [
   "Dung dịch uống, siro, viên nén (kể cả viên nhai) và một số chế phẩm dùng ngoài."
  ],
  "an-toan": [
   "Saccharin từng gây tranh cãi lớn. Từ những năm 1970, thí nghiệm cho chuột ăn lượng cực lớn thấy tăng u bàng quang ở chuột đực. Nhưng theo Handbook (2009), hiện nay hiện tượng này được xem là chỉ xảy ra ở loài chuột, và các nghiên cứu lớn trên người cho thấy saccharin không liên quan đến ung thư bàng quang.",
   "WHO đặt mức ADI tạm thời cho saccharin và các muối của nó là đến 2,5 mg/kg cân nặng.",
   "Phản ứng có hại ít gặp so với mức độ phổ biến: mày đay kèm ngứa sau khi uống nước có saccharin, và phản ứng da khi ra nắng."
  ],
  "page": 605,
  "vnPage": 588
 },
 "natri-saccharin": {
  "la-gi": [
   "Natri saccharin là dạng muối natri của saccharin. Nó là bột tinh thể trắng, ngọt gấp khoảng 300–600 lần đường kính, cũng mang mã E954 như saccharin."
  ],
  "vai-tro": [
   "Nó làm cùng việc với saccharin là tạo vị ngọt, che vị đắng của thuốc. Nhưng natri saccharin tan trong nước tốt hơn nhiều, nên trong thuốc người ta dùng nó thường xuyên hơn saccharin.",
   "Nó cũng có hậu vị kim loại mà khoảng một phần tư người dùng nhận ra, nên hay được pha với chất ngọt khác."
  ],
  "thuoc-nao": [
   "Viên nén, thuốc bột, kẹo ngậm có thuốc, gel, hỗn dịch, dung dịch uống, siro, nước súc miệng, kem hoặc gel dùng trong răng miệng, chế phẩm vitamin. Nó cũng có trong một số thuốc tiêm; sách tá dược tiếng Việt kể có loại thuốc tiêm natri saccharin từng dùng để đo thời gian tuần hoàn từ cánh tay lên lưỡi."
  ],
  "an-toan": [
   "Theo Handbook (2009), dù từng gây tranh cãi, natri saccharin hiện thường được xem là chất tạo ngọt an toàn. WHO đặt mức ADI tạm thời cho saccharin và các muối là đến 2,5 mg/kg cân nặng. Xem thêm bài Saccharin."
  ],
  "page": 608,
  "vnPage": 479
 },
 "dau-hat-rum": {
  "la-gi": [
   "Dầu hạt rum (dầu hồng hoa) được ép từ hạt cây rum (Carthamus tinctorius), rồi tinh chế. Nó là chất lỏng sánh, trong, màu vàng nhạt, mùi thực vật nhẹ. Đây là một loại dầu ăn: có trong bơ thực vật, dầu trộn salad, dầu nấu ăn, và cũng được dùng trong mỹ phẩm."
  ],
  "vai-tro": [
   "Trong thuốc, dầu hạt rum chủ yếu làm “tá dược dầu”: chất nền bằng dầu để hoà tan hoặc mang các hoạt chất tan trong dầu, trong thuốc uống và thuốc bôi.",
   "Nó còn là một thành phần của nhũ tương béo truyền tĩnh mạch, dùng để nuôi dưỡng người bệnh không ăn được qua đường miệng."
  ],
  "thuoc-nao": [
   "Lotion bôi da (loại chứa 3% dầu hạt rum), viên nang, nhũ tương béo truyền tĩnh mạch (thường phối hợp với dầu đậu nành), chế phẩm dinh dưỡng qua đường ruột."
  ],
  "an-toan": [
   "Theo Handbook (2009), dầu hạt rum là dầu ăn được và nhìn chung không gây hại đáng kể khi dính da, mắt hay khi uống. Có thể gặp kích ứng da, dị ứng hoặc kích ứng mắt. Uống lượng lớn có thể gây nôn hoặc tiêu chảy."
  ],
  "page": 610
 },
 "saponit": {
  "la-gi": [
   "Saponit là một khoáng sét tự nhiên, được khai thác từ mỏ. Nó có trong một số loại sét như magnesi nhôm silicat, và giống bentonit."
  ],
  "vai-tro": [
   "Khi trộn với nước, saponit trương nở và tạo hỗn hợp có tính “xúc biến”: để yên thì đặc lại, lắc lên thì loãng ra. Giống tương cà trong chai: để yên thì đặc, lắc thì dễ rót. Nhờ vậy nó giúp:",
   [
    "làm sánh và giữ bột thuốc lơ lửng trong hỗn dịch;",
    "giữ nhũ tương dầu trong nước ổn định;",
    "hấp phụ, tức giữ các phân tử khác bám lên bề mặt hạt sét."
   ],
   "Nó cũng được dùng trong thuốc cản quang chụp X-quang đường tiêu hoá và trong nghiên cứu thuốc giải phóng kéo dài."
  ],
  "thuoc-nao": [
   "Các sản phẩm dạng bán rắn (kem, gel) trong mỹ phẩm và chăm sóc sức khoẻ, hỗn dịch uống."
  ],
  "an-toan": [
   "Handbook ghi saponit không độc cấp tính, nhưng có thể lẫn một ít silica tinh thể (thạch anh); hít lâu dài silica tinh thể có hại cho đường hô hấp. Bụi saponit có thể kích ứng mắt và đường thở, làm khô da. Đây chủ yếu là nguy cơ cho người làm việc với bột nguyên liệu."
  ],
  "page": 612
 },
 "dau-vung-dau-me": {
  "la-gi": [
   "Dầu vừng tinh chế là chất lỏng trong, vàng nhạt, mùi dễ chịu, vị nhạt. Đây chính là dầu mè quen thuộc trong bếp. Dầu vừng bền hơn hầu hết các dầu khác, khó bị ôi, nhờ một số chất chống oxy hoá tự nhiên có sẵn trong nó."
  ],
  "vai-tro": [
   "Công dụng chính trong thuốc là làm dung môi cho thuốc tiêm bắp tác dụng kéo dài. Hoạt chất (thường là hormon steroid như estradiol valerat, testosteron enantat, nandrolon decanoat, hoặc các ester của fluphenazin) được hoà trong dầu vừng. Tiêm vào cơ, dầu tạo thành một “kho” nhỏ, nhả thuốc ra từ từ, nên thuốc tác dụng kéo dài. Handbook ghi dầu vừng ở chỗ tiêm của lợn mất đi với thời gian bán thải khoảng 23 ngày. Với thuốc tiêm có dầu vừng, sách tá dược tiếng Việt lưu ý phải tiệt trùng bằng nhiệt khô ở 170°C trong 2 giờ; 150°C trong 1 giờ là chưa đủ.",
   "Ngoài ra, nó còn dùng trong thuốc tiêm dưới da, viên nang, thuốc đặt trực tràng, chế phẩm nhỏ mắt, hỗn dịch, nhũ tương, thuốc xoa (liniment), thuốc mỡ và bột nhão."
  ],
  "thuoc-nao": [
   "Thuốc tiêm bắp hormon steroid và một số thuốc tiêm tác dụng kéo dài; viên nang uống; thuốc bôi ngoài da."
  ],
  "an-toan": [
   "Theo Handbook (2009), dầu vừng thường được xem là gần như không độc, không gây kích ứng. Dầu vừng chỉ dùng tiêm bắp hoặc dưới da; không được tiêm tĩnh mạch.",
   "Hiếm có báo cáo dị ứng với dầu vừng; chất gây dị ứng nghi ngờ là sesamin có trong dầu. Dị ứng hạt vừng (kể cả sốc phản vệ) thì đã được ghi nhận. Handbook nêu rằng dầu ép nóng và hạt vừng nướng được cho là không gây phản ứng phản vệ ở người dị ứng hạt vừng, có lẽ vì nhiệt phá huỷ chất gây dị ứng."
  ],
  "luu-y": [
   "Người dị ứng vừng (mè) nên báo bác sĩ trước khi tiêm hoặc dùng thuốc có dầu vừng, để cân nhắc."
  ],
  "page": 614,
  "vnPage": 235
 },
 "shellac-canh-kien-do": {
  "la-gi": [
   "Shellac là một loại nhựa tự nhiên do côn trùng tiết ra. Những con rệp cánh kiến nhỏ sống bám trên cây (chủ yếu ở Ấn Độ, Thái Lan, Nam Trung Quốc) hút nhựa cây và tiết ra lớp nhựa bọc quanh cành. Người ta cạo lớp nhựa này về, tinh chế thành vảy mỏng, màu từ vàng nhạt đến đỏ sẫm.",
   "Shellac có mã thực phẩm E904. Nó được dùng trong thực phẩm, và có trong keo xịt tóc, mascara, son môi."
  ],
  "vai-tro": [
   "Trong thuốc, shellac có mấy việc:",
   [
    "Lớp bao chống ẩm: shellac cản hơi nước và oxy rất tốt. Người ta phủ một hai lớp shellac lên lõi viên để bảo vệ trước khi bao đường hoặc bao phim.",
    "Mực in trên viên: các chữ, số in trên viên nang, viên nén thường dùng mực có shellac.",
    "Bao tan ở ruột: shellac không tan trong dạ dày chua, nên có thể giúp viên đi qua dạ dày rồi mới tan ở ruột. Dạng pha trong cồn ngày trước từng gây chậm rã viên khi để lâu; dạng pha trong nước mới hơn khắc phục được. Sách tá dược tiếng Việt cũng lưu ý shellac để lâu sẽ khó tan hơn và sẫm màu hơn, nên cần cất kín ở nhiệt độ dưới 27°C."
   ]
  ],
  "thuoc-nao": [
   "Viên nén, viên nang (thường là trong mực in), thực phẩm chức năng, viên bao, và cốm men vi sinh."
  ],
  "an-toan": [
   "Theo Handbook (2009), ở lượng dùng làm tá dược, shellac được xem là gần như không độc và không gây kích ứng. Nó được chấp nhận làm phụ gia thực phẩm ở Mỹ, châu Âu và Nhật (theo Handbook 2009)."
  ],
  "hoi-nhanh": [
   "Người ăn chay có nên để ý shellac không? Có thể. Shellac có nguồn gốc từ côn trùng, nên nếu bạn ăn chay nghiêm ngặt và quan tâm điều này, hãy hỏi dược sĩ về viên thuốc có lớp bao hoặc mực in chứa shellac."
  ],
  "page": 616,
  "vnPage": 591
 },
 "simethicon": {
  "la-gi": [
   "Simethicon là hỗn hợp silicon lỏng (polydimethylsiloxan) và một ít silic dioxyd. Nó là chất lỏng sánh, màu xám mờ, không tan trong nước."
  ],
  "vai-tro": [
   "Simethicon phá bọt: nó làm các bong bóng nhỏ vỡ ra và nhập lại. Trong nhà máy, nó được thêm vào để chống tạo bọt khi pha chế thuốc.",
   "Nó cũng là hoạt chất trong nhiều thuốc chống đầy hơi, và có mặt trong thuốc kháng acid (thuốc dạ dày). Trong một số thủ thuật phẫu thuật hoặc nội soi dạ dày dùng khí để làm căng khoang cơ thể, chế phẩm chứa simethicon có thể được dùng để kiểm soát bọt của dịch.",
   "Handbook (2009) ghi lợi ích điều trị chống đầy hơi của nó là “còn bàn cãi”."
  ],
  "thuoc-nao": [
   "Nhũ tương, bột, dung dịch, hỗn dịch và viên nén uống chống đầy hơi; thuốc kháng acid dạng viên nén hoặc viên nang; một số chế phẩm đặt trực tràng và bôi ngoài. Handbook cũng nêu liều 20–40 mg dùng cùng bữa bú để giảm cơn đau bụng ở trẻ nhỏ."
  ],
  "an-toan": [
   "Theo Handbook (2009), simethicon được dùng trong mỹ phẩm, thực phẩm, thuốc uống và thuốc bôi, và tương đối không độc, không gây kích ứng khi làm tá dược. Dính trực tiếp vào mắt có thể gây kích ứng."
  ],
  "page": 619
 },
 "natri-acetat": {
  "la-gi": [
   "Natri acetat là muối natri của acid acetic (chất tạo vị chua của giấm). Mã thực phẩm là E262. Nó được dùng rộng rãi để bảo quản thực phẩm."
  ],
  "vai-tro": [
   "Việc chính của natri acetat trong thuốc là làm chất đệm, khi đi cùng acid acetic. Chất đệm giữ cho độ chua – kiềm (pH) của dung dịch ổn định, vì nhiều hoạt chất chỉ bền và ít gây xót ở một mức pH nhất định.",
   "Ngoài ra nó có thể giảm vị đắng của thuốc uống và hỗ trợ tác dụng chống khuẩn của công thức.",
   "Trong điều trị, natri acetat còn được dùng để chữa toan máu ở trẻ sinh non và có trong dịch lọc máu (chạy thận)."
  ],
  "thuoc-nao": [
   "Thuốc tiêm (bắp, tĩnh mạch, dưới da), thuốc nhỏ mắt, nhỏ mũi, nhỏ tai, thuốc bôi và thuốc uống."
  ],
  "an-toan": [
   "Theo Handbook (2009), natri acetat được dùng rộng rãi trong mỹ phẩm, thực phẩm và thuốc, và thường được xem là không độc, không gây kích ứng ở lượng dùng. Dạng nguyên chất ở lượng lớn thì kích ứng da, mắt và có hại nếu nuốt hoặc tiêm thẳng vào tĩnh mạch."
  ],
  "page": 620
 },
 "natri-alginat": {
  "la-gi": [
   "Natri alginat được chiết từ rong biển nâu. Nó là bột trắng đến vàng nâu nhạt, không mùi, không vị. Mã thực phẩm là E401; nó được dùng làm đặc trong thực phẩm và có trong mỹ phẩm."
  ],
  "vai-tro": [
   "Natri alginat là tá dược nhiều việc:",
   [
    "Trong viên nén: vừa là tá dược dính (giúp bột dính thành viên), vừa là tá dược rã (giúp viên vỡ ra khi gặp nước).",
    "Làm thuốc giải phóng chậm: nó tạo lớp gel quanh viên, làm thuốc thoát ra từ từ.",
    "Trong kem, gel, bột nhão bôi da: làm đặc, giữ hỗn dịch không lắng, giữ nhũ tương không tách lớp."
   ],
   "Dung dịch natri alginat bền nhất ở pH khoảng 4–10 và bị kết tủa khi pH xuống dưới 3.",
   "Natri alginat còn là hoạt chất trong thuốc chống trào ngược dạ dày: nó tạo một lớp “bè” gel nổi trên mặt dịch dạ dày, cản acid trào lên thực quản. Băng gạc alginat dùng cho vết thương rỉ dịch và để cầm máu."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, hỗn dịch uống, thuốc chống trào ngược, kem và gel bôi, băng gạc vết thương."
  ],
  "an-toan": [
   "Theo Handbook (2009), natri alginat thường được xem là không độc, không gây kích ứng, dù ăn quá nhiều có thể có hại. Nghiên cứu trên người tình nguyện khoẻ mạnh dùng lượng lớn mỗi ngày trong hơn 3 tuần không thấy tác dụng có hại đáng kể.",
   "Công nhân sản xuất alginat từng bị hen nghề nghiệp, nhưng nguyên nhân có vẻ là bụi rong biển chứ không phải alginat tinh khiết."
  ],
  "page": 622,
  "vnPage": 432
 },
 "natri-ascorbat": {
  "la-gi": [
   "Natri ascorbat là muối natri của vitamin C (acid ascorbic). Nó là bột tinh thể trắng hoặc hơi vàng, gần như không mùi, vị hơi mặn dễ chịu. Mã thực phẩm là E301; trong thực phẩm, Handbook nêu nó dùng cùng natri nitrit trong thịt nấu chín."
  ],
  "vai-tro": [
   "Trong thuốc, natri ascorbat là chất chống oxy hoá: nó phản ứng với oxy trước để bảo vệ hoạt chất dễ bị oxy hoá. Nó cũng được dùng làm nguồn vitamin C trong viên nén và thuốc tiêm. Dung dịch của nó trong nước không bền: ở pH trên 6 nó bị oxy hoá nhanh ngoài không khí, và bột ngoài ánh sáng sẽ sẫm màu dần, nên cần cất kín, tránh sáng."
  ],
  "thuoc-nao": [
   "Viên nén vitamin C, thuốc tiêm tĩnh mạch, thực phẩm."
  ],
  "an-toan": [
   "Theo Handbook (2009), vitamin C và natri ascorbat thường được dung nạp tốt. Một số tác dụng có hại đã gặp khi dùng từ 1 g trở lên, nhưng chưa có báo cáo tác dụng có hại ở lượng nhỏ như khi làm chất chống oxy hoá.",
   "WHO đặt mức ADI cho acid ascorbic và các muối khi dùng làm chất chống oxy hoá thực phẩm là đến 15 mg/kg cân nặng, ngoài lượng có sẵn tự nhiên trong thức ăn."
  ],
  "hoi-nhanh": [
   "Viên vitamin C ghi “natri ascorbat” có khác gì “acid ascorbic”? Cả hai đều cung cấp vitamin C. Natri ascorbat là dạng muối natri của acid ascorbic; Handbook xếp cả hai vào cùng nhóm chất liên quan và đặt chung một mức ADI khi dùng làm chất chống oxy hoá."
  ],
  "page": 625,
  "vnPage": 435
 },
 "natri-benzoat": {
  "la-gi": [
   "Natri benzoat là muối natri của acid benzoic. Nó là bột trắng, hơi hút ẩm, vị ngọt mặn khó chịu. Mã thực phẩm là E211; nó được dùng rộng rãi trong thực phẩm và mỹ phẩm."
  ],
  "vai-tro": [
   "Natri benzoat là chất bảo quản: chống vi khuẩn và nấm. Sản phẩm chứa nước dễ bị vi khuẩn, nấm xâm nhập nên cần chất bảo quản; Handbook nêu mức dùng khoảng 0,02–0,5% trong thuốc uống và 0,5% trong thuốc tiêm.",
   "Nó chỉ mạnh trong môi trường chua (khoảng pH 2–5); trong môi trường kiềm thì gần như mất tác dụng. Vì vậy nó hợp với những chế phẩm có tính acid.",
   "Người ta chọn nó thay acid benzoic vì nó tan trong nước tốt hơn. Nó cũng có thể làm tá dược trơn trong viên nén (khoảng 2–5%). Vì tương kỵ với muối sắt III, gelatin, muối amoni bậc 4, calci và kim loại nặng, nó không nên phối cùng những chất này."
  ],
  "thuoc-nao": [
   "Dung dịch uống, viên nang, viên nén, thuốc tiêm bắp và tĩnh mạch, thuốc bôi ngoài da, thuốc đặt trực tràng, chế phẩm nha khoa; mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Trong cơ thể, natri benzoat được gan gắn với glycin và thải qua nước tiểu. Muối benzoat dung nạp tốt hơn nhiều so với acid benzoic.",
   "Handbook ghi nhận một số phản ứng: nổi mày đay tại chỗ tiếp xúc trên da (không phải dị ứng thật, chỉ ở da), ngoài ra có báo cáo sốc phản vệ và mày đay.",
   "WHO đặt mức ADI cho tổng các benzoat (tính theo acid benzoic) là đến 5 mg/kg cân nặng."
  ],
  "luu-y": [
   "Trẻ sơ sinh: đã có khuyến cáo không dùng thuốc tiêm cafein – natri benzoat cho trẻ sơ sinh.",
   "Trẻ nhỏ: có ý kiến cho rằng chất bảo quản benzoat có thể ảnh hưởng hành vi của trẻ 3 tuổi mà cha mẹ nhận thấy được; phản ứng da cũng nên được cân nhắc khi làm thuốc cho trẻ."
  ],
  "page": 627,
  "vnPage": 437
 },
 "natri-bicarbonat": {
  "la-gi": [
   "Natri bicarbonat (natri hydrocarbonat) chính là baking soda, bột nở làm bánh quen thuộc. Mã thực phẩm là E500."
  ],
  "vai-tro": [
   "Trong thuốc, nó có mấy việc chính:",
   [
    "Tạo bọt cho viên sủi, cốm sủi: trộn với acid citric hoặc acid tartaric, khi thả vào nước sẽ sinh khí CO₂, làm viên sủi bọt và tan rã nhanh. Viên chỉ có natri bicarbonat cũng sủi được trong dạ dày nhờ acid dạ dày.",
    "Kiềm hoá: giữ dung dịch ở mức kiềm. Trong viên nén, nó giúp một số hoạt chất là acid yếu tan nhanh hơn và bớt kích ứng dạ dày.",
    "Làm chất đệm cho một số thuốc tiêm như lidocain, erythromycin, dịch nuôi dưỡng tĩnh mạch."
   ],
   "Nó cũng có trong kem đánh răng, và là một thành phần của muối uống bù nước."
  ],
  "thuoc-nao": [
   "Viên sủi, cốm sủi, thuốc kháng acid, thuốc tiêm, thuốc nhỏ mắt, nhỏ tai, thuốc bôi."
  ],
  "an-toan": [
   "Theo Handbook (2009), khi làm tá dược, natri bicarbonat gần như không độc và không gây kích ứng. Khi uống, nó trung hoà acid dạ dày và sinh khí CO₂, có thể gây đau quặn bụng và đầy hơi.",
   "Dùng quá nhiều có thể làm rối loạn cân bằng muối nước trong cơ thể: kiềm hoá máu hoặc thừa natri."
  ],
  "luu-y": [
   "Người bị suy tim mạn, nhất là người cao tuổi: Handbook ghi lượng natri trong thuốc kháng acid và viên sủi đã đủ làm suy tim nặng thêm. Người phải ăn nhạt nên hỏi dược sĩ trước khi dùng viên sủi thường xuyên."
  ],
  "hoi-nhanh": [
   "Vì sao viên sủi có thể không hợp với người cao huyết áp, suy tim? Vì phần “sủi” thường là natri bicarbonat, mang theo khá nhiều natri (muối). Người cần hạn chế muối nên đọc thành phần và hỏi dược sĩ."
  ],
  "page": 629,
  "vnPage": 440
 },
 "natri-borat-han-the": {
  "la-gi": [
   "Natri borat (borax) chính là hàn the. Nó là tinh thể hoặc bột trắng, cứng, không mùi. Mã của nó là E285. Natri borat cũng có trong mỹ phẩm như kem dưỡng ẩm, lăn khử mùi, dầu gội."
  ],
  "vai-tro": [
   "Trong thuốc, natri borat được dùng tương tự acid boric:",
   [
    "làm chất đệm và kiềm hoá, giữ pH ổn định trong thuốc nhỏ mắt, nhỏ tai;",
    "làm se nhẹ khi bôi ngoài;",
    "làm chất nhũ hoá trong kem."
   ],
   "Nó cũng từng có trong viên ngậm và nước súc miệng."
  ],
  "thuoc-nao": [
   "Thuốc nhỏ mắt, nhỏ tai, một số kem bôi và mỹ phẩm."
  ],
  "an-toan": [
   "Natri borat chỉ diệt khuẩn yếu. Trước đây nó được dùng làm chất sát khuẩn trong nước rửa mắt, mũi, miệng và lotion. Nhưng chất này dễ được hấp thu qua niêm mạc và da bị tổn thương, và đã gây ngộ độc nặng, nhất là ở trẻ nhỏ. Vì vậy theo Handbook (2009), dùng nó để sát khuẩn được xem là đã lỗi thời và phải hết sức thận trọng.",
   "Ngộ độc có thể gây nôn, tiêu chảy, đỏ da, ức chế thần kinh và tổn thương thận."
  ],
  "luu-y": [
   "Trẻ em và trẻ sơ sinh là nhóm dễ ngộ độc nhất. Kiểu bôi hàn the trộn mật ong vào miệng, lưỡi cho trẻ ngày xưa hiện được khuyên không nên dùng nữa.",
   "Không bôi sản phẩm chứa borat lên vết thương hở hay vùng da trầy xước rộng."
  ],
  "page": 633
 },
 "natri-carbonat": {
  "la-gi": [
   "Natri carbonat (còn gọi là soda) là muối vô cơ dạng bột hoặc hạt trắng, hút ẩm, vị kiềm. Dạng công nghiệp có tên “soda ash”. Mã thực phẩm là E500."
  ],
  "vai-tro": [
   "Natri carbonat là chất kiềm mạnh. Trong thuốc nó làm hai việc:",
   [
    "Kiềm hoá và làm chất đệm: chỉnh pH của thuốc tiêm, thuốc nhỏ mắt, thuốc uống, thuốc đặt.",
    "Tạo bọt sủi: trộn với acid citric hoặc acid tartaric, gặp nước thì sinh khí CO₂ làm viên sủi và tan rã. Nguyên liệu phải thật khô để viên không “sủi trước” trong hộp."
   ],
   "Trong điều trị, nó còn được dùng làm thuốc kháng acid (trung hoà acid dạ dày)."
  ],
  "thuoc-nao": [
   "Viên sủi, cốm sủi, viên nén (dùng 2–5% làm chất kiềm hoá), thuốc tiêm, thuốc nhỏ mắt, thuốc uống và thuốc đặt trực tràng."
  ],
  "an-toan": [
   "Theo Handbook (2009), khi dùng làm tá dược hoặc thuốc kháng acid, natri carbonat thường được xem là không độc, không gây kích ứng.",
   "Dạng nguyên chất kích ứng da, mắt; bụi của nó có thể kích ứng niêm mạc, gây ho và khó thở. Đây là nguy cơ khi xử lý nguyên liệu, không phải với lượng nhỏ trong viên thuốc."
  ],
  "page": 635
 },
 "natri-clorid": {
  "la-gi": [
   "Natri clorid chính là muối ăn: tinh thể trắng, vị mặn, giống hạt muối trong bếp nhà bạn. Đây cũng là muối quan trọng nhất trong cơ thể, giữ cho máu và các mô có độ “mặn” ổn định."
  ],
  "vai-tro": [
   "Việc chính của muối trong thuốc là làm cho dung dịch “đẳng trương”, tức có độ mặn tương đương máu và nước mắt. Dung dịch natri clorid 0,9% (nước muối sinh lý) có cùng áp suất thẩm thấu với huyết thanh.",
   "Vì sao cần vậy? Nếu thuốc tiêm hay thuốc nhỏ mắt nhạt hơn hoặc mặn hơn dịch cơ thể nhiều, nước sẽ bị kéo vào hoặc kéo ra khỏi tế bào, gây khó chịu cho mô. Thêm muối cho vừa độ là cách đơn giản để làm dung dịch đẳng trương.",
   "Ngoài ra, muối từng được dùng làm tá dược độn, tá dược trơn trong viên nén và viên nang (nay ít dùng), và trong lõi một số viên giải phóng kéo dài nó đóng vai trò tạo kênh hoặc chất thẩm thấu để điều chỉnh việc nhả thuốc."
  ],
  "thuoc-nao": [
   "Rất phổ biến: thuốc tiêm, thuốc hít, thuốc nhỏ mũi, nhỏ mắt, nhỏ tai, thuốc uống, thuốc bôi ngoài da và thuốc đặt trực tràng."
  ],
  "an-toan": [
   "Theo Handbook, ở vai trò tá dược, natri clorid về cơ bản không độc và không gây kích ứng. Người lớn bình thường ăn vào khoảng 5–12 g muối mỗi ngày qua bữa ăn và thải ra nước tiểu một lượng tương ứng.",
   "Handbook nêu độc tính có thể xuất hiện khi uống 0,5–1,0 g/kg cân nặng ở người lớn; uống lượng lớn hơn nhiều thì gây hại: kích ứng dạ dày ruột, nôn, tăng natri máu, co giật, có thể tử vong."
  ],
  "hoi-nhanh": [
   "Nước muối sinh lý 0,9% có phải chỉ là muối pha nước? Về thành phần thì đúng vậy: Handbook ghi dung dịch 0,9% (kl/tt) đẳng thẩm thấu với huyết thanh. Nước muối dùng trong thuốc tiêm hay nhỏ mắt phải pha đúng nồng độ. Khi pha chế, dung dịch muối có thể phản ứng tạo tủa với bạc, chì, thuỷ ngân nên không phải thuốc nào cũng pha chung được."
  ],
  "page": 637,
  "vnPage": 450
 },
 "natri-citrat-dihydrat": {
  "la-gi": [
   "Natri citrat là muối natri của acid citric (chất chua trong chanh). Nó là tinh thể trắng, vị hơi mặn và mát. Trên nhãn thực phẩm bạn có thể gặp nó dưới mã E331."
  ],
  "vai-tro": [
   "Natri citrat chủ yếu dùng để giữ độ pH (độ chua – kiềm) của dung dịch ổn định. Nhiều hoạt chất chỉ bền và tan tốt trong một khoảng pH nhất định; ra ngoài khoảng đó thuốc có thể bị phân huỷ hoặc gây xót khi tiêm, nhỏ mắt. Chất đệm giống như “bộ giảm xóc”, giữ pH không nhảy lên xuống khi pha chế hay bảo quản.",
   "Nó còn “bắt giữ” các ion kim loại (chất tạo phức), làm chất kiềm hoá, và dạng khan được dùng trong viên sủi. Ngoài vai trò tá dược, natri citrat còn dùng chống đông máu (trong túi máu) và làm thuốc giảm khó chịu khi viêm bàng quang, bù nước khi tiêu chảy có nhiễm toan."
  ],
  "thuoc-nao": [
   "Thuốc tiêm, thuốc nhỏ mắt, siro và dung dịch uống, viên sủi; ngoài ra có trong nhiều thực phẩm, đồ uống."
  ],
  "an-toan": [
   "Ở lượng dùng làm tá dược, natri citrat được xem là an toàn; đây cũng là chất phụ gia thực phẩm quen thuộc. Handbook chỉ ghi nhận các tác dụng phụ khi dùng liều lớn để chữa bệnh, không phải ở lượng nhỏ trong thuốc. Sau khi uống, citrat được hấp thu và chuyển hoá thành bicarbonat."
  ],
  "luu-y": [
   "Citrat làm tăng hấp thu nhôm ở ruột, nên Handbook gợi ý người suy thận đang dùng thuốc chứa nhôm (để giảm phosphat) không nên dùng sản phẩm có citrat hay acid citric."
  ],
  "page": 640,
  "vnPage": 447
 },
 "natri-cyclamat": {
  "la-gi": [
   "Natri cyclamat là chất ngọt nhân tạo dạng tinh thể hoặc bột trắng, vị ngọt đậm. Ở nồng độ loãng (đến khoảng 0,17%) nó ngọt gấp khoảng 30 lần đường kính. Trên nhãn thực phẩm và đường ăn kiêng, nó mang mã E952."
  ],
  "vai-tro": [
   "Cyclamat là chất làm ngọt mạnh, nên dùng rất ít là đủ, không cần nhiều đường. Nó còn giúp che bớt vị khó chịu và làm mùi vị hài hoà hơn. Lưu ý nó chỉ cho vị ngọt, không thay được phần khối lượng, độ đặc và khả năng bảo quản mà đường mang lại.",
   "Thường cyclamat được phối với saccharin (hay dùng tỷ lệ khoảng 10 phần cyclamat : 1 phần saccharin), vì hai chất bổ trợ nhau cho vị ngọt dễ chịu hơn. Dùng đậm quá (khoảng 0,5% trở lên) thì cyclamat lại để lại vị đắng. Viên nén phối cyclamat với saccharin được ghi nhận vẫn còn vị ngọt sau khoảng 20 năm cất giữ."
  ],
  "thuoc-nao": [
   "Bột uống, dung dịch uống, viên nhai và hỗn dịch; ngoài ra có trong đồ uống, thực phẩm và đường ăn kiêng để bàn."
  ],
  "an-toan": [
   "Cyclamat từng gây tranh cãi lớn: năm 1970 Mỹ cấm dùng sau một nghiên cứu trên chuột cho thấy nguy cơ ung thư bàng quang. Nghiên cứu đó bị phê phán vì dùng liều rất cao và trộn với saccharin. Các nghiên cứu dài hạn trên động vật và trên người sau đó không cho thấy cyclamat gây ung thư hay đột biến, nên nhiều nước đã cho phép dùng lại.",
   "Một điểm cần biết: ở khoảng một phần tư dân số, vi khuẩn ruột chuyển cyclamat thành cyclohexylamin, một chất có thể có hại; mức tiêu thụ an toàn được tính theo những người chuyển hoá nhiều này. Theo Handbook (2009), WHO đặt lượng ăn vào chấp nhận được mỗi ngày (ADI) đến 11 mg/kg cân nặng, còn châu Âu đặt mức tạm thời thấp hơn.",
   "Phản ứng phụ ít gặp; có báo cáo viêm da do ánh sáng."
  ],
  "luu-y": [
   "Người từng bị phản ứng da khi ra nắng sau khi dùng sản phẩm có cyclamat nên báo với bác sĩ, dược sĩ."
  ],
  "page": 643,
  "vnPage": 455
 },
 "natri-formaldehyd-sulfoxylat": {
  "la-gi": [
   "Đây là một hoá chất tan trong nước, tinh thể trắng, để lâu có mùi tỏi. Ngoài ngành dược, nó còn dùng làm chất tẩy trắng trong công nghiệp và trong tổng hợp hoá học."
  ],
  "vai-tro": [
   "Trong thuốc, nó là chất chống oxy hoá: nó “hy sinh” để phản ứng với oxy trước, nhờ đó hoạt chất dễ hỏng không bị oxy hoá trong ống tiêm. Lượng dùng rất nhỏ, tối đa khoảng 0,1% trong thuốc tiêm đưa vào người bệnh."
  ],
  "thuoc-nao": [
   "Chỉ gặp trong một số thuốc tiêm (tiêm bắp, tĩnh mạch, dưới da)."
  ],
  "an-toan": [
   "Handbook nói rõ độc tính của chất này chưa được nghiên cứu đầy đủ, và nó độc ở mức vừa nếu nuốt phải lượng lớn. Tuy vậy, nó vẫn được dùng trong thuốc tiêm ở mức thấp kể trên. Rủi ro chủ yếu là với công nhân tiếp xúc trực tiếp hoá chất (kích ứng mắt, da, đường thở)."
  ],
  "page": 645
 },
 "natri-hyaluronat": {
  "la-gi": [
   "Natri hyaluronat là dạng muối của acid hyaluronic, một chất có sẵn trong cơ thể (ví dụ trong dịch kính của mắt). Đây là một chuỗi đường dài, dạng bột trắng, hút ẩm rất mạnh. Trong sách vở, các tên “hyaluronan”, “acid hyaluronic” và “natri hyaluronat” thường được dùng thay cho nhau."
  ],
  "vai-tro": [
   "Chất này giữ nước và tạo độ trơn, nên được dùng làm chất giữ ẩm, chất bôi trơn và chất giúp thuốc nhả từ từ.",
   "Trong thuốc nhỏ mắt, nó giúp thuốc lưu lại trên mắt lâu hơn thay vì trôi đi nhanh. Vì cơ thể “quen” với nó và nó không kích hoạt miễn dịch, nó còn được dùng làm nền cho các hệ đưa thuốc và trong phẫu thuật mắt.",
   "Bản thân hyaluronan cũng là thuốc: tiêm vào khớp gối để giảm đau do thoái hoá khớp."
  ],
  "thuoc-nao": [
   "Thuốc nhỏ mắt, thuốc tiêm khớp, các dạng gel; nhiều hệ đưa thuốc mới vẫn đang ở giai đoạn nghiên cứu."
  ],
  "an-toan": [
   "Natri hyaluronat được dùng trong mỹ phẩm, thuốc bôi, thuốc tiêm và thuốc nhỏ mắt. Handbook xem nó là tương đối không độc và không gây kích ứng. Handbook cũng ghi rằng trong thí nghiệm, chất này từng được báo cáo có thể gây dị tật thai."
  ],
  "page": 646
 },
 "natri-hydroxyd": {
  "la-gi": [
   "Natri hydroxyd chính là xút ăn da, một chất kiềm mạnh dạng viên, vảy trắng, hút ẩm rất nhanh. Trên nhãn thực phẩm nó mang mã E524."
  ],
  "vai-tro": [
   "Trong thuốc, xút được dùng với lượng rất nhỏ, ở dạng dung dịch pha sẵn, để chỉnh pH: nếu dung dịch thuốc chua quá, nhỏ vài giọt xút để kéo pH lên đúng mức hoạt chất cần để bền và tan tốt.",
   "Nó cũng dùng để biến một hoạt chất có tính acid yếu thành dạng muối natri, thường dễ tan hơn. Vì thế bạn hay thấy ghi “natri hydroxyd (vừa đủ chỉnh pH)” trên tờ hướng dẫn."
  ],
  "thuoc-nao": [
   "Thuốc tiêm, thuốc nhỏ mắt, dung dịch uống, kem bôi và nhiều dạng khác có pha nước."
  ],
  "an-toan": [
   "Theo Handbook, ở nồng độ thấp natri hydroxyd được xem là không độc; nó dùng rộng rãi trong dược và thực phẩm. Ở nồng độ cao nó là chất ăn mòn, gây bỏng da, mắt và niêm mạc.",
   "Trong thuốc thành phẩm, xút đã phản ứng hết để tạo pH phù hợp, nên không còn là “xút ăn da” nguyên chất nữa."
  ],
  "hoi-nhanh": [
   "Thuốc có xút ăn da thì có nguy hiểm không? Không. Xút chỉ được thêm vài giọt để chỉnh độ chua của dung dịch; khi đã trung hoà, nó không còn gây bỏng như xút nguyên chất."
  ],
  "page": 648
 },
 "natri-lactat": {
  "la-gi": [
   "Natri lactat là muối natri của acid lactic (chất chua trong sữa chua). Nó là chất lỏng sánh, không màu, vị hơi mặn, có sẵn trong cơ thể và tham gia các quá trình sinh lý bình thường. Trên nhãn thực phẩm nó mang mã E325."
  ],
  "vai-tro": [
   "Natri lactat làm nhiều việc: giữ pH ổn định (chất đệm), giữ ẩm cho da và sản phẩm bôi, hỗ trợ bảo quản, tạo nhũ và tạo vị.",
   "Nó cũng là thành phần của dịch truyền Ringer lactat, dùng để bù nước, điều chỉnh nhiễm toan nhẹ và làm dịch nền để pha thuốc truyền."
  ],
  "thuoc-nao": [
   "Dịch truyền và thuốc tiêm, hỗn dịch uống, gel và dung dịch bôi; dùng nhiều trong mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Handbook xem natri lactat là tương đối không độc và không gây kích ứng khi làm tá dược. Da và niêm mạc mắt chịu được tốt ở nồng độ thấp; nên tránh nồng độ cao vì có thể kích ứng mắt."
  ],
  "page": 650
 },
 "natri-lauryl-sulfat": {
  "la-gi": [
   "Natri lauryl sulfat (viết tắt SLS, còn gọi natri dodecyl sulfat – SDS) là chất tẩy rửa, dạng bột hoặc vảy trắng ngà, vị đắng như xà phòng. Đây chính là chất tạo bọt quen thuộc trong kem đánh răng, dầu gội."
  ],
  "vai-tro": [
   "SLS là một chất “diện hoạt”: một đầu ưa nước, một đầu ưa dầu, nên nó làm cầu nối giữa nước và những thứ kỵ nước. Nhờ vậy nó:",
   [
    "giúp viên thuốc và bột thuốc kỵ nước “thấm ướt” nhanh, để hoạt chất tan ra trong dạ dày ruột;",
    "giúp hoạt chất khó tan hoà được vào nước;",
    "giúp dầu và nước trộn lẫn thành kem, nhũ tương;",
    "làm sạch, tạo bọt trong dầu gội thuốc, kem đánh răng;",
    "đôi khi làm tá dược trơn cho viên nén (thường 1–2%)."
   ]
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, hỗn dịch uống, kem đánh răng, dầu gội trị gàu, sản phẩm rửa da và thuốc dùng đường âm đạo."
  ],
  "an-toan": [
   "SLS được dùng rộng rãi trong thuốc uống, thuốc bôi và mỹ phẩm, nhưng Handbook xếp nó vào loại độc ở mức vừa nếu tiếp xúc nhiều. Phản ứng hay gặp nhất là kích ứng da hoặc mắt khi bôi. Tiếp xúc lâu, lặp lại với dung dịch loãng có thể làm da khô, nứt nẻ, viêm da tiếp xúc.",
   "Hít phải bụi SLS lâu dài có thể hại phổi (rủi ro nghề nghiệp). SLS không được dùng trong thuốc tiêm tĩnh mạch. Lưu ý thêm: SLS tương kỵ với chất diện hoạt cation (chúng kết tủa với nhau và làm giảm tác dụng của cả hai)."
  ],
  "luu-y": [
   "Người có da nhạy cảm hoặc đang viêm da nên để ý sản phẩm bôi, dầu gội có SLS nếu thấy khô rát."
  ],
  "page": 651,
  "vnPage": 461
 },
 "natri-metabisulfit": {
  "la-gi": [
   "Natri metabisulfit là một muối “sulfit”, dạng tinh thể trắng, có mùi khí lưu huỳnh dioxyd. Trên nhãn thực phẩm và rượu vang bạn sẽ gặp nó dưới mã E223."
  ],
  "vai-tro": [
   "Việc chính là chống oxy hoá: nó phản ứng với oxy trước để bảo vệ hoạt chất dễ hỏng (ví dụ làm thuốc đổi màu, mất tác dụng). Nó hợp nhất với dung dịch có tính acid; với dung dịch kiềm, người ta dùng natri sulfit.",
   "Nó còn có tác dụng diệt khuẩn, mạnh nhất khi môi trường chua, nên đôi khi được thêm vào siro để bảo quản. Trong thực phẩm và sản xuất rượu vang, nó vừa chống oxy hoá, vừa bảo quản, vừa chống thâm màu; tuy nhiên ở nồng độ trên khoảng 550 ppm nó làm sản phẩm có mùi lạ.",
   "Lưu ý cho người pha chế: nó có thể làm mất tác dụng của adrenalin và một số thuốc khác, nên không phải hoạt chất nào cũng dùng chung được."
  ],
  "thuoc-nao": [
   "Thuốc tiêm, thuốc nhỏ mắt, thuốc hít, thuốc uống, thuốc bôi, thuốc đặt."
  ],
  "an-toan": [
   "Dù dùng rất rộng rãi, sulfit đã gây một số phản ứng nặng, thậm chí tử vong. Đó chủ yếu là phản ứng kiểu dị ứng: co thắt phế quản (lên cơn khó thở) và sốc phản vệ. Handbook ước tính khoảng 5–10% người hen suyễn bị dị ứng với sulfit, và cả người không hen, không có tiền sử dị ứng cũng có thể gặp.",
   "Khi uống, nó có thể kích ứng dạ dày; lượng lớn gây đau quặn bụng, tiêu chảy và nguy hiểm hơn. Theo Handbook (2009), WHO đặt ADI cho sulfit đến 7 mg/kg cân nặng (tính theo lưu huỳnh dioxyd), châu Âu đặt mức thấp hơn."
  ],
  "luu-y": [
   "Người bị hen suyễn, hoặc từng khó thở sau khi uống rượu vang, ăn đồ khô, đồ ngâm có sulfit, nên hỏi dược sĩ xem thuốc có chứa sulfit (metabisulfit, bisulfit, sulfit) không, nhất là thuốc tiêm và thuốc hít."
  ],
  "page": 654,
  "vnPage": 464
 },
 "natri-phosphat-dibasic": {
  "la-gi": [
   "Đây là một muối phosphat của natri, dạng bột hoặc tinh thể trắng. Phosphat có rất nhiều trong cơ thể (là anion chính bên trong tế bào) và trong thức ăn. Trên nhãn thực phẩm nó mang mã E339; ví dụ nó được dùng làm chất nhũ hoá trong phô mai chế biến."
  ],
  "vai-tro": [
   "Trong thuốc, nó chủ yếu làm chất đệm, giữ pH dung dịch ổn định để hoạt chất bền và thuốc không gây xót khi tiêm, nhỏ mắt. Thường nó được dùng thành cặp với natri phosphat monobasic: hai muối “đẩy – kéo” nhau để giữ pH ở mức mong muốn.",
   "Nó cũng bắt giữ ion kim loại. Ở liều điều trị (không phải liều tá dược), phosphat còn là thuốc nhuận tràng nhẹ và thuốc bù phosphat."
  ],
  "thuoc-nao": [
   "Thuốc tiêm, dịch truyền, thuốc nhỏ mắt, nhỏ mũi, nhỏ tai, thuốc uống, thuốc bôi và thuốc đặt âm đạo."
  ],
  "an-toan": [
   "Theo Handbook, lượng dùng làm tá dược thường không gây tác dụng phụ. Vì phosphat có tác dụng nhuận tràng kiểu muối, lượng lớn khi uống có thể gây tiêu chảy, buồn nôn, nôn.",
   "Dùng quá nhiều phosphat, nhất là đường tiêm tĩnh mạch, đường hậu môn hoặc ở người suy thận, có thể làm phosphat máu tăng cao, kéo theo hạ calci máu và rối loạn điện giải nặng."
  ],
  "luu-y": [
   "Người suy thận cần thận trọng với các sản phẩm chứa nhiều phosphat, đặc biệt là thuốc thụt hậu môn. Về pha chế: phosphat gặp muối calci có thể tạo tủa calci phosphat không tan, nên cần chú ý khi trộn thuốc tiêm."
  ],
  "page": 656,
  "vnPage": 467
 },
 "natri-phosphat-monobasic": {
  "la-gi": [
   "Đây là muối phosphat “chua” của natri, tinh thể hoặc bột trắng; dung dịch của nó có tính acid. Trong thực phẩm, nó có mặt trong bột nở và làm chất tạo chua. Mã thực phẩm cũng là E339."
  ],
  "vai-tro": [
   "Nó chủ yếu làm chất đệm giữ pH ổn định. Ngoài ra nó bắt giữ ion kim loại và hỗ trợ tạo nhũ.",
   "Ở liều điều trị, nó là thuốc nhuận tràng muối nhẹ và được dùng để chữa thiếu phosphat máu."
  ],
  "thuoc-nao": [
   "Thuốc tiêm, dịch truyền, thuốc nhỏ mắt, thuốc uống, thuốc bôi và thuốc dùng đường âm đạo."
  ],
  "an-toan": [
   "Như các phosphat khác, lượng dùng làm tá dược thường không gây hại. Lượng lớn khi uống có thể gây tiêu chảy, buồn nôn, nôn vì phosphat là chất nhuận tràng. Dùng quá nhiều, nhất là qua tĩnh mạch, hậu môn hoặc ở người suy thận, có thể gây tăng phosphat và hạ calci máu.",
   "Không nên uống cùng lúc với muối nhôm, calci, magnesi (như một số thuốc kháng acid) vì chúng giữ phosphat lại, làm giảm hấp thu."
  ],
  "luu-y": [
   "Người suy thận nên hỏi bác sĩ trước khi dùng thuốc chứa nhiều phosphat, như thuốc nhuận tràng hoặc thuốc thụt."
  ],
  "page": 659,
  "vnPage": 472
 },
 "natri-propionat": {
  "la-gi": [
   "Natri propionat là muối natri của acid propionic, một acid béo nhỏ có tự nhiên trong một số loại phô mai. Nó là bột tinh thể trắng, vị hơi giống phô mai. Trên nhãn thực phẩm nó mang mã E281, hay gặp trong bánh mì để chống mốc."
  ],
  "vai-tro": [
   "Trong thuốc uống, natri propionat là chất bảo quản: nó kìm hãm nấm mốc và một số vi khuẩn. Vì sao cần? Thuốc nước như siro, hỗn dịch có nhiều nước và đường, rất dễ mọc mốc sau khi mở nắp. Propionat chống mốc tốt hơn natri benzoat, nhưng gần như không tác dụng với nấm men; nó phát huy tốt nhất ở môi trường hơi chua (pH dưới 5).",
   "Nó cũng từng được dùng làm thuốc chống nấm ngoài da."
  ],
  "thuoc-nao": [
   "Siro, hỗn dịch uống, viên nang, thuốc bột; và rất nhiều trong bánh mì, bánh nướng."
  ],
  "an-toan": [
   "Sau khi uống, propionat được chuyển hoá giống các acid béo trong thức ăn. Các nghiên cứu trên động vật cho thấy nó tương đối không độc, và đã có người dùng tới 6 g mỗi ngày không thấy hại. Tuy nhiên có thể gặp phản ứng dị ứng với propionat."
  ],
  "page": 661,
  "vnPage": 475
 },
 "tinh-bot-natri-glycolat": {
  "la-gi": [
   "Tinh bột natri glycolat là tinh bột (thường từ khoai tây) đã được biến đổi hoá học để có khả năng hút nước và trương phồng cực mạnh. Nó là bột trắng, mịn, hút ẩm rất mạnh."
  ],
  "vai-tro": [
   "Đây là tá dược rã: giúp viên thuốc vỡ ra nhanh khi gặp nước trong dạ dày. Vì sao cần? Viên nén được nén rất chặt; nếu không có gì “phá” nó, viên có thể đi qua ruột mà chưa kịp tan hết, hoạt chất không được hấp thu.",
   "Khi gặp nước, các hạt này hút nước rất nhanh và nở to gấp nhiều lần (có thể tới hàng trăm lần thể tích), giống như hạt é nở trong ly nước, làm viên thuốc bung ra từ bên trong. Thường chỉ cần vài phần trăm khối lượng viên (khoảng 2–8%).",
   "Ưu điểm: nó vẫn rã tốt dù viên có chất trơn kỵ nước, hay viên được nén mạnh."
  ],
  "thuoc-nao": [
   "Rất phổ biến trong viên nén và viên nang uống."
  ],
  "an-toan": [
   "Theo Handbook, tinh bột natri glycolat được xem là không độc và không gây kích ứng ở lượng dùng trong thuốc; chỉ khi nuốt lượng rất lớn mới có thể có hại. Về pha chế, nó không hợp với acid ascorbic (vitamin C)."
  ],
  "page": 663,
  "vnPage": 620
 },
 "natri-stearyl-fumarat": {
  "la-gi": [
   "Natri stearyl fumarat là bột trắng mịn, gồm phần acid béo (stearyl) gắn với acid fumaric. Nó cũng được phép dùng trong một số thực phẩm như bánh nướng, khoai tây sấy, ngũ cốc chế biến, để ổn định và cải thiện bột nhào."
  ],
  "vai-tro": [
   "Đây là tá dược trơn cho viên nén và viên nang, thường dùng 0,5–2% khối lượng. Vì sao cần chất trơn? Khi máy dập viên ép bột thành viên, bột dễ dính vào chày và cối kim loại, viên bị sứt mẻ, khó đẩy ra. Chất trơn phủ một lớp mỏng giúp viên trượt ra êm.",
   "So với magnesi stearat hay acid stearic, natri stearyl fumarat ít kỵ nước hơn nên ít làm chậm sự tan của viên hơn. Nó cũng tinh khiết hơn, nên được chọn khi hoạt chất không hợp với các chất trơn loại stearat."
  ],
  "thuoc-nao": [
   "Viên nén và viên nang uống."
  ],
  "an-toan": [
   "Handbook xem natri stearyl fumarat là không độc và không gây kích ứng khi dùng trong thuốc uống. Nghiên cứu chuyển hoá trên chuột và chó cho thấy khoảng 80% được hấp thu. Sách tiếng Việt còn ghi nó tương kỵ với clorhexidin acetat."
  ],
  "page": 667,
  "vnPage": 481
 },
 "natri-sulfit": {
  "la-gi": [
   "Natri sulfit là muối sulfit dạng bột trắng, họ hàng gần với natri metabisulfit. Trên nhãn thực phẩm nó mang mã E221."
  ],
  "vai-tro": [
   "Nó là chất chống oxy hoá: phản ứng với oxy trước để hoạt chất không bị hỏng. Natri sulfit hợp với dung dịch có pH cao (kiềm hơn), trong khi metabisulfit hợp với dung dịch chua.",
   "Nó cũng là chất bảo quản hiệu quả, nhất là chống nấm ở môi trường chua.",
   "Không dùng chung được với một số chất, ví dụ vitamin B1 (thiamin) và nhiều protein."
  ],
  "thuoc-nao": [
   "Thuốc tiêm, thuốc hít, thuốc uống, thuốc bôi; ngoài ra có trong mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Handbook xem natri sulfit là tương đối không độc và không kích ứng khi làm tá dược. Tuy vậy đã có báo cáo viêm da tiếp xúc và phản ứng quá mẫn (dị ứng).",
   "Natri sulfit thuộc nhóm sulfit, nên các lưu ý về dị ứng sulfit (xem natri metabisulfit) cũng nên được cân nhắc."
  ],
  "luu-y": [
   "Người từng dị ứng với sulfit hoặc bị hen suyễn nhạy cảm với sulfit nên đọc kỹ thành phần và hỏi dược sĩ."
  ],
  "page": 669
 },
 "natri-thiosulfat": {
  "la-gi": [
   "Natri thiosulfat là tinh thể không màu, không mùi, tan tốt trong nước. Nó còn là thuốc giải độc xyanua: nó cung cấp lưu huỳnh để cơ thể biến xyanua thành chất ít độc hơn và thải qua nước tiểu."
  ],
  "vai-tro": [
   "Trong vai trò tá dược, nó là chất chống oxy hoá, bảo vệ hoạt chất khỏi bị hỏng do oxy. Nó cũng có tác dụng chống nấm.",
   "Lưu ý cho người pha chế: nó có thể làm giảm tác dụng của một số chất bảo quản (như thimerosal, các muối phenylthuỷ ngân)."
  ],
  "thuoc-nao": [
   "Thuốc nhỏ mắt, thuốc tiêm tĩnh mạch và thuốc uống."
  ],
  "an-toan": [
   "Theo Handbook, ngoài việc có thể gây rối loạn thẩm thấu (cân bằng nước – muối), natri thiosulfat tương đối không độc. Liều uống lớn gây tác dụng tẩy (đi ngoài). Nó hơi kích ứng da và đường hô hấp khi tiếp xúc trực tiếp."
  ],
  "page": 671
 },
 "acid-sorbic": {
  "la-gi": [
   "Acid sorbic là bột tinh thể trắng, gần như không vị. Nó là chất bảo quản rất quen thuộc trong thực phẩm, mã E200."
  ],
  "vai-tro": [
   "Acid sorbic giúp ngăn vi khuẩn và nấm mốc phát triển trong thuốc. Vì sao cần? Kem, thuốc nước, siro chứa nước nên dễ nhiễm khuẩn mỗi lần mở nắp, nhúng ngón tay hay muỗng vào. Chất bảo quản giúp sản phẩm an toàn suốt thời gian dùng.",
   "Lượng dùng thường chỉ 0,05–0,2%. Vì acid sorbic yếu với vi khuẩn và kém bền, người ta hay phối nó với chất bảo quản khác hoặc glycol để tác dụng mạnh hơn. Ngược lại, khi có chất diện hoạt không ion hoá hay chất dẻo trong công thức, tác dụng kháng khuẩn của nó bị giảm."
  ],
  "thuoc-nao": [
   "Thuốc uống dạng lỏng, kem và thuốc bôi, dung dịch kính áp tròng; ngoài ra rất phổ biến trong thực phẩm và mỹ phẩm."
  ],
  "an-toan": [
   "Acid sorbic được xem là không độc. Phản ứng phụ chủ yếu ở da: kích ứng da, ít gặp hơn là dị ứng da; có báo cáo viêm da bong vảy do thuốc mỡ và viêm kết mạc dị ứng do dung dịch kính áp tròng chứa acid sorbic. Chưa thấy phản ứng phụ khi uống, dù có báo cáo mề đay quanh miệng.",
   "Theo Handbook (2009), WHO đặt ADI cho acid sorbic và các muối sorbat đến 25 mg/kg cân nặng."
  ],
  "luu-y": [
   "Người có da nhạy cảm, hay người đeo kính áp tròng bị đỏ mắt khi dùng dung dịch ngâm kính, nên kiểm tra xem sản phẩm có acid sorbic hoặc kali sorbat không."
  ],
  "page": 672,
  "vnPage": 67
 },
 "ester-sorbitan-span": {
  "la-gi": [
   "Ester sorbitan là nhóm chất được tạo từ sorbitol (một loại đường rượu) gắn với acid béo như acid lauric, oleic, stearic. Tên thương mại hay gặp là “Span” (Span 20, 60, 80...). Một số có mã thực phẩm như E491–E495."
  ],
  "vai-tro": [
   "Đây là chất diện hoạt “ưa dầu”, dùng chủ yếu làm chất nhũ hoá: giúp dầu và nước trộn lẫn bền vững thành kem, thuốc mỡ, nhũ tương. Không có chất nhũ hoá, kem sẽ tách lớp như dầu nổi trên nước.",
   "Dùng một mình, Span tạo nhũ tương kiểu “nước trong dầu”. Phối với polysorbat (Tween) theo các tỷ lệ khác nhau, người ta có thể làm ra kem đặc hay lỏng, kiểu nước trong dầu hoặc dầu trong nước. Chúng còn giúp phân tán, làm ẩm và hoà tan hoạt chất khó tan. Cách gọi theo số: Span 20 là sorbitan monolaurat, Span 40 monopalmitat, Span 60 monostearat, Span 80 monooleat, Span 85 trioleat."
  ],
  "thuoc-nao": [
   "Kem, thuốc mỡ, nhũ tương bôi; ngoài ra thuốc hít, thuốc tiêm bắp, thuốc nhỏ mắt, thuốc uống và thuốc đặt âm đạo; dùng nhiều trong mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Handbook xem ester sorbitan là không độc và không gây kích ứng. Thỉnh thoảng có báo cáo dị ứng da sau khi bôi sản phẩm chứa chúng. Theo Handbook (2009), WHO đặt ADI cho tổng các ester sorbitan đến 25 mg/kg cân nặng."
  ],
  "page": 675,
  "vnPage": 280
 },
 "sorbitol": {
  "la-gi": [
   "Sorbitol là một “đường rượu” (polyol), có tự nhiên trong nhiều loại trái cây. Nó là bột trắng hoặc dung dịch sánh, vị ngọt mát, ngọt bằng khoảng một nửa đến hơn nửa đường kính. Trên nhãn thực phẩm nó mang mã E420, hay gặp trong kẹo cao su không đường."
  ],
  "vai-tro": [
   "Sorbitol làm nhiều việc:",
   [
    "chất độn và chất làm ngọt trong viên nén, đặc biệt viên nhai, nhờ vị ngọt mát dễ chịu;",
    "nền ngọt cho siro “không đường” và chất ổn định cho hỗn dịch;",
    "chất giữ ẩm và làm dẻo vỏ nang mềm gelatin, giúp vỏ không bị giòn;",
    "trong siro, nó ngăn đường kết tinh quanh nắp chai, nên nắp không bị dính chặt."
   ],
   "Ở liều lớn, sorbitol còn được dùng làm thuốc nhuận tràng thẩm thấu."
  ],
  "thuoc-nao": [
   "Viên nhai, siro và hỗn dịch không đường, viên nang mềm, kem đánh răng, một số thuốc tiêm và thuốc bôi."
  ],
  "an-toan": [
   "Sorbitol được hấp thu chậm hơn đường kính và chuyển hoá ở gan. Nó dễ dung nạp hơn đường kính ở người tiểu đường, nhưng Handbook lưu ý không phải lúc nào cũng an toàn tuyệt đối cho người tiểu đường.",
   "Tác dụng phụ hay gặp nhất là nhuận tràng: sorbitol kéo nước vào ruột, gây đầy hơi, tiêu chảy. Người lớn nên tránh ăn uống trên khoảng 20 g sorbitol mỗi ngày. Sorbitol ít bị vi khuẩn trong miệng lên men nên được xem là không gây sâu răng. Bột sorbitol rất hút ẩm nên khi dập viên thẳng cần tránh môi trường ẩm (độ ẩm tương đối trên khoảng 60%)."
  ],
  "luu-y": [
   "Người hay tiêu chảy, trẻ nhỏ, hoặc người dùng nhiều sản phẩm “không đường” cùng lúc (siro, kẹo, kẹo cao su) nên để ý tổng lượng sorbitol.",
   "Người tiểu đường không nên mặc định “không đường” là ăn thoải mái được."
  ],
  "hoi-nhanh": [
   "Uống siro không đường xong bị đi ngoài, có phải do sorbitol không? Có thể. Sorbitol kéo nước vào ruột nên lượng nhiều có tác dụng nhuận tràng; nếu bị thường xuyên, hãy hỏi dược sĩ để chọn sản phẩm khác."
  ],
  "page": 679,
  "vnPage": 597
 },
 "dau-dau-tuong": {
  "la-gi": [
   "Dầu đậu tương (còn gọi dầu đậu nành) dùng trong thuốc là dầu ăn đậu nành đã tinh chế: chất lỏng vàng nhạt, gần như không mùi, vị nhạt. Thành phần chính là các acid béo như acid linoleic, oleic."
  ],
  "vai-tro": [
   "Vai trò quan trọng nhất là làm nguồn chất béo trong nhũ tương truyền tĩnh mạch cho người không ăn uống được (nuôi dưỡng qua đường tĩnh mạch). Dầu đậu tương được ưa chuộng hơn các loại dầu khác vì ít gây phản ứng phụ hơn.",
   "Nó còn là dung môi, chất mang cho các hoạt chất tan trong dầu mà không tan trong nước, ví dụ một số vitamin, thuốc an thần, kháng nấm. Do có tác dụng làm mềm da, nó cũng được cho vào nước tắm cho người da khô."
  ],
  "thuoc-nao": [
   "Nhũ tương truyền tĩnh mạch, thuốc tiêm bắp, viên nang uống, viên nhai, viên ngậm, thuốc bôi và dầu thêm vào nước tắm."
  ],
  "an-toan": [
   "Dầu đậu tương được xem về cơ bản là không độc, không kích ứng; nó cũng là dầu ăn hằng ngày. Tuy vậy, nhũ tương dầu đậu tương truyền tĩnh mạch đã có báo cáo phản ứng nặng như dị ứng, phản ứng thần kinh, tắc mạch do mỡ, và làm giảm tác dụng chống đông của warfarin.",
   "Thực phẩm từ đậu nành cũng có thể gây sốc phản vệ ở người dị ứng đậu nành."
  ],
  "luu-y": [
   "Người dị ứng đậu nành nên báo bác sĩ trước khi được truyền nhũ tương chất béo hoặc dùng thuốc có dầu đậu tương.",
   "Người đang dùng warfarin cần được theo dõi nếu được truyền nhũ tương dầu đậu tương. Dầu hay bị ôi do oxy khí trời, nhất là khi có vết đồng, sắt; nên giữ trong bình đầy, kín, tránh sáng, ở nơi không quá 25°C."
  ],
  "page": 682,
  "vnPage": 208
 },
 "tinh-bot": {
  "la-gi": [
   "Tinh bột là bột trắng mịn, không mùi không vị, lấy từ ngô, khoai tây, gạo, lúa mì, đậu hay sắn (khoai mì). Đây chính là loại tinh bột bạn ăn hằng ngày; nó được coi là thực phẩm chứ không phải phụ gia."
  ],
  "vai-tro": [
   "Tinh bột là một trong những tá dược “đa năng” nhất trong viên thuốc:",
   [
    "tá dược độn: làm cho viên đủ to để cầm và nuốt, khi hoạt chất chỉ vài miligam;",
    "tá dược rã (thường 3–15% khối lượng viên): hút nước và trương lên, giúp viên vỡ ra trong dạ dày;",
    "tá dược dính: hồ tinh bột (như hồ dán) giúp bột kết thành hạt trước khi dập viên;",
    "giúp bột chảy đều hơn, và (bột gạo, bột mì mịn) dùng ngoài da để thấm hút dịch."
   ],
   "Tinh bột thường cần được tạo hạt trước, vì bột tinh bột thô chảy kém và khó nén thành viên chắc."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, thuốc bột, hỗn dịch uống, viên ngậm kiểu má (buccal), viên nén đặt âm đạo, thuốc dùng ngoài da."
  ],
  "an-toan": [
   "Tinh bột về cơ bản không độc, không kích ứng. Dị ứng với tinh bột cực kỳ hiếm, và người dị ứng tinh bột từ một nguồn thường dùng được tinh bột từ nguồn khác.",
   "Bột găng tay phẫu thuật làm từ tinh bột rơi vào vết mổ từng gây u hạt (xem thêm tinh bột ngô tiệt trùng được)."
  ],
  "luu-y": [
   "Tinh bột lúa mì có thể chứa gluten, là vấn đề với người bệnh celiac (không dung nạp gluten). Người bệnh celiac nên hỏi dược sĩ nguồn gốc tinh bột trong thuốc."
  ],
  "page": 685,
  "vnPage": 616
 },
 "tinh-bot-tien-gel-hoa": {
  "la-gi": [
   "Tinh bột tiền gel hoá là tinh bột (ngô, khoai tây hoặc gạo) đã được nấu chín hoặc ép để làm vỡ một phần hay toàn bộ hạt tinh bột. Giống như bột ăn liền: pha nước lạnh là sệt lại, không cần đun."
  ],
  "vai-tro": [
   "Nhờ được xử lý trước, nó tốt hơn tinh bột thường ở chỗ chảy đều và có thể nén thẳng thành viên (dập thẳng), không cần bước tạo hạt ướt. Trong viên, nó vừa là chất dính giữ viên chắc, vừa là chất độn, vừa giúp viên rã. Liều thường dùng khoảng 5–20% khi làm chất dính (dập thẳng), 5–10% khi làm chất rã.",
   "Loại tiền gel hoá một phần còn tự có tính trơn. Nếu cần thêm chất trơn, người ta thường chọn acid stearic, vì magnesi stearat ở lượng cao có thể làm viên kém chắc và tan chậm hơn."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang cứng, hỗn dịch uống, viên đặt âm đạo."
  ],
  "an-toan": [
   "Handbook xem tinh bột tiền gel hoá là không độc, không kích ứng; chỉ ăn lượng rất lớn mới có thể có hại. Các lưu ý khác giống tinh bột thường."
  ],
  "page": 691,
  "vnPage": 625
 },
 "tinh-bot-ngo-tiet-trung-duoc": {
  "la-gi": [
   "Đây là tinh bột ngô đã được biến đổi để không bị hồ hoá (sệt lại) khi gặp hơi nước nóng, nên có thể tiệt trùng bằng nồi hấp (121°C trong 20 phút), ethylen oxyd hay bức xạ. Nó là bột trắng, mịn, chảy tự do, có thể chứa một ít magnesi oxyd (đến 2%)."
  ],
  "vai-tro": [
   "Công dụng chính là làm bột trơn cho găng tay khám bệnh và găng phẫu thuật, giúp đeo găng dễ hơn. Nó cũng là bột nền cho các loại phấn thuốc rắc ngoài da."
  ],
  "thuoc-nao": [
   "Bột găng tay, phấn rắc ngoài da; một số viên nén uống và thuốc bôi."
  ],
  "an-toan": [
   "Bột găng có tinh bột này rơi vào vết mổ đã được cho là gây u hạt, viêm phúc mạc và viêm tại chỗ phẫu thuật. Bột găng cũng có thể góp phần làm người tiếp xúc dễ bị dị ứng latex. Vì vậy hiện nay găng không bột thường được khuyến nghị, và có ý kiến đề nghị cấm dùng chất này trong găng latex."
  ],
  "luu-y": [
   "Người dị ứng latex nên dùng găng không bột và báo cho nhân viên y tế biết."
  ],
  "page": 695,
  "vnPage": 623
 },
 "acid-stearic": {
  "la-gi": [
   "Acid stearic là một acid béo có trong mỡ động vật và dầu thực vật, dạng chất rắn cứng, hơi bóng, màu trắng hoặc hơi vàng, hoặc bột trắng; mùi nhẹ giống mỡ. Nó được làm chủ yếu bằng cách thuỷ phân chất béo rồi tinh chế. Trên nhãn thực phẩm nó mang mã E570."
  ],
  "vai-tro": [
   "Trong thuốc uống, acid stearic chủ yếu là tá dược trơn: phủ lớp mỏng lên bột để viên không dính vào chày cối máy dập. Nó cũng có thể làm chất dính hoặc phối với shellac làm lớp bao viên.",
   "Trong kem bôi, khi được trung hoà một phần bằng kiềm, acid stearic tạo thành nền kem mịn, giúp dầu và nước hoà vào nhau. Trong thuốc đặt glycerin, nó là chất làm cứng."
  ],
  "thuoc-nao": [
   "Viên nén (kể cả viên ngậm dưới lưỡi), viên nang, dung dịch và hỗn dịch uống, kem, thuốc mỡ, thuốc đặt, chế phẩm âm đạo; ngoài ra rất phổ biến trong mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Handbook xem acid stearic là không độc, không kích ứng; chỉ dùng quá nhiều mới có thể có hại. Về pha chế, thuốc mỡ có acid stearic có thể bị khô đi hay vón cục nếu trong công thức có muối kẽm hoặc calci."
  ],
  "page": 697,
  "vnPage": 70
 },
 "alcol-stearyl": {
  "la-gi": [
   "Alcol stearyl là một “rượu béo”, dạng miếng, vảy hoặc hạt cứng, trắng như sáp, mùi nhẹ đặc trưng, vị nhạt. Xưa người ta lấy nó từ dầu cá nhà táng; ngày nay nó chủ yếu được tổng hợp."
  ],
  "vai-tro": [
   "Trong kem và thuốc mỡ, nó làm cho sản phẩm đặc hơn. Handbook nêu làm tăng độ nhớt của nhũ tương thì làm tăng độ bền của nó. Nó còn có tác dụng làm mềm da, nhũ hoá yếu, và giúp thuốc mỡ (như vaselin) giữ được nhiều nước hơn. Nó ổn định với acid và kiềm, thường không bị ôi khét; chỉ tương kỵ với chất oxy hoá mạnh.",
   "Ngoài ra nó từng được dùng trong viên giải phóng có kiểm soát, thuốc đặt và vi cầu; cũng đang được nghiên cứu làm chất tăng thấm qua da."
  ],
  "thuoc-nao": [
   "Kem, thuốc mỡ, mỹ phẩm; một số viên nén uống, thuốc đặt trực tràng và chế phẩm âm đạo."
  ],
  "an-toan": [
   "Alcol stearyl được xem là vô hại, không độc. Tuy vậy đã có báo cáo mề đay tiếp xúc và dị ứng khi bôi sản phẩm chứa chất này, có thể do tạp chất lẫn trong nguyên liệu hơn là do bản thân alcol stearyl."
  ],
  "luu-y": [
   "Người từng bị viêm da dị ứng với kem bôi nên lưu ý thành phần có alcol stearyl (stearyl alcohol)."
  ],
  "page": 700,
  "vnPage": 102
 },
 "sucralose": {
  "la-gi": [
   "Sucralose là chất ngọt nhân tạo được làm từ đường kính bằng cách thay ba nhóm trong phân tử đường bằng clo. Nó là bột trắng, ngọt gấp khoảng 300–1000 lần đường kính và không để lại hậu vị. Đây là chất ngọt trong nhiều sản phẩm “không đường”."
  ],
  "vai-tro": [
   "Sucralose làm ngọt thuốc mà không thêm năng lượng: chỉ cần một lượng rất nhỏ đã đủ tạo vị ngọt. Nó không làm tăng đường huyết và không gây sâu răng, nên phù hợp với thuốc dành cho người tiểu đường hoặc trẻ em."
  ],
  "thuoc-nao": [
   "Một số chế phẩm thuốc uống; ngoài ra rất nhiều đồ uống và thực phẩm."
  ],
  "an-toan": [
   "Handbook xem sucralose là không độc, không kích ứng; nó được phép dùng trong thực phẩm ở nhiều nước. Khi uống, phần lớn sucralose không được hấp thu và thải ra theo phân. Theo Handbook (2009), WHO đặt ADI cho sucralose đến 15 mg/kg cân nặng."
  ],
  "page": 701
 },
 "duong-kinh-sucrose": {
  "la-gi": [
   "Đường kính (tên hoá học là sucrose, quen gọi là đường cát) lấy từ mía hoặc củ cải đường. Nó là tinh thể không màu hoặc bột trắng, vị ngọt."
  ],
  "vai-tro": [
   "Đường làm nhiều việc trong thuốc:",
   [
    "làm ngọt và che vị đắng, giúp thuốc dễ uống hơn, nhất là siro trẻ em;",
    "làm siro đặc, sánh; siro đậm đặc còn tự chống vi khuẩn phát triển tốt hơn siro loãng;",
    "nước đường dùng làm chất dính khi tạo hạt, và để bao đường ngoài viên (viên bao đường);",
    "làm chất ngọt trong viên nhai, viên ngậm, hoặc chất kết dính khô trong dạng bột (khoảng 2–20%)."
   ]
  ],
  "thuoc-nao": [
   "Siro, viên bao đường, viên nhai, viên ngậm, kẹo thuốc; ngoài ra là bột nhão đường (sugar paste) giúp vết thương mau lành."
  ],
  "an-toan": [
   "Đường là thực phẩm và được dùng rất rộng rãi. Tuy vậy, Handbook lưu ý cần theo dõi lượng đường ở người tiểu đường hoặc rối loạn chuyển hoá đường. Đường cũng dễ gây sâu răng hơn các loại carbohydrate khác, nên ngày càng ít được dùng trong thuốc uống."
  ],
  "luu-y": [
   "Người tiểu đường nên hỏi dược sĩ lượng đường trong siro hay viên ngậm, và chọn bản “không đường” nếu cần dùng lâu.",
   "Trẻ dùng siro có đường thường xuyên nên được chải răng sau khi uống."
  ],
  "page": 703,
  "vnPage": 269
 },
 "sucrose-octaacetat": {
  "la-gi": [
   "Sucrose octaacetat là đường kính đã được gắn thêm tám nhóm acetat, biến thành bột trắng có vị rất đắng. Nó cũng có tự nhiên trong rễ một loài cây (Clematis). Chỉ cần một lượng rất nhỏ đã đủ làm đường trở nên quá đắng không ăn được."
  ],
  "vai-tro": [
   "Chính vị đắng là công dụng của nó. Nó được cho vào các chế phẩm chống cắn móng tay, mút ngón tay để trẻ bỏ thói quen cắn móng tay hay mút ngón tay: cho vào miệng thấy đắng là bỏ ra.",
   "Nó còn làm chất “biến tính” cồn, tức làm cồn đắng không uống được, để cồn dùng trong sản xuất không bị đem uống."
  ],
  "thuoc-nao": [
   "Sản phẩm chống cắn móng, mút tay bán không cần đơn; một số chế phẩm có cồn."
  ],
  "an-toan": [
   "Handbook xem sucrose octaacetat nói chung là an toàn. Nguyên liệu tinh khiết hơi gây hại khi tiếp xúc da (kích ứng), khi nuốt hoặc hít phải; đó là lưu ý cho người làm việc với hoá chất, không phải với lượng nhỏ trong sản phẩm."
  ],
  "page": 707
 },
 "duong-kinh-chiu-nen": {
  "la-gi": [
   "Đường kính chịu nén (còn gọi đường dập thẳng) là đường kính (sucrose, chiếm khoảng 95–98%) đã được xử lý để dập thẳng thành viên, có thể trộn thêm một ít tinh bột, maltodextrin hoặc đường nghịch chuyển. Nó là bột trắng, ngọt, chảy đều."
  ],
  "vai-tro": [
   "Đường thường khó nén thành viên chắc. Loại đường này được xử lý để có thể đổ thẳng vào máy dập viên, vừa làm tá dược độn vừa làm chất dính khô (khoảng 5–20% khối lượng viên), đồng thời tạo vị ngọt. Với viên nhai, nó có thể chiếm tới 20–60% làm nền viên. Vì vậy nó đặc biệt hợp với viên nhai."
  ],
  "thuoc-nao": [
   "Viên nhai, viên nén và viên nang uống."
  ],
  "an-toan": [
   "Handbook xem đây là chất tương đối không độc, không kích ứng; các lưu ý giống với đường kính (sucrose). Về pha chế, nó tương kỵ với acid loãng (bị thuỷ phân thành đường khử) và hydroxyd kiềm thổ."
  ],
  "luu-y": [
   "Người tiểu đường nên lưu ý viên nhai có nhiều đường; xem thêm phần sucrose."
  ],
  "page": 709,
  "vnPage": 262
 },
 "duong-kinh-lam-keo": {
  "la-gi": [
   "Đường kính làm kẹo (còn gọi đường bột, đường xay) là đường kính được xay rất mịn và trộn thêm tinh bột ngô, chứa ít nhất 95% đường. Đây chính là loại đường bột rắc lên bánh."
  ],
  "vai-tro": [
   "Vì hạt rất mịn nên đường kính làm kẹo tan nhanh, tạo cảm giác mịn trong miệng, dùng để làm ngọt và tạo mùi vị. Khi hoạt chất là bột siêu mịn, người ta trộn với đường kính làm kẹo vì hai loại hạt cùng cỡ thì trộn đều hơn, mỗi viên có lượng thuốc như nhau.",
   "Nó cũng dùng để pha dịch bao đường và làm tá dược độn khi tạo hạt (khoảng 10–20% khối lượng viên). Tuy nhiên nó chảy kém nên ít dùng để dập thẳng."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, thuốc bột; ngoài ra là bánh kẹo."
  ],
  "an-toan": [
   "Handbook xem đường kính làm kẹo là tương đối không độc, không kích ứng; các lưu ý giống với đường kính (sucrose). Về pha chế, nó tương kỵ với acid loãng và hydroxyd kiềm thổ."
  ],
  "page": 710,
  "vnPage": 267
 },
 "duong-kinh-hat-tron": {
  "la-gi": [
   "Đường kính hạt tròn (còn gọi vi cầu đường, hạt non-pareil) là những hạt tròn nhỏ (cỡ vài trăm micromet đến khoảng 2 mm), làm từ đường kính được bao dần bằng nước đường và bột tinh bột ngô. Chúng giống những viên cốm đường li ti dùng trang trí bánh."
  ],
  "vai-tro": [
   "Đường kính hạt tròn là “lõi” để phủ thuốc lên. Người ta bao hoạt chất quanh lõi, rồi phủ thêm một lớp màng điều chỉnh tốc độ nhả thuốc. Hàng trăm hạt như vậy được đóng vào một viên nang. Cũng vì hạt tròn đẹp, nó còn được dùng trong sản xuất kẹo.",
   "Vì sao làm thế? Mỗi hạt nhả thuốc từ từ, nên thuốc được giải phóng đều trong nhiều giờ. Có thể trộn các mẻ hạt bao màng khác nhau để chứa nhiều hoạt chất trong cùng một viên nang."
  ],
  "thuoc-nao": [
   "Viên nang và viên nén uống, nhất là dạng phóng thích kéo dài chứa nhiều vi hạt."
  ],
  "an-toan": [
   "Thành phần chính là đường và tinh bột, đều dùng rộng rãi trong thực phẩm. Handbook nhắc cần cân nhắc các lưu ý của hai thành phần này; ví dụ đường dễ gây sâu răng và ở liều cao không phù hợp với người tiểu đường."
  ],
  "luu-y": [
   "Người tiểu đường thường không cần lo về lượng đường rất nhỏ trong vài viên nang, nhưng nếu dùng nhiều thuốc như vậy lâu dài có thể hỏi dược sĩ."
  ],
  "page": 712,
  "vnPage": 265
 },
 "sulfobutylether-beta-cyclodextrin": {
  "la-gi": [
   "Đây là một dẫn xuất của cyclodextrin, loại phân tử làm từ tinh bột có hình như chiếc vòng rỗng ruột. Nó là bột trắng, tan rất tốt trong nước. Bên ngoài vòng ưa nước, bên trong lòng vòng ưa dầu."
  ],
  "vai-tro": [
   "Nhiều hoạt chất gần như không tan trong nước nên khó pha thành thuốc tiêm. Phân tử hoạt chất có thể “chui” vào lòng vòng cyclodextrin, giống bỏ viên bi vào một chiếc phao bơi: cả cụm tan được trong nước nhờ lớp vỏ ngoài ưa nước. Nhờ vậy hoạt chất tan tốt hơn và bền hơn.",
   "Theo Handbook (2009), nó hiện có trong các thuốc tiêm tĩnh mạch và tiêm bắp đã được cấp phép; việc dùng qua đường tiêm dưới da, uống, hít, xịt mũi và nhỏ mắt đang được đánh giá trong các nghiên cứu lâm sàng. Nó cũng có thể giúp giảm tổn thương thận do một số thuốc gây độc cho thận."
  ],
  "thuoc-nao": [
   "Chủ yếu là thuốc tiêm truyền tĩnh mạch và tiêm bắp; ví dụ một chế phẩm voriconazol (thuốc kháng nấm) truyền tĩnh mạch."
  ],
  "an-toan": [
   "Chất gốc beta-cyclodextrin gây độc cho thận khi tiêm. Tuy vậy, các nghiên cứu cho thấy dẫn xuất sulfobutylether được dung nạp tốt ngay cả ở liều cao qua đường tiêm, uống và hít; nó không gây đột biến gen, không có tác dụng dược lý và được thải ra nhanh, nguyên dạng. Handbook ghi chế phẩm voriconazol đã được cấp phép có thể truyền đến 9 g/ngày; độ an toàn khi tiêm tĩnh mạch liều cao ở người vẫn đang tiếp tục được theo dõi."
  ],
  "page": 714
 },
 "luu-huynh-dioxyd": {
  "la-gi": [
   "Lưu huỳnh dioxyd là một khí không màu, mùi hắc, ngột ngạt. Nó thường được chứa dưới áp suất trong bình; dạng lỏng chạm vào da có thể gây bỏng lạnh. Trên nhãn thực phẩm nó mang mã E220."
  ],
  "vai-tro": [
   "Trong thuốc tiêm, một lượng nhỏ lưu huỳnh dioxyd được dùng làm chất chống oxy hoá, bảo vệ hoạt chất khỏi bị oxy làm hỏng. Trong thực phẩm và mỹ phẩm, nó vừa chống oxy hoá vừa bảo quản."
  ],
  "thuoc-nao": [
   "Một số dịch truyền tĩnh mạch và dung dịch tiêm; ngoài ra có trong thực phẩm và mỹ phẩm."
  ],
  "an-toan": [
   "Ở dạng khí đậm đặc, lưu huỳnh dioxyd rất kích ứng mắt, da, niêm mạc; hít phải gây kích ứng nặng đường hô hấp. Đó là rủi ro khi tiếp xúc nguyên liệu, không phải với lượng nhỏ trong thuốc.",
   "Tuy nhiên, lưu huỳnh dioxyd và các sulfit có thể gây dị ứng và lên cơn hen ở người nhạy cảm."
  ],
  "luu-y": [
   "Người hen suyễn nhạy cảm với sulfit nên báo bác sĩ trước khi được tiêm truyền."
  ],
  "page": 718
 },
 "acid-sulfuric": {
  "la-gi": [
   "Acid sulfuric là chất lỏng sánh như dầu, không màu, không mùi, có tính ăn mòn rất mạnh. Ở dạng đậm đặc, đây là một trong những hoá chất nguy hiểm nhất trong phòng thí nghiệm."
  ],
  "vai-tro": [
   "Trong thuốc, nó được dùng ở dạng rất loãng để làm chua (hạ pH) dung dịch đến mức hoạt chất cần để bền và tan tốt. Dạng acid loãng còn từng được dùng làm thuốc, ví dụ khi dạ dày thiếu acid hoặc để kích thích ăn ngon."
  ],
  "thuoc-nao": [
   "Thuốc tiêm, dung dịch hít, dịch rửa, thuốc nhỏ mắt, dung dịch uống, kem bôi."
  ],
  "an-toan": [
   "Acid sulfuric đậm đặc ăn mòn cực mạnh: gây bỏng nặng, hoại tử da và mắt, nuốt phải có thể tử vong, hít hơi gây tổn thương phổi. Nhưng trong thuốc, nó luôn được pha rất loãng và chỉ dùng lượng vừa đủ chỉnh pH, nên không còn những nguy hiểm đó."
  ],
  "hoi-nhanh": [
   "Thuốc ghi có acid sulfuric thì có nguy hiểm không? Không. Lượng dùng rất nhỏ, đã pha loãng và trung hoà để đưa pH về mức phù hợp; nó không giống acid đậm đặc trong phòng thí nghiệm."
  ],
  "page": 719
 },
 "dau-huong-duong": {
  "la-gi": [
   "Đây chính là dầu ăn hướng dương quen thuộc trong bếp: một chất lỏng trong, màu vàng nhạt, vị nhạt dễ chịu. Dầu được lấy từ hạt hướng dương bằng cách ép cơ học hoặc chiết bằng dung môi, rồi tinh chế lại để dùng trong thuốc.",
   "Ngoài làm dầu ăn và bơ thực vật (margarin), dầu hướng dương còn được dùng rất nhiều trong mỹ phẩm."
  ],
  "vai-tro": [
   "Trong thuốc, dầu hướng dương làm vài việc:",
   [
    "dung môi: nhiều hoạt chất tan trong dầu chứ không tan trong nước, nên cần một loại dầu để hoà tan chúng;",
    "chất làm mềm da (emollient): trong thuốc bôi ngoài da và mỹ phẩm, lớp dầu mỏng giúp da bớt khô ráp;",
    "góp phần tạo nhũ tương (hỗn hợp dầu và nước), làm tá dược độn hoặc tá dược dính trong viên nén."
   ],
   "Ngoài vai trò tá dược, dầu hướng dương còn được dùng làm nguồn năng lượng và acid béo thiết yếu trong dịch nuôi dưỡng truyền tĩnh mạch, cho người không ăn uống được."
  ],
  "thuoc-nao": [
   "Thuốc bôi ngoài da, mỹ phẩm (kể cả sản phẩm chống nắng, nhờ loại dầu hướng dương bền với oxy hoá), dịch nuôi dưỡng tĩnh mạch; Handbook cũng ghi dầu có thể dùng trong thuốc tiêm bắp mà không gây tổn thương mô."
  ],
  "an-toan": [
   "Theo Handbook, dầu hướng dương được dùng rộng rãi làm thực phẩm, mỹ phẩm và thuốc bôi, và được xem là tương đối không độc, không gây kích ứng.",
   "Dầu dễ bị oxy hoá (ôi) khi gặp không khí và ánh sáng; để lâu ngoài không khí vài tuần sẽ đóng một lớp “váng”. Vì vậy dầu dùng làm thuốc được bảo quản kín, tránh sáng, và đôi khi được thêm chất chống oxy hoá như BHT; nhà sản xuất phải ghi rõ chất chống oxy hoá đã thêm."
  ],
  "hoi-nhanh": [
   "Dầu hướng dương trong thuốc có giống dầu ăn ở nhà không? Cùng một loại dầu, nhưng dầu dùng làm thuốc phải đạt tiêu chuẩn dược điển về độ tinh khiết và độ ôi."
  ],
  "page": 721
 },
 "ta-duoc-thuoc-dat-mo-cung": {
  "la-gi": [
   "Đây là một loại “mỡ” bán tổng hợp, làm từ glycerid của dầu thực vật đã được hydro hoá. Ở nhiệt độ phòng nó là khối sáp màu trắng, giòn, gần như không mùi; khi được làm ấm thì chảy thành chất lỏng không màu hoặc hơi vàng.",
   "Trên thị trường nó có nhiều tên thương mại như Witepsol, Suppocire, Novata, Massa Estarinum."
  ],
  "vai-tro": [
   "Đây là phần “thân” của viên đặt trực tràng (thường gọi là thuốc đạn) và viên đặt âm đạo. Hoạt chất được trộn vào khối mỡ này rồi đổ khuôn.",
   "Tại sao lại dùng mỡ? Vì loại mỡ này được chọn sao cho cứng ở nhiệt độ phòng (dễ cầm, dễ đặt) nhưng chảy ra ở ngay dưới thân nhiệt. Giống như một miếng bơ cứng trong tủ lạnh, cầm trong tay một lúc là mềm ra. Khi viên thuốc vào cơ thể và chảy lỏng, hoạt chất được giải phóng để tác dụng tại chỗ hoặc thấm vào máu.",
   "Nhà sản xuất chọn loại có điểm chảy cao hay thấp tuỳ hoạt chất và khí hậu: ví dụ ở xứ nóng có thể cần loại chảy ở nhiệt độ cao hơn để viên không bị mềm khi bảo quản."
  ],
  "thuoc-nao": [
   "Viên đặt trực tràng (thuốc đạn) và viên đặt âm đạo."
  ],
  "an-toan": [
   "Theo Handbook, tá dược viên đặt nói chung được xem là không độc và không gây kích ứng khi dùng đặt hậu môn. Tuy vậy, nghiên cứu trên động vật gợi ý rằng một vài loại (nhất là loại có “chỉ số hydroxyl” cao) có thể kích ứng niêm mạc trực tràng.",
   "Mỡ khá bền, ít bị ôi và ít hút ẩm. Tuy nhiên điểm chảy và độ cứng có thể thay đổi dần sau nhiều tháng bảo quản."
  ],
  "hoi-nhanh": [
   "Vì sao nên cất viên đặt ở nơi mát? Vì phần mỡ được thiết kế để chảy gần thân nhiệt; để chỗ nóng, viên có thể mềm, biến dạng. Hãy bảo quản theo hướng dẫn trên hộp.",
   "Nếu bảo quản không tốt, mặt viên có thể phủ một lớp bụi tinh thể. Để tránh, khi sản xuất người ta cho các tinh thể sớm kết tinh hình thành hoàn toàn rồi mới đổ khuôn (gọi là “tôi” khối mỡ)."
  ],
  "page": 722,
  "vnPage": 602
 },
 "tagatose": {
  "la-gi": [
   "Tagatose là một loại đường đơn, họ hàng gần của fructose (đường trái cây). Nó có sẵn với lượng nhỏ trong sữa và các sản phẩm từ sữa. Trong công nghiệp, tagatose được làm từ galactose (một loại đường cũng có trong sữa).",
   "Dạng nguyên liệu là bột tinh thể màu trắng."
  ],
  "vai-tro": [
   "Tagatose được dùng làm chất tạo ngọt. Dung dịch tagatose ngọt gần bằng dung dịch đường mía cùng nồng độ, nhưng chỉ cho khoảng 38% năng lượng của đường mía. Vì vậy nó hợp với thực phẩm ăn kiêng và thực phẩm có chỉ số đường huyết thấp.",
   "Giống các loại đường khác, nó còn giúp giữ ẩm, tạo độ đặc và làm ổn định sản phẩm."
  ],
  "thuoc-nao": [
   "Đồ uống, thực phẩm và một số thuốc dạng lỏng uống. Theo Handbook (2009), FDA ghi nhận nó trong dung dịch uống và dung dịch đặt hậu môn."
  ],
  "an-toan": [
   "Handbook ghi tagatose an toàn để dùng trong thực phẩm và đồ uống, và đã được dùng trong thuốc. Ở Mỹ nó thuộc danh sách GRAS (thường được công nhận là an toàn).",
   "Tagatose là đường khử: khi gặp một số hoạt chất có nhóm amin, nó có thể phản ứng làm thuốc ngả màu nâu vàng (phản ứng Maillard, giống phản ứng làm bánh nướng vàng nâu). Ở nhiệt độ cao nó bị caramel hoá."
  ],
  "page": 727
 },
 "talc": {
  "la-gi": [
   "Talc là một khoáng chất tự nhiên (magnesi silicat ngậm nước), được khai thác từ mỏ, nghiền mịn, rồi tinh chế để loại tạp chất. Nó là loại bột rất mịn, màu trắng, sờ thấy trơn như xà phòng và bám dính vào da. Đây cũng là thành phần chính của “phấn rôm”.",
   "Trên nhãn thực phẩm ở châu Âu, talc mang mã E553b. Ở nước ta, nó còn được gọi là bột talc hay “phấn Pháp” tinh chế."
  ],
  "vai-tro": [
   "Talc giúp bột thuốc trơn chảy và không dính máy:",
   [
    "tá dược trơn và tá dược điều hoà dòng chảy: khi dập viên, bột phải chảy đều vào khuôn và viên thuốc không được dính vào chày dập; bột talc trơn giúp việc này;",
    "chống vón cục cho bột;",
    "tá dược độn: làm viên nén, viên nang đủ lớn để dễ cầm và dễ chia liều;",
    "làm chậm sự hoà tan: trong thuốc giải phóng kéo dài, talc giúp hoạt chất thoát ra từ từ."
   ],
   "Handbook ghi rằng ngày nay talc ít được dùng làm tá dược trơn, tá dược độn trong viên uống hơn trước, nhưng vẫn dùng nhiều để làm chậm giải phóng thuốc. Về tỷ lệ, thường khoảng 1–10% khi làm tá dược trơn, 5–30% khi làm tá dược độn, và tới 90–99% khi làm bột rắc ngoài da."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, viên ngậm má, thuốc dùng đường trực tràng và phấn rắc ngoài da; ngoài ra còn có trong mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Talc uống vào không được hấp thu vào máu, nên được xem là về cơ bản không độc khi dùng trong thuốc uống.",
   "Những nguy cơ Handbook nêu rõ:",
   [
    "hít bột talc gây kích ứng đường thở và có thể gây suy hô hấp nặng ở trẻ nhỏ;",
    "talc lọt vào vết thương hay khoang cơ thể có thể gây u hạt (cục viêm), nên không dùng để rắc găng tay phẫu thuật;",
    "người lạm dụng nghiền viên thuốc có talc để hít hoặc tiêm có thể bị u hạt ở phổi;",
    "talc nhiễm amiăng (asbestos) đã được chứng minh gây ung thư, nên thuốc phải dùng loại talc không có amiăng. Mối liên quan giữa talc với ung thư buồng trứng từng được đặt ra, nhưng theo Handbook bằng chứng chưa kết luận được."
   ]
  ],
  "luu-y": [
   "Phụ huynh: tránh để trẻ nhỏ hít phải bột talc (ví dụ khi rắc phấn rôm), vì hít talc có thể gây suy hô hấp nặng ở trẻ nhỏ.",
   "Không rắc talc lên vết thương hở."
  ],
  "page": 728,
  "vnPage": 607
 },
 "acid-tartaric": {
  "la-gi": [
   "Acid tartaric là một acid hữu cơ có sẵn trong tự nhiên. Nguyên liệu là tinh thể không màu hoặc bột trắng, không mùi, vị rất chua, tan rất tốt trong nước.",
   "Trên nhãn thực phẩm, acid tartaric mang mã E334. Nó được dùng trong đồ uống, kẹo và nhiều loại thực phẩm để tạo vị chua."
  ],
  "vai-tro": [
   "Công việc quen thuộc nhất của acid tartaric trong thuốc là làm viên sủi và cốm sủi. Khi thả viên vào nước, acid tartaric phản ứng với bicarbonat (chất kiềm có trong viên) tạo ra khí CO2. Chính những bọt khí này làm viên tan nhanh và xèo xèo, giống như khi trộn giấm với baking soda.",
   "Ngoài ra nó còn:",
   [
    "tạo vị chua, điều chỉnh độ acid của thuốc;",
    "“bắt giữ” ion kim loại (chất tạo phức), vì kim loại vết có thể thúc đẩy hoạt chất bị hỏng;",
    "hỗ trợ chất chống oxy hoá hoạt động tốt hơn;",
    "kết hợp với một số hoạt chất thành muối hoặc tinh thể mới để chúng tan tốt hơn."
   ]
  ],
  "thuoc-nao": [
   "Viên sủi, cốm sủi, bột pha uống, siro, dung dịch uống; theo Handbook (2009) còn có trong một số thuốc tiêm, viên ngậm dưới lưỡi, thuốc đặt hậu môn và âm đạo."
  ],
  "an-toan": [
   "Acid tartaric được dùng rộng rãi trong thực phẩm và thuốc, và thường được xem là không độc, không gây kích ứng. Tuy vậy, dung dịch acid tartaric đậm đặc gây kích ứng nhẹ, và nếu nuốt phải dạng chưa pha loãng có thể gây viêm dạ dày ruột.",
   "Lượng dùng trong thuốc thì nhỏ và đã được pha loãng. Đối với L-(+)-tartarat mononatri, WHO không đặt mức chấp nhận hằng ngày chính thức, nhưng lượng dùng mỗi ngày có thể lên tới 30 mg/kg cân nặng."
  ],
  "hoi-nhanh": [
   "Vì sao viên sủi phải để trong tuýp đậy kín? Vì acid tartaric và bicarbonat gặp hơi ẩm là phản ứng sủi bọt ngay. Để hở, viên sẽ “sủi” dần trong tuýp và hỏng."
  ],
  "page": 731,
  "vnPage": 74
 },
 "tetrafluoroethan-hfc": {
  "la-gi": [
   "Đây là một loại khí hoá lỏng, thường gọi tắt là HFA 134a hay HFC 134a. Trong bình kín dưới áp suất, nó ở dạng lỏng; khi xịt ra ngoài không khí thì bay hơi thành khí. Nó không màu, gần như không mùi, không cháy.",
   "Đây cũng là loại khí lạnh (gas) dùng trong tủ lạnh và điều hoà, thay cho khí CFC cũ."
  ],
  "vai-tro": [
   "Trong bình xịt định liều (loại bình xịt hen bỏ túi), cần một “lực đẩy” để đưa đúng một liều thuốc ra khỏi bình thành dạng sương mịn mỗi lần bấm. Tetrafluoroethan chính là khí đẩy đó.",
   "Trước đây bình xịt dùng khí CFC, loại khí phá huỷ tầng ozon. Tetrafluoroethan không có clo trong phân tử nên gần như không hại tầng ozon, và đã thay CFC trong bình xịt hen. Nó thay được CFC 12 vì có áp suất hơi tương tự.",
   "Vì nó hoà tan kém nhiều hoạt chất, nhà sản xuất thường phải thêm một ít ethanol hoặc chất diện hoạt để thuốc phân tán đều."
  ],
  "thuoc-nao": [
   "Thuốc khí dung định liều (bình xịt hen) để hít, thuốc xịt mũi và một số bình xịt dùng ngoài da."
  ],
  "an-toan": [
   "Theo Handbook, tetrafluoroethan được xem là không độc, không kích ứng khi dùng đúng cách.",
   "Hít một lượng hơi lớn thì có hại, và cố tình hít hơi khí này (để “phê”) có thể gây tử vong. Khi bị đốt nóng đến phân huỷ, nó sinh khói độc."
  ],
  "page": 733,
  "vnPage": 610
 },
 "thaumatin": {
  "la-gi": [
   "Thaumatin là một loại protein có vị ngọt, lấy từ quả của cây katemfe, một loài cây ở châu Phi. Nguyên liệu là bột màu nâu nhạt, không mùi, hút ẩm, vị cực ngọt.",
   "Trên nhãn thực phẩm, thaumatin mang mã E957."
  ],
  "vai-tro": [
   "Thaumatin ngọt gấp khoảng 2.000 đến 3.000 lần đường mía, nên chỉ cần một lượng cực nhỏ. Vị ngọt của nó đến chậm và để lại hậu vị giống cam thảo khá lâu.",
   "Vì vậy nó thường được dùng như chất “tăng hương vị”: phối hợp với chất tạo ngọt khác (như acesulfam K, saccharin) để vị ngọt tròn hơn.",
   "Dù là protein nên có năng lượng, lượng dùng quá nhỏ nên gần như không đáng kể về calo."
  ],
  "thuoc-nao": [
   "Thực phẩm, kẹo cao su, nước súc miệng, kem đánh răng, và có thể dùng trong thuốc uống dạng hỗn dịch."
  ],
  "an-toan": [
   "Theo Handbook, thaumatin thường được xem là tương đối không độc, không kích ứng khi dùng làm tá dược. Ở châu Âu, vì độc tính rất thấp, mức chấp nhận hằng ngày (ADI) được ghi là “không cần giới hạn”."
  ],
  "page": 735
 },
 "thimerosal-thiomersal": {
  "la-gi": [
   "Thimerosal (ở Anh và châu Âu gọi là thiomersal) là một hợp chất hữu cơ có chứa thuỷ ngân (ethyl thuỷ ngân). Nguyên liệu là bột tinh thể màu kem nhạt. Nó được dùng làm chất bảo quản cho thuốc và chế phẩm sinh học từ những năm 1930."
  ],
  "vai-tro": [
   "Thuốc tiêm, thuốc nhỏ mắt, nhỏ tai và thuốc dùng ngoài dễ bị vi khuẩn, nấm xâm nhập. Thimerosal được thêm vào để ngăn vi khuẩn, nấm mốc phát triển trong chế phẩm.",
   "Nó cũng từng được dùng làm thuốc sát trùng ngoài da, nhưng ngày càng ít vì độc tính và ảnh hưởng tới môi trường."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): một số vắc xin và thuốc tiêm, thuốc nhỏ mắt, nhỏ tai, thuốc dùng ngoài, dung dịch kính áp tròng, một số mỹ phẩm (ở Anh chỉ cho phép trong dầu gội, kem tóc với nồng độ rất thấp)."
  ],
  "an-toan": [
   "Vì chứa thuỷ ngân, thimerosal bị xem xét kỹ. Tác dụng phụ hay gặp nhất là dị ứng (quá mẫn), thường biểu hiện ở da: đỏ, nổi sẩn hoặc mụn nước. Người đeo kính áp tròng dùng dung dịch có thimerosal có thể bị đỏ mắt, kích ứng, viêm kết mạc.",
   "Châu Âu và Mỹ từng khuyến cáo giảm dần thimerosal trong vắc xin. Các nghiên cứu sau đó cho thấy với lượng nhỏ có trong vắc xin, nguy cơ hại thần kinh ở trẻ là không đáng kể, và lợi ích của vắc xin vượt xa nguy cơ. Handbook cũng ghi các nghiên cứu gần đây không thấy liên quan giữa thimerosal và bệnh tự kỷ.",
   "Ngộ độc nặng chỉ xảy ra khi dùng sai: ví dụ thuốc pha nhầm nồng độ gấp 1.000 lần bình thường, hoặc dùng cồn thimerosal bôi tại chỗ để chữa thoát vị rốn ở trẻ (nhiều trẻ tử vong)."
  ],
  "luu-y": [
   "Người từng bị dị ứng với thimerosal hoặc thuỷ ngân nên báo cho bác sĩ, dược sĩ trước khi tiêm vắc xin hoặc dùng thuốc nhỏ mắt.",
   "Dung dịch thimerosal trong nước tiệt trùng được bằng hấp nhưng nhạy cảm với ánh sáng; nguyên liệu cần cất trong thùng kín, nơi khô mát.",
   "Người đeo kính áp tròng bị đỏ, rát mắt khi dùng dung dịch ngâm kính nên kiểm tra thành phần xem có thimerosal không."
  ],
  "hoi-nhanh": [
   "Thuỷ ngân trong vắc xin có nguy hiểm không? Theo các đánh giá Handbook dẫn lại, lượng thimerosal trong vắc xin rất nhỏ và lợi ích của vắc xin vượt xa nguy cơ."
  ],
  "page": 736,
  "vnPage": 612
 },
 "thymol": {
  "la-gi": [
   "Thymol là chất thơm lấy từ tinh dầu cỏ xạ hương (thyme), hoặc tổng hợp. Nó là tinh thể không màu hoặc bột trắng, mùi thơm thảo mộc đặc trưng, vị cay hắc.",
   "Bạn sẽ thấy thymol trong nước súc miệng, kem đánh răng, và cả thực phẩm, nước hoa, mỹ phẩm."
  ],
  "vai-tro": [
   "Thymol thuộc nhóm phenol nên diệt được vi khuẩn và nấm. Nhưng vì khó tan trong nước, gây kích ứng mô và bị protein làm mất tác dụng, nó không dùng làm chất bảo quản thuốc. Thay vào đó:",
   [
    "khử mùi trong nước súc miệng, thuốc súc họng, kem đánh răng;",
    "tạo cảm giác mát;",
    "chống oxy hoá cho một số chất;",
    "giúp một số hoạt chất thấm qua da tốt hơn trong thuốc bôi."
   ],
   "Hít thymol cùng các tinh dầu khác được dùng để làm dịu triệu chứng cảm, ho. Trong nha khoa, thymol từng được dùng để sát khuẩn lỗ sâu răng trước khi trám."
  ],
  "thuoc-nao": [
   "Nước súc miệng, thuốc súc họng, kem đánh răng, thuốc hít/xông giảm triệu chứng cảm, ho, phấn rắc trị nấm da."
  ],
  "an-toan": [
   "Thymol được dùng trong mỹ phẩm, thực phẩm và thuốc. Tuy vậy, nó có thể gây kích ứng khi hít phải hoặc dính vào da, mắt. Nuốt phải có thể gây đau bụng, nôn; chất béo và rượu làm tăng hấp thu và làm triệu chứng nặng hơn."
  ],
  "luu-y": [
   "Trẻ nhỏ: Handbook ghi một trường hợp trẻ 3 tuần tuổi bị ngưng thở do nhỏ nhầm vào mũi một sản phẩm xông có thymol. Từ đó có khuyến cáo không dùng thuốc xông giảm nghẹt cho trẻ dưới 5 tuổi. Chỉ dùng thuốc xông, thuốc hít cho trẻ khi đã hỏi bác sĩ hoặc dược sĩ."
  ],
  "page": 739
 },
 "titan-dioxyd": {
  "la-gi": [
   "Titan dioxyd là một bột khoáng màu trắng, không mùi, không vị, không hút ẩm. Nó là chất tạo màu trắng phổ biến trong nhựa, kẹo, thực phẩm và mỹ phẩm.",
   "Trên nhãn thực phẩm, titan dioxyd mang mã E171."
  ],
  "vai-tro": [
   "Hạt titan dioxyd tán xạ ánh sáng rất mạnh, nên chỉ một ít là đủ làm thứ khác trắng và đục. Trong thuốc nó được dùng để:",
   [
    "làm lớp bao viên có màu trắng, hoặc làm nền để pha với chất màu khác;",
    "làm vỏ nang gelatin đục, không nhìn thấu bên trong."
   ],
   "Hạt cỡ rất nhỏ thì tán xạ cả tia cực tím, nên titan dioxyd còn là thành phần của kem chống nắng."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, hỗn dịch uống, thuốc nhỏ mắt, thuốc bôi và miếng dán qua da, kem chống nắng, bột nhão nha khoa (theo danh mục FDA)."
  ],
  "an-toan": [
   "Theo Handbook (2009), titan dioxyd được dùng rộng rãi trong thực phẩm và thuốc uống, thuốc bôi, và thường được xem là về cơ bản không kích ứng, không độc. Bụi titan dioxyd có thể kích ứng đường hô hấp khi hít phải lúc sản xuất.",
   "Handbook cũng ghi một nghiên cứu trên chuột: hạt cỡ khoảng 500 nm sau khi uống có thể đi tới các cơ quan trong cơ thể.",
   "Các nhận định trên là theo Handbook xuất bản năm 2009; quy định về titan dioxyd trong thực phẩm, thuốc có thể đã thay đổi sau đó."
  ],
  "luu-y": [
   "Titan dioxyd nên đựng trong thùng kín, tránh ánh sáng, để nơi khô mát. Vì có tác dụng xúc tác, nó có thể phản ứng với một số hoạt chất trong cùng công thức."
  ],
  "page": 741,
  "vnPage": 628
 },
 "tragacan-gom-adragant": {
  "la-gi": [
   "Tragacan (còn gọi là gôm adragant hay nhựa rồng) là nhựa cây khô tự nhiên, chảy ra từ thân và cành các loài cây bụi Astragalus mọc chủ yếu ở Iran, Syria, Thổ Nhĩ Kỳ. Người ta rạch thân cây cho nhựa chảy ra, để khô trong không khí rồi thu hái. Nguyên liệu có dạng mảnh dẹt hoặc sợi màu trắng ngà, hoặc dạng bột.",
   "Trên nhãn thực phẩm, tragacan mang mã E413."
  ],
  "vai-tro": [
   "Tragacan không tan trong nước nhưng trương nở rất nhanh, hút lượng nước gấp khoảng 10 lần khối lượng của nó, tạo thành chất nhầy đặc. Nhờ vậy nó được dùng để:",
   [
    "làm hỗn dịch: giữ các hạt thuốc không tan lơ lửng đều, không lắng nhanh xuống đáy chai, để mỗi lần rót đều có đủ thuốc;",
    "làm đặc và giữ ổn định kem, gel, nhũ tương;",
    "đôi khi làm tá dược độn trong viên nén."
   ]
  ],
  "thuoc-nao": [
   "Hỗn dịch uống, siro, bột uống, viên nén, viên đặt dưới lưỡi hoặc ngậm ở má, kem và gel bôi; ngoài ra có trong thực phẩm và mỹ phẩm."
  ],
  "an-toan": [
   "Tragacan đã được dùng nhiều năm trong thuốc uống và thực phẩm, và thường được xem là về cơ bản không độc; nó cũng được chứng minh không gây ung thư. WHO không đặt giới hạn lượng dùng hằng ngày cho chất này.",
   "Tuy vậy, Handbook ghi có các trường hợp dị ứng sau khi uống sản phẩm có gôm adragant, đôi khi nặng, và viêm da tiếp xúc khi bôi.",
   "Vì là nguyên liệu tự nhiên, gôm có thể nhiễm vi khuẩn, nên gel và dung dịch chứa gôm thường phải có chất bảo quản."
  ],
  "luu-y": [
   "Người từng dị ứng với tragacan nên đọc kỹ thành phần trên nhãn thuốc và thực phẩm.",
   "Dịch phân tán tragacan bền nhất ở pH khoảng 4 đến 8."
  ],
  "page": 744,
  "vnPage": 631
 },
 "trehalose": {
  "la-gi": [
   "Trehalose là một loại đường đôi, gồm hai phân tử glucose nối với nhau. Dạng có trong tự nhiên là dạng ngậm nước.",
   "Nó được dùng trong thực phẩm, mỹ phẩm và thuốc."
  ],
  "vai-tro": [
   "Việc quan trọng nhất của trehalose trong thuốc là bảo vệ các thuốc protein (như kháng thể đơn dòng, nhiều thuốc tiêm sinh học) khi được đông khô. Đông khô là cách rút nước ra khỏi thuốc để bảo quản lâu, nhưng quá trình này dễ làm protein bị biến dạng và mất tác dụng. Trehalose bao quanh protein, giúp nó giữ nguyên hình dạng trong lúc đông lạnh và làm khô.",
   "Ngoài ra trehalose còn được dùng để:",
   [
    "tạo ngọt nhẹ, tăng hương vị;",
    "giữ ẩm, làm đặc, làm tá dược độn cho viên nén;",
    "giúp ổn định liposome và tế bào máu khi bảo quản."
   ],
   "Trehalose không phải đường khử, nên không phản ứng với protein, acid amin để làm thuốc ngả màu nâu (phản ứng Maillard). Đây là một lý do nó hợp để đi cùng thuốc protein."
  ],
  "thuoc-nao": [
   "Thuốc tiêm sinh học dạng bột đông khô (pha trước khi tiêm), viên nén dùng cho xét nghiệm chẩn đoán, một số thuốc bôi, mỹ phẩm và thực phẩm."
  ],
  "an-toan": [
   "Theo Handbook, trehalose thường được xem là tương đối không độc, không kích ứng khi dùng làm tá dược. Trong ruột, trehalose được một enzym tên là trehalase cắt nhanh thành glucose.",
   "Trehalose được ghi nhận ít gây sâu răng hơn nhiều so với đường mía."
  ],
  "luu-y": [
   "Một số ít người thiếu enzym trehalase (do bẩm sinh hoặc mắc phải). Nếu ăn uống lượng lớn trehalose, phần không tiêu hoá được kéo nước vào ruột và gây khó chịu đường ruột. Lượng nhỏ thì những người này vẫn dung nạp được, không có triệu chứng."
  ],
  "page": 746
 },
 "triacetin": {
  "la-gi": [
   "Triacetin là một ester của glycerin với acid acetic. Nó là chất lỏng không màu, sánh, có mùi hơi béo.",
   "Trên nhãn thực phẩm ở châu Âu, triacetin mang mã E1518. Nó còn được dùng trong mỹ phẩm, nước hoa và thực phẩm làm dung môi và chất giữ mùi hương."
  ],
  "vai-tro": [
   "Nhiều viên nén, viên nang, hạt thuốc được bao một lớp màng polyme mỏng (để che vị, bảo vệ thuốc hoặc kiểm soát tốc độ giải phóng). Màng polyme khi khô thường cứng và giòn, dễ nứt. Triacetin được thêm vào làm “chất hoá dẻo”: nó giúp màng mềm dẻo hơn, giống như thêm chút dầu vào bột để vỏ bánh không bị nứt.",
   "Triacetin tan được trong nước nên dùng được cho cả dịch bao gốc nước lẫn gốc dung môi; nồng độ đặc hiệu thường dùng là 10 đến 35% theo khối lượng.",
   "Nó cũng có thể làm dung môi và chất làm ẩm."
  ],
  "thuoc-nao": [
   "Lớp bao của viên nén, viên nang, hạt và cốm thuốc uống; một số gel."
  ],
  "an-toan": [
   "Theo Handbook, triacetin được dùng trong thuốc uống và thường được xem là tương đối không độc, không kích ứng ở lượng dùng làm tá dược."
  ],
  "page": 748,
  "vnPage": 634
 },
 "tributyl-citrat": {
  "la-gi": [
   "Tributyl citrat là một ester tạo từ acid citric (acid trong chanh) và butanol. Nó là chất lỏng sánh như dầu, trong, gần như không màu, không mùi."
  ],
  "vai-tro": [
   "Nó là chất hoá dẻo cho lớp màng bao viên thuốc. Màng polyme bao ngoài viên nếu không có chất hoá dẻo sẽ cứng, giòn và dễ nứt; tributyl citrat giúp màng mềm dẻo hơn.",
   "Lớp màng này có nhiều mục đích: che vị khó chịu, giải phóng thuốc ngay, giải phóng kéo dài, hoặc bao tan trong ruột để thuốc không bị acid dạ dày phá huỷ."
  ],
  "thuoc-nao": [
   "Lớp bao của viên nén, viên nang, vi hạt và cốm thuốc uống."
  ],
  "an-toan": [
   "Theo Handbook, tributyl citrat được dùng trong thuốc uống và thường được xem là về cơ bản không độc, không kích ứng. Nuốt phải lượng lớn (như nguyên liệu) thì có thể có hại, nhưng lượng trong lớp bao viên là rất nhỏ."
  ],
  "page": 749
 },
 "tricaprylin": {
  "la-gi": [
   "Tricaprylin là một loại chất béo (triglycerid) tạo từ glycerin và acid caprylic, một acid béo mạch trung bình. Nó là chất lỏng trong, không màu đến vàng nhạt, không mùi. Đôi khi nó được xếp vào nhóm “MCT” (triglycerid mạch trung bình)."
  ],
  "vai-tro": [
   "Trong thuốc, tricaprylin làm “dầu nền” trung tính:",
   [
    "hoà tan những hoạt chất khó tan trong nước;",
    "làm pha dầu trong nhũ tương và vi nhũ tương;",
    "giúp hoạt chất thấm qua da tốt hơn trong thuốc dán, thuốc bôi;",
    "làm mềm da và làm trơn trong mỹ phẩm."
   ],
   "Nó bền, ít bị oxy hoá và gần như không chứa nước, nên không bị vi khuẩn hay phản ứng thuỷ phân phá huỷ, kể cả ở xứ nóng."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009), FDA ghi nhận nó trong một loại thuốc tiêm ngoài màng cứng; ngoài ra có trong các nghiên cứu thuốc bôi, thuốc dán và mỹ phẩm."
  ],
  "an-toan": [
   "Theo các đánh giá Handbook dẫn lại: bôi lên da không gây kích ứng đáng kể (thử trên thỏ), vào mắt chỉ kích ứng nhẹ. Trên động vật, đường uống gần như không gây độc trừ khi dùng lượng rất lớn.",
   "Một lưu ý: vì giúp các chất khác thấm sâu vào da, tricaprylin cũng có thể làm các chất khác đi cùng nó thấm vào nhiều hơn."
  ],
  "page": 751
 },
 "triethanolamin": {
  "la-gi": [
   "Triethanolamin (thường viết tắt là TEA) là chất lỏng sánh, không màu đến vàng nhạt, hơi có mùi khai giống amoniac. Đây là một chất kiềm.",
   "Ngoài thuốc, TEA được dùng rất nhiều trong công nghiệp: làm chất diện hoạt, sáp, chất đánh bóng, mỹ phẩm và đồ vệ sinh cá nhân."
  ],
  "vai-tro": [
   "Công việc chính của TEA trong thuốc là giúp làm kem dạng dầu trong nước. Khi trộn TEA với một acid béo (như acid stearic), hai chất phản ứng với nhau thành một loại “xà phòng”. Xà phòng này giúp dầu và nước hoà vào nhau thành kem mịn, không tách lớp, giống như xà phòng giúp rửa trôi dầu mỡ khỏi tay.",
   "TEA còn được dùng để điều chỉnh độ kiềm (pH) của thuốc, và để tạo muối giúp một số hoạt chất tan được trong dung dịch tiêm."
  ],
  "thuoc-nao": [
   "Chủ yếu là kem, gel và thuốc bôi ngoài da, kể cả kem giảm đau và kem chống nắng. Theo Handbook (2009), FDA còn ghi nhận nó trong thuốc đặt hậu môn và âm đạo."
  ],
  "an-toan": [
   "TEA thường được xem là không độc, nhưng trong sản phẩm hoàn chỉnh nó có thể gây dị ứng hoặc kích ứng da.",
   "Vì lo ngại TEA có thể tạo ra nitrosamin trong dạ dày, cơ quan quản lý Thuỵ Sĩ đã giới hạn TEA chỉ được dùng trong chế phẩm dùng ngoài (theo Handbook 2009)."
  ],
  "luu-y": [
   "Người có da nhạy cảm, từng bị kích ứng hoặc dị ứng với kem bôi, nên xem thành phần có “triethanolamine” hay “TEA” không.",
   "TEA để ngoài ánh sáng và không khí sẽ dần ngả màu nâu, nên cần đựng trong thùng kín, để nơi khô mát."
  ],
  "page": 754,
  "vnPage": 636
 },
 "triethyl-citrat": {
  "la-gi": [
   "Triethyl citrat là ester của acid citric và ethanol. Nó là chất lỏng sánh, trong, không mùi, gần như không màu, và hút ẩm.",
   "Trên nhãn thực phẩm ở châu Âu, nó mang mã E1505. Trong thực phẩm, nó được dùng để tạo hương, làm dung môi và chất diện hoạt."
  ],
  "vai-tro": [
   "Giống tributyl citrat, triethyl citrat là chất hoá dẻo cho lớp màng bao viên thuốc. Màng polyme khô thường cứng và giòn; thêm chất hoá dẻo giúp màng dẻo dai, không nứt vỡ khi viên va chạm trong lúc sản xuất và vận chuyển.",
   "Lớp màng này dùng để che vị, giải phóng thuốc kéo dài, hoặc bao tan trong ruột. Triethyl citrat cũng có thể làm dung môi. Nó tan được trong nước (khoảng 1 phần trong 15 phần nước) và trong ethanol, aceton."
  ],
  "thuoc-nao": [
   "Lớp bao của viên nén, viên nang, hạt và cốm thuốc uống."
  ],
  "an-toan": [
   "Theo Handbook, triethyl citrat được dùng trong thuốc uống và làm phụ gia thực phẩm, và thường được xem là không độc, không kích ứng. Nuốt phải lượng lớn thì có thể có hại."
  ],
  "page": 756,
  "vnPage": 639
 },
 "triolein": {
  "la-gi": [
   "Triolein là một chất béo (triglycerid) tạo từ glycerin và acid oleic (một acid béo). Nó là chất lỏng sánh như dầu, trong, không màu đến hơi vàng, không mùi, không vị."
  ],
  "vai-tro": [
   "Triolein được dùng làm dung môi và chất hoà tan trong một số thuốc tiêm đặc biệt, nhất là thuốc tiêm giải phóng kéo dài dạng liposome nhiều ngăn. Các túi mỡ li ti này giữ thuốc lại và nhả ra từ từ, nhờ vậy một mũi tiêm có tác dụng lâu hơn.",
   "Nó còn được dùng phối hợp trong lớp bao tan ở ruột, và trong mỹ phẩm làm chất dưỡng da, điều chỉnh độ sánh."
  ],
  "thuoc-nao": [
   "Theo Handbook (2009): thuốc tiêm giải phóng kéo dài của cytarabin và morphin dạng liposome (tiêm ngoài màng cứng hoặc vào dịch tuỷ sống); ngoài ra là sản phẩm chăm sóc cá nhân."
  ],
  "an-toan": [
   "Theo đánh giá của hội đồng an toàn mỹ phẩm (CIR) mà Handbook dẫn: bôi lên da không gây kích ứng đáng kể, không gây dị ứng; vào mắt chỉ kích ứng nhẹ. Khi uống, triolein được tiêu hoá giống chất béo trong thức ăn, nên không đáng lo ngại.",
   "Handbook cũng ghi rằng tiếp xúc lâu dài (với nguyên liệu) có thể gây buồn nôn, nôn."
  ],
  "page": 757
 },
 "vanilin": {
  "la-gi": [
   "Vanilin là chất tạo nên mùi thơm đặc trưng của vani. Nó có sẵn trong quả vani và nhiều loại tinh dầu. Ngày nay phần lớn vanilin được sản xuất công nghiệp (từ lignin, phụ phẩm của ngành giấy, hoặc tổng hợp hoá học). Một phần vanilin tổng hợp tương đương khoảng 400 phần quả vani.",
   "Nguyên liệu là tinh thể hình kim hoặc bột màu trắng đến kem, vị ngọt."
  ],
  "vai-tro": [
   "Nhiều hoạt chất có vị đắng hoặc mùi khó chịu. Vanilin được thêm vào để che mùi vị đó, giúp người bệnh, nhất là trẻ em, dễ uống thuốc hơn. Lượng dùng rất nhỏ, chỉ khoảng 0,01–0,02% trong thuốc viên và dung dịch. Ví dụ Handbook nêu: viên caffein, và lớp bao viên vitamin để át mùi vitamin.",
   "Nó cũng đang được nghiên cứu như chất giúp một số thuốc tiêm bền hơn dưới ánh sáng."
  ],
  "thuoc-nao": [
   "Siro, dung dịch và hỗn dịch uống, bột pha uống, viên nén và lớp bao viên; ngoài ra có trong thực phẩm, đồ uống, kẹo và nước hoa."
  ],
  "an-toan": [
   "Handbook ghi rằng có rất ít báo cáo về tác dụng phụ của vanilin. Các phản ứng đã ghi nhận gồm viêm da tiếp xúc và co thắt phế quản do dị ứng. Người ta cũng nghĩ tới khả năng dị ứng chéo với các chất có cấu trúc tương tự như acid benzoic.",
   "WHO đặt mức chấp nhận hằng ngày cho vanilin là tới 10 mg cho mỗi kg cân nặng."
  ],
  "luu-y": [
   "Vanilin để lâu trong không khí ẩm hoặc ngoài ánh sáng sẽ dần biến chất, nên nguyên liệu cần đậy kín, tránh sáng.",
   "Người từng bị dị ứng với vanilin, hoặc với acid benzoic, nên để ý thành phần thuốc."
  ],
  "page": 760,
  "vnPage": 646
 },
 "dau-thuc-vat-hydrogen-hoa-loai-i": {
  "la-gi": [
   "Đây là dầu thực vật tinh chế (như dầu hạt bông, dầu cọ, dầu đậu nành) được cho phản ứng với hydro để chuyển từ dạng lỏng sang dạng rắn. Kết quả là một hỗn hợp chất béo dạng bột mịn, vảy hoặc hạt nhỏ, không tan trong nước.",
   "Dầu thực vật hydrogen hóa cũng được dùng trong thực phẩm."
  ],
  "vai-tro": [
   "Trong thuốc, nó làm mấy việc:",
   [
    "tá dược trơn cho viên nén và viên nang: giúp viên không dính vào chày, khuôn dập và dễ đẩy ra khỏi khuôn; thường dùng chung với talc hoặc silica (thường khoảng 1–6% khối lượng công thức, phối hợp với talc);",
    "tá dược dính phụ, giúp bột kết lại thành viên;",
    "làm khung giữ thuốc trong viên giải phóng kéo dài: vì không tan trong nước, khối chất béo này nhả hoạt chất ra từ từ;",
    "làm đặc chế phẩm dạng dầu và bán rắn, giúp các hạt không lắng trong viên đặt, và làm chất độn lỏng/bán rắn trong nang cứng."
   ]
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, viên giải phóng kéo dài; theo Handbook (2009) còn có trong viên đặt hậu môn, âm đạo và thuốc bôi, mỹ phẩm (thay cho sáp cứng)."
  ],
  "an-toan": [
   "Theo Handbook, loại dầu thực vật hydrogen hóa dùng làm tá dược có mặt trong thực phẩm và thuốc uống, và thường được xem là không độc, không kích ứng.",
   "Sản phẩm của các hãng có thể khác nhau tuỳ loại dầu gốc được dùng."
  ],
  "page": 762,
  "vnPage": 225
 },
 "vitamin-e-tpgs-tocofersolan": {
  "la-gi": [
   "Đây là một dẫn chất tổng hợp của vitamin E: vitamin E (tocopherol) được gắn thêm một chuỗi polyethylen glycol. Nhờ chuỗi này, chất vốn chỉ tan trong dầu trở thành chất tan được trong nước. Nó là chất rắn như sáp, màu trắng đến nâu nhạt, gần như không vị.",
   "Tên viết tắt hay gặp là “vitamin E TPGS”."
  ],
  "vai-tro": [
   "Phân tử TPGS có một đầu ưa dầu và một đầu ưa nước, nên nó hoạt động như chất diện hoạt (giống xà phòng). Nhờ vậy nó được dùng để:",
   [
    "hoà tan những hoạt chất rất khó tan trong nước, giúp cơ thể hấp thu tốt hơn;",
    "làm nhũ tương, vi nhũ tương, và làm “dung môi” cho thuốc dạng lipid;",
    "chống oxy hoá, làm tá dược dính cho viên nén."
   ],
   "Nó cũng có thể là một nguồn vitamin E."
  ],
  "thuoc-nao": [
   "Viên nang, viên nén, dung dịch uống, thuốc nhỏ mắt, thuốc bôi, và có trong nghiên cứu thuốc tiêm."
  ],
  "an-toan": [
   "Handbook ghi rằng TPGS từng có trong thuốc Agenerase (amprenavir) với lượng khoảng 2,2 g mỗi ngày (8 viên nang). Một đánh giá an toàn khác trên chuột không thấy tác dụng có hại ở liều 1.000 mg/kg mỗi ngày."
  ],
  "page": 764
 },
 "nuoc": {
  "la-gi": [
   "Nước là thành phần quen thuộc nhất trên nhãn thuốc. Nhưng “nước” trong thuốc không phải nước máy. Nước máy được lọc thêm bằng cách chưng cất, trao đổi ion hoặc thẩm thấu ngược để thành “nước tinh khiết”.",
   "Ngành dược chia nước thành nhiều loại, mỗi loại cho một mục đích:",
   [
    "nước uống được (nước máy): chỉ dùng cho một số khâu như tráng rửa ban đầu, không đủ sạch để pha thuốc;",
    "nước tinh khiết: dùng pha thuốc uống, thuốc bôi, nhưng không dùng cho thuốc tiêm;",
    "nước để tiêm: sạch hơn nữa, không có chất gây sốt (pyrogen), dùng làm thuốc tiêm;",
    "nước vô khuẩn để tiêm, để dẫn lưu (rửa), để xông (khí dung); và nước để tiêm có chất cản trùng (có thêm chất kháng khuẩn) dùng cho thuốc tiêm nhiều liều."
   ]
  ],
  "vai-tro": [
   "Nước là dung môi: nó hoà tan hoạt chất và các tá dược khác khi bào chế thuốc, nguyên liệu hoạt chất và thuốc thử phân tích.",
   "Tại sao phải dùng nước tinh khiết thay vì nước máy? Vì nước máy chứa muối khoáng (calci, sắt, magnesi...) và các tạp chất khác. Những chất này có thể làm siro ho bị đục, làm thuốc kháng sinh dạng lỏng kém bền, hoặc làm gel bị đặc, loãng thất thường.",
   "Hai chi tiết nhỏ nhưng hữu ích: nước tinh khiết phải đựng trong bình kín, và nếu chứa với thể tích lớn thì cần có cách hạn chế vi khuẩn phát triển; còn “nước cứng” là nước chứa lượng muối khoáng tương đương khoảng 120–180 mg/L calci carbonat, “nước mềm” là loại không quá 60 mg/L."
  ],
  "thuoc-nao": [
   "Rất nhiều chế phẩm, từ thuốc uống, thuốc tiêm, thuốc nhỏ mắt đến thuốc hít và dịch rửa (tuỳ loại nước); Handbook ghi nước dùng với nồng độ đến 100%. Nước còn dùng trong sản xuất hoạt chất và chất trung gian."
  ],
  "an-toan": [
   "Theo Handbook, nước an toàn trong thuốc với điều kiện đạt tiêu chuẩn về chất lượng và vi sinh. Nước để tiêm phải không có chất gây sốt.",
   "Handbook cũng nhắc: uống quá nhiều nước một lúc có thể gây ngộ độc nước, làm rối loạn cân bằng điện giải; và nước cất tinh khiết tiêm thẳng vào cơ thể thì kém an toàn hơn dung dịch muối sinh lý."
  ],
  "page": 766,
  "vnPage": 489
 },
 "sap-nhu-hoa-anionic": {
  "la-gi": [
   "Đây là một hỗn hợp được pha sẵn, gồm phần lớn là alcol cetostearylic (một loại alcol béo dạng sáp) và một lượng nhỏ chất diện hoạt mang điện âm, thường là natri lauryl sulfat. Nó là sáp rắn hoặc vảy màu trắng ngà đến vàng nhạt, hơi có mùi.",
   "Ở Anh nó có tên “Emulsifying Wax BP”; ở châu Âu là “alcol cetostearylic nhũ hóa”. Lưu ý: tên gọi các loại sáp nhũ hóa khác nhau giữa châu Âu, Anh và Mỹ nên khá dễ nhầm."
  ],
  "vai-tro": [
   "Dầu và nước tự nhiên không trộn được với nhau. Sáp nhũ hóa được thêm vào nền dầu mỡ hoặc paraffin để giúp dầu phân tán đều vào nước, tạo thành kem kiểu “dầu trong nước”: mịn và không nhờn rít.",
   "Lượng sáp quyết định độ đặc: dùng ít thì được dạng lỏng đổ được (lotion), dùng nhiều hơn thì được kem đặc.",
   "Một điều cần nhớ: chất diện hoạt trong sáp này mang điện âm nên không hợp với các hợp chất mang điện dương (như muối amoni bậc 4, acriflavin, ephedrin HCl, nhiều thuốc kháng histamin) và muối của kim loại hoá trị cao (nhôm, kẽm, thiếc, chì); với những hoạt chất đó nên chọn sáp nhũ hoá nonionic.",
   "Sáp bền về mặt hoá học, nên đựng trong thùng kín, để nơi khô và mát."
  ],
  "thuoc-nao": [
   "Kem bôi da, kem dưỡng ẩm (như aqueous cream BP), thuốc mỡ nhũ hóa, và mỹ phẩm."
  ],
  "an-toan": [
   "Theo Handbook, nó thường được xem là không độc, không kích ứng. Tuy vậy, natri lauryl sulfat (một thành phần trong sáp) gây kích ứng da ở nồng độ cao.",
   "Kem chứa sáp này cần có chất bảo quản phù hợp."
  ],
  "luu-y": [
   "Người sắp chiếu tia cực tím để điều trị (quang trị liệu, ví dụ bệnh vảy nến): Handbook ghi thuốc mỡ nhũ hóa BP có chứa sáp này có tác dụng chắn nắng đáng kể, nên không nên bôi trước buổi chiếu đèn."
  ],
  "page": 770,
  "vnPage": 575
 },
 "sap-carnauba": {
  "la-gi": [
   "Sáp carnauba (còn gọi là sáp Brazil) lấy từ lá và búp lá của cây cọ carnauba ở Brazil. Lá được phơi khô, xé nhỏ rồi tách sáp bằng nước nóng. Sáp có dạng bột, vảy hoặc cục, màu nâu nhạt đến vàng nhạt, cứng và giòn, gần như không vị, không bị ôi.",
   "Trên nhãn thực phẩm, sáp carnauba mang mã E903. Nó cũng có trong son dưỡng môi, son môi và mascara."
  ],
  "vai-tro": [
   "Đây là loại sáp cứng nhất và có điểm chảy cao nhất trong các sáp hay dùng làm thuốc. Công việc chính của nó là đánh bóng viên bao đường: một lớp sáp carnauba rất mỏng giúp viên bóng đẹp mà không cần chà xát.",
   "Ngoài ra nó còn được dùng làm khung giữ thuốc trong viên giải phóng kéo dài, để hoạt chất được nhả ra từ từ. Với mục đích này, người ta dùng sáp carnauba với tỉ lệ khoảng 10-50%, đơn độc hoặc phối hợp với các chất khác."
  ],
  "thuoc-nao": [
   "Viên bao đường, viên giải phóng kéo dài; ngoài ra là thực phẩm và mỹ phẩm."
  ],
  "an-toan": [
   "Theo Handbook, sáp carnauba được dùng rộng rãi trong thuốc uống, mỹ phẩm và thực phẩm, và thường được xem là về cơ bản không độc, không kích ứng. WHO đặt mức chấp nhận hằng ngày đến 7 mg/kg cân nặng.",
   "Đã có báo cáo viêm da tiếp xúc dị ứng do sáp carnauba trong mascara."
  ],
  "page": 772,
  "vnPage": 570
 },
 "sap-cetyl-ester": {
  "la-gi": [
   "Đây là một loại sáp tổng hợp, làm bằng cách cho các alcol béo và acid béo no kết hợp với nhau. Nó ở dạng vảy màu trắng đến trắng ngà, hơi trong, có ánh ngọc trai, mùi thơm nhẹ.",
   "Sáp cetyl ester được tạo ra để thay thế “sáp cá nhà táng” (spermaceti), một loại sáp tự nhiên lấy từ đầu cá nhà táng, trước đây dùng trong kem và thuốc mỡ."
  ],
  "vai-tro": [
   "Trong kem và thuốc mỡ, sáp cetyl ester làm hai việc:",
   [
    "làm cứng: giúp kem, thuốc mỡ có độ đặc vừa phải, không chảy nhão;",
    "làm mềm da: để lại lớp mỏng giúp da bớt khô."
   ],
   "Tính chất (nhất là điểm chảy) khác nhau khá nhiều giữa các hãng, tuỳ hỗn hợp acid béo và alcol béo được dùng.",
   "Sáp cetyl ester nên đựng trong thùng kín, để nơi khô, mát và tránh nhiệt độ trên 40°C; nó không hợp với acid hoặc kiềm mạnh."
  ],
  "thuoc-nao": [
   "Kem và thuốc mỡ bôi ngoài da, kem lạnh (cold cream)."
  ],
  "an-toan": [
   "Theo Handbook, sáp cetyl ester là chất vô hại, thường được xem là về cơ bản không độc, không kích ứng."
  ],
  "page": 774,
  "vnPage": 573
 },
 "sap-vi-tinh-the": {
  "la-gi": [
   "Sáp vi tinh thể là hỗn hợp các hydrocarbon lấy từ phần cặn nặng khi chưng cất dầu mỏ. Nó ở dạng cục hoặc vảy, không mùi, không vị, gồm những tinh thể rất nhỏ (vì thế có tên “vi tinh thể”). Loại dùng làm thuốc thường màu trắng hoặc vàng.",
   "Trên nhãn thực phẩm, nó mang mã E907; nó còn được dùng trong kẹo và mỹ phẩm."
  ],
  "vai-tro": [
   "Công việc chính của nó là làm cứng kem và thuốc mỡ. So với sáp paraffin, sáp vi tinh thể có điểm chảy cao hơn và đặc hơn khi chảy lỏng, nên làm kem, thuốc mỡ đặc hơn.",
   "Nó còn giúp hỗn hợp dầu và sáp không bị “rỉ dầu” ra ngoài, và giữ cấu trúc của các sáp khác không thay đổi theo thời gian. Nhờ vậy thuốc mỡ giữ được độ đặc ổn định hơn.",
   "Sáp vi tinh thể bền với acid, kiềm, ánh sáng và không khí; nên đựng trong thùng kín, để nơi khô, mát.",
   "Ngoài ra nó được dùng làm lớp bao viên và làm chậm giải phóng thuốc trong một số viên uống."
  ],
  "thuoc-nao": [
   "Chủ yếu là kem và thuốc mỡ bôi ngoài da; một số viên nang, viên giải phóng kéo dài và thuốc đặt âm đạo."
  ],
  "an-toan": [
   "Theo Handbook, sáp vi tinh thể thường được xem là không độc, không kích ứng."
  ],
  "page": 775,
  "vnPage": 585
 },
 "sap-nhu-hoa-nonionic": {
  "la-gi": [
   "Đây là hỗn hợp pha sẵn gồm alcol cetostearylic (một alcol béo dạng sáp) và một chất diện hoạt không mang điện (không ion). Theo dược điển Anh, chất diện hoạt đó là cetomacrogol 1000; theo dược điển Mỹ là một dẫn chất polysorbat. Vì vậy hai loại không hoàn toàn giống nhau. Nó là sáp rắn hoặc vảy màu trắng ngà."
  ],
  "vai-tro": [
   "Giống sáp nhũ hóa anionic, nó giúp dầu và nước trộn được với nhau thành kem kiểu “dầu trong nước”. Điểm khác là chất diện hoạt không mang điện, nên kem ít bị ảnh hưởng bởi muối và giữ ổn định ở khoảng pH rộng. Vì thế Handbook khuyên dùng nó với các hoạt chất là muối kim loại đa hoá trị hoặc hợp chất chứa nitơ (ví dụ kem chlorhexidin).",
   "Lượng sáp quyết định độ đặc: ít thì thành dạng lỏng đổ được, nhiều thì thành kem đặc.",
   "Nồng độ thường dùng cho kem khoảng 15% (kem chlorhexidin có thể dùng đến 25%); khoảng 5% thì được dạng lỏng đổ được.",
   "Ngược lại, sáp này không hợp với tannin, phenol và các hợp chất phenol, resorcinol, benzocain; những chất này có thể làm giảm tác dụng kháng khuẩn của các hợp chất amoni bậc 4."
  ],
  "thuoc-nao": [
   "Kem bôi da (ví dụ kem chlorhexidin), kem bảo vệ da, thuốc mỡ, lotion, bọt xịt; theo Handbook (2009) còn có trong nhũ tương đặt hậu môn."
  ],
  "an-toan": [
   "Theo Handbook, sáp nhũ hóa nonionic được dùng trong mỹ phẩm và thuốc bôi, và thường được xem là không độc, không kích ứng.",
   "Kem dùng sáp này dễ bị vi khuẩn làm hỏng, nên cần có chất bảo quản phù hợp."
  ],
  "page": 777,
  "vnPage": 578
 },
 "sap-ong-trang": {
  "la-gi": [
   "Sáp ong trắng chính là sáp ong tự nhiên (sáp ong vàng, lấy từ tổ ong mật) đã được tẩy trắng bằng hoá chất. Nó ở dạng tấm hoặc hạt nhỏ màu trắng hay hơi vàng, hơi trong, không vị, mùi giống sáp ong vàng nhưng nhẹ hơn.",
   "Trên nhãn thực phẩm, sáp ong mang mã E901."
  ],
  "vai-tro": [
   "Sáp ong trắng được dùng giống sáp ong vàng:",
   [
    "làm cứng: tăng độ đặc cho kem và thuốc mỡ để chúng không chảy nhão;",
    "giữ ổn định nhũ tương kiểu “nước trong dầu” (những giọt nước nhỏ phân tán trong nền dầu);",
    "đánh bóng viên bao đường;",
    "điều chỉnh điểm chảy của viên đặt để viên cứng vừa đủ;",
    "làm lớp bao hoặc vi cầu sáp trong viên giải phóng kéo dài, giúp hoạt chất được nhả ra chậm hơn."
   ]
  ],
  "thuoc-nao": [
   "Kem, thuốc mỡ, viên bao đường, viên nang, viên giải phóng kéo dài, viên đặt trực tràng và viên đặt âm đạo."
  ],
  "an-toan": [
   "Theo Handbook, sáp ong trắng được dùng cả trong thuốc bôi và thuốc uống, và thường được xem là về cơ bản không độc, không kích ứng. Tuy vậy, hiếm khi có phản ứng dị ứng với sáp ong; các phản ứng này được cho là do tạp chất lẫn trong sáp."
  ],
  "luu-y": [
   "Người từng dị ứng với sáp ong hoặc các sản phẩm từ ong nên đọc kỹ thành phần thuốc bôi.",
   "Về bảo quản: sáp ong trắng bền khi đựng trong thùng kín, tránh ánh sáng; nó không hợp với chất oxy hoá."
  ],
  "page": 779,
  "vnPage": 580
 },
 "sap-ong-vang": {
  "la-gi": [
   "Sáp ong vàng là sáp ong tự nhiên: người ta đun chảy vách tổ ong mật với nước nóng rồi lọc bỏ tạp chất. Sáp có dạng miếng hoặc tấm màu vàng đến nâu nhạt, mùi đặc trưng nhẹ, mềm dẻo khi được làm ấm.",
   "Trên nhãn thực phẩm, sáp ong mang mã E901. Nó còn được dùng trong thực phẩm, kẹo và mỹ phẩm."
  ],
  "vai-tro": [
   "Công việc chính của sáp ong vàng là làm cứng thuốc mỡ và kem bôi ngoài da. Nền thuốc mỡ chỉ toàn dầu thì sẽ lỏng; thêm sáp giúp nó đặc lại, bám trên da tốt hơn.",
   "Trong thuốc dùng tại chỗ, nồng độ thường dùng khoảng 5-20% để làm cứng kem và thuốc mỡ.",
   "Sáp ong còn giúp đưa nước vào nền dầu để làm nhũ tương kiểu “nước trong dầu”. Trong một số thuốc uống, nó được dùng để đánh bóng viên bao đường và làm chậm giải phóng thuốc."
  ],
  "thuoc-nao": [
   "Thuốc mỡ, kem bôi, viên bao đường, viên giải phóng kéo dài; có nghiên cứu dùng trong viên đặt (làm tăng điểm chảy, giảm tốc độ giải phóng thuốc)."
  ],
  "an-toan": [
   "Theo Handbook, sáp ong được dùng trong thuốc bôi và thuốc uống, và thường được xem là về cơ bản không độc, không kích ứng. Hiếm khi có phản ứng dị ứng, được cho là do tạp chất trong sáp."
  ],
  "luu-y": [
   "Người từng dị ứng với sáp ong hoặc sản phẩm từ ong nên để ý thành phần thuốc bôi.",
   "Về bảo quản: sáp ong vàng bền khi đựng trong thùng kín, tránh ánh sáng; nó không hợp với chất oxy hoá."
  ],
  "page": 780,
  "vnPage": 583
 },
 "nhua-xantan-gom-xanthan": {
  "la-gi": [
   "Nhựa xantan (còn gọi là gôm xanthan) là một chất đường phân tử lớn (polysaccharid), dạng bột mịn màu trắng đến kem, không mùi, dễ chảy. Nó gồm các đơn vị đường glucose, mannose và acid glucuronic nối thành chuỗi dài.",
   "Trên nhãn thực phẩm, nhựa xantan mang mã E415. Nó dùng rộng rãi trong thực phẩm, mỹ phẩm và thuốc."
  ],
  "vai-tro": [
   "Chỉ một lượng nhỏ nhựa xantan đã làm nước đặc lại. Trong thuốc, nó dùng để:",
   [
    "tạo dịch treo (hỗn dịch): giữ các hạt thuốc không tan lơ lửng đều trong chai, không lắng cặn nhanh, để mỗi lần rót đều đủ liều;",
    "làm đặc và giữ ổn định thuốc bôi, nhũ tương;",
    "làm khung giữ thuốc trong viên giải phóng kéo dài: gôm hút nước, trương nở thành lớp gel quanh viên và nhả thuốc ra từ từ;",
    "trong thuốc nhỏ mắt, giúp thuốc lưu lại trên mắt lâu hơn."
   ],
   "Một điểm hay của nhựa xantan: dung dịch đặc khi để yên nhưng loãng ra khi lắc hoặc đổ, rồi đặc lại ngay khi dừng. Giống như tương cà: lắc chai thì dễ chảy, để yên thì sánh. Nhờ vậy hỗn dịch vừa giữ hạt thuốc lơ lửng, vừa dễ rót.",
   "Nhựa xantan khá bền: dung dịch trong nước ổn định trong khoảng pH 3–12 và nhiệt độ 10–60 °C. Nguyên liệu nên bảo quản trong thùng kín, nơi khô và mát."
  ],
  "thuoc-nao": [
   "Hỗn dịch uống, bột pha hỗn dịch, dung dịch uống, viên nén (kể cả giải phóng kéo dài), thuốc bôi, thuốc nhỏ mắt; theo Handbook (2009) còn có trong chế phẩm dùng đường trực tràng."
  ],
  "an-toan": [
   "Theo Handbook, nhựa xantan được dùng rộng rãi trong thuốc uống, thuốc bôi, mỹ phẩm và thực phẩm, và thường được xem là không độc, không kích ứng ở lượng dùng làm tá dược. WHO đặt mức chấp nhận hằng ngày đến 10 mg/kg cân nặng.",
   "Thử nghiệm trên động vật không thấy kích ứng da, mắt hay gây dị ứng da, và không thấy tác dụng có hại khi cho ăn lâu dài."
  ],
  "page": 782,
  "vnPage": 486
 },
 "xylitol": {
  "la-gi": [
   "Xylitol là một loại “đường rượu” (polyol), có sẵn trong nhiều loại trái cây và quả mọng. Trong công nghiệp, nó được làm từ chất xơ thực vật như gỗ, lõi ngô, bã mía. Nguyên liệu là hạt tinh thể màu trắng, không mùi, vị ngọt và mát lạnh khi tan trong miệng.",
   "Trên nhãn thực phẩm, xylitol mang mã E967. Bạn hay gặp nó trên vỏ kẹo cao su, kẹo ngậm “không đường” và kem đánh răng."
  ],
  "vai-tro": [
   "Xylitol ngọt gần bằng đường mía nhưng không gây sâu răng. Lý do: vi khuẩn trong miệng không lên men xylitol thành acid được (acid chính là thứ ăn mòn men răng), và xylitol còn ức chế vi khuẩn gây sâu răng Streptococcus mutans.",
   "Trong thuốc, xylitol được dùng để:",
   [
    "tạo ngọt cho siro, viên nén, viên nhai và lớp bao viên, kể cả thuốc “không đường”;",
    "che vị đắng của hoạt chất: khi tan, xylitol hút nhiệt nên tạo cảm giác mát rõ rệt, kết hợp với vị ngọt giúp át vị khó chịu;",
    "làm tá dược độn cho viên nhai, cho vị ngọt mát và không bị cảm giác bở như phấn;",
    "giữ ẩm và làm mềm da trong mỹ phẩm."
   ],
   "Trong siro, xylitol còn giúp hạn chế đường kết tinh quanh nắp chai, khiến nắp bị dính chặt khó mở.",
   "Dung dịch xylitol trong nước thường không bị lên men hay nhiễm khuẩn vì phần lớn vi khuẩn không dùng được xylitol làm thức ăn. Nguyên liệu nên bảo quản trong thùng kín, nơi khô và mát."
  ],
  "thuoc-nao": [
   "Siro, viên nhai, viên ngậm, viên bao, kẹo cao su, nước súc miệng, kem đánh răng."
  ],
  "an-toan": [
   "Theo Handbook, xylitol thường được xem là về cơ bản không độc, không gây dị ứng, không kích ứng. WHO không đặt giới hạn lượng dùng hằng ngày vì lượng có trong thực phẩm không gây hại.",
   "Xylitol làm đường huyết và insulin tăng ít hơn nhiều so với glucose hay đường mía, nên phù hợp với chế độ ăn của người đái tháo đường."
  ],
  "luu-y": [
   "Giống các polyol khác, dùng lượng lớn xylitol có thể gây nhuận tràng (đi ngoài lỏng). Chỉ khoảng 25–50% xylitol được hấp thu; phần còn lại xuống ruột già và bị vi khuẩn đường ruột lên men. Theo Handbook, phần lớn người dung nạp tốt liều đơn 20–30 g; ngưỡng gây tiêu chảy tuỳ mỗi người và quen dần khi dùng thường xuyên."
  ],
  "hoi-nhanh": [
   "Người tiểu đường dùng thuốc có xylitol được không? Handbook ghi xylitol phù hợp với chế độ ăn kiểm soát đường. Nếu bạn còn băn khoăn, hãy hỏi dược sĩ."
  ],
  "page": 786,
  "vnPage": 653
 },
 "zein": {
  "la-gi": [
   "Zein là một protein lấy từ ngô (bắp), chiết từ bột gluten ngô. Nó là bột hoặc vảy mịn màu vàng rơm đến vàng nhạt, có mùi đặc trưng, vị nhạt. Zein không tan trong nước nhưng tan trong hỗn hợp cồn với nước.",
   "Zein cũng được dùng làm lớp phủ trong thực phẩm."
  ],
  "vai-tro": [
   "Trong thuốc, zein được dùng để:",
   [
    "bao viên: tạo lớp màng bảo vệ, chủ yếu là bao tan trong ruột hoặc làm chậm giải phóng thuốc. Nó thường được dùng thay cho shellac (cánh kiến);",
    "làm tá dược dính khi xát hạt ướt, giúp bột kết lại thành hạt rồi dập thành viên chắc."
   ],
   "Lượng dùng thường gặp khoảng 15% khi bao viên và khoảng 30% khi làm tá dược dính trong xát hạt ướt. Nguyên liệu cần bảo quản trong thùng kín, nơi khô và mát."
  ],
  "thuoc-nao": [
   "Viên nén bao, viên giải phóng kéo dài; theo Handbook (2009), FDA ghi nhận zein trong viên nén uống."
  ],
  "an-toan": [
   "Theo Handbook, zein được dùng trong thuốc uống và thực phẩm, và thường được xem là về cơ bản không độc, không kích ứng ở lượng dùng làm tá dược. Nuốt lượng lớn (như nguyên liệu) thì có thể có hại."
  ],
  "hoi-nhanh": [
   "Zein lấy từ ngô, người không dung nạp gluten có dùng được không? Handbook ghi người nhạy cảm với gluten có thể dùng zein một cách an toàn."
  ],
  "page": 790,
  "vnPage": 656
 },
 "kem-acetat": {
  "la-gi": [
   "Kẽm acetat là muối của kẽm với acid acetic (acid trong giấm). Nó là tinh thể dạng tấm trắng, bóng, hơi có mùi giấm, vị chát. Nó được làm từ kẽm oxyd và acid acetic."
  ],
  "vai-tro": [
   "Khi làm tá dược, kẽm acetat giúp giữ ổn định nhũ tương và thuốc, tạo gel, làm đục, và làm mềm da.",
   "Ngoài vai trò tá dược, kẽm acetat còn là hoạt chất: nó được dùng dạng viên nang uống để điều trị bệnh Wilson, và đã được chứng minh có tác dụng diệt tinh trùng trong thuốc tránh thai đặt âm đạo."
  ],
  "thuoc-nao": [
   "Gel, lotion, dung dịch bôi ngoài da và một số thuốc tiêm dưới da."
  ],
  "an-toan": [
   "Theo Handbook, khi làm tá dược trong thuốc bôi và thuốc tiêm dưới da, kẽm acetat thường được xem là tương đối không độc, không kích ứng. Tuy vậy, nó độc nếu tiêm thẳng vào tĩnh mạch hoặc ổ bụng, và độc vừa phải nếu uống lượng lớn (như nguyên liệu)."
  ],
  "page": 791
 },
 "kem-stearat": {
  "la-gi": [
   "Kẽm stearat là muối của kẽm với acid stearic. Nó là bột trắng, rất mịn, nhẹ và xốp, không thấm nước, hơi có mùi. Nó là “họ hàng” của magnesi stearat, một tá dược trơn rất phổ biến."
  ],
  "vai-tro": [
   "Công việc chính của kẽm stearat là làm tá dược trơn khi sản xuất viên nén và viên nang. Bột thuốc khi bị nén dễ dính vào chày, khuôn của máy dập; một lượng nhỏ kẽm stearat phủ lên hạt bột giúp viên trơn, không dính và dễ đẩy ra khỏi khuôn.",
   "Lượng dùng làm tá dược trơn là tới 1,5% khối lượng viên. Kẽm stearat bị acid loãng phân hủy, và nguyên liệu cần bảo quản trong thùng kín, nơi khô và mát.",
   "Nó còn được dùng làm đặc và làm đục kem, làm thuốc mỡ chống thấm nước, và làm phấn rắc."
  ],
  "thuoc-nao": [
   "Viên nén, viên nang, kem bôi, thuốc mỡ chống thấm nước."
  ],
  "an-toan": [
   "Theo Handbook, kẽm stearat được dùng trong thuốc uống và thuốc bôi, và thường được xem là không độc, không kích ứng.",
   "Tuy vậy, hít phải bột kẽm stearat từng gây viêm phổi dẫn đến tử vong, nhất là ở trẻ nhỏ. Vì vậy chất này đã bị loại khỏi phấn rôm trẻ em."
  ],
  "luu-y": [
   "Phụ huynh: nguy cơ nằm ở việc hít phải bột, không phải ở viên thuốc. Tránh để trẻ nhỏ hít phải bụi phấn rắc."
  ],
  "page": 793,
  "vnPage": 366
 }
};
