# Ciprofloxacin: bảng kiểm chứng

Nguồn (đã đọc ngày 2026-12-21):
- MP = MedlinePlus, https://medlineplus.gov/druginfo/meds/a688016.html (revised 08/15/2026)
- NHS = https://www.nhs.uk/medicines/ciprofloxacin/
- FDA = DailyMed, nhãn ciprofloxacin tablets (setid 6fd3da0b-7428-ac8f-e053-2a91aa0aed9f), mục Boxed Warning
- DT = Dược thư Quốc gia Việt Nam 2018, chuyên luận Ciprofloxacin, tr. 394-399 (Chỉ định, chống chỉ định, thận trọng: tr. 395-396; thai kỳ, ADR, cách dùng: tr. 396-397; tương tác, bảo quản, quá liều: tr. 398-399)
- FDA-disposal = https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines
- DAV = cơ sở dữ liệu số đăng ký thuốc, https://dichvucong.dav.gov.vn (tra bằng sdk.py)

| Claim | Quote | Source |
|---|---|---|
| FDA gắn cảnh báo đóng khung cho cả nhóm fluoroquinolon; phản ứng gây tàn tật, có thể không hồi phục, xảy ra cùng lúc | "disabling and potentially irreversible serious adverse reactions that have occurred together" | FDA |
| Viêm gân, đứt gân; gân vai, tay, gót chân | "tendons in your shoulder, your hand, the back of your ankle" | MP |
| Xảy ra khi dùng hoặc đến vài tháng sau | "during your treatment or for up to several months afterward" | MP |
| Mọi tuổi, cao nhất >60 | "risk is highest in people over 60 years of age" | MP |
| Thêm nguy cơ: ghép tạng, steroid, trên 60 tuổi | "higher in older patients usually over 60 years of age, in patients taking corticosteroid drugs, and in patients with kidney, heart or lung transplants" | FDA |
| Hỏi bác sĩ nếu ghép thận/tim/phổi, bệnh khớp/gân, dùng steroid | "kidney, heart, or lung transplant" / "taking oral or injectable steroids" | MP |
| Gân có thể tổn thương trong 48 giờ đầu | "can develop in the first 48 hours of treatment" | NHS |
| Dấu hiệu đứt gân: tiếng tách, bầm, không cử động | "hearing or feeling a snap or pop in a tendon area" | MP |
| Thần kinh ngoại biên: tê, ngứa ran, đau, rát, yếu; đổi cảm giác | "numbness, tingling, pain, burning, or weakness in the arms or legs" | MP |
| Có thể xuất hiện sớm, không hết sau ngừng | "may not go away even after you stop taking ciprofloxacin" | MP |
| Tác dụng thần kinh trung ương sau liều đầu | "This can occur after the first dose of ciprofloxacin" | MP |
| Triệu chứng TKTW: co giật, run, chóng mặt, nhức đầu, mất ngủ, ác mộng, hoang tưởng, ảo giác, ý nghĩ tự hại, lo âu, trầm cảm, lú lẫn | "seizures; tremors; dizziness; lightheadedness; headaches that won't go away" ... "hallucinations" ... "thoughts or actions towards hurting or killing yourself" | MP |
| Nhược cơ: yếu cơ nặng thêm, khó thở nặng hoặc tử vong | "may worsen muscle weakness in people with myasthenia gravis ... severe difficulty breathing or death" | MP |
| Bác sĩ có thể không cho dùng nếu nhược cơ | "Your doctor may tell you not to take ciprofloxacin" | MP |
| FDA: ngừng ngay khi có phản ứng nặng, tránh cả nhóm | "Discontinue ciprofloxacin immediately and avoid the use of fluoroquinolones" | FDA |
| FDA: tránh ở người có tiền sử nhược cơ | "Avoid ciprofloxacin in patients with known history of myasthenia gravis" | FDA |
| FDA: chỉ dùng khi không có lựa chọn khác cho viêm xoang cấp, đợt cấp viêm phế quản mạn, viêm bàng quang cấp không biến chứng | "reserve ciprofloxacin for use in patients who have no alternative treatment options" ... "Acute sinusitis" | FDA |
| Dấu hiệu tendinitis: ngừng, nghỉ, gọi bác sĩ; đứt gân: ngừng, cấp cứu | "stop taking ciprofloxacin, rest, and call your doctor immediately" / "get emergency medical treatment" | MP |
| Là kháng sinh nhóm fluoroquinolon, diệt vi khuẩn | "in a class of antibiotics called fluoroquinolones. It works by killing bacteria" | MP |
| Dùng cho UTI, STI, tai/mắt, xương khớp, viêm tuyến tiền liệt | "urinary tract infections (UTIs)... bone and joint infections... infection of the prostate gland" | NHS |
| Thêm: đường mật, tiêu chảy nhiễm khuẩn, thương hàn, nhiễm khuẩn huyết | "nhiễm khuẩn đường mật" ... "bệnh thương hàn và phó thương hàn" ... "nhiễm khuẩn huyết" | DT tr. 395 |
| Cơ chế: ức chế DNA gyrase/topoisomerase IV cần cho sao chép DNA, ngăn vi khuẩn sinh sản | "ức chế enzym DNA gyrase và topoisomerase IV" ... "vi khuẩn không sinh sản được nhanh chóng" | DT tr. 394 |
| Không chữa cảm, cúm; dùng thừa kháng sinh tăng nguy cơ kháng | "will not work for colds, flu, or other viral infections" | MP |
| Thường chỉ dùng khi kháng sinh khác không hiệu quả hoặc không dùng được | "often only used if other antibiotics have been used first and have not worked" | NHS |
| Kháng ciprofloxacin ngày càng thường gặp ở Việt Nam, cần chỉ định đúng | "kháng ciprofloxacin ... là một vấn đề ngày càng thường gặp" | DT tr. 394 |
| Dạng bán ở VN: viên 500, 750 mg; truyền TM; nhỏ mắt | (tra sdk.py --active-only 2026-12-21: Ciprofloxacin 250, 500, 750 mg; 200mg/100ml, 400mg/200ml; 0,3%) ; DT: "Viên nén: 100 mg; 250 mg; 500 mg; 750 mg" | DAV |
| Dạng hỗn dịch uống, viên giải phóng kéo dài (nước ngoài) | "a tablet, a suspension (liquid), and an extended-release tablet" | MP |
| Các dạng không thay thế nhau | "One type of ciprofloxacin cannot be substituted for another" | MP |
| Liều viên 250-750 mg x2/ngày; đa số ít nhất 5 ngày; có khi 1 liều hoặc vài tuần | "250mg to 750mg twice a day" / "at least 5 days" | NHS |
| Uống đúng như chỉ định | "Take ciprofloxacin exactly as directed" | MP |
| Cùng giờ mỗi ngày | "Take ciprofloxacin at around the same time(s) every day" | MP |
| Nuốt nguyên viên với nước; có hoặc không kèm thức ăn | "Swallow the tablets whole" / "with or without food" | MP, NHS |
| Viên kéo dài không bẻ, nghiền, nhai | "do not split, crush, or chew them" | MP |
| Hỗn dịch: lắc 15 giây, không nhai hạt, không qua ống thông | "shake the bottle very well for 15 seconds" / "Do not take the suspension through a feeding tube" | MP |
| Dùng muỗng đi kèm; muỗng đo 250 mg | "The medicine comes with a spoon that measures out 250mg" | NHS |
| Uống nhiều nước | "Drink plenty of water or other fluids" | MP |
| Lý do: tinh thể niệu, tránh nước tiểu quá kiềm | "Cần duy trì uống đủ nước trong quá trình điều trị với ciprofloxacin và tránh để nước tiểu biến đổi quá kiềm" | DT tr. 395 |
| Không uống với sữa/nước ép bổ sung canxi một mình; uống với bữa ăn được | "Do not take ciprofloxacin with dairy products or calcium-fortified juices alone" | MP |
| Cách ít nhất 2 giờ; canxi làm hấp thu không đủ | "gap of at least 2 hours" / "calcium ... can stop your body from taking in all the medicine" | NHS |
| Kháng acid, vitamin chứa canxi/Mg/Al/kẽm/sắt: uống ít nhất 6 giờ trước hoặc 2 giờ sau cipro | "take them at least 6 hours before or 2 hours after ciprofloxacin" | MP |
| Ion Al, Ca, Mg, Zn, Fe giảm hấp thu | "làm giảm sự hấp thu của ciprofloxacin uống" | DT tr. 398 |
| Sucralfat, didanosin cùng nguyên tắc | "didanosine solution ... sucralfate, take them at least 6 hours before or 2 hours after" | MP |
| Uống hết đơn dù đỡ; ngưng sớm/bỏ liều: chưa chữa hết, kháng thuốc | "If you stop taking ciprofloxacin too soon... may not be completely treated and the bacteria may become resistant" | MP |
| Thấy đỡ trong vài ngày đầu; gọi nếu không đỡ; UTI sốt/đau lưng là dấu hiệu xấu | "begin feeling better during the first few days" / "fever or back pain" | MP |
| Trẻ dưới 18 thường không dùng, ảnh hưởng xương khớp | "should not normally be given to children younger than 18 years" | MP |
| Dược thư: không khuyến cáo <18 do thoái hóa sụn | "không nên dùng đối với người bệnh dưới 18 tuổi" | DT tr. 395 |
| Công dụng khác: bệnh than, dịch hạch, mèo cào, Legionnaires, lao, Crohn, phòng bệnh ở người ít bạch cầu, phẫu thuật, tiếp xúc viêm màng não | "plague ... cat scratch disease ... Legionnaires' disease ... tuberculosis and Crohn's disease" | MP |
| Báo nếu dị ứng cipro hoặc quinolon khác, nhất là tác dụng phụ ở gân/khớp | "serious side effect from ciprofloxacin or another antibiotic of the same type (fluoroquinolones)" | NHS |
| Bệnh gân khớp, ghép tạng, hoạt động thể lực | "joint or tendon disorder ... participate in regular physical activity" | MP |
| Tránh gắng sức vì tăng nguy cơ đứt gân | "phải tránh gắng sức, luyện tập thể lực nặng vì tăng nguy cơ đứt gân" | DT tr. 396 |
| Động kinh, co giật, đột quỵ, bệnh thần kinh | "seizures, epilepsy ... stroke" / "peripheral neuropathy" | MP |
| Đái tháo đường, hạ đường huyết | "diabetes or problems with low blood sugar" | MP |
| Bệnh tim, QT, nhịp chậm, suy tim, nhồi máu, K/Mg thấp | "prolonged QT interval ... slow heartbeat, heart failure ... heart attack ... low level of potassium or magnesium" | MP |
| Phình động mạch chủ, Marfan, Ehlers-Danlos, cao huyết áp | "aortic aneurysm ... Marfan syndrome ... Ehlers-Danlos syndrome" | MP |
| Động mạch chủ toác: đau ngực lan, khó nói, yếu một bên | "acute aortic dissection ... severe spreading chest pain, difficulty speaking, weakness on 1 side" | NHS |
| Bệnh thận, bệnh gan | "kidney condition, such as chronic kidney disease" / "liver disease" | NHS, MP |
| Thận yếu cần giảm liều | "Cần phải giảm liều ở người bị suy giảm chức năng thận hay chức năng gan" | DT tr. 398 |
| Thiếu G6PD cần thận trọng | "người thiếu glucose-6-phosphat dehydrogenase" | DT tr. 395 |
| Thuốc chống loạn nhịp amiodaron nên tránh dùng chung | "Ciprofloxacin nên tránh dùng cùng với quinidin, procainamid, amiodaron, sotalol" | DT tr. 398 |
| Thuốc cần báo: NSAID, warfarin, thuốc loạn nhịp (sotalol), chống trầm cảm, quetiapin, steroid, tizanidin, phenytoin | "non-steroidal anti-inflammatory drugs (NSAIDs) ... warfarin ... sotalol ... quetiapine ... prednisolone ... tizanidine ... phenytoin" | NHS |
| Theophylin, clozapin | "theophylin, clozapin, ropinirol, tizanidin có thể làm tăng nồng độ" | DT tr. 398 |
| Tizanidin chống chỉ định | "chống chỉ định dùng đồng thời ciprofloxacin với tizanidin" | DT tr. 398 |
| Thai kỳ: thường không dùng, có kháng sinh khác thích hợp hơn; bác sĩ cân nhắc | "Ciprofloxacin is not usually used during pregnancy" | NHS |
| Cho con bú: không bú khi dùng và ít nhất 2 ngày sau | "You should not breastfeed while you are taking ciprofloxacin and for at least 2 days" | MP |
| Dược thư: không dùng cho con bú vì thuốc vào sữa | "ciprofloxacin tích lại ở trong sữa" | DT tr. 397 |
| Chóng mặt, đừng lái xe | "do not drive a car, operate machinery ... until you know how this medication affects you" | MP |
| Dược thư: chóng mặt, nhất là khi uống rượu | "đặc biệt là khi uống rượu" | DT tr. 397 |
| Nhạy ánh nắng, tia UV; da đỏ, sưng, phồng | "may make your skin sensitive to sunlight or ultraviolet light" | MP |
| Hạn chế caffein | "Do not drink or eat a lot of caffeine-containing products" | MP |
| Hạn chế rượu | "avoid drinking a lot of alcohol because it can increase the risk of side effects" | NHS |
| Quên liều: >=6 giờ trước liều kế thì uống bù; <6 giờ thì bỏ; không quá 2 liều/ngày | "6 hours or more before the next dose, take the missed dose" / "Do not take more than two doses" | MP |
| Viên kéo dài quên liều: uống cùng ngày, không quá 1 viên/ngày | "Do not take more than one extended-release tablet per day" | MP |
| Không uống gấp đôi | "Do not take 2 doses to make up for a missed dose" | NHS |
| Tác dụng phụ thường gặp: buồn nôn, nôn, tiêu chảy, nhức đầu | "feeling sick (nausea) being sick (vomiting) headache diarrhoea" | NHS |
| Đau bụng, ợ nóng, ngứa/dịch âm đạo, mệt, buồn ngủ | "stomach pain, heartburn" / "vaginal itching and/or discharge" / "unusual tiredness; sleepiness" | MP |
| Tiêu chảy nặng có thể đến 2 tháng sau | "may occur up to 2 months or more after your treatment" | MP |
| Dị ứng; da bong tróc; vàng da; hạ đường huyết; ngất; tiểu ít; đau ngực/bụng/lưng đột ngột | "rash, itching, hives ... peeling or blistering of the skin ... yellowing of the skin or eyes ... fainting ... decreased urination ... sudden pain in the chest, stomach, or back" | MP |
| Hạ đường huyết: đói, khát, run, tim nhanh, mờ mắt | "extreme thirst or hunger ... feeling shaky or trembling; fast or fluttering heartbeat; sweating" | MP |
| Trẻ em đau/sưng khớp phải báo | "Call your doctor if your child develops joint problems such as pain or swelling" | MP |
| Bảo quản: hộp gốc, đậy kín, nhiệt độ phòng, xa nóng ẩm, không để phòng tắm | "tightly closed ... at room temperature and away from excess heat and moisture (not in the bathroom)" | MP |
| Hỗn dịch: dùng được 14 ngày, không đông đá | "for up to 14 days. Do not freeze" | MP |
| Hủy thuốc: không xả bồn cầu, dùng chương trình thu hồi | "Do not flush this medication down the toilet. Use a medicine take-back program." | MP |
| Trộn với bã cà phê/cát mèo, túi kín | "mix them with something undesirable, such as used coffee grounds, dirt or cat litter" | FDA, Where and How to Dispose of Unused Medicines (https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines) |
| Quá liều: một liều dư ít khi gây hại, nhưng đôi khi nguy hiểm; cần xin tư vấn | "unlikely to cause problems, but it's important to get medical advice if you take too much as it can sometimes be dangerous" | NHS |
| Mang theo hộp, tờ hướng dẫn, thuốc còn lại | "Bring the ciprofloxacin packet or leaflet inside it, any remaining medicine" | NHS |
| Nhỏ mắt nhiều: rửa mắt nước sạch ấm | "wash your eyes with clean, lukewarm water" | NHS |
| Co giật, ngã quỵ, khó thở: gọi cấp cứu | "has collapsed, had a seizure, has trouble breathing, or can't be awakened, immediately call emergency services" | MP |
| Xét nghiệm, đường huyết nếu đái tháo đường | "If you have diabetes, your doctor may ask you to check your blood sugar more often" | MP |
| Có thể làm xét nghiệm lao âm tính | "Ciprofloxacin có thể làm cho các xét nghiệm vi khuẩn Mycobac- terium tuberculosis bị âm tính" (DT ngắt chữ ở cuối dòng: Mycobac-terium) | DT tr. 397 |
| Không cho người khác dùng; còn triệu chứng thì gọi bác sĩ | "Do not let anyone else take your medication" | MP |
| Danh sách thuốc | "Keep a written list of all of the prescription and nonprescription" | MP |
| Hỏi nhanh: ngưng sớm; uống cùng sữa; đau gân; cảm cúm | (các câu trả lời dựa vào các dòng ở trên: MP, NHS, DT; tránh gắng sức: "phải tránh gắng sức, luyện tập thể lực nặng vì tăng nguy cơ đứt gân") | MP, NHS, DT tr. 396 |
| Khoảng 6 viên... | | |

## Biệt dược

Tra ngày 2026-12-21 bằng sdk.py --active-only.

| Biệt dược | SĐK | Nhà sản xuất | Hết hạn | Trạng thái |
|---|---|---|---|---|
| Ciprobay 500 (viên 500 mg) | 800115179523 | Bayer HealthCare Manufacturing S.r.l. (đăng ký: Công ty TNHH Bayer Việt Nam) | 2028-07-14 | ok |
| Cipromep 500 | 893115256725 | Công ty cổ phần dược phẩm Trung ương 3 | 2030-06-03 | ok |

Loại: Ciprinol (có trong data.js) chỉ còn bản ghi VN-17885-14, dịch truyền, SĐK cũ không có ngày hết hạn, không chứng minh còn hiệu lực nên bỏ.
