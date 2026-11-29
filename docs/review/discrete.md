# Đề cương ôn cuối kỳ: Discrete Math

Sách: Lehman, Leighton, Meyer, *Mathematics for Computer Science* (MIT 6.042J, bản 2017). Phạm vi lấy theo bài học trong vault W09–W12. Giữa kỳ đã thi đến cây khung, nên đề cuối kỳ ở đây chỉ lấy phần sau giữa kỳ. Ngày thi cuối kỳ chưa có thông báo chính thức; lịch dưới đây dùng mốc tạm là tuần 16 (2026-12-14 đến 2026-12-18).

Dạng đề: theo lời giáo trong giờ. Câu khái niệm trả lời ngắn và chứng minh ngắn. Giáo nhắc "quy tắc một phần ba" nhưng bản ghi chưa rõ nội dung; nên hỏi lại giáo.

## Chủ đề theo thứ tự

| # | Chủ đề | Buổi | Dạng câu hay gặp |
|---|---|---|---|
| 1 | Mạng truyền thông: cây, mảng 2D, butterfly | W09 | Số switch, diameter, congestion theo $N$ |
| 2 | Mạng Beneš (**quan trọng**: giáo nhấn mạnh; ưu tiên: khoảng 40% mã đề có chứng minh Beneš; mã còn lại có một trong bốn chứng minh khác) | W09–W10 | Hai cổng chung switch tầng đầu ($i$ và $i+N/2$); chứng minh congestion 1 bằng quy nạp và tô 2 màu |
| 3 | Euler tour, Euler walk, Hamiltonian cycle | W10 | Xét bậc chẵn/lẻ để kết luận |
| 4 | Đồ thị có hướng, ma trận kề, đếm walk | W10 | Ô $(i,j)$ của $A^k$; chứng minh định lý đếm walk bằng quy nạp |
| 5 | Liên thông mạnh, DAG | W10 | Định nghĩa; kiểm trên ví dụ nhỏ |
| 6 | Quan hệ: phản xạ, đối xứng, bắc cầu; tương đương; thứ tự bộ phận | W10 | Kiểm tính chất của một quan hệ cho bằng danh sách cặp |
| 7 | Giá trị hiện tại, annuity, tổng cấp số nhân, lãi kép | W11 | Phương pháp perturbation; annuity $n$ năm và vô hạn; thời gian gấp đôi |
| 8 | Đệ quy: tháp Hà Nội, trường hợp cơ sở, ba giai đoạn, hệ thức truy hồi | W12 (2026-11-20) | Định nghĩa; liệt kê các bước với 3 đĩa; số bước với 4 đĩa từ ba giai đoạn |
| 9 | Kẹp tổng bằng tích phân (hàm tăng, hàm giảm); số điều hòa; cận của $n!$ | W11–W12 | Cận trên và cận dưới của $S$; $H_n=\Theta(\ln n)$; $n^n/e^{n-1}\le n!\le n^{n+1}/e^{n-1}$ |
| 10 | Ký hiệu tiệm cận $\sim$, $O$, $\Omega$, $\Theta$ | W11–W12 | Định nghĩa; tính giới hạn $f/g$; tìm $c$ và $x_0$. Lưu ý (theo trí nhớ, không có bản ghi): giáo nói chứng minh một mệnh đề Big O bằng quy nạp thì 0 điểm; phải dùng định nghĩa với $c$ và $x_0$ |
| 11 | Quy tắc đếm | W13 | Quy tắc tổng, tích, chia, phần bù; chỉnh hợp có lặp; tổ hợp |
| 12 | Nguyên lý pigeonhole và đồng nhất thức Pascal | W13 | Phát biểu chính xác; giải thích bằng cách đếm; dùng trong chứng minh |
| 13 | Giải truy hồi: dạng đóng $T_n=2^n-1$ (đoán rồi quy nạp, khai triển); merge sort $T_n=2T_{n/2}+n-1$, có sàn và trần; hệ thức chia để trị; hệ thức tuyến tính thuần nhất, phương trình đặc trưng, Fibonacci | W13 (2026-11-24, 11-27) | Định nghĩa dạng đóng, hệ thức chia để trị, phương trình đặc trưng; tính $T(n)$ của merge sort; giải $f(n)=af(n-1)+bf(n-2)$ với hai nghiệm nguyên khác nhau; chứng minh $T_n=2^n-1$ bằng quy nạp |

Đã thêm ngày 2026-11-24: các quy tắc đếm, nguyên lý pigeonhole và đồng nhất thức Pascal.

## Lịch ôn (tuần 12 bắt đầu 2026-11-16)

| Tuần | Từ ngày | Ôn | Làm |
|---|---|---|---|
| 12 | 11-16 | Chủ đề 1–2: mạng, Beneš | 1 đề Exlab, làm câu 2 (a, b) và tự chứng minh Beneš |
| 13 | 11-23 | Chủ đề 3–6: Euler, đồ thị có hướng, quan hệ | 1 đề Exlab, làm câu 1 và câu 2 |
| 14 | 11-30 | Chủ đề 7–13: annuity, đệ quy, đếm, giải truy hồi, kẹp tổng bằng tích phân, ký hiệu tiệm cận | 1 đề Exlab, làm câu 2 (phần tiệm cận), câu 3 và câu 4 |
| 15 | 12-07 | Điểm yếu của tuần 12–14 | 2 đề Exlab trọn vẹn, bấm giờ 60 phút |
| 16 | 12-14 | Thi (ngày chưa rõ) | Xem lại định nghĩa và các chứng minh đã sai |

## Đề Exlab

Mỗi mã đề cho 4 câu, 200 điểm, 60 phút: định nghĩa và quy tắc có tên (40); 5 câu trả lời ngắn (50): mạng hoặc Beneš, Euler hoặc walk, quan hệ / thời gian gấp đôi / tháp Hà Nội, $\sim$ hoặc $O$, và merge sort hoặc hệ thức tuyến tính (W13); annuity, kẹp tổng bằng tích phân, hoặc quy tắc đếm (50); một chứng minh (60). Chứng minh Beneš bằng quy nạp vẫn có trọng số 40%. Các mã còn lại lấy từ ngân hàng chứng minh về walk, tổng, cận tích phân, Big Theta, tổng số lẻ, đồng nhất thức tổ hợp, hoặc $T_n=2^n-1$ của tháp Hà Nội. Định nghĩa có thể hỏi dạng đóng, hệ thức chia để trị, phương trình đặc trưng. Không có chứng minh Big O bằng quy nạp. Mỗi ý có thang điểm theo bước. Số câu, điểm và thời gian không đổi. Đây là đề tự soạn, không phải đề thật của giáo.
