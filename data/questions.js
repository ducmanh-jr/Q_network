// Mạng máy tính (TH02038) — 250 câu hỏi trắc nghiệm (Chương 1–5)
window.MMT_QUESTIONS = [
  {
    "id": "C1-01",
    "num": 1,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 5",
    "topic": "Khái niệm mạng máy tính",
    "question": "Theo định nghĩa cơ bản trong bài giảng, mạng máy tính là gì?",
    "options": [
      {
        "key": "A",
        "text": "Tập hợp các máy tính đặt trong cùng một phòng và chia sẻ chung nguồn điện."
      },
      {
        "key": "B",
        "text": "Tập hợp các máy tính kết nối với nhau bằng phương tiện truyền theo một kiến trúc mạng nào đó để trao đổi dữ liệu."
      },
      {
        "key": "C",
        "text": "Chỉ bao gồm các máy trạm (PC) kết nối không dây trực tiếp với mạng Internet toàn cầu."
      },
      {
        "key": "D",
        "text": "Hệ thống phần mềm điều hành cho phép nhiều người dùng đăng nhập đồng thời trên một máy chủ duy nhất."
      }
    ],
    "correctKey": "B",
    "correctText": "Tập hợp các máy tính kết nối với nhau bằng phương tiện truyền theo một kiến trúc mạng nào đó để trao đổi dữ liệu.",
    "explanation": "Slide 5 định nghĩa mạng máy tính là tập hợp các máy tính (máy trạm, máy chủ, router) kết nối với nhau bằng một phương tiện truyền dẫn, dựa trên một kiến trúc mạng để có thể trao đổi dữ liệu.",
    "trapNote": ""
  },
  {
    "id": "C1-02",
    "num": 2,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 7",
    "topic": "Đường truyền vật lý",
    "question": "Bộ ba thông số nào sau đây là thông số đặc trưng của đường truyền vật lý được nêu trong bài giảng?",
    "options": [
      {
        "key": "A",
        "text": "Băng tần, tỉ lệ lỗi bit (BER) và độ suy hao."
      },
      {
        "key": "B",
        "text": "Băng thông, kích thước gói tin MTU và số hiệu cổng."
      },
      {
        "key": "C",
        "text": "Địa chỉ IP, địa chỉ MAC và độ trễ hàng đợi."
      },
      {
        "key": "D",
        "text": "Tốc độ CPU, dung lượng bộ đệm RAM và tỉ lệ mất gói."
      }
    ],
    "correctKey": "A",
    "correctText": "Băng tần, tỉ lệ lỗi bit (BER) và độ suy hao.",
    "explanation": "Theo Slide 7, đường truyền vật lý (hữu tuyến: cáp xoắn, đồng trục, quang; vô tuyến: sóng radio, viba, hồng ngoại) có 3 thông số đặc trưng: băng tần (dải tần số truyền được), tỉ lệ lỗi bit (BER – Bit Error Rate/Ratio) và độ suy hao (mức suy giảm tín hiệu khi truyền).",
    "trapNote": ""
  },
  {
    "id": "C1-03",
    "num": 3,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 8",
    "topic": "Topology vật lý và topology logic",
    "question": "Điểm khác biệt chính giữa topology vật lý và topology logic là gì?",
    "options": [
      {
        "key": "A",
        "text": "Topology vật lý chỉ tồn tại trong mạng LAN, còn topology logic chỉ tồn tại trong mạng WAN."
      },
      {
        "key": "B",
        "text": "Topology vật lý mô tả giao thức ứng dụng, còn topology logic mô tả vị trí đặt máy chủ."
      },
      {
        "key": "C",
        "text": "Topology vật lý xác định địa chỉ MAC, còn topology logic xác định địa chỉ IP của nút mạng."
      },
      {
        "key": "D",
        "text": "Topology vật lý dựa trên cách đi dây cáp kết nối, còn topology logic dựa trên cách thức truyền tín hiệu (điểm–điểm, điểm–đa điểm)."
      }
    ],
    "correctKey": "D",
    "correctText": "Topology vật lý dựa trên cách đi dây cáp kết nối, còn topology logic dựa trên cách thức truyền tín hiệu (điểm–điểm, điểm–đa điểm).",
    "explanation": "Slide 8 nêu rõ kiến trúc mạng trả lời hai câu hỏi: kết nối thế nào (Topology) và trao đổi thế nào (Protocol). Trong đó, topology vật lý dựa trên cáp kết nối; topology logic dựa trên cách thức truyền tín hiệu (điểm–điểm, điểm–đa điểm).",
    "trapNote": ""
  },
  {
    "id": "C1-04",
    "num": 4,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 10–11",
    "topic": "Phân loại mạng máy tính",
    "question": "Theo phân loại mạng máy tính trong bài giảng, mạng đô thị (MAN) và mạng cục bộ (LAN) có phạm vi kết nối tương ứng là:",
    "options": [
      {
        "key": "A",
        "text": "MAN: vài km; LAN: vài chục mét."
      },
      {
        "key": "B",
        "text": "MAN: vài nghìn km; LAN: hàng trăm km."
      },
      {
        "key": "C",
        "text": "MAN: hàng trăm km; LAN: vài km."
      },
      {
        "key": "D",
        "text": "MAN: toàn cầu; LAN: vài trăm mét."
      }
    ],
    "correctKey": "C",
    "correctText": "MAN: hàng trăm km; LAN: vài km.",
    "explanation": "Theo Slide 10–11: PAN có phạm vi vài chục mét (một vài người dùng); LAN có phạm vi vài km (một vài đến hàng trăm nghìn người dùng); MAN có phạm vi hàng trăm km (hàng triệu người dùng, thành phố/khu vực); WAN có phạm vi vài nghìn km (hàng tỉ người dùng, quốc gia/châu lục); GAN có phạm vi toàn cầu (ví dụ Internet).",
    "trapNote": "Bẫy phạm vi theo slide bài giảng: chú ý thang đo trong slide là PAN (vài chục mét) → LAN (vài km) → MAN (hàng trăm km) → WAN (vài nghìn km) → GAN (toàn cầu), không nhầm MAN với WAN."
  },
  {
    "id": "C1-05",
    "num": 5,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 14–16",
    "topic": "Kiến trúc Internet – Mạng của các mạng",
    "question": "Vì sao người ta KHÔNG thể xây dựng Internet bằng cách kết nối trực tiếp mỗi mạng truy cập (access network) với tất cả các mạng truy cập khác?",
    "options": [
      {
        "key": "A",
        "text": "Không có khả năng mở rộng vì số lượng kết nối tăng theo bậc O(N²)."
      },
      {
        "key": "B",
        "text": "Vì giao thức IP chỉ hỗ trợ tối đa 100 mạng truy cập kết nối cùng lúc."
      },
      {
        "key": "C",
        "text": "Vì mạng truy cập không thể sử dụng cáp quang để nối trực tiếp với nhau."
      },
      {
        "key": "D",
        "text": "Vì mỗi mạng truy cập bắt buộc phải dùng chung một địa chỉ MAC."
      }
    ],
    "correctKey": "A",
    "correctText": "Không có khả năng mở rộng vì số lượng kết nối tăng theo bậc O(N²).",
    "explanation": "Slide 15 minh họa khi nối trực tiếp từng cặp trong N mạng truy cập thì số kết nối tăng theo O(N²) (cụ thể là N(N−1)/2), gây mất khả năng mở rộng. Giải pháp ở Slide 16–18 là kết nối qua các trạm trung chuyển của nhà cung cấp dịch vụ (Global/Regional ISP).",
    "trapNote": ""
  },
  {
    "id": "C1-06",
    "num": 6,
    "chapter": "C1",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 15–16",
    "topic": "Độ phức tạp kết nối mạng đầy đủ",
    "question": "Giả sử có N = 20 mạng truy cập. Nếu kết nối trực tiếp từng đôi một (full mesh) thì cần bao nhiêu liên kết, và so với việc nối tất cả qua 1 ISP toàn cầu (global ISP) thì số liên kết giảm đi bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "Cần 400 liên kết; giảm đi 380 liên kết."
      },
      {
        "key": "B",
        "text": "Cần 190 liên kết; giảm đi 170 liên kết."
      },
      {
        "key": "C",
        "text": "Cần 380 liên kết; giảm đi 360 liên kết."
      },
      {
        "key": "D",
        "text": "Cần 190 liên kết; giảm đi 180 liên kết."
      }
    ],
    "correctKey": "B",
    "correctText": "Cần 190 liên kết; giảm đi 170 liên kết.",
    "explanation": "Bước 1: Với N = 20 mạng truy cập nối trực tiếp từng đôi một (vô hướng), số liên kết là N(N − 1)/2 = 20 × 19 / 2 = 190 liên kết. Bước 2: Nếu nối cả 20 mạng vào 1 Global ISP (hình sao), chỉ cần đúng N = 20 liên kết. Bước 3: Số liên kết giảm đi = 190 − 20 = 170 liên kết.",
    "trapNote": "Bẫy O(N²) vs công thức chính xác: O(N²) là bậc tiệm cận; số liên kết song công giữa N nút khác nhau là N(N−1)/2, KHÔNG phải N² hay N(N−1)."
  },
  {
    "id": "C1-07",
    "num": 7,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 17–18",
    "topic": "IXP và liên kết ngang hàng (peering)",
    "question": "Trong kiến trúc Internet gồm nhiều ISP cạnh tranh và hợp tác với nhau, IXP (Internet Exchange Point) đóng vai trò gì?",
    "options": [
      {
        "key": "A",
        "text": "Thiết bị cuối (end-system) lưu trữ nội dung web cho người dùng gia đình."
      },
      {
        "key": "B",
        "text": "Giao thức mã hóa gói tin thay thế cho IPv4 ở tầng mạng."
      },
      {
        "key": "C",
        "text": "Phần mềm phân giải tên miền thành địa chỉ IP."
      },
      {
        "key": "D",
        "text": "Điểm trung chuyển Internet nơi nhiều ISP kết nối và trao đổi lưu lượng với nhau."
      }
    ],
    "correctKey": "D",
    "correctText": "Điểm trung chuyển Internet nơi nhiều ISP kết nối và trao đổi lưu lượng với nhau.",
    "explanation": "Theo Slide 17–18, để kết nối nhiều ISP (global/regional ISP) với nhau, bên cạnh liên kết ngang hàng (peering link) trực tiếp giữa các ISP còn có IXP (Internet Exchange Point – điểm trung chuyển Internet) đóng vai trò nơi gặp gỡ trao đổi lưu lượng giữa các ISP.",
    "trapNote": ""
  },
  {
    "id": "C1-08",
    "num": 8,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 20–22",
    "topic": "Mạng biên, mạng truy cập và mạng lõi",
    "question": "Thành phần nào sau đây thuộc mạng biên (network edge) trong kiến trúc mạng Internet?",
    "options": [
      {
        "key": "A",
        "text": "PC, điện thoại, máy chủ (thường đặt trong data center) và thiết bị nhúng."
      },
      {
        "key": "B",
        "text": "Các bộ định tuyến (router) lõi kết nối liên vùng giữa các ISP toàn cầu."
      },
      {
        "key": "C",
        "text": "Các liên kết cáp quang đường trục xuyên lục địa."
      },
      {
        "key": "D",
        "text": "Điểm trung chuyển Internet (IXP) giữa các ISP."
      }
    ],
    "correctKey": "A",
    "correctText": "PC, điện thoại, máy chủ (thường đặt trong data center) và thiết bị nhúng.",
    "explanation": "Theo Slide 20–22: Mạng biên (network edge) gồm các nút đầu cuối (end-system, host) như PC, điện thoại, máy chủ trong data center, máy tính nhúng. Mạng truy cập gồm các liên kết có dây/không dây nối biên vào router biên. Mạng lõi (network core) gồm các router kết nối với nhau tạo thành 'mạng của các mạng'.",
    "trapNote": ""
  },
  {
    "id": "C1-09",
    "num": 9,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 23–24",
    "topic": "Lịch sử Internet – ARPANET 1969",
    "question": "Đến tháng 12/1969, mạng ARPANET đầu tiên đã phát triển thành mạng hoàn chỉnh gồm bao nhiêu nút và tốc độ đường truyền bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "2 nút, tốc độ 10 Mbps."
      },
      {
        "key": "B",
        "text": "16 nút, tốc độ 1 Mbps."
      },
      {
        "key": "C",
        "text": "4 nút (UCLA, SRI, UCSB, UTAH), tốc độ 56 kbps."
      },
      {
        "key": "D",
        "text": "8 nút, tốc độ 56 Mbps."
      }
    ],
    "correctKey": "C",
    "correctText": "4 nút (UCLA, SRI, UCSB, UTAH), tốc độ 56 kbps.",
    "explanation": "Theo Slide 23–24, dự án ARPA khởi đầu bằng liên kết giữa 2 IMP (UCLA và SRI). Ba tháng sau (12/1969), ARPANET trở thành mạng hoàn chỉnh gồm 4 nút: UCLA, SRI, UCSB (University of California, Santa Barbara) và UTAH (University of Utah) với tốc độ 56 kbps.",
    "trapNote": ""
  },
  {
    "id": "C1-10",
    "num": 10,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 27",
    "topic": "Lịch sử mạng thập niên 1970",
    "question": "Sự kiện nào sau đây diễn ra vào thập niên 1970 trong lịch sử mạng máy tính?",
    "options": [
      {
        "key": "A",
        "text": "Thương mại hóa Internet và sự ra đời của Amazon, Google."
      },
      {
        "key": "B",
        "text": "Xuất hiện ALOHAnet (Hawaii), Cerf & Kahn (1974) đề xuất nguyên lý kết nối hệ thống mở, Ethernet (1976) tại Xerox PARC."
      },
      {
        "key": "C",
        "text": "Berners-Lee phát minh Web, HTML và HTTP."
      },
      {
        "key": "D",
        "text": "Xây dựng mạng NSFNET để giảm tải cho ARPANET."
      }
    ],
    "correctKey": "B",
    "correctText": "Xuất hiện ALOHAnet (Hawaii), Cerf & Kahn (1974) đề xuất nguyên lý kết nối hệ thống mở, Ethernet (1976) tại Xerox PARC.",
    "explanation": "Slide 27 liệt kê các dấu mốc thập niên 1970: mạng riêng ALOHAnet (Hawaii), DECnet, IBM SNA, XNA; năm 1974 Cerf & Kahn đưa ra nguyên lý kết nối các hệ thống mở (giải Turing); năm 1976 Ethernet ra đời tại Xerox PARC; cuối 1970 có ATM. NSFNET là năm 1981; Web/HTML/HTTP là đầu thập niên 1990.",
    "trapNote": ""
  },
  {
    "id": "C1-11",
    "num": 11,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 28–30",
    "topic": "Lịch sử mạng thập niên 1980",
    "question": "Mạng NSFNET được xây dựng vào năm 1981 với mục đích chính là gì?",
    "options": [
      {
        "key": "A",
        "text": "Phục vụ thương mại điện tử và mạng xã hội cho hộ gia đình."
      },
      {
        "key": "B",
        "text": "Thay thế hoàn toàn mạng Ethernet nội bộ trong các trường học."
      },
      {
        "key": "C",
        "text": "Chỉ phục vụ truyền hình cáp và điện thoại di động."
      },
      {
        "key": "D",
        "text": "Phục vụ nghiên cứu khoa học do sự quá tải của ARPANET."
      }
    ],
    "correctKey": "D",
    "correctText": "Phục vụ nghiên cứu khoa học do sự quá tải của ARPANET.",
    "explanation": "Slide 28 nêu rõ năm 1981 mạng NSFNET (NSF: National Science Foundation) được xây dựng nhằm phục vụ nghiên cứu khoa học do sự quá tải của ARPANET. Trong thập niên 80 cũng nối kết USENET & NSFNET (1986), chuẩn hóa TCP/IP (1980) và tích hợp vào BSD Unix.",
    "trapNote": ""
  },
  {
    "id": "C1-12",
    "num": 12,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 31",
    "topic": "Lịch sử mạng thập niên 1990",
    "question": "Phát biểu nào KHÔNG đúng về giai đoạn thập niên 1990–2000 của Internet theo bài giảng?",
    "options": [
      {
        "key": "A",
        "text": "Đầu thập niên 90, Berners-Lee phát triển Web, HTML, HTTP; năm 1994 có trình duyệt Mosaic, Netscape."
      },
      {
        "key": "B",
        "text": "Cuối thập niên 90 diễn ra thương mại hóa Internet với E-commerce, Yahoo, Amazon, Google."
      },
      {
        "key": "C",
        "text": "ARPANET tiếp tục là mạng duy nhất chiếm toàn bộ quy mô Internet."
      },
      {
        "key": "D",
        "text": "Vấn đề an toàn an ninh thông tin trở thành mối quan tâm lớn khi Internet dành cho mọi người."
      }
    ],
    "correctKey": "C",
    "correctText": "ARPANET tiếp tục là mạng duy nhất chiếm toàn bộ quy mô Internet.",
    "explanation": "Slide 31 chỉ rõ ngay từ đầu thập niên 1990, ARPANET chỉ còn là MỘT PHẦN nhỏ của Internet. Các ứng dụng Web, HTML, HTTP (Berners-Lee), Mosaic/Netscape (1994), P2P, thương mại điện tử và nhu cầu an toàn thông tin đều phát triển mạnh trong giai đoạn này.",
    "trapNote": ""
  },
  {
    "id": "C1-13",
    "num": 13,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 35–36",
    "topic": "Kết nối điểm–điểm và điểm–đa điểm",
    "question": "Kết nối điểm–đa điểm giữa nhiều nút mạng sử dụng chung một đường truyền vật lý còn được gọi là kiểu truyền thông gì?",
    "options": [
      {
        "key": "A",
        "text": "Truyền thông quảng bá (broadcast)."
      },
      {
        "key": "B",
        "text": "Truyền thông chuyển mạch kênh riêng."
      },
      {
        "key": "C",
        "text": "Truyền thông hướng liên kết độc lập."
      },
      {
        "key": "D",
        "text": "Truyền thông đường trục ISP."
      }
    ],
    "correctKey": "A",
    "correctText": "Truyền thông quảng bá (broadcast).",
    "explanation": "Theo Slide 36, kết nối điểm–đa điểm sử dụng 1 đường truyền chung cho tất cả các nút mạng, tạo ra truyền thông 'quảng bá' (broadcast). Hạn chế là các nút phải tranh chấp/chia sẻ kênh truyền chung và dễ xung đột khi số nút lớn.",
    "trapNote": ""
  },
  {
    "id": "C1-14",
    "num": 14,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 37",
    "topic": "Mạng chuyển mạch và định tuyến",
    "question": "Trong mạng chuyển mạch, cơ chế dùng để xác định tuyến đường gửi dữ liệu qua các thiết bị chuyển mạch tới đích được gọi là gì?",
    "options": [
      {
        "key": "A",
        "text": "Phân kênh (demultiplexing)."
      },
      {
        "key": "B",
        "text": "Định tuyến (routing)."
      },
      {
        "key": "C",
        "text": "Đóng gói (encapsulation)."
      },
      {
        "key": "D",
        "text": "Phân giải tên miền (DNS)."
      }
    ],
    "correctKey": "B",
    "correctText": "Định tuyến (routing).",
    "explanation": "Slide 37 giải quyết hạn chế của nối trực tiếp mọi cặp và đường truyền chung bằng mạng chuyển mạch (mỗi host nối vào 1 thiết bị chuyển mạch, chia sẻ tài nguyên đường truyền). Việc xác định tuyến đường qua các thiết bị chuyển mạch gọi là định tuyến (routing).",
    "trapNote": ""
  },
  {
    "id": "C1-15",
    "num": 15,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 38",
    "topic": "Quy trình chuyển mạch kênh",
    "question": "Thứ tự đúng của các bước hoạt động trong mạng chuyển mạch kênh (circuit switching) là gì?",
    "options": [
      {
        "key": "A",
        "text": "Gửi dữ liệu → thiết lập kênh → hủy kênh → kiểm tra lỗi."
      },
      {
        "key": "B",
        "text": "Thiết lập kênh → hủy kênh → gửi dữ liệu → chờ phản hồi."
      },
      {
        "key": "C",
        "text": "A phát yêu cầu thiết lập kênh → thiết bị chuyển mạch thiết lập kênh → A truyền dữ liệu → A truyền xong phát yêu cầu hủy kênh."
      },
      {
        "key": "D",
        "text": "A chia nhỏ dữ liệu thành gói tin → router chuyển tiếp độc lập → đích sắp xếp lại."
      }
    ],
    "correctKey": "C",
    "correctText": "A phát yêu cầu thiết lập kênh → thiết bị chuyển mạch thiết lập kênh → A truyền dữ liệu → A truyền xong phát yêu cầu hủy kênh.",
    "explanation": "Slide 38 trình bày đúng 4 bước của chuyển mạch kênh: (1) A phát yêu cầu xin thiết lập kênh, (2) các thiết bị chuyển mạch thiết lập kênh dành riêng, (3) A bắt đầu truyền dữ liệu, (4) A truyền xong phát yêu cầu hủy kênh để giải phóng tài nguyên.",
    "trapNote": ""
  },
  {
    "id": "C1-16",
    "num": 16,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 39–40",
    "topic": "Ghép kênh FDM và TDM",
    "question": "Khẳng định nào mô tả ĐÚNG sự khác nhau giữa ghép kênh theo tần số (FDM) và ghép kênh theo thời gian (TDM)?",
    "options": [
      {
        "key": "A",
        "text": "FDM chỉ dùng cho cáp quang, còn TDM chỉ dùng cho sóng radio."
      },
      {
        "key": "B",
        "text": "FDM chia sẻ động không cần đặt trước, còn TDM yêu cầu chia theo bước sóng."
      },
      {
        "key": "C",
        "text": "FDM cho phép mọi kết nối dùng chung một băng tần tại cùng thời điểm, còn TDM cấm dùng lại khe thời gian."
      },
      {
        "key": "D",
        "text": "FDM cấp cho mỗi kết nối một băng tần riêng liên tục theo thời gian, còn TDM cấp cho mỗi kết nối một khe thời gian định kỳ để sử dụng tài nguyên đường truyền."
      }
    ],
    "correctKey": "D",
    "correctText": "FDM cấp cho mỗi kết nối một băng tần riêng liên tục theo thời gian, còn TDM cấp cho mỗi kết nối một khe thời gian định kỳ để sử dụng tài nguyên đường truyền.",
    "explanation": "Theo Slide 40: FDM (Frequency Division Multiplexing) chia băng tần thành nhiều dải tần riêng, mỗi kết nối sử dụng một băng tần riêng suốt thời gian kết nối. TDM (Time Division Multiplexing) chia thời gian thành các khe thời gian (time slot), mỗi kết nối dùng tài nguyên trong khe thời gian được phân.",
    "trapNote": "Bẫy FDM vs TDM: nhớ mẹo F = Frequency (chia chiều dọc trục tần số, liên tục theo thời gian), T = Time (chia chiều ngang trục thời gian, luân phiên khe thời gian)."
  },
  {
    "id": "C1-17",
    "num": 17,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 42–45",
    "topic": "Ưu và nhược điểm chuyển mạch kênh",
    "question": "Ưu điểm nổi bật của mạng chuyển mạch kênh so với chuyển mạch gói là gì?",
    "options": [
      {
        "key": "A",
        "text": "Kênh được thiết lập sẵn và tài nguyên dành riêng nên trễ chuyển mạch rất thấp và đảm bảo chất lượng dịch vụ (QoS)."
      },
      {
        "key": "B",
        "text": "Tự động chuyển sang đường khác mà không gián đoạn khi một thiết bị chuyển mạch gặp lỗi."
      },
      {
        "key": "C",
        "text": "Hiệu suất sử dụng đường truyền đạt 100% ngay cả khi người dùng ngừng gửi dữ liệu."
      },
      {
        "key": "D",
        "text": "Không tốn bất kỳ thời gian nào để thiết lập kết nối trước khi gửi bit đầu tiên."
      }
    ],
    "correctKey": "A",
    "correctText": "Kênh được thiết lập sẵn và tài nguyên dành riêng nên trễ chuyển mạch rất thấp và đảm bảo chất lượng dịch vụ (QoS).",
    "explanation": "Slide 42 nêu 2 ưu điểm chính của chuyển mạch kênh: trễ chuyển mạch rất thấp (do kênh đã thiết lập sẵn) và đảm bảo QoS (tài nguyên dành riêng, không đổi). Nhược điểm là lãng phí tài nguyên khi rỗi và phải bắt đầu lại quá trình nếu có lỗi trên thiết bị chuyển mạch khi đang truyền (Slide 45).",
    "trapNote": ""
  },
  {
    "id": "C1-18",
    "num": 18,
    "chapter": "C1",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 38, 40, 51",
    "topic": "Dung lượng và thời gian chuyển mạch kênh",
    "question": "Một đường truyền chuyển mạch kênh có tổng băng thông 20 Mbps, mỗi kết nối được cấp cố định 2 Mbps. Thời gian thiết lập kênh là 0,5 giây. Để truyền một tệp 1 MB (1 MB = 8 × 10⁶ bit), bỏ qua trễ lan truyền, xử lý và hủy kênh, số kết nối đồng thời tối đa và tổng thời gian cần thiết lần lượt là:",
    "options": [
      {
        "key": "A",
        "text": "Tối đa 20 kết nối; tổng thời gian 1,0 giây."
      },
      {
        "key": "B",
        "text": "Tối đa 10 kết nối; tổng thời gian 4,0 giây."
      },
      {
        "key": "C",
        "text": "Tối đa 10 kết nối; tổng thời gian 0,9 giây."
      },
      {
        "key": "D",
        "text": "Tối đa 10 kết nối; tổng thời gian 4,5 giây."
      }
    ],
    "correctKey": "D",
    "correctText": "Tối đa 10 kết nối; tổng thời gian 4,5 giây.",
    "explanation": "Bước 1: Số kết nối đồng thời tối đa = 20 Mbps / 2 Mbps = 10 kết nối. Bước 2: Thời gian truyền dữ liệu trên kênh riêng 2 Mbps là d_trans = (8 × 10⁶ bit) / (2 × 10⁶ bps) = 4,0 s. Bước 3: Tổng thời gian = thời gian thiết lập kênh + d_trans = 0,5 + 4,0 = 4,5 giây.",
    "trapNote": ""
  },
  {
    "id": "C1-19",
    "num": 19,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 46",
    "topic": "Cấu trúc gói tin (packet)",
    "question": "Trong chuyển mạch gói, thành phần nào của gói tin chứa địa chỉ, số thứ tự để thiết bị chuyển mạch dựa vào đó chuyển tiếp gói tin?",
    "options": [
      {
        "key": "A",
        "text": "Phần dữ liệu (payload)."
      },
      {
        "key": "B",
        "text": "Phần tiêu đề (header)."
      },
      {
        "key": "C",
        "text": "Phần đuôi (trailer)."
      },
      {
        "key": "D",
        "text": "Hàng đợi (queue)."
      }
    ],
    "correctKey": "B",
    "correctText": "Phần tiêu đề (header).",
    "explanation": "Theo Slide 46, gói tin (packet) gồm: phần tiêu đề (header – chứa địa chỉ, số thứ tự,...), phần dữ liệu (payload), và phần đuôi (trailer – mã kiểm tra lỗi, có thể có hoặc không). Thiết bị chuyển mạch đọc phần tiêu đề để quyết định chuyển tiếp gói tin.",
    "trapNote": ""
  },
  {
    "id": "C1-20",
    "num": 20,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 48",
    "topic": "Unicast, Multicast và Broadcast",
    "question": "Cách thức chuyển tiếp gói tin tới MỘT NHÓM các nút mạng được gọi là gì?",
    "options": [
      {
        "key": "A",
        "text": "Unicast."
      },
      {
        "key": "B",
        "text": "Broadcast."
      },
      {
        "key": "C",
        "text": "Multicast."
      },
      {
        "key": "D",
        "text": "Store-and-forward."
      }
    ],
    "correctKey": "C",
    "correctText": "Multicast.",
    "explanation": "Slide 48 phân biệt rõ 3 cách thức chuyển tiếp gói tin: Unicast (tới 1 nút mạng), Multicast (tới một nhóm các nút mạng) và Broadcast (tới tất cả các nút trong mạng).",
    "trapNote": ""
  },
  {
    "id": "C1-21",
    "num": 21,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 49",
    "topic": "Đặc điểm chuyển mạch gói",
    "question": "Hệ quả nào sau đây có thể xảy ra do mỗi gói tin trong mạng chuyển mạch gói được xử lý độc lập?",
    "options": [
      {
        "key": "A",
        "text": "Các gói tin của cùng một thông điệp có thể tới đích theo các đường khác nhau và không còn đúng thứ tự ban đầu."
      },
      {
        "key": "B",
        "text": "Mỗi cặp nguồn–đích được cấp cố định một kênh vật lý không đổi suốt phiên làm việc."
      },
      {
        "key": "C",
        "text": "Nếu một nút khác đang gửi dữ liệu, tất cả các nút còn lại bị cấm dùng bộ nhớ của router."
      },
      {
        "key": "D",
        "text": "Gói tin bắt buộc phải hủy kênh trước khi gói tin tiếp theo được gửi đi."
      }
    ],
    "correctKey": "A",
    "correctText": "Các gói tin của cùng một thông điệp có thể tới đích theo các đường khác nhau và không còn đúng thứ tự ban đầu.",
    "explanation": "Slide 49 chỉ rõ trong chuyển mạch gói, mỗi gói tin có thể được xử lý độc lập nên các gói có thể đi theo các tuyến khác nhau và tới đích không đúng thứ tự. Tài nguyên đường truyền và bộ nhớ thiết bị chuyển mạch được dùng chung cho mọi kết nối.",
    "trapNote": ""
  },
  {
    "id": "C1-22",
    "num": 22,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 50",
    "topic": "Cơ chế Store-and-Forward",
    "question": "Nguyên lý \"store and forward\" (lưu và chuyển tiếp) tại thiết bị chuyển mạch gói có nghĩa là gì?",
    "options": [
      {
        "key": "A",
        "text": "Router chuyển tiếp ngay lập tức bit đầu tiên của gói tin ngay khi vừa nhận được bit đó."
      },
      {
        "key": "B",
        "text": "Router phải nhận được toàn bộ gói tin vào bộ nhớ rồi mới kiểm tra và bắt đầu chuyển tiếp gói tin ra liên kết tiếp theo."
      },
      {
        "key": "C",
        "text": "Router lưu vĩnh viễn mọi gói tin để máy chủ tải lại sau nhiều ngày."
      },
      {
        "key": "D",
        "text": "Router chỉ lưu phần header và loại bỏ phần payload trước khi chuyển tiếp."
      }
    ],
    "correctKey": "B",
    "correctText": "Router phải nhận được toàn bộ gói tin vào bộ nhớ rồi mới kiểm tra và bắt đầu chuyển tiếp gói tin ra liên kết tiếp theo.",
    "explanation": "Theo Slide 50, thiết bị chuyển mạch theo cơ chế store-and-forward chỉ chuyển tiếp gói tin khi đã nhận được TOÀN BỘ gói tin đó. Thời gian xử lý gói tin (d_proc) để kiểm tra lỗi và quyết định cổng ra thường rất nhỏ so với trễ truyền tin.",
    "trapNote": ""
  },
  {
    "id": "C1-23",
    "num": 23,
    "chapter": "C1",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 50, 62",
    "topic": "Store-and-forward một gói qua N liên kết",
    "question": "Một gói tin kích thước L = 10 000 bit được gửi từ A tới B đi qua 2 router trung gian (tức là 3 liên kết nối tiếp). Mỗi liên kết có băng thông R = 2 Mbps. Bỏ qua d_prop, d_proc và d_queue, tổng thời gian từ lúc bit đầu tiên rời A đến khi bit cuối cùng tới B là:",
    "options": [
      {
        "key": "A",
        "text": "5 ms."
      },
      {
        "key": "B",
        "text": "10 ms."
      },
      {
        "key": "C",
        "text": "20 ms."
      },
      {
        "key": "D",
        "text": "15 ms."
      }
    ],
    "correctKey": "D",
    "correctText": "15 ms.",
    "explanation": "Áp dụng công thức store-and-forward cho 1 gói tin đi qua N liên kết cùng tốc độ R: d = N × (L / R). Với N = 3 (2 router ⇒ 3 chặng liên kết), L = 10 000 bit, R = 2 × 10⁶ bps: L/R = 10 000 / 2 000 000 = 0,005 s = 5 ms. Vậy tổng thời gian = 3 × 5 ms = 15 ms.",
    "trapNote": "Bẫy đếm số router vs số liên kết: đi qua k router trung gian nghĩa là có N = k + 1 liên kết nối tiếp (2 router ⇒ N = 3 liên kết, KHÔNG phải 2)."
  },
  {
    "id": "C1-24",
    "num": 24,
    "chapter": "C1",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 50, 62",
    "topic": "Store-and-forward nhiều gói tin (pipelining)",
    "question": "Một thông điệp 3 × 10⁶ bit được chia thành 3 gói tin bằng nhau (mỗi gói L = 10⁶ bit) gửi qua 2 liên kết nối tiếp (1 router trung gian), mỗi liên kết có tốc độ R = 2 Mbps. Bỏ qua header, d_prop, d_proc và d_queue. Tổng thời gian để toàn bộ 3 gói tin tới đích là:",
    "options": [
      {
        "key": "A",
        "text": "2,0 giây."
      },
      {
        "key": "B",
        "text": "3,0 giây."
      },
      {
        "key": "C",
        "text": "1,5 giây."
      },
      {
        "key": "D",
        "text": "2,5 giây."
      }
    ],
    "correctKey": "A",
    "correctText": "2,0 giây.",
    "explanation": "Thời gian truyền 1 gói trên 1 liên kết: L/R = 10⁶ / (2 × 10⁶) = 0,5 s. Theo pipeline store-and-forward cho P gói qua N liên kết cùng tốc độ: T = (N + P − 1) × (L/R) = (2 + 3 − 1) × 0,5 = 4 × 0,5 = 2,0 giây (gói 1 tới đích tại t = 1,0 s; gói 2 tại 1,5 s; gói 3 tại 2,0 s). Nếu không chia gói mà gửi nguyên khối 3 Mb sẽ tốn 2 × 1,5 = 3,0 giây.",
    "trapNote": ""
  },
  {
    "id": "C1-25",
    "num": 25,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 51",
    "topic": "Hiệu quả chia sẻ – Chuyển mạch gói vs kênh",
    "question": "Trong ví dụ trên Slide 51 (đường truyền 10 Mb/s, mỗi người dùng khi truyền cần 1 Mb/s và chỉ truyền 10% tổng thời gian), nhận xét nào sau đây là ĐÚNG?",
    "options": [
      {
        "key": "A",
        "text": "Chuyển mạch kênh hỗ trợ tối đa 30 người dùng đồng thời."
      },
      {
        "key": "B",
        "text": "Chuyển mạch gói có thể phục vụ 30 người dùng đồng thời với xác suất vượt quá 10 người cùng truyền chỉ ~0,0001."
      },
      {
        "key": "C",
        "text": "Chuyển mạch gói chắc chắn luôn đảm bảo xác suất tắc nghẽn bằng 0 tuyệt đối."
      },
      {
        "key": "D",
        "text": "Chuyển mạch kênh tận dụng tốt băng thông hơn khi lưu lượng của người dùng mang tính đột biến (không liên tục)."
      }
    ],
    "correctKey": "B",
    "correctText": "Chuyển mạch gói có thể phục vụ 30 người dùng đồng thời với xác suất vượt quá 10 người cùng truyền chỉ ~0,0001.",
    "explanation": "Theo Slide 51: chuyển mạch kênh chỉ cấp phát tối đa 10/1 = 10 người dùng đồng thời (dù họ nghỉ 90% thời gian). Chuyển mạch gói cho phép 30 người dùng chia sẻ chung vì xác suất có hơn 10 người đồng thời truyền rất nhỏ (~0,0001), tăng mạnh số lượng người dùng phục vụ.",
    "trapNote": ""
  },
  {
    "id": "C1-26",
    "num": 26,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 52–57",
    "topic": "Hàng đợi và mất gói tin",
    "question": "Trong mạng chuyển mạch gói, hiện tượng mất gói tin (packet loss) tại router xảy ra trực tiếp do nguyên nhân nào được nêu ở Slide 57?",
    "options": [
      {
        "key": "A",
        "text": "Do độ dài vật lý của đường truyền vượt quá 100 mét."
      },
      {
        "key": "B",
        "text": "Do router không có khả năng đọc địa chỉ đích trong phần header."
      },
      {
        "key": "C",
        "text": "Do phần mềm ứng dụng chưa cài đặt giao thức HTTP."
      },
      {
        "key": "D",
        "text": "Do kích thước hàng đợi (bộ đệm) có hạn, nên gói tin đến khi hàng đợi đã đầy sẽ bị loại bỏ."
      }
    ],
    "correctKey": "D",
    "correctText": "Do kích thước hàng đợi (bộ đệm) có hạn, nên gói tin đến khi hàng đợi đã đầy sẽ bị loại bỏ.",
    "explanation": "Slide 57 nêu hai ý cốt lõi về mất gói tin: kích thước hàng đợi (queue) có hạn, và gói tin tới khi hàng đợi đã đầy sẽ bị mất (bị drop).",
    "trapNote": ""
  },
  {
    "id": "C1-27",
    "num": 27,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 58",
    "topic": "MTU (Maximum Transmission Unit)",
    "question": "Thông số MTU (Maximum Transmission Unit) được bài giảng giải thích bằng hình ảnh ví von nào?",
    "options": [
      {
        "key": "A",
        "text": "Số lượng xe tối đa có thể đi qua trạm thu phí trong 1 giờ."
      },
      {
        "key": "B",
        "text": "Vận tốc tối đa của tín hiệu ánh sáng trong sợi cáp quang."
      },
      {
        "key": "C",
        "text": "Kích thước lớn nhất của gói tin được phép truyền trên đường truyền — giống quy định đường cho xe trọng tải tối đa mấy tấn."
      },
      {
        "key": "D",
        "text": "Số lượng thiết bị tối đa được phép kết nối vào một switch."
      }
    ],
    "correctKey": "C",
    "correctText": "Kích thước lớn nhất của gói tin được phép truyền trên đường truyền — giống quy định đường cho xe trọng tải tối đa mấy tấn.",
    "explanation": "Slide 58 định nghĩa MTU (Maximum Transmission Unit) là kích thước lớn nhất của gói tin được phép truyền trên đường truyền, được ví von như 'đường cho xe trọng tải mấy tấn'.",
    "trapNote": ""
  },
  {
    "id": "C1-28",
    "num": 28,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 59–61",
    "topic": "Thông lượng và nút thắt cổ chai",
    "question": "Khái niệm nào sau đây định nghĩa ĐÚNG về \"nút thắt cổ chai\" (bottleneck) trong mạng máy tính?",
    "options": [
      {
        "key": "A",
        "text": "Là điểm tại đó làm giới hạn thông lượng trên toàn tuyến đường truyền."
      },
      {
        "key": "B",
        "text": "Là nút mạng có tốc độ băng thông lớn nhất trong mạng lõi."
      },
      {
        "key": "C",
        "text": "Là nơi lưu trữ bản sao lưu dữ liệu của máy chủ web."
      },
      {
        "key": "D",
        "text": "Là giao thức giúp tăng tốc độ lan truyền tín hiệu vượt quá tốc độ ánh sáng."
      }
    ],
    "correctKey": "A",
    "correctText": "Là điểm tại đó làm giới hạn thông lượng trên toàn tuyến đường truyền.",
    "explanation": "Slide 59–60 định nghĩa thông lượng (throughput) là tốc độ truyền bit (bps) qua một điểm (tức thời hoặc trung bình). Nút thắt cổ chai (bottleneck) là liên kết/điểm có năng lực thấp nhất làm giới hạn thông lượng của cả đường truyền end-to-end.",
    "trapNote": ""
  },
  {
    "id": "C1-29",
    "num": 29,
    "chapter": "C1",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 60",
    "topic": "Thông lượng nút thắt 1 cặp server–client",
    "question": "Một máy chủ có đường truyền ra Rs = 50 Mbps gửi một tệp kích thước 100 MB (quy ước 1 MB = 10⁶ byte = 8 × 10⁶ bit) tới máy khách có đường truyền vào Rc = 20 Mbps. Đường truyền lõi ở giữa có băng thông 10 Gbps. Bỏ qua mọi độ trễ khác và tiêu đề gói tin, thời gian tối thiểu để truyền xong tệp là:",
    "options": [
      {
        "key": "A",
        "text": "5 giây."
      },
      {
        "key": "B",
        "text": "16 giây."
      },
      {
        "key": "C",
        "text": "40 giây."
      },
      {
        "key": "D",
        "text": "20 giây."
      }
    ],
    "correctKey": "C",
    "correctText": "40 giây.",
    "explanation": "Bước 1: Nút thắt cổ chai của tuyến 1 cặp là min(Rs, Rc) = min(50, 20) = 20 Mbps (đường lõi 10 Gbps không phải nút thắt). Bước 2: Kích thước tệp theo bit = 100 × 8 × 10⁶ = 800 Mb. Bước 3: Thời gian truyền tối thiểu = 800 Mb / 20 Mbps = 40 giây.",
    "trapNote": ""
  },
  {
    "id": "C1-30",
    "num": 30,
    "chapter": "C1",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 60–61",
    "topic": "Nút thắt cổ chai chia sẻ nhiều kết nối",
    "question": "Có 10 cặp máy chủ–máy khách cùng tải tệp đồng thời qua một liên kết mạng lõi dùng chung có băng thông R = 100 Mbps. Mỗi máy chủ có Rs = 25 Mbps, mỗi máy khách có Rc = 15 Mbps. Giả sử băng thông lõi chia đều cho 10 kết nối, thông lượng tối đa mỗi kết nối đạt được là:",
    "options": [
      {
        "key": "A",
        "text": "15 Mbps."
      },
      {
        "key": "B",
        "text": "10 Mbps."
      },
      {
        "key": "C",
        "text": "25 Mbps."
      },
      {
        "key": "D",
        "text": "100 Mbps."
      }
    ],
    "correctKey": "B",
    "correctText": "10 Mbps.",
    "explanation": "Khi N = 10 kết nối chia sẻ chung đường truyền lõi R = 100 Mbps, phần băng thông lõi tối đa cho mỗi kết nối là R / N = 100 / 10 = 10 Mbps. Do đó thông lượng mỗi kết nối bị giới hạn bởi min(Rs, Rc, R/N) = min(25, 15, 10) = 10 Mbps.",
    "trapNote": "Bẫy chia sẻ đường lõi: rất nhiều thí sinh chỉ lấy min(Rs, Rc) = 15 Mbps mà quên kiểm tra phần băng thông chia đều R/N trên liên kết lõi dùng chung!"
  },
  {
    "id": "C1-31",
    "num": 31,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 33, 62",
    "topic": "Phân biệt d_trans và d_prop",
    "question": "Phát biểu nào sau đây phân biệt ĐÚNG giữa trễ truyền tin (d_trans) và trễ lan truyền (d_prop)?",
    "options": [
      {
        "key": "A",
        "text": "d_trans phụ thuộc vào độ dài đường truyền vật lý, còn d_prop phụ thuộc vào kích thước gói tin."
      },
      {
        "key": "B",
        "text": "Tăng băng thông R sẽ làm giảm cả d_trans lẫn d_prop theo cùng một tỉ lệ."
      },
      {
        "key": "C",
        "text": "d_trans và d_prop hoàn toàn giống nhau vì đều là thời gian từ bit đầu đến bit cuối."
      },
      {
        "key": "D",
        "text": "d_trans = L/R là thời gian đẩy toàn bộ gói tin lên đường truyền; d_prop = d/s là thời gian 1 bit lan truyền vật lý từ đầu này sang đầu kia."
      }
    ],
    "correctKey": "D",
    "correctText": "d_trans = L/R là thời gian đẩy toàn bộ gói tin lên đường truyền; d_prop = d/s là thời gian 1 bit lan truyền vật lý từ đầu này sang đầu kia.",
    "explanation": "Theo Slide 33 và 62: d_trans = L/R phụ thuộc vào kích thước gói tin L (bit) và băng thông R (bps); d_prop = d/s phụ thuộc vào khoảng cách vật lý d (m) và tốc độ lan truyền tín hiệu s (~2 × 10⁸ m/s). Nâng cấp băng thông R chỉ giảm d_trans chứ KHÔNG giảm d_prop.",
    "trapNote": "Bẫy kinh điển: tăng băng thông R (vd từ 10 Mbps lên 1 Gbps) KHÔNG làm gói tin 'chạy nhanh hơn' trên dây — nó chỉ giảm d_trans (đẩy gói lên nhanh hơn), còn d_prop = d/s giữ nguyên!"
  },
  {
    "id": "C1-32",
    "num": 32,
    "chapter": "C1",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 62",
    "topic": "Tính d_trans và d_prop",
    "question": "Một gói tin có kích thước L = 1 500 byte (12 000 bit) được truyền qua liên kết có băng thông R = 10 Mbps, chiều dài d = 200 km (= 2 × 10⁵ m) và tốc độ lan truyền tín hiệu s = 2 × 10⁸ m/s. Tổng (d_trans + d_prop) bằng:",
    "options": [
      {
        "key": "A",
        "text": "2,2 ms."
      },
      {
        "key": "B",
        "text": "1,15 ms."
      },
      {
        "key": "C",
        "text": "1,2 ms."
      },
      {
        "key": "D",
        "text": "3,2 ms."
      }
    ],
    "correctKey": "A",
    "correctText": "2,2 ms.",
    "explanation": "Bước 1: Đổi kích thước gói sang bit: L = 1 500 × 8 = 12 000 bit. Bước 2: d_trans = L/R = 12 000 / 10⁷ = 0,0012 s = 1,2 ms. Bước 3: d_prop = d/s = (2 × 10⁵) / (2 × 10⁸) = 0,001 s = 1,0 ms. Bước 4: Tổng d_trans + d_prop = 1,2 + 1,0 = 2,2 ms.",
    "trapNote": ""
  },
  {
    "id": "C1-33",
    "num": 33,
    "chapter": "C1",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 62",
    "topic": "Chiều dài liên kết khi d_trans = d_prop",
    "question": "Xét một liên kết có băng thông R = 100 Mbps và tốc độ lan truyền tín hiệu s = 2 × 10⁸ m/s. Với gói tin kích thước L = 1 000 bit, chiều dài d của liên kết là bao nhiêu để d_trans = d_prop?",
    "options": [
      {
        "key": "A",
        "text": "200 m."
      },
      {
        "key": "B",
        "text": "2 km."
      },
      {
        "key": "C",
        "text": "20 km."
      },
      {
        "key": "D",
        "text": "500 m."
      }
    ],
    "correctKey": "B",
    "correctText": "2 km.",
    "explanation": "Bước 1: d_trans = L/R = 1 000 / 10⁸ = 10⁻⁵ s = 10 μs. Bước 2: Để d_prop = d_trans thì d/s = 10⁻⁵ s ⇒ d = s × 10⁻⁵ = (2 × 10⁸ m/s) × 10⁻⁵ s = 2 000 m = 2 km.",
    "trapNote": ""
  },
  {
    "id": "C1-34",
    "num": 34,
    "chapter": "C1",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 62–63",
    "topic": "Tổng độ trễ 4 thành phần tại nút mạng",
    "question": "Một gói tin kích thước L = 1 000 byte (8 000 bit) đi qua một liên kết ra có băng thông R = 4 Mbps, chiều dài d = 400 km, tốc độ tín hiệu s = 2 × 10⁸ m/s. Biết trễ xử lý d_proc = 0,05 ms và trễ hàng đợi d_queue = 0,45 ms. Tổng độ trễ nút d_nodal là:",
    "options": [
      {
        "key": "A",
        "text": "2,5 ms."
      },
      {
        "key": "B",
        "text": "4,0 ms."
      },
      {
        "key": "C",
        "text": "4,5 ms."
      },
      {
        "key": "D",
        "text": "5,0 ms."
      }
    ],
    "correctKey": "C",
    "correctText": "4,5 ms.",
    "explanation": "Bước 1: d_trans = L/R = 8 000 / (4 × 10⁶) = 0,002 s = 2,0 ms. Bước 2: d_prop = d/s = (4 × 10⁵) / (2 × 10⁸) = 0,002 s = 2,0 ms. Bước 3: Tổng 4 thành phần độ trễ: d_nodal = d_proc + d_queue + d_trans + d_prop = 0,05 + 0,45 + 2,0 + 2,0 = 4,5 ms.",
    "trapNote": ""
  },
  {
    "id": "C1-35",
    "num": 35,
    "chapter": "C1",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 64",
    "topic": "Hệ số lưu lượng La/R",
    "question": "Liên kết ra của một router có băng thông R = 10 Mbps. Trung bình mỗi giây có a = 800 gói tin đến hàng đợi, mỗi gói có kích thước L = 1 250 byte. Giá trị hệ số lưu lượng (cường độ lưu lượng) La/R là bao nhiêu và trạng thái trễ hàng đợi như thế nào?",
    "options": [
      {
        "key": "A",
        "text": "La/R = 0,1; trễ hàng đợi rất nhỏ."
      },
      {
        "key": "B",
        "text": "La/R = 8,0; trễ hàng đợi rất nhỏ."
      },
      {
        "key": "C",
        "text": "La/R = 1,25; trễ vô cùng và mất gói tin."
      },
      {
        "key": "D",
        "text": "La/R = 0,8; đã tiệm cận 1 nên trễ hàng đợi bắt đầu tăng lớn."
      }
    ],
    "correctKey": "D",
    "correctText": "La/R = 0,8; đã tiệm cận 1 nên trễ hàng đợi bắt đầu tăng lớn.",
    "explanation": "Bước 1: Đổi kích thước gói sang bit: L = 1 250 × 8 = 10 000 bit. Bước 2: Tính La/R = (10 000 × 800) / (10 × 10⁶) = 8 000 000 / 10 000 000 = 0,8. Theo Slide 64: khi La/R ~ 0 trễ nhỏ; khi La/R → 1 trễ hàng đợi lớn; khi La/R > 1 trễ vô cùng (mất gói). Vì 0,8 tiệm cận 1 nên trễ hàng đợi lớn.",
    "trapNote": "Bẫy đơn vị byte vs bit & ngưỡng La/R: phải đổi L từ byte sang bit (nhân 8) trước khi chia R (bps). Quên nhân 8 sẽ ra nhầm 0,1! Và nhớ La/R > 1 là trễ vô cùng/mất gói."
  },
  {
    "id": "C1-36",
    "num": 36,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 66–69",
    "topic": "Nguyên tắc phân tầng (chia để trị)",
    "question": "Trong kiến trúc phân tầng, phát biểu nào sau đây phản ánh ĐÚNG mối quan hệ giữa các tầng?",
    "options": [
      {
        "key": "A",
        "text": "Mỗi tầng cung cấp dịch vụ cho tầng trên, sử dụng dịch vụ của tầng dưới và độc lập với các tầng còn lại."
      },
      {
        "key": "B",
        "text": "Tầng dưới phải biết rõ thuật toán chi tiết bên trong của tầng trên thì mới truyền được bit."
      },
      {
        "key": "C",
        "text": "Mỗi tầng chỉ được phép có đúng một chức năng và một giao thức duy nhất."
      },
      {
        "key": "D",
        "text": "Phân tầng làm cho việc thiết kế, nâng cấp và tái sử dụng trở nên phức tạp hơn so với thiết kế nguyên khối."
      }
    ],
    "correctKey": "A",
    "correctText": "Mỗi tầng cung cấp dịch vụ cho tầng trên, sử dụng dịch vụ của tầng dưới và độc lập với các tầng còn lại.",
    "explanation": "Slide 69 nêu rõ mỗi tầng có thể có một hoặc nhiều chức năng, triển khai dịch vụ, cung cấp dịch vụ cho tầng trên, sử dụng dịch vụ tầng dưới và độc lập với các tầng còn lại. Lợi ích: dễ thiết kế/triển khai, dễ tái sử dụng và dễ nâng cấp.",
    "trapNote": ""
  },
  {
    "id": "C1-37",
    "num": 37,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 70",
    "topic": "Điểm truy cập dịch vụ SAP và API",
    "question": "Dưới góc độ lập trình, điểm truy cập dịch vụ (SAP – Service Access Point) giữa tầng trên và tầng dưới tương ứng với khái niệm nào?",
    "options": [
      {
        "key": "A",
        "text": "Tên miền DNS của máy chủ ứng dụng."
      },
      {
        "key": "B",
        "text": "Bộ định tuyến biên kết nối LAN với ISP."
      },
      {
        "key": "C",
        "text": "API (Application Programming Interface), nơi tên hàm/tham số không đổi còn cách cài đặt bên trong có thể thay đổi."
      },
      {
        "key": "D",
        "text": "Cáp xoắn đôi hoặc sợi quang vật lý."
      }
    ],
    "correctKey": "C",
    "correctText": "API (Application Programming Interface), nơi tên hàm/tham số không đổi còn cách cài đặt bên trong có thể thay đổi.",
    "explanation": "Slide 70 giải thích SAP là điểm trừu tượng tại đó tầng trên sử dụng dịch vụ tầng dưới mà không cần quan tâm cách thức thực hiện. Dưới góc nhìn lập trình, SAP cung cấp API chuẩn: tên hàm và cách truyền đối số không đổi, nội dung thực thi bên trong có thể thay đổi linh hoạt.",
    "trapNote": ""
  },
  {
    "id": "C1-38",
    "num": 38,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 71–72",
    "topic": "PDU, Encapsulation và Decapsulation",
    "question": "Trong quá trình đóng gói (Encapsulation) và mở gói (Decapsulation) dữ liệu giữa các tầng, nhận định nào là ĐÚNG?",
    "options": [
      {
        "key": "A",
        "text": "Bên gửi cắt bỏ phần tiêu đề ở mỗi tầng; bên nhận thêm dần phần tiêu đề vào dữ liệu."
      },
      {
        "key": "B",
        "text": "Bên gửi thêm tiêu đề (header) và chuyển xuống tầng dưới; bên nhận đọc tiêu đề, tách tiêu đề rồi chuyển lên tầng trên."
      },
      {
        "key": "C",
        "text": "Chỉ có tầng ứng dụng mới có phần tiêu đề (header), các tầng dưới không thêm thông tin điều khiển."
      },
      {
        "key": "D",
        "text": "PDU tại hai tầng đồng cấp của bên gửi và bên nhận bắt buộc phải có khuôn dạng hoàn toàn khác nhau."
      }
    ],
    "correctKey": "B",
    "correctText": "Bên gửi thêm tiêu đề (header) và chuyển xuống tầng dưới; bên nhận đọc tiêu đề, tách tiêu đề rồi chuyển lên tầng trên.",
    "explanation": "Slide 71–73: mỗi tầng chia dữ liệu thành PDU (Header + Payload). Bên gửi thêm header phục vụ tầng tương ứng và chuyển xuống dưới (Encapsulation). Bên nhận xử lý dựa trên header, tách header và chuyển payload lên tầng trên (Decapsulation). PDU tại hai tầng đồng cấp phải giống nhau để hiểu nhau.",
    "trapNote": ""
  },
  {
    "id": "C1-39",
    "num": 39,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 73–74",
    "topic": "Định nghĩa giao thức mạng",
    "question": "Theo định nghĩa trong Slide 73, giao thức mạng (Network protocol) quy định những yếu tố nào?",
    "options": [
      {
        "key": "A",
        "text": "Chỉ quy định tốc độ đồng hồ CPU của máy tính gửi dữ liệu."
      },
      {
        "key": "B",
        "text": "Chỉ quy định độ dài tối đa của cáp đồng và cáp quang trong tòa nhà."
      },
      {
        "key": "C",
        "text": "Chỉ quy định tên người dùng và mật khẩu đăng nhập hệ điều hành."
      },
      {
        "key": "D",
        "text": "Khuôn dạng, ngữ nghĩa, thứ tự các thông điệp gửi/nhận giữa các nút mạng và các hành vi khi trao đổi các thông điệp đó."
      }
    ],
    "correctKey": "D",
    "correctText": "Khuôn dạng, ngữ nghĩa, thứ tự các thông điệp gửi/nhận giữa các nút mạng và các hành vi khi trao đổi các thông điệp đó.",
    "explanation": "Slide 73 định nghĩa nguyên văn giao thức mạng là tập hợp các quy tắc quy định khuôn dạng, ngữ nghĩa, thứ tự các thông điệp được gửi và nhận giữa các nút mạng và các hành vi khi trao đổi các thông điệp đó.",
    "trapNote": ""
  },
  {
    "id": "C1-40",
    "num": 40,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 76",
    "topic": "Truyền thông hướng liên kết vs không liên kết",
    "question": "Đặc trưng nào sau đây mô tả ĐÚNG truyền thông hướng không liên kết (connectionless)?",
    "options": [
      {
        "key": "A",
        "text": "Không thiết lập liên kết trước, chỉ có giai đoạn truyền dữ liệu, không tin cậy và hoạt động theo kiểu \"best effort\"."
      },
      {
        "key": "B",
        "text": "Gồm 3 giai đoạn: thiết lập liên kết, truyền dữ liệu và hủy liên kết."
      },
      {
        "key": "C",
        "text": "Đảm bảo tuyệt đối bên nhận luôn nhận đúng và đủ mọi dữ liệu theo thứ tự."
      },
      {
        "key": "D",
        "text": "Luôn cấp phát một dải tần số riêng biệt giống chuyển mạch kênh FDM."
      }
    ],
    "correctKey": "A",
    "correctText": "Không thiết lập liên kết trước, chỉ có giai đoạn truyền dữ liệu, không tin cậy và hoạt động theo kiểu \"best effort\".",
    "explanation": "Theo Slide 76: hướng liên kết (connection-oriented) có 3 giai đoạn (thiết lập, truyền, hủy) và tin cậy; còn hướng không liên kết (connectionless) KHÔNG thiết lập liên kết, chỉ truyền dữ liệu, không tin cậy và truyền ngay theo khả năng tối đa ('best effort').",
    "trapNote": "Bẫy 'best effort': 'best effort' (cố gắng hết sức) trong mạng máy tính nghĩa là KHÔNG cam kết độ tin cậy — gói vẫn có thể mất hoặc sai thứ tự."
  },
  {
    "id": "C1-41",
    "num": 41,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 78",
    "topic": "Chức năng các tầng mô hình OSI",
    "question": "Trong mô hình OSI 7 tầng, hai tầng chịu trách nhiệm \"mã hóa/nén/chuyển đổi dữ liệu\" và \"quản lý, đồng bộ hóa phiên làm việc\" lần lượt là:",
    "options": [
      {
        "key": "A",
        "text": "Tầng Mạng (Network) và Tầng Liên kết dữ liệu (Data Link)."
      },
      {
        "key": "B",
        "text": "Tầng Giao vận (Transport) và Tầng Mạng (Network)."
      },
      {
        "key": "C",
        "text": "Tầng Trình diễn (Presentation) và Tầng Phiên (Session)."
      },
      {
        "key": "D",
        "text": "Tầng Vật lý (Physical) và Tầng Ứng dụng (Application)."
      }
    ],
    "correctKey": "C",
    "correctText": "Tầng Trình diễn (Presentation) và Tầng Phiên (Session).",
    "explanation": "Theo Slide 78: tầng Presentation (Trình diễn) đảm nhận biểu diễn dữ liệu ứng dụng như mã hóa, nén, chuyển đổi; tầng Session (Phiên) quản lý phiên làm việc, đồng bộ hóa phiên và khôi phục quá trình trao đổi dữ liệu.",
    "trapNote": ""
  },
  {
    "id": "C1-42",
    "num": 42,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 79–80",
    "topic": "So sánh mô hình OSI và TCP/IP",
    "question": "Nhận định nào sau đây ĐÚNG khi so sánh mô hình OSI và mô hình TCP/IP (Internet)?",
    "options": [
      {
        "key": "A",
        "text": "OSI là mô hình đang chạy thực tế trên toàn bộ Internet, còn TCP/IP chỉ dùng để giảng dạy lý thuyết."
      },
      {
        "key": "B",
        "text": "TCP/IP tách riêng 3 tầng trên của OSI thành 5 tầng độc lập nhau."
      },
      {
        "key": "C",
        "text": "TCP/IP không đảm nhận bất kỳ chức năng mã hóa hay đồng bộ hóa nào của tầng ứng dụng."
      },
      {
        "key": "D",
        "text": "OSI là mô hình tham chiếu lý thuyết (không dùng thực tế); TCP/IP sử dụng rộng rãi trên thực tế và gộp 3 tầng trên của OSI thành một tầng Ứng dụng duy nhất."
      }
    ],
    "correctKey": "D",
    "correctText": "OSI là mô hình tham chiếu lý thuyết (không dùng thực tế); TCP/IP sử dụng rộng rãi trên thực tế và gộp 3 tầng trên của OSI thành một tầng Ứng dụng duy nhất.",
    "explanation": "Slide 79–80 nêu rõ: OSI là mô hình tham chiếu chức năng có ý nghĩa lớn về lý thuyết nhưng không sử dụng trực tiếp trên thực tế. TCP/IP là mô hình Internet dùng trên hầu hết hệ thống mạng, trong đó chức năng 3 tầng trên của OSI (Application, Presentation, Session) được gộp vào một tầng Application duy nhất (và lưu ý một số tài liệu ghép thêm 2 tầng dưới thành 1).",
    "trapNote": "Bẫy thực tế vs tham chiếu: OSI có 7 tầng nhưng là mô hình THAM CHIẾU LÝ THUYẾT (không triển khai nguyên bản ngoài thực tế); mô hình triển khai thực tế là TCP/IP."
  },
  {
    "id": "C1-43",
    "num": 43,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 81–83, 86",
    "topic": "Triển khai tầng trên Host, Router và Switch",
    "question": "Trong mô hình TCP/IP 5 tầng, các thiết bị đầu cuối (PC/server), router và switch lần lượt triển khai những tầng nào?",
    "options": [
      {
        "key": "A",
        "text": "PC/server: cả 5 tầng; Router: 4 tầng (đến Transport); Switch: 3 tầng (đến Network)."
      },
      {
        "key": "B",
        "text": "PC/server: 5 tầng; Router: 3 tầng dưới (Network, Link, Physical); Switch: 2 tầng dưới (Link, Physical)."
      },
      {
        "key": "C",
        "text": "Cả PC/server, Router và Switch đều bắt buộc triển khai đầy đủ 5 tầng."
      },
      {
        "key": "D",
        "text": "Router chỉ triển khai 1 tầng Physical, còn Switch triển khai đầy đủ đến Application."
      }
    ],
    "correctKey": "B",
    "correctText": "PC/server: 5 tầng; Router: 3 tầng dưới (Network, Link, Physical); Switch: 2 tầng dưới (Link, Physical).",
    "explanation": "Theo sơ đồ Slide 82–83 và Slide 86: nút đầu cuối (source/destination) triển khai đủ 5 tầng (Application, Transport, Network, Link, Physical); router triển khai 3 tầng dưới (Network, Link, Physical); switch triển khai 2 tầng dưới (Link, Physical).",
    "trapNote": "Bẫy số tầng thiết bị trung gian: Router KHÔNG có tầng Transport/Application (chỉ đến tầng Network – 3 tầng dưới); Switch chỉ đến tầng Link (2 tầng dưới)."
  },
  {
    "id": "C1-44",
    "num": 44,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 84–85",
    "topic": "Tên gọi PDU qua các tầng TCP/IP",
    "question": "Thứ tự đúng tên gọi của đơn vị dữ liệu giao thức (PDU) khi đi từ tầng Ứng dụng xuống tầng Liên kết dữ liệu trong mô hình TCP/IP là:",
    "options": [
      {
        "key": "A",
        "text": "Frame → Datagram → Segment → Message."
      },
      {
        "key": "B",
        "text": "Message → Datagram → Segment → Frame."
      },
      {
        "key": "C",
        "text": "Message → Segment → Datagram → Frame."
      },
      {
        "key": "D",
        "text": "Segment → Message → Frame → Datagram."
      }
    ],
    "correctKey": "C",
    "correctText": "Message → Segment → Datagram → Frame.",
    "explanation": "Slide 84–85 nêu rõ hình ảnh 'búp bê Nga Matryoshka': tầng Application tạo Message (M); tầng Transport thêm Ht tạo Segment; tầng Network thêm Hn tạo Datagram; tầng Link thêm Hl tạo Frame.",
    "trapNote": "Bẫy thứ tự PDU: tuyệt đối không đảo ngược Segment (tầng Giao vận) với Datagram (tầng Mạng). Chuẩn từ trên xuống: Message → Segment → Datagram → Frame."
  },
  {
    "id": "C1-45",
    "num": 45,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 88",
    "topic": "Kiến trúc đồng hồ cát của TCP/IP",
    "question": "Hạn chế lớn nhất của thiết kế dạng \"đồng hồ cát\" (sử dụng duy nhất giao thức IP tại tầng mạng) trong chồng giao thức TCP/IP là gì?",
    "options": [
      {
        "key": "A",
        "text": "Rất khó nâng cấp bản thân giao thức IP (ví dụ bài toán chuyển đổi từ IPv4 sang IPv6)."
      },
      {
        "key": "B",
        "text": "Không cho phép các công nghệ truyền dẫn mới ở tầng dưới kết nối vào Internet."
      },
      {
        "key": "C",
        "text": "Buộc các ứng dụng ở tầng trên phải viết lại mỗi khi thay đổi cáp mạng ở tầng vật lý."
      },
      {
        "key": "D",
        "text": "Không hỗ trợ các ứng dụng thời gian thực trên nền tảng IP như VoIP."
      }
    ],
    "correctKey": "A",
    "correctText": "Rất khó nâng cấp bản thân giao thức IP (ví dụ bài toán chuyển đổi từ IPv4 sang IPv6).",
    "explanation": "Slide 88 phân tích thiết kế 'đồng hồ cát' với duy nhất giao thức IP ở tầng mạng giúp dễ dàng kết nối công nghệ tầng dưới mới và tách rời phát triển ứng dụng tầng cao (hỗ trợ thay đổi song song trên/dưới IP). Nhược điểm chí mạng là rất khó nâng cấp chính bản thân giao thức IP (ví dụ chuyển đổi IPv4 → IPv6).",
    "trapNote": "Bẫy ưu vs nhược điểm đồng hồ cát: phần eo hẹp IP giúp thay đổi DỄ dàng cả tầng trên lẫn tầng dưới, nhưng lại khiến chính nút thắt IP RẤT KHÓ nâng cấp!"
  },
  {
    "id": "C1-46",
    "num": 46,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 89",
    "topic": "Cài đặt TCP/IP trên hệ thống mạng",
    "question": "Theo Slide 89 về việc cài đặt chồng giao thức TCP/IP trên hệ thống mạng, phát biểu nào sau đây ĐÚNG?",
    "options": [
      {
        "key": "A",
        "text": "Tầng ứng dụng giống nhau trên mọi nút, còn tầng mạng IP khác nhau trên mỗi liên kết."
      },
      {
        "key": "B",
        "text": "Tầng mạng (IP) như nhau trên mọi nút, còn tầng ứng dụng khác nhau theo ứng dụng và tầng liên kết/vật lý khác nhau theo từng liên kết."
      },
      {
        "key": "C",
        "text": "Mọi liên kết vật lý đều bắt buộc dùng chung một công nghệ tầng liên kết giống hệt nhau."
      },
      {
        "key": "D",
        "text": "Giao thức tầng giao vận chỉ cài đặt trên các bộ định tuyến trung gian."
      }
    ],
    "correctKey": "B",
    "correctText": "Tầng mạng (IP) như nhau trên mọi nút, còn tầng ứng dụng khác nhau theo ứng dụng và tầng liên kết/vật lý khác nhau theo từng liên kết.",
    "explanation": "Slide 89 tổng kết cách cài đặt TCP/IP: tầng ứng dụng & giao vận chạy trên hệ thống đầu cuối (khác nhau trên các ứng dụng); tầng mạng (IP) như nhau trên mọi nút mạng; tầng liên kết và vật lý chạy trên mọi nút và có thể khác nhau trên từng liên kết.",
    "trapNote": ""
  },
  {
    "id": "C1-47",
    "num": 47,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 96–99",
    "topic": "Định danh phân cấp và Tên miền",
    "question": "Phát biểu nào sau đây là ĐÚNG về tên miền (Domain name) trong TCP/IP?",
    "options": [
      {
        "key": "A",
        "text": "Là địa chỉ 48 bit cố định trên card mạng NIC dùng để định tuyến liên mạng."
      },
      {
        "key": "B",
        "text": "Được các bộ định tuyến (router) dùng trực tiếp để chuyển tiếp gói tin IP trên Internet."
      },
      {
        "key": "C",
        "text": "Là định danh tầng giao vận có độ dài 16 bit, ví dụ cổng 80."
      },
      {
        "key": "D",
        "text": "Là chuỗi ký tự gợi nhớ mang tính phân cấp ở tầng ứng dụng (vd: fita.vnua.edu.vn) và không được dùng làm địa chỉ khi truyền dữ liệu giữa các nút mạng."
      }
    ],
    "correctKey": "D",
    "correctText": "Là chuỗi ký tự gợi nhớ mang tính phân cấp ở tầng ứng dụng (vd: fita.vnua.edu.vn) và không được dùng làm địa chỉ khi truyền dữ liệu giữa các nút mạng.",
    "explanation": "Theo Slide 99, tên miền là định danh ở tầng ứng dụng, gồm chuỗi ký tự gợi nhớ có tính phân cấp (vd: fita.vnua.edu.vn) giúp người dùng truy cập dịch vụ. Nó KHÔNG được sử dụng làm địa chỉ truyền dữ liệu giữa các nút mạng (cần cơ chế phân giải sang địa chỉ IP).",
    "trapNote": "Bẫy tên miền: tên miền chỉ để con người dễ nhớ ở tầng Ứng dụng, KHÔNG điền vào địa chỉ định tuyến giữa các router — muốn truyền phải phân giải sang địa chỉ IP."
  },
  {
    "id": "C1-48",
    "num": 48,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 100",
    "topic": "Số hiệu cổng ứng dụng (Port)",
    "question": "Số hiệu cổng ứng dụng (Port number) có độ dài bao nhiêu bit, thuộc tầng nào, và số hiệu cổng mặc định của HTTP/FTP được nêu ví dụ trong bài giảng là gì?",
    "options": [
      {
        "key": "A",
        "text": "32 bit, tầng mạng; HTTP cổng 20, FTP cổng 80."
      },
      {
        "key": "B",
        "text": "48 bit, tầng liên kết dữ liệu; HTTP cổng 80, FTP cổng 443."
      },
      {
        "key": "C",
        "text": "16 bit, tầng giao vận; HTTP cổng 80, FTP cổng 20 và 21."
      },
      {
        "key": "D",
        "text": "128 bit, tầng ứng dụng; HTTP cổng 21, FTP cổng 80."
      }
    ],
    "correctKey": "C",
    "correctText": "16 bit, tầng giao vận; HTTP cổng 80, FTP cổng 20 và 21.",
    "explanation": "Slide 100 quy định số hiệu cổng thuộc tầng giao vận, độ dài 16 bit, dùng kèm với IP để định danh ứng dụng (ví von: IP là địa chỉ tòa nhà, Port là số phòng 410). Ví dụ trên slide: HTTP cổng 80, FTP cổng 20, 21.",
    "trapNote": ""
  },
  {
    "id": "C1-49",
    "num": 49,
    "chapter": "C1",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 101–102",
    "topic": "Địa chỉ IP và Địa chỉ MAC",
    "question": "Cặp thông số độ dài và đặc điểm nào sau đây mô tả ĐÚNG về IPv4, IPv6 và địa chỉ MAC?",
    "options": [
      {
        "key": "A",
        "text": "IPv4: 48 bit, cố định trên NIC; MAC: 32 bit, thay đổi theo mạng."
      },
      {
        "key": "B",
        "text": "IPv4: 32 bit, IPv6: 128 bit (tầng mạng, phụ thuộc từng mạng); MAC: 48 bit (tầng liên kết dữ liệu, cố định trên NIC, phạm vi mạng cục bộ)."
      },
      {
        "key": "C",
        "text": "IPv4: 16 bit; IPv6: 64 bit; MAC: 32 bit."
      },
      {
        "key": "D",
        "text": "Cả IPv4 và MAC đều có độ dài 32 bit và đều dùng ở tầng mạng."
      }
    ],
    "correctKey": "B",
    "correctText": "IPv4: 32 bit, IPv6: 128 bit (tầng mạng, phụ thuộc từng mạng); MAC: 48 bit (tầng liên kết dữ liệu, cố định trên NIC, phạm vi mạng cục bộ).",
    "explanation": "Theo Slide 101–102: Địa chỉ IP dùng ở tầng mạng, giá trị phụ thuộc từng mạng (IPv4 dài 32 bit, vd 133.113.215.10; IPv6 dài 128 bit). Địa chỉ MAC (địa chỉ vật lý) dùng ở tầng liên kết dữ liệu, dài 48 bit, cố định trên card mạng NIC, định danh máy tính trong mạng cục bộ.",
    "trapNote": "Bẫy độ dài bit: IPv4 là 32 bit (4 byte), MAC là 48 bit (6 byte), Port là 16 bit (2 byte), IPv6 là 128 bit (16 byte) — tuyệt đối không nhầm 32 bit với 48 bit!"
  },
  {
    "id": "C1-50",
    "num": 50,
    "chapter": "C1",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 104–107",
    "topic": "Tổng kết ưu và nhược điểm phân tầng",
    "question": "Nhược điểm nào sau đây của kiến trúc phân tầng và bộ giao thức TCP/IP được nêu trong Slide 107?",
    "options": [
      {
        "key": "A",
        "text": "Ẩn thông tin tầng dưới có thể giảm hiệu năng tầng trên, overhead tiêu đề lớn, khó khăn khi chạy trên mạng không dây (vd TCP) và TCP/IP thiếu cơ chế an toàn bảo mật tích hợp."
      },
      {
        "key": "B",
        "text": "Không cho phép các thiết bị phần cứng từ các nhà sản xuất khác nhau (Cisco, TP-Link, Dell...) giao tiếp với nhau."
      },
      {
        "key": "C",
        "text": "Bắt buộc lập trình viên phải viết nhiều phiên bản trình duyệt khác nhau cho LAN, cáp quang và WiFi."
      },
      {
        "key": "D",
        "text": "Không thể thay thế công nghệ ở một tầng ngay cả khi giữ nguyên điểm truy cập dịch vụ SAP."
      }
    ],
    "correctKey": "A",
    "correctText": "Ẩn thông tin tầng dưới có thể giảm hiệu năng tầng trên, overhead tiêu đề lớn, khó khăn khi chạy trên mạng không dây (vd TCP) và TCP/IP thiếu cơ chế an toàn bảo mật tích hợp.",
    "explanation": "Slide 107 liệt kê 4 hạn chế: (1) thông tin tầng dưới bị 'ẩn' làm giảm hiệu năng tầng trên (vd TCP phải tự suy đoán tắc nghẽn), (2) phần tiêu đề (header) chiếm kích thước đáng kể, (3) công nghệ tầng dưới gây khó cho tầng trên (vd TCP trên mạng không dây), (4) TCP/IP nguyên thủy không có cơ chế an toàn bảo mật thông tin. Các ý B, C, D trái ngược với ưu điểm cộng tác, trừu tượng và trong suốt ở Slide 104–106.",
    "trapNote": ""
  },
  {
    "id": "C2-01",
    "num": 51,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 2",
    "topic": "Chức năng tầng ứng dụng TCP/IP",
    "question": "Trong mô hình TCP/IP không tách riêng tầng trình diễn (Presentation) và tầng phiên (Session). Chức năng của hai tầng này được đảm nhận ở đâu?",
    "options": [
      {
        "key": "A",
        "text": "Ở tầng giao vận (Transport) thông qua các cơ chế bắt tay TCP."
      },
      {
        "key": "B",
        "text": "Ở các giao thức tầng ứng dụng (biểu diễn dữ liệu, điều khiển phiên,...)."
      },
      {
        "key": "C",
        "text": "Ở tầng mạng (Network) nhờ trường tiêu đề mở rộng của IP."
      },
      {
        "key": "D",
        "text": "Ở tầng liên kết dữ liệu (Data Link) của từng hệ thống đầu cuối."
      }
    ],
    "correctKey": "B",
    "correctText": "Ở các giao thức tầng ứng dụng (biểu diễn dữ liệu, điều khiển phiên,...).",
    "explanation": "Theo Slide 2, trong mô hình TCP/IP không có 2 tầng trình diễn và tầng phiên như OSI, nên chính các giao thức tầng ứng dụng phải cung cấp các chức năng của 2 tầng này (chẳng hạn biểu diễn dữ liệu, điều khiển phiên...).",
    "trapNote": "Đừng nhầm rằng TCP/IP loại bỏ luôn chức năng trình diễn và phiên; chúng được tích hợp trực tiếp vào tầng ứng dụng."
  },
  {
    "id": "C2-02",
    "num": 52,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 4",
    "topic": "Ứng dụng mạng và tiến trình đầu cuối",
    "question": "Phát biểu nào sau đây mô tả đúng nhất về các tiến trình trong một ứng dụng mạng?",
    "options": [
      {
        "key": "A",
        "text": "Ứng dụng mạng chỉ chạy trên các router lõi của nhà cung cấp dịch vụ."
      },
      {
        "key": "B",
        "text": "Trình duyệt Apache là tiến trình client và Chrome là tiến trình server."
      },
      {
        "key": "C",
        "text": "Tiến trình server chịu trách nhiệm tạo giao diện người dùng và gửi yêu cầu."
      },
      {
        "key": "D",
        "text": "Ứng dụng chạy trên các hệ thống đầu cuối, gồm tiến trình client gửi yêu cầu và server trả đáp ứng."
      }
    ],
    "correctKey": "D",
    "correctText": "Ứng dụng chạy trên các hệ thống đầu cuối, gồm tiến trình client gửi yêu cầu và server trả đáp ứng.",
    "explanation": "Slide 4 nêu rõ ứng dụng mạng hoạt động trên các hệ thống đầu cuối (end system), gồm 2 tiến trình giao tiếp qua mạng: client cung cấp giao diện NSD và gửi thông điệp yêu cầu dịch vụ (vd: Chrome, Firefox); server cung cấp dịch vụ và trả thông điệp đáp ứng (vd: Apache, Tomcat).",
    "trapNote": ""
  },
  {
    "id": "C2-03",
    "num": 53,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 5–6",
    "topic": "Socket và định danh tiến trình",
    "question": "Để client định danh chính xác một tiến trình web server trên máy chủ (ví dụ 220.231.107.134:80 của VNUA) và trao đổi thông điệp qua socket, cần những thông tin nào?",
    "options": [
      {
        "key": "A",
        "text": "Địa chỉ IP và số hiệu cổng (port) của tiến trình máy chủ."
      },
      {
        "key": "B",
        "text": "Chỉ cần địa chỉ IP của máy chủ là đủ phân biệt mọi tiến trình."
      },
      {
        "key": "C",
        "text": "Địa chỉ MAC của card mạng máy chủ và tên hệ điều hành."
      },
      {
        "key": "D",
        "text": "Số hiệu cổng và địa chỉ phần cứng của các router trung gian."
      }
    ],
    "correctKey": "A",
    "correctText": "Địa chỉ IP và số hiệu cổng (port) của tiến trình máy chủ.",
    "explanation": "Theo Slide 5–6, Socket là điểm truy cập dịch vụ của tầng giao vận. Một tiến trình trên mạng được định danh bằng cặp thông tin: Địa chỉ IP (xác định máy chủ) và Số hiệu cổng (xác định đúng tiến trình dịch vụ trên máy đó), ví dụ 220.231.107.134:80.",
    "trapNote": "Một máy chủ có thể chạy nhiều dịch vụ (Web, Mail, FTP), nên chỉ địa chỉ IP thôi không đủ — bắt buộc phải có cả số hiệu cổng."
  },
  {
    "id": "C2-04",
    "num": 54,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 8",
    "topic": "Mô hình Khách–Chủ (Client/Server)",
    "question": "Đặc điểm nào sau đây thuộc về mô hình ứng dụng Khách–Chủ (Client/Server)?",
    "options": [
      {
        "key": "A",
        "text": "Không có máy chủ trung tâm, mọi nút đều có vai trò ngang nhau."
      },
      {
        "key": "B",
        "text": "Các máy khách liên lạc trực tiếp với nhau mà không cần thông qua máy chủ."
      },
      {
        "key": "C",
        "text": "Máy chủ thường xuyên online để chờ yêu cầu; về nguyên tắc các máy khách không liên lạc trực tiếp với nhau."
      },
      {
        "key": "D",
        "text": "Máy chủ chỉ bật lên khi có người dùng khác tải tệp về trong mạng nội bộ."
      }
    ],
    "correctKey": "C",
    "correctText": "Máy chủ thường xuyên online để chờ yêu cầu; về nguyên tắc các máy khách không liên lạc trực tiếp với nhau.",
    "explanation": "Theo Slide 8, trong mô hình Client/Server, máy khách gửi yêu cầu đến máy chủ và về nguyên tắc không liên lạc trực tiếp với các máy khách khác. Máy chủ thường xuyên online để chờ yêu cầu và có thể có máy chủ dự phòng để tăng hiệu năng, phòng sự cố (vd: Web, Mail).",
    "trapNote": ""
  },
  {
    "id": "C2-05",
    "num": 55,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 9",
    "topic": "Mô hình ngang hàng thuần túy (P2P)",
    "question": "Cặp ứng dụng và đặc trưng nào sau đây mô tả đúng mô hình ngang hàng thuần túy (Pure P2P)?",
    "options": [
      {
        "key": "A",
        "text": "Web và Email — bắt buộc phải có máy chủ luôn online 24/7."
      },
      {
        "key": "B",
        "text": "Gnutella và BitTorrent — không có máy chủ trung tâm, hai máy bất kỳ liên lạc trực tiếp."
      },
      {
        "key": "C",
        "text": "Skype — có máy chủ trung tâm quản lý tài khoản và mật khẩu."
      },
      {
        "key": "D",
        "text": "FTP và HTTP — phân chia rạch ròi vai trò máy trạm và máy chủ."
      }
    ],
    "correctKey": "B",
    "correctText": "Gnutella và BitTorrent — không có máy chủ trung tâm, hai máy bất kỳ liên lạc trực tiếp.",
    "explanation": "Slide 9 nêu rõ mô hình ngang hàng thuần túy không có máy chủ trung tâm, các máy có vai trò ngang nhau, hai máy bất kỳ có thể liên lạc trực tiếp với nhau và không cần kết nối mạng thường xuyên. Ví dụ tiêu biểu là Gnutella, BitTorrent.",
    "trapNote": ""
  },
  {
    "id": "C2-06",
    "num": 56,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 10",
    "topic": "Mô hình lai (Hybrid)",
    "question": "Vì sao Skype được slide xếp vào mô hình lai (Hybrid) thay vì mô hình ngang hàng thuần túy?",
    "options": [
      {
        "key": "A",
        "text": "Vì có máy chủ trung tâm quản lý đăng nhập/mật khẩu, sau đó các máy khách gọi VoIP trực tiếp cho nhau."
      },
      {
        "key": "B",
        "text": "Vì mọi luồng âm thanh VoIP của Skype đều bắt buộc phải lưu trữ vĩnh viễn trên máy chủ SMTP."
      },
      {
        "key": "C",
        "text": "Vì Skype không cho phép hai người dùng kết nối với nhau qua Internet công cộng."
      },
      {
        "key": "D",
        "text": "Vì Skype chỉ hoạt động trong mạng LAN nội bộ của một trường học hoặc công ty."
      }
    ],
    "correctKey": "A",
    "correctText": "Vì có máy chủ trung tâm quản lý đăng nhập/mật khẩu, sau đó các máy khách gọi VoIP trực tiếp cho nhau.",
    "explanation": "Theo Slide 10, mô hình lai kết hợp ưu điểm của cả hai: dùng một máy chủ trung tâm để quản lý người dùng, phiên đăng nhập, mật khẩu, thông tin tìm kiếm; sau khi kết nối xong, các máy khách giao tiếp trực tiếp với nhau (ví dụ gọi VoIP trên Skype).",
    "trapNote": "Thấy gọi trực tiếp P2P dễ chọn nhầm Skype là P2P thuần túy — nhưng Skype vẫn cần máy chủ trung tâm quản lý phiên đăng nhập."
  },
  {
    "id": "C2-07",
    "num": 57,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 11",
    "topic": "Tổ chức quản lý tên miền",
    "question": "Trên Internet, tổ chức nào chịu trách nhiệm quản lý tập trung tên miền ở phạm vi quốc tế và tại Việt Nam?",
    "options": [
      {
        "key": "A",
        "text": "Quốc tế: IEEE; Việt Nam: VNPT."
      },
      {
        "key": "B",
        "text": "Quốc tế: IETF; Việt Nam: Bộ Thông tin và Truyền thông."
      },
      {
        "key": "C",
        "text": "Quốc tế: W3C; Việt Nam: FPT Telecom."
      },
      {
        "key": "D",
        "text": "Quốc tế: ICANN; Việt Nam: VNNIC."
      }
    ],
    "correctKey": "D",
    "correctText": "Quốc tế: ICANN; Việt Nam: VNNIC.",
    "explanation": "Theo Slide 11, tên miền là định danh trên tầng ứng dụng cho các nút mạng và được quản lý tập trung: cấp quốc tế do ICANN đảm nhận, tại Việt Nam do VNNIC (Trung tâm Internet Việt Nam) quản lý.",
    "trapNote": ""
  },
  {
    "id": "C2-08",
    "num": 58,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 13",
    "topic": "Quy tắc đặt tên miền",
    "question": "Theo quy tắc đặt tên miền được trình bày trên slide, giới hạn độ dài tối đa của toàn bộ tên miền và của mỗi nhãn (label) lần lượt là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "Toàn tên miền tối đa 63 ký tự; mỗi label tối đa 255 ký tự."
      },
      {
        "key": "B",
        "text": "Toàn tên miền tối đa 128 ký tự; mỗi label tối đa 32 ký tự."
      },
      {
        "key": "C",
        "text": "Toàn tên miền tối đa 255 ký tự; mỗi label tối đa 63 ký tự."
      },
      {
        "key": "D",
        "text": "Toàn tên miền tối đa 512 ký tự; mỗi label tối đa 127 ký tự."
      }
    ],
    "correctKey": "C",
    "correctText": "Toàn tên miền tối đa 255 ký tự; mỗi label tối đa 63 ký tự.",
    "explanation": "Slide 13 quy định: độ dài tối đa của tên miền là 255 ký tự; độ dài tối đa của một label là 63 ký tự. Label phải bắt đầu bằng số hoặc chữ, chỉ chứa số, chữ, dấu “-” (và dấu “.” phân cách giữa các nhãn).",
    "trapNote": "Rất dễ đảo ngược hai con số 255 và 63: hãy nhớ tên miền dài (255) gồm nhiều label ngắn (63)."
  },
  {
    "id": "C2-09",
    "num": 59,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 14",
    "topic": "Các loại bản ghi DNS",
    "question": "Trong cơ sở dữ liệu phân cấp của DNS, bản ghi nào dùng để ánh xạ tên miền sang địa chỉ IP và bản ghi nào định nghĩa tên thay thế (bí danh/canonical name)?",
    "options": [
      {
        "key": "A",
        "text": "Bản ghi A (Address) và bản ghi CNAME (Canonical Name)."
      },
      {
        "key": "B",
        "text": "Bản ghi PTR (Pointer) và bản ghi SOA (Start of Authority)."
      },
      {
        "key": "C",
        "text": "Bản ghi NS (Name Server) và bản ghi A (Address)."
      },
      {
        "key": "D",
        "text": "Bản ghi SOA (Start of Authority) và bản ghi NS (Name Server)."
      }
    ],
    "correctKey": "A",
    "correctText": "Bản ghi A (Address) và bản ghi CNAME (Canonical Name).",
    "explanation": "Slide 14 liệt kê 5 loại bản ghi DNS tại mỗi nút: SOA (Start of Authority), NS (Name Server), A (Address — địa chỉ IP), PTR (Pointer — ánh xạ ngược) và CNAME (Canonical Name — tên chính tắc/bí danh).",
    "trapNote": ""
  },
  {
    "id": "C2-10",
    "num": 60,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 15–16",
    "topic": "Phân cấp máy chủ DNS",
    "question": "Khẳng định nào đúng về hệ thống máy chủ tên miền gốc (Root DNS Server) và máy chủ cấp 1 (TLD Server)?",
    "options": [
      {
        "key": "A",
        "text": "Chỉ có duy nhất 1 máy chủ Root trên thế giới đặt tại ICANN."
      },
      {
        "key": "B",
        "text": "Có 13 hệ thống Root DNS server; TLD server quản lý tên miền cấp 1 như .com, .edu, .vn."
      },
      {
        "key": "C",
        "text": "Root server trực tiếp lưu bản ghi IP của mọi website cá nhân trên Internet."
      },
      {
        "key": "D",
        "text": "TLD server chỉ do các công ty mạng LAN nội bộ tự dựng để thay thế file HOSTS."
      }
    ],
    "correctKey": "B",
    "correctText": "Có 13 hệ thống Root DNS server; TLD server quản lý tên miền cấp 1 như .com, .edu, .vn.",
    "explanation": "Theo Slide 15–16, trên Internet có 13 hệ thống máy chủ gốc (Root Server Technical Operations Association — root-servers.org) quản lý các zone và phân quyền cho cấp dưới. Máy chủ TLD (Top Level Domain) quản lý các tên miền cấp 1 như .com, .edu, .vn.",
    "trapNote": ""
  },
  {
    "id": "C2-11",
    "num": 61,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 16",
    "topic": "Máy chủ DNS của ISP và máy chủ cục bộ",
    "question": "Máy chủ DNS của nhà cung cấp dịch vụ Internet (ISP như Viettel, FPT) và máy chủ DNS cục bộ của cơ quan có vị trí như thế nào trong kiến trúc phân cấp DNS?",
    "options": [
      {
        "key": "A",
        "text": "Nằm ngay trên tầng Root DNS server để điều phối toàn cầu."
      },
      {
        "key": "B",
        "text": "Chính là các TLD server cấp quốc gia (.vn)."
      },
      {
        "key": "C",
        "text": "Là tầng bắt buộc cuối cùng, nếu thiếu thì toàn hệ thống DNS ngừng hoạt động."
      },
      {
        "key": "D",
        "text": "Không nằm trong phân cấp chính thức của DNS; phục vụ người dùng nội bộ hoặc khách hàng."
      }
    ],
    "correctKey": "D",
    "correctText": "Không nằm trong phân cấp chính thức của DNS; phục vụ người dùng nội bộ hoặc khách hàng.",
    "explanation": "Slide 16 nhấn mạnh: máy chủ DNS của các tổ chức/ISP (Viettel, FPT...) và máy chủ cục bộ không nằm trong phân cấp của DNS — ISP có thể dùng để phục vụ khách hàng của họ, “không có không sao đến hệ thống DNS”.",
    "trapNote": "Đề thi hay gài rằng Local DNS / ISP DNS là một cấp bắt buộc của cây DNS — thực tế chúng nằm ngoài phân cấp DNS."
  },
  {
    "id": "C2-12",
    "num": 62,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 17",
    "topic": "Cơ chế tự phân giải và cổng dịch vụ DNS",
    "question": "Trước khi gửi truy vấn DNS ra mạng, máy tính có thể tự phân giải bằng những nguồn nào, và dịch vụ DNS chuẩn chạy trên giao thức tầng giao vận/cổng nào?",
    "options": [
      {
        "key": "A",
        "text": "Registry và Cookie; chạy trên TCP cổng 80."
      },
      {
        "key": "B",
        "text": "Trình duyệt và ARP table; chạy trên TCP cổng 25."
      },
      {
        "key": "C",
        "text": "File HOSTS và bộ nhớ đệm Cache; chạy trên UDP cổng 53."
      },
      {
        "key": "D",
        "text": "Local storage và Web Proxy; chạy trên UDP cổng 53."
      }
    ],
    "correctKey": "C",
    "correctText": "File HOSTS và bộ nhớ đệm Cache; chạy trên UDP cổng 53.",
    "explanation": "Theo Slide 17, máy tính có thể tự phân giải qua file HOSTS (trên Windows ở C:\\WINDOWS\\system32\\drivers\\etc\\) và bộ nhớ Cache cục bộ. Khi dùng dịch vụ DNS (mô hình client/server), giao thức sử dụng là UDP, Port 53.",
    "trapNote": ""
  },
  {
    "id": "C2-13",
    "num": 63,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 18–19",
    "topic": "Phân giải tương tác và phân giải đệ quy",
    "question": "Trên các máy chủ DNS, cơ chế phân giải nào được sử dụng làm mặc định và cơ chế nào là tùy chọn mở rộng?",
    "options": [
      {
        "key": "A",
        "text": "Phân giải tương tác là cơ chế mặc định; phân giải đệ quy là tùy chọn mở rộng."
      },
      {
        "key": "B",
        "text": "Phân giải đệ quy là cơ chế mặc định; phân giải tương tác là tùy chọn mở rộng."
      },
      {
        "key": "C",
        "text": "Cả hai cơ chế đều bị tắt mặc định trên máy chủ Root và TLD."
      },
      {
        "key": "D",
        "text": "Chỉ dùng phân giải đệ quy cho tên miền .vn và tương tác cho tên miền .com."
      }
    ],
    "correctKey": "A",
    "correctText": "Phân giải tương tác là cơ chế mặc định; phân giải đệ quy là tùy chọn mở rộng.",
    "explanation": "Slide 18 ghi rõ: Phân giải tương tác (Iterative — slide ghi Interactive Query) là cơ chế mặc định trên các máy chủ DNS (máy chủ không biết sẽ trả về địa chỉ máy chủ khác để bên hỏi tự truy vấn tiếp). Slide 19 ghi: Phân giải đệ quy (Recursive Query) là tùy chọn mở rộng.",
    "trapNote": "Đa số sinh viên hay nhầm giữa hai cơ chế vì máy khách thường gửi truy vấn đệ quy tới Local DNS, nhưng mặc định giữa các máy chủ DNS là phân giải tương tác."
  },
  {
    "id": "C2-14",
    "num": 64,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 20",
    "topic": "Khuôn dạng thông điệp DNS",
    "question": "Trong khuôn dạng chung của thông điệp DNS Query và DNS Reply, phần nào chứa thông tin địa chỉ của máy chủ trả lời truy vấn và phần nào chứa thông tin phân giải bổ sung cho các địa chỉ khác?",
    "options": [
      {
        "key": "A",
        "text": "QUESTION và ANSWER."
      },
      {
        "key": "B",
        "text": "AUTHORITY và ADDITIONAL."
      },
      {
        "key": "C",
        "text": "HEADER và PAYLOAD."
      },
      {
        "key": "D",
        "text": "ANSWER và QUESTION."
      }
    ],
    "correctKey": "B",
    "correctText": "AUTHORITY và ADDITIONAL.",
    "explanation": "Theo Slide 20, DNS Query và DNS Reply có chung khuôn dạng gồm 4 phần dữ liệu: QUESTION (tên miền cần truy vấn, đếm #Question), ANSWER (thông tin tìm được, đếm #Answer RRs), AUTHORITY (địa chỉ server trả lời truy vấn), và ADDITIONAL (thông tin phân giải tên miền cho các địa chỉ khác).",
    "trapNote": ""
  },
  {
    "id": "C2-15",
    "num": 65,
    "chapter": "C2",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 18–19",
    "topic": "Tính số thông điệp phân giải DNS",
    "question": "Một máy khách gửi yêu cầu phân giải tên miền vtv.vn chưa có trong bất kỳ bộ đệm Cache nào (Local DNS hay máy khách). Giả sử hệ thống gồm 3 cấp phân cấp DNS là Root server, TLD server (.vn) và Authoritative server (vtv.vn). Tính cả thông điệp truy vấn (Query) và trả lời (Reply), tổng cộng có bao nhiêu thông điệp DNS được trao đổi trong quá trình phân giải?",
    "options": [
      {
        "key": "A",
        "text": "4 thông điệp."
      },
      {
        "key": "B",
        "text": "5 thông điệp."
      },
      {
        "key": "C",
        "text": "6 thông điệp."
      },
      {
        "key": "D",
        "text": "8 thông điệp."
      }
    ],
    "correctKey": "D",
    "correctText": "8 thông điệp.",
    "explanation": "Tính từng cặp Query + Reply khi không có cache:\n1. Client ↔ Local DNS: 1 Query + 1 Reply = 2 thông điệp.\n2. Local DNS ↔ Root server: 1 Query + 1 Reply (chỉ sang TLD .vn) = 2 thông điệp.\n3. Local DNS ↔ TLD server (.vn): 1 Query + 1 Reply (chỉ sang Auth vtv.vn) = 2 thông điệp.\n4. Local DNS ↔ Authoritative server (vtv.vn): 1 Query + 1 Reply (trả IP) = 2 thông điệp.\nTổng cộng = 2 + 2 + 2 + 2 = 8 thông điệp DNS.",
    "trapNote": ""
  },
  {
    "id": "C2-16",
    "num": 66,
    "chapter": "C2",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 20–23",
    "topic": "Phân tích kết quả lệnh dig",
    "question": "Khi chạy lệnh `dig linux.com`, phần header của thông điệp DNS Reply hiển thị: `flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 2, ADDITIONAL: 2`. Tổng số bản ghi tài nguyên (RRs) xuất hiện trong phần trả lời (không tính phần câu hỏi QUESTION) là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "1 bản ghi."
      },
      {
        "key": "B",
        "text": "3 bản ghi."
      },
      {
        "key": "C",
        "text": "5 bản ghi."
      },
      {
        "key": "D",
        "text": "6 bản ghi."
      }
    ],
    "correctKey": "C",
    "correctText": "5 bản ghi.",
    "explanation": "Theo khuôn dạng thông điệp DNS (Slide 20–23), các bản ghi tài nguyên (Resource Records — RRs) trả về nằm trong 3 phần: ANSWER, AUTHORITY và ADDITIONAL. Phần QUESTION chỉ là câu hỏi truy vấn lại. Do đó:\nTổng số RRs = ANSWER + AUTHORITY + ADDITIONAL = 1 + 2 + 2 = 5 bản ghi.",
    "trapNote": ""
  },
  {
    "id": "C2-17",
    "num": 67,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 24",
    "topic": "Lịch sử World Wide Web",
    "question": "Ai đã giới thiệu World Wide Web vào năm 1990 và điểm đột phá của siêu văn bản (hypertext) so với các dịch vụ trước đó là gì?",
    "options": [
      {
        "key": "A",
        "text": "Tim Berners-Lee; siêu văn bản chỉ chứa liên kết (URL) tới đối tượng khác thay vì đóng gói “tất cả trong một”."
      },
      {
        "key": "B",
        "text": "Vint Cerf; siêu văn bản nhúng sẵn toàn bộ video và tệp nhị phân trong một gói duy nhất."
      },
      {
        "key": "C",
        "text": "Linus Torvalds; thay thế hoàn toàn giao thức TCP/IP bằng email và FTP."
      },
      {
        "key": "D",
        "text": "J. Kurose; bắt buộc người dùng phải gõ địa chỉ IP thay vì dùng tên miền."
      }
    ],
    "correctKey": "A",
    "correctText": "Tim Berners-Lee; siêu văn bản chỉ chứa liên kết (URL) tới đối tượng khác thay vì đóng gói “tất cả trong một”.",
    "explanation": "Slide 24 nêu rõ năm 1990, Tim Berners-Lee giới thiệu World Wide Web dùng ngôn ngữ HTML để trao đổi siêu văn bản. Khác với văn bản cũ, các đối tượng không cần đóng gói “tất cả trong một”; siêu văn bản chỉ chứa liên kết (hyperlink) định vị bằng URL tới các tài nguyên khác.",
    "trapNote": ""
  },
  {
    "id": "C2-18",
    "num": 68,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 25",
    "topic": "Cấu trúc URL",
    "question": "Cấu trúc chuẩn của một URL là `protocol://hostname[:port]/directory-path/resource`. Thành phần nào là tùy chọn (có thể lược bỏ để dùng giá trị mặc định)?",
    "options": [
      {
        "key": "A",
        "text": "protocol (giao thức truy cập)."
      },
      {
        "key": "B",
        "text": "port (số hiệu cổng ứng dụng)."
      },
      {
        "key": "C",
        "text": "hostname (tên miền hoặc địa chỉ IP)."
      },
      {
        "key": "D",
        "text": "Dấu phân cách `://` giữa giao thức và hostname."
      }
    ],
    "correctKey": "B",
    "correctText": "port (số hiệu cổng ứng dụng).",
    "explanation": "Theo Slide 25, trong cú pháp `protocol://hostname[:port]/directory-path/resource`, thành phần `[:port]` nằm trong ngoặc vuông là tùy chọn — nếu không chỉ rõ thì trình duyệt dùng cổng mặc định (ví dụ HTTP dùng cổng 80, HTTPS dùng cổng 443).",
    "trapNote": ""
  },
  {
    "id": "C2-19",
    "num": 69,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 27–28",
    "topic": "Nguyên lý hoạt động HTTP",
    "question": "Thông điệp HTTP Request được truyền trên giao thức tầng giao vận nào, cổng mặc định nào và sử dụng kiểu mã hóa nào?",
    "options": [
      {
        "key": "A",
        "text": "UDP cổng 53, mã hóa nhị phân nén."
      },
      {
        "key": "B",
        "text": "TCP cổng 21, mã hóa Base64."
      },
      {
        "key": "C",
        "text": "UDP cổng 80, mã ASCII."
      },
      {
        "key": "D",
        "text": "TCP cổng 80, mã ASCII (đọc được dạng văn bản)."
      }
    ],
    "correctKey": "D",
    "correctText": "TCP cổng 80, mã ASCII (đọc được dạng văn bản).",
    "explanation": "Theo Slide 27–28, Web server mở một TCP socket chờ kết nối tại cổng 80 (mặc định). Sau khi thiết lập kết nối TCP, client và server trao đổi thông điệp HTTP Request và Response ở dạng mã ASCII (dễ dàng đọc được dưới dạng văn bản).",
    "trapNote": ""
  },
  {
    "id": "C2-20",
    "num": 70,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 29",
    "topic": "Phương thức HTTP/1.0 và HTTP/1.1",
    "question": "Hai phương thức nào được bổ sung thêm trong HTTP/1.1 so với bộ 3 phương thức cơ bản (GET, POST, HEAD) của HTTP/1.0 được nêu trên slide?",
    "options": [
      {
        "key": "A",
        "text": "PUSH và PULL."
      },
      {
        "key": "B",
        "text": "RETR và STOR."
      },
      {
        "key": "C",
        "text": "PUT và DELETE."
      },
      {
        "key": "D",
        "text": "SEND và FETCH."
      }
    ],
    "correctKey": "C",
    "correctText": "PUT và DELETE.",
    "explanation": "Slide 29 phân biệt rõ: HTTP/1.0 gồm GET, POST, HEAD; HTTP/1.1 có thêm PUT (tải file lên máy chủ, đường dẫn ở URL, file ở phần body) và DELETE (xóa file theo đường dẫn). RETR và STOR là lệnh của giao thức FTP.",
    "trapNote": "Cẩn thận phân biệt PUT/DELETE (HTTP/1.1) với STOR/RETR (FTP) — cả hai đều thao tác tệp trên server nhưng thuộc hai giao thức khác nhau."
  },
  {
    "id": "C2-21",
    "num": 71,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 29",
    "topic": "Phương thức HEAD trong HTTP",
    "question": "Trong giao thức HTTP, mục đích chính của phương thức HEAD là gì?",
    "options": [
      {
        "key": "A",
        "text": "Yêu cầu máy chủ loại một số đối tượng (phần thân/body) ra khỏi thông điệp trả lời."
      },
      {
        "key": "B",
        "text": "Xóa tệp tin có đường dẫn được chỉ ra trong URL trên máy chủ web."
      },
      {
        "key": "C",
        "text": "Tải tệp nhị phân lớn từ máy khách lên thư mục gốc của máy chủ."
      },
      {
        "key": "D",
        "text": "Đổi mật khẩu tài khoản người dùng đang đăng nhập trên trình duyệt."
      }
    ],
    "correctKey": "A",
    "correctText": "Yêu cầu máy chủ loại một số đối tượng (phần thân/body) ra khỏi thông điệp trả lời.",
    "explanation": "Theo Slide 29, phương thức HEAD yêu cầu máy chủ loại đối tượng (nội dung body) ra khỏi thông điệp trả lời, chỉ giữ lại phần header để kiểm tra thông tin. Ngoài ra, gửi tham số đến server có thể dùng GET (hiển thị trên URL như `?q=...`) hoặc POST.",
    "trapNote": ""
  },
  {
    "id": "C2-22",
    "num": 72,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 31",
    "topic": "Mã trạng thái HTTP 200 và 301",
    "question": "Khi máy chủ web trả về mã trạng thái `301 Moved Permanently` trong dòng đầu tiên của HTTP Response, thông tin vị trí mới của tài nguyên được đặt ở đâu?",
    "options": [
      {
        "key": "A",
        "text": "Trong dòng Subject: của thông điệp."
      },
      {
        "key": "B",
        "text": "Trong trường tiêu đề Location: của thông điệp trả lời."
      },
      {
        "key": "C",
        "text": "Trong trường Set-Cookie: gửi kèm bên dưới."
      },
      {
        "key": "D",
        "text": "Trong bản ghi SOA của máy chủ Root DNS."
      }
    ],
    "correctKey": "B",
    "correctText": "Trong trường tiêu đề Location: của thông điệp trả lời.",
    "explanation": "Theo Slide 31, mã `301 Moved Permanently` báo đối tượng yêu cầu đã bị di chuyển vĩnh viễn và địa chỉ mới sẽ được chỉ ra ngay trong thông điệp phản hồi qua header `Location:`.",
    "trapNote": ""
  },
  {
    "id": "C2-23",
    "num": 73,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 31",
    "topic": "Mã trạng thái lỗi HTTP",
    "question": "Tổ hợp nào ghép ĐÚNG giữa mã trạng thái HTTP và ý nghĩa của nó?",
    "options": [
      {
        "key": "A",
        "text": "400 — Không tìm thấy tài liệu; 404 — Sai cú pháp yêu cầu."
      },
      {
        "key": "B",
        "text": "505 — Thành công; 200 — Không hỗ trợ phiên bản HTTP."
      },
      {
        "key": "C",
        "text": "404 — Phiên bản HTTP không hỗ trợ; 505 — Yêu cầu không hiểu được."
      },
      {
        "key": "D",
        "text": "400 — Yêu cầu server không hiểu; 404 — Không tìm thấy tài liệu; 505 — Không hỗ trợ phiên bản HTTP."
      }
    ],
    "correctKey": "D",
    "correctText": "400 — Yêu cầu server không hiểu; 404 — Không tìm thấy tài liệu; 505 — Không hỗ trợ phiên bản HTTP.",
    "explanation": "Slide 31 liệt kê chính xác: `200 OK` (thành công), `301 Moved Permanently` (đã chuyển địa chỉ), `400 Bad Request` (request server không hiểu), `404 Not Found` (không tìm thấy tài liệu trên server), `505 HTTP Version Not Supported` (không hỗ trợ phiên bản HTTP).",
    "trapNote": ""
  },
  {
    "id": "C2-24",
    "num": 74,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 33",
    "topic": "Quá trình hiển thị (rendering) trên trình duyệt",
    "question": "Trong mô hình xử lý cơ bản của trình duyệt web khi nhận HTTP Response, nhóm sự kiện nào sau đây thuộc loại sự kiện theo thời gian (timer)?",
    "options": [
      {
        "key": "A",
        "text": "OnClick, OnMouseOver."
      },
      {
        "key": "B",
        "text": "OnLoad, OnBeforeUnload."
      },
      {
        "key": "C",
        "text": "setTimeout(), clearTimeout()."
      },
      {
        "key": "D",
        "text": "If-modified-since, Set-Cookie."
      }
    ],
    "correctKey": "C",
    "correctText": "setTimeout(), clearTimeout().",
    "explanation": "Theo Slide 33, trình duyệt xử lý HTML, CSS, JavaScript, gửi HTTP Request lấy đối tượng phụ và bắt 3 nhóm sự kiện: sự kiện người dùng (OnClick, OnMouseOver...), sự kiện hiển thị (OnLoad, OnBeforeUnload...), và sự kiện theo thời gian (setTimeout(), clearTimeout()...).",
    "trapNote": ""
  },
  {
    "id": "C2-25",
    "num": 75,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 34",
    "topic": "Liên kết không duy trì và có duy trì",
    "question": "Phát biểu nào sau đây ĐÚNG về liên kết mặc định của HTTP/1.0 và HTTP/1.1?",
    "options": [
      {
        "key": "A",
        "text": "HTTP/1.0 (RFC 1945) mặc định không duy trì (non-persistent); HTTP/1.1 (RFC 2068) mặc định có duy trì (persistent)."
      },
      {
        "key": "B",
        "text": "HTTP/1.0 (RFC 2068) mặc định có duy trì; HTTP/1.1 (RFC 1945) mặc định không duy trì."
      },
      {
        "key": "C",
        "text": "Cả HTTP/1.0 và HTTP/1.1 đều chỉ cho phép gửi tối đa 1 đối tượng trên mỗi kết nối TCP."
      },
      {
        "key": "D",
        "text": "HTTP/1.1 bỏ hoàn toàn TCP và chuyển sang chạy mặc định trên UDP."
      }
    ],
    "correctKey": "A",
    "correctText": "HTTP/1.0 (RFC 1945) mặc định không duy trì (non-persistent); HTTP/1.1 (RFC 2068) mặc định có duy trì (persistent).",
    "explanation": "Slide 34 nêu: HTTP không duy trì (mỗi đối tượng gửi qua một kết nối TCP riêng) là mặc định trong HTTP/1.0 (RFC 1945). HTTP có duy trì (nhiều đối tượng gửi qua một kết nối TCP) là mặc định trong HTTP/1.1 (RFC 2068).",
    "trapNote": "Nhớ đúng cặp: 1.0 → RFC 1945 → không duy trì; 1.1 → RFC 2068 → có duy trì. Đề rất hay tráo số RFC hoặc chế độ mặc định."
  },
  {
    "id": "C2-26",
    "num": 76,
    "chapter": "C2",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 34–35",
    "topic": "Số RTT của HTTP/1.0 không duy trì",
    "question": "Một trang web gồm 1 tệp HTML cơ sở và 4 hình ảnh được tham chiếu. Nếu trình duyệt dùng HTTP/1.0 không duy trì (non-persistent) và tải tuần tự từng đối tượng (bỏ qua thời gian truyền tệp), tổng thời gian cần thiết để tải xong trang là bao nhiêu RTT?",
    "options": [
      {
        "key": "A",
        "text": "6 RTT."
      },
      {
        "key": "B",
        "text": "10 RTT."
      },
      {
        "key": "C",
        "text": "8 RTT."
      },
      {
        "key": "D",
        "text": "5 RTT."
      }
    ],
    "correctKey": "B",
    "correctText": "10 RTT.",
    "explanation": "Với HTTP/1.0 không duy trì tuần tự, mỗi đối tượng cần 1 RTT thiết lập kết nối TCP + 1 RTT gửi request và nhận response = 2 RTT.\nTổng số đối tượng = 1 HTML + 4 ảnh = 5 đối tượng.\nTổng thời gian = 2 × (N + 1) RTT = 2 × (4 + 1) = 10 RTT.",
    "trapNote": ""
  },
  {
    "id": "C2-27",
    "num": 77,
    "chapter": "C2",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 34–35",
    "topic": "HTTP/1.0 không duy trì với kết nối song song",
    "question": "Một trang web gồm 1 tệp HTML cơ sở và 6 ảnh. Trình duyệt dùng HTTP/1.0 không duy trì nhưng sau khi tải xong HTML, nó mở tối đa 2 kết nối TCP song song để tải các ảnh (bỏ qua thời gian truyền dữ liệu). Tổng thời gian tải xong cả trang là bao nhiêu RTT?",
    "options": [
      {
        "key": "A",
        "text": "14 RTT."
      },
      {
        "key": "B",
        "text": "6 RTT."
      },
      {
        "key": "C",
        "text": "10 RTT."
      },
      {
        "key": "D",
        "text": "8 RTT."
      }
    ],
    "correctKey": "D",
    "correctText": "8 RTT.",
    "explanation": "Tính từng giai đoạn:\n- Giai đoạn 1: Tải file HTML cơ sở (chưa biết URL ảnh nên chỉ mở 1 kết nối TCP): 1 RTT bắt tay TCP + 1 RTT tải HTML = 2 RTT.\n- Giai đoạn 2: Tải 6 ảnh qua 2 kết nối TCP song song → cần 6 / 2 = 3 đợt. Mỗi đợt mất 2 RTT (1 RTT bắt tay + 1 RTT nhận ảnh) → 3 × 2 = 6 RTT.\nTổng thời gian = 2 + 6 = 8 RTT.",
    "trapNote": ""
  },
  {
    "id": "C2-28",
    "num": 78,
    "chapter": "C2",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 36",
    "topic": "Số RTT của HTTP/1.1 có duy trì không pipeline",
    "question": "Một trang web gồm 1 tệp HTML cơ sở và 5 hình ảnh nằm trên cùng máy chủ. Trình duyệt sử dụng HTTP/1.1 có duy trì (persistent) nhưng KHÔNG dùng pipeline (bỏ qua thời gian truyền). Tổng thời gian để tải toàn bộ trang là bao nhiêu RTT?",
    "options": [
      {
        "key": "A",
        "text": "12 RTT."
      },
      {
        "key": "B",
        "text": "3 RTT."
      },
      {
        "key": "C",
        "text": "7 RTT."
      },
      {
        "key": "D",
        "text": "6 RTT."
      }
    ],
    "correctKey": "C",
    "correctText": "7 RTT.",
    "explanation": "Với HTTP/1.1 persistent không pipeline:\n- 1 RTT thiết lập kết nối TCP duy nhất.\n- 1 RTT gửi request và nhận tệp HTML cơ sở.\n- Vì không pipeline, 5 ảnh được gửi yêu cầu nối tiếp từng cái một (chờ xong ảnh trước mới gửi ảnh sau): 5 × 1 RTT = 5 RTT.\nTổng thời gian = 1 + 1 + 5 = 7 RTT.",
    "trapNote": ""
  },
  {
    "id": "C2-29",
    "num": 79,
    "chapter": "C2",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 37",
    "topic": "Số RTT của HTTP/1.1 có duy trì kèm pipeline",
    "question": "Một trang web gồm 1 tệp HTML cơ sở và 8 đối tượng ảnh cùng máy chủ. Trình duyệt dùng HTTP/1.1 có duy trì (persistent) VÀ có pipeline (bỏ qua thời gian truyền dữ liệu). Tổng thời gian tải xong cả trang xấp xỉ bao nhiêu RTT?",
    "options": [
      {
        "key": "A",
        "text": "3 RTT."
      },
      {
        "key": "B",
        "text": "10 RTT."
      },
      {
        "key": "C",
        "text": "18 RTT."
      },
      {
        "key": "D",
        "text": "9 RTT."
      }
    ],
    "correctKey": "A",
    "correctText": "3 RTT.",
    "explanation": "Với HTTP/1.1 persistent kèm pipeline (Slide 37):\n- 1 RTT thiết lập kết nối TCP duy nhất.\n- 1 RTT tải tệp HTML cơ sở.\n- Khi đã biết cả 8 ảnh, trình duyệt gửi liên tiếp cả 8 HTTP Request mà không chờ phản hồi trước và nhận lại toàn bộ trong xấp xỉ 1 RTT.\nTổng thời gian ≈ 1 + 1 + 1 = 3 RTT.",
    "trapNote": ""
  },
  {
    "id": "C2-30",
    "num": 80,
    "chapter": "C2",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 35–37",
    "topic": "So sánh RTT tiết kiệm nhờ HTTP/1.1 pipeline",
    "question": "Một trang web gồm 1 tệp HTML và 10 ảnh (cùng máy chủ, bỏ qua thời gian truyền). So với HTTP/1.0 không duy trì tải tuần tự, việc chuyển sang HTTP/1.1 có duy trì kèm pipeline giúp tiết kiệm được bao nhiêu RTT?",
    "options": [
      {
        "key": "A",
        "text": "10 RTT."
      },
      {
        "key": "B",
        "text": "19 RTT."
      },
      {
        "key": "C",
        "text": "12 RTT."
      },
      {
        "key": "D",
        "text": "20 RTT."
      }
    ],
    "correctKey": "B",
    "correctText": "19 RTT.",
    "explanation": "Tính hai phương án cho N = 10 ảnh:\n- HTTP/1.0 không duy trì tuần tự: 2 × (N + 1) = 2 × 11 = 22 RTT.\n- HTTP/1.1 có duy trì kèm pipeline: 1 (TCP) + 1 (HTML) + 1 (10 ảnh gửi dồn) = 3 RTT.\nSố RTT tiết kiệm được = 22 − 3 = 19 RTT.",
    "trapNote": ""
  },
  {
    "id": "C2-31",
    "num": 81,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 38",
    "topic": "Tính chất Stateless của HTTP",
    "question": "“HTTP là giao thức stateless” có nghĩa là gì?",
    "options": [
      {
        "key": "A",
        "text": "Máy chủ web không cho phép gửi các tệp tĩnh như HTML hoặc hình ảnh."
      },
      {
        "key": "B",
        "text": "Mỗi trình duyệt chỉ được gửi đúng 1 yêu cầu duy nhất trong suốt cuộc đời."
      },
      {
        "key": "C",
        "text": "Thông điệp HTTP bắt buộc phải mã hóa SSL/TLS để ẩn trạng thái."
      },
      {
        "key": "D",
        "text": "Mỗi HTTP Request được xử lý độc lập; web server không tự ghi nhớ trạng thái của phiên trước đó."
      }
    ],
    "correctKey": "D",
    "correctText": "Mỗi HTTP Request được xử lý độc lập; web server không tự ghi nhớ trạng thái của phiên trước đó.",
    "explanation": "Theo Slide 38, trong một phiên hoạt động của HTTP, các thông điệp Request được xử lý độc lập và web server không ghi nhớ trạng thái phiên HTTP. Nếu không có cơ chế bổ trợ, người dùng sẽ phải đăng nhập lại cho từng yêu cầu.",
    "trapNote": ""
  },
  {
    "id": "C2-32",
    "num": 82,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 39–41",
    "topic": "Cơ chế HTTP Cookie",
    "question": "Trong cơ chế HTTP Cookie để duy trì trạng thái phiên, thông điệp nào chứa dòng tiêu đề `Set-Cookie: key = value; options;` và phía nào lưu trữ giá trị này?",
    "options": [
      {
        "key": "A",
        "text": "HTTP Response từ server gửi `Set-Cookie:`; trình duyệt lưu lại và đính kèm trong các HTTP Request tiếp theo."
      },
      {
        "key": "B",
        "text": "HTTP Request từ trình duyệt gửi `Set-Cookie:`; router mạng lưu lại và xóa sau mỗi gói IP."
      },
      {
        "key": "C",
        "text": "Bản ghi DNS Reply gửi `Set-Cookie:`; máy chủ Root DNS lưu lại vĩnh viễn."
      },
      {
        "key": "D",
        "text": "Gói bắt tay TCP SYN gửi `Set-Cookie:`; card mạng lưu vào bộ nhớ ARP."
      }
    ],
    "correctKey": "A",
    "correctText": "HTTP Response từ server gửi `Set-Cookie:`; trình duyệt lưu lại và đính kèm trong các HTTP Request tiếp theo.",
    "explanation": "Theo Slide 39, sau khi xử lý yêu cầu, Web server trả lại HTTP Response có đính kèm `Set-Cookie: key = value; options;`. Trình duyệt lưu cookie này và tự động gửi kèm trong các HTTP Request tiếp theo tới máy chủ.",
    "trapNote": "Đừng nhầm chiều header: server dùng `Set-Cookie:` trong Response; trình duyệt gửi ngược lại bằng header `Cookie:` trong Request."
  },
  {
    "id": "C2-33",
    "num": 83,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 42–43",
    "topic": "Nguyên lý Web Proxy Cache",
    "question": "Trong mạng nội bộ của một trường học cấu hình truy cập Web qua Proxy Server, điều gì xảy ra khi có “cache miss”?",
    "options": [
      {
        "key": "A",
        "text": "Proxy trả thẳng đối tượng từ bộ nhớ đệm của nó mà không liên lạc với origin server."
      },
      {
        "key": "B",
        "text": "Proxy lập tức trả mã lỗi 404 Not Found và chặn trình duyệt."
      },
      {
        "key": "C",
        "text": "Proxy gửi yêu cầu tới máy chủ web gốc, nhận đối tượng, lưu đệm lại và trả về cho trình duyệt."
      },
      {
        "key": "D",
        "text": "Trình duyệt bỏ qua proxy và tự xóa toàn bộ local cache trên máy trạm."
      }
    ],
    "correctKey": "C",
    "correctText": "Proxy gửi yêu cầu tới máy chủ web gốc, nhận đối tượng, lưu đệm lại và trả về cho trình duyệt.",
    "explanation": "Theo Slide 43, khi trình duyệt gửi yêu cầu đến proxy: nếu có sẵn trong đệm (hit) thì proxy trả ngay cho trình duyệt; nếu không có (miss) thì proxy gửi yêu cầu tới web server gốc, trả kết quả cho trình duyệt và đồng thời lưu đệm đối tượng web đó.",
    "trapNote": ""
  },
  {
    "id": "C2-34",
    "num": 84,
    "chapter": "C2",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 42–45",
    "topic": "Thời gian đáp ứng trung bình qua Web Proxy Cache",
    "question": "Một tổ chức triển khai Web Proxy Cache có tỉ lệ trúng bộ đệm (cache hit rate) là 60%. Biết thời gian đáp ứng khi cache hit (qua mạng LAN) là 0,02 giây, và tổng thời gian đáp ứng khi cache miss (lấy từ origin server qua Internet rồi trả về) là 2,5 giây. Thời gian đáp ứng trung bình của một yêu cầu web là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "1,012 giây."
      },
      {
        "key": "B",
        "text": "1,508 giây."
      },
      {
        "key": "C",
        "text": "1,260 giây."
      },
      {
        "key": "D",
        "text": "0,988 giây."
      }
    ],
    "correctKey": "A",
    "correctText": "1,012 giây.",
    "explanation": "Tỉ lệ cache hit: p = 0,6; tỉ lệ cache miss: 1 − p = 0,4.\nThời gian đáp ứng trung bình:\nT_tb = p × T_hit + (1 − p) × T_miss\nT_tb = 0,6 × 0,02 + 0,4 × 2,5 = 0,012 + 1,0 = 1,012 giây.",
    "trapNote": ""
  },
  {
    "id": "C2-35",
    "num": 85,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 44",
    "topic": "Phương thức GET có điều kiện (Conditional GET)",
    "question": "Để kiểm tra đối tượng lưu tại Web Proxy còn mới hay không mà không bắt server gửi lại nếu chưa thay đổi, cặp tiêu đề/phản hồi nào được dùng?",
    "options": [
      {
        "key": "A",
        "text": "Set-Cookie: và 200 OK."
      },
      {
        "key": "B",
        "text": "If-modified-since: <date> và 304 Not Modified."
      },
      {
        "key": "C",
        "text": "Location: và 301 Moved Permanently."
      },
      {
        "key": "D",
        "text": "Content-Type: và 404 Not Found."
      }
    ],
    "correctKey": "B",
    "correctText": "If-modified-since: <date> và 304 Not Modified.",
    "explanation": "Theo Slide 44, proxy gửi kèm dòng `If-modified-since: <date>` chỉ rõ thời gian của bản lưu đệm. Nếu tài nguyên chưa đổi, server trả `HTTP/1.0 304 Not Modified` và không gửi lại phần dữ liệu đối tượng.",
    "trapNote": ""
  },
  {
    "id": "C2-36",
    "num": 86,
    "chapter": "C2",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 44",
    "topic": "Tiết kiệm băng thông nhờ Conditional GET",
    "question": "Một đối tượng ảnh trên origin server có dung lượng 150 KB; phần HTTP header của mỗi thông điệp trả lời nặng 0,5 KB. Trong 10 lần Web Proxy gửi yêu cầu Conditional GET (`If-modified-since`), ảnh chỉ thay đổi 2 lần (server trả `200 OK` kèm ảnh) và 8 lần còn lại không đổi (server trả `304 Not Modified`, không kèm ảnh). Tổng lượng dữ liệu response origin server gửi về proxy là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "1505 KB."
      },
      {
        "key": "B",
        "text": "301 KB."
      },
      {
        "key": "C",
        "text": "1200 KB."
      },
      {
        "key": "D",
        "text": "305 KB."
      }
    ],
    "correctKey": "D",
    "correctText": "305 KB.",
    "explanation": "Tính từng nhóm phản hồi:\n- 2 lần trả `200 OK` (header + body ảnh): 2 × (150 + 0,5) = 301 KB.\n- 8 lần trả `304 Not Modified` (chỉ có header, không có body): 8 × 0,5 = 4 KB.\nTổng dữ liệu gửi về proxy = 301 + 4 = 305 KB.\n(Nếu không dùng Conditional GET phải tải 10 × 150,5 = 1505 KB, nên tiết kiệm được 1200 KB.)",
    "trapNote": ""
  },
  {
    "id": "C2-37",
    "num": 87,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 45–46",
    "topic": "Vai trò Proxy và Local Cache",
    "question": "Phát biểu nào sau đây phản ánh đúng đặc điểm của Web Proxy và bộ đệm cục bộ (Local Cache)?",
    "options": [
      {
        "key": "A",
        "text": "Proxy chỉ đóng vai trò server, còn Local Cache chỉ hoạt động khi máy có Internet tốc độ cao."
      },
      {
        "key": "B",
        "text": "Proxy không bao giờ bị quá tải và luôn cải thiện 100% tốc độ cho mọi trang web động."
      },
      {
        "key": "C",
        "text": "Proxy vừa đóng vai trò client vừa là server; Local Cache lưu trang trên máy cục bộ giúp duyệt web offline và hiệu quả hơn."
      },
      {
        "key": "D",
        "text": "Local Cache được đặt tại các máy chủ Root DNS trên Internet để phục vụ toàn cầu."
      }
    ],
    "correctKey": "C",
    "correctText": "Proxy vừa đóng vai trò client vừa là server; Local Cache lưu trang trên máy cục bộ giúp duyệt web offline và hiệu quả hơn.",
    "explanation": "Theo Slide 45–46, Proxy vừa là client (khi hỏi origin server) vừa là server (khi trả lời trình duyệt), giúp giảm lưu lượng đường ra Internet và có thể giảm độ trễ (cần cân nhắc trường hợp miss, proxy quá tải, web động). Local cache lưu web trên máy cục bộ giúp duyệt offline và hiệu quả hơn.",
    "trapNote": ""
  },
  {
    "id": "C2-38",
    "num": 88,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 47",
    "topic": "Giao thức HTTPS",
    "question": "HTTPS khắc phục hai hạn chế lớn nào của HTTP thông thường và sử dụng lớp bảo mật/số hiệu cổng mặc định nào?",
    "options": [
      {
        "key": "A",
        "text": "Tăng tốc độ tải ảnh và nén HTML; dùng giao thức UDP cổng 80."
      },
      {
        "key": "B",
        "text": "Thiếu xác thực tin cậy/toàn vẹn và thiếu mã hóa giữ mật; dùng SSL/TLS cổng 443."
      },
      {
        "key": "C",
        "text": "Thiếu lưu trữ Cookie và không dùng được DNS; dùng FTP cổng 21."
      },
      {
        "key": "D",
        "text": "Không hỗ trợ phương thức GET và thiếu cache; dùng SSL/TLS cổng 25."
      }
    ],
    "correctKey": "B",
    "correctText": "Thiếu xác thực tin cậy/toàn vẹn và thiếu mã hóa giữ mật; dùng SSL/TLS cổng 443.",
    "explanation": "Slide 47 nêu HTTP có 2 hạn chế: không có cơ chế kiểm tra độ tin cậy web server (dễ giả mạo/chèn mã độc) và không mã hóa (dễ bị nghe lén). HTTPS sử dụng liên kết SSL/TLS thay cho TCP thuần để truyền HTTP ở cổng 443, đảm bảo xác thực (đúng website, dữ liệu không bị sửa đổi) và bảo mật (mã hóa giữ bí mật).",
    "trapNote": ""
  },
  {
    "id": "C2-39",
    "num": 89,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 50",
    "topic": "Hiểu nhầm về bảo mật HTTPS",
    "question": "Theo cảnh báo ở Slide 50, vì sao biểu tượng HTTPS trên trình duyệt có thể gây hiểu nhầm cho người dùng rằng trang web hoàn toàn an toàn?",
    "options": [
      {
        "key": "A",
        "text": "Người dùng dễ bất cẩn vì chỉ nhìn biểu tượng, trong khi HTTPS không chống lại được các tấn công khai thác điểm yếu của bản thân Website."
      },
      {
        "key": "B",
        "text": "Vì HTTPS hoàn toàn không mã hóa dữ liệu trong quá trình truyền tải qua mạng."
      },
      {
        "key": "C",
        "text": "Vì mọi trình duyệt web đều tự động tắt SSL/TLS khi người dùng đăng nhập."
      },
      {
        "key": "D",
        "text": "Vì HTTPS chỉ dùng được cho các trang web tĩnh không chứa mật khẩu."
      }
    ],
    "correctKey": "A",
    "correctText": "Người dùng dễ bất cẩn vì chỉ nhìn biểu tượng, trong khi HTTPS không chống lại được các tấn công khai thác điểm yếu của bản thân Website.",
    "explanation": "Slide 50 nhấn mạnh hai lý do gây hiểu nhầm: (1) người dùng bất cẩn vì chỉ chú ý biểu tượng ổ khóa, và (2) HTTPS chỉ bảo vệ kênh truyền chứ không chống lại được các dạng tấn công khai thác điểm yếu (lỗ hổng) của Website.",
    "trapNote": "Bẫy kinh điển trong đề thi: HTTPS bảo mật kênh truyền KHÔNG đồng nghĩa với Website miễn nhiễm lỗ hổng bảo mật hay lừa đảo."
  },
  {
    "id": "C2-40",
    "num": 90,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 51",
    "topic": "Kiến trúc Email (MUA và MTA)",
    "question": "Trong hệ thống thư điện tử (Email), vai trò của MUA và MTA khác nhau như thế nào?",
    "options": [
      {
        "key": "A",
        "text": "MUA là máy chủ chứa hộp thư; MTA là phần mềm đọc thư như Outlook."
      },
      {
        "key": "B",
        "text": "MUA chịu trách nhiệm phân giải tên miền thư; MTA mã hóa tệp đính kèm bằng Base64."
      },
      {
        "key": "C",
        "text": "Cả MUA và MTA đều là tên gọi khác của trình duyệt Chrome."
      },
      {
        "key": "D",
        "text": "MUA (Outlook, Thunderbird) lấy/gửi thư cho người dùng; MTA (Sendmail, MS Exchange) chứa hộp thư đến và hàng đợi gửi thư."
      }
    ],
    "correctKey": "D",
    "correctText": "MUA (Outlook, Thunderbird) lấy/gửi thư cho người dùng; MTA (Sendmail, MS Exchange) chứa hộp thư đến và hàng đợi gửi thư.",
    "explanation": "Theo Slide 51: MUA (Mail User Agent) là ứng dụng phía người dùng để lấy thư từ máy chủ và gửi thư đi (vd: Outlook, Thunderbird...). MTA (Mail Transfer Agent) là máy chủ thư chứa hộp thư đến (mail box) và hàng đợi gửi thư đi (vd: Sendmail, MS Exchange...).",
    "trapNote": ""
  },
  {
    "id": "C2-41",
    "num": 91,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 52",
    "topic": "Giao thức SMTP",
    "question": "Giao thức SMTP (Simple Mail Transfer Protocol — RFC 2821) sử dụng giao thức tầng giao vận, cổng và phục vụ chiều truyền nào?",
    "options": [
      {
        "key": "A",
        "text": "UDP cổng 25; kéo thư từ hộp thư máy chủ về trình duyệt web."
      },
      {
        "key": "B",
        "text": "TCP cổng 110; tải toàn bộ thư từ máy chủ về lưu tại máy trạm."
      },
      {
        "key": "C",
        "text": "TCP cổng 25; chuyển thư từ client đến server và giữa các mail server với nhau bằng lệnh ASCII."
      },
      {
        "key": "D",
        "text": "TCP cổng 21; truyền tệp tin nhị phân kèm cơ chế kênh out-of-band."
      }
    ],
    "correctKey": "C",
    "correctText": "TCP cổng 25; chuyển thư từ client đến server và giữa các mail server với nhau bằng lệnh ASCII.",
    "explanation": "Slide 52 nêu rõ SMTP (RFC 2821) chạy trên TCP cổng 25, dùng để chuyển thư từ client đến server và giữa các server với nhau theo cơ chế yêu cầu/trả lời (lệnh mã ASCII, trả lời bằng mã trạng thái và dữ liệu).",
    "trapNote": "SMTP là giao thức ĐẨY/CHUYỂN thư (cổng 25); việc người dùng kéo thư về đọc phải dùng POP, IMAP hoặc HTTP (Webmail)."
  },
  {
    "id": "C2-42",
    "num": 92,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 53",
    "topic": "So sánh giao thức nhận thư POP và IMAP",
    "question": "Điểm khác biệt cốt lõi giữa POP (RFC 1939) và IMAP (RFC 1730) theo slide là gì?",
    "options": [
      {
        "key": "A",
        "text": "POP cho phép quản lý thư mục trên server, còn IMAP chỉ hỗ trợ gửi thư đi."
      },
      {
        "key": "B",
        "text": "POP đăng nhập và lấy hết thư về; IMAP phức tạp hơn, cho phép lưu trữ và xử lý thư ngay trên máy chủ."
      },
      {
        "key": "C",
        "text": "POP là chuẩn mở rộng cho ảnh/video; IMAP chỉ gửi được văn bản ASCII 7 bit."
      },
      {
        "key": "D",
        "text": "Cả hai đều là giao thức đồng bộ chạy trên cổng 25 thay cho SMTP."
      }
    ],
    "correctKey": "B",
    "correctText": "POP đăng nhập và lấy hết thư về; IMAP phức tạp hơn, cho phép lưu trữ và xử lý thư ngay trên máy chủ.",
    "explanation": "Theo Slide 53: POP (Post Office Protocol, RFC 1939) đăng nhập và lấy hết thư về. IMAP (Internet Mail Access Protocol, RFC 1730) phức tạp hơn POP, cho phép người dùng lưu trữ và xử lý thư trực tiếp trên máy chủ.",
    "trapNote": "Đừng đảo ngược chức năng: POP thiên về tải hết thư về máy cá nhân, còn IMAP giữ và quản lý thư trên máy chủ."
  },
  {
    "id": "C2-43",
    "num": 93,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 54",
    "topic": "Dịch vụ Web Mail",
    "question": "Trong dịch vụ Web Mail (như Gmail, Hotmail, mail.hust.edu.vn), thành phần nào đóng vai trò MUA và giao thức nào được dùng giữa MUA với MTA?",
    "options": [
      {
        "key": "A",
        "text": "Trình duyệt web đóng vai trò MUA; MUA và MTA giao tiếp thông qua HTTP."
      },
      {
        "key": "B",
        "text": "Outlook đóng vai trò MUA; giao tiếp với MTA qua FTP cổng 21."
      },
      {
        "key": "C",
        "text": "Hệ điều hành đóng vai trò MUA; giao tiếp với MTA bằng DNS UDP 53."
      },
      {
        "key": "D",
        "text": "Web server đóng vai trò MUA; thư bắt buộc tải về ổ cứng máy khách qua POP."
      }
    ],
    "correctKey": "A",
    "correctText": "Trình duyệt web đóng vai trò MUA; MUA và MTA giao tiếp thông qua HTTP.",
    "explanation": "Slide 54 chỉ rõ Web Mail sử dụng trình duyệt web như một MUA, giao tiếp giữa MUA và MTA thông qua HTTP (hoặc HTTPS) và thư điện tử được lưu trữ trên máy chủ.",
    "trapNote": ""
  },
  {
    "id": "C2-44",
    "num": 94,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 55",
    "topic": "Khuôn dạng thư điện tử RFC 822",
    "question": "Khuôn dạng thông điệp thư điện tử theo chuẩn RFC 822 bao gồm hai phần nào?",
    "options": [
      {
        "key": "A",
        "text": "Phần QUESTION/ANSWER và phần AUTHORITY/ADDITIONAL."
      },
      {
        "key": "B",
        "text": "Phần điều khiển cổng 21 và phần dữ liệu nhị phân cổng 20."
      },
      {
        "key": "C",
        "text": "Phần chứng chỉ SSL/TLS và phần cookie phiên làm việc."
      },
      {
        "key": "D",
        "text": "Phần đầu (To:, From:, Subject:) và phần thân được mã hóa dưới dạng mã ASCII."
      }
    ],
    "correctKey": "D",
    "correctText": "Phần đầu (To:, From:, Subject:) và phần thân được mã hóa dưới dạng mã ASCII.",
    "explanation": "Theo Slide 55, SMTP là giao thức truyền thư, còn RFC 822 định nghĩa khuôn dạng thư gồm: Phần đầu (chứa To:, From:, Subject:...) và Phần thân (mã hóa dưới dạng mã ASCII).",
    "trapNote": ""
  },
  {
    "id": "C2-45",
    "num": 95,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 56",
    "topic": "Mở rộng đa phương tiện MIME",
    "question": "Để truyền dữ liệu đa phương tiện (như ảnh JPEG) qua Email, chuẩn MIME (RFC 2045, 2056) thêm các dòng header nào vào thông điệp thư?",
    "options": [
      {
        "key": "A",
        "text": "Set-Cookie, If-modified-since và Location."
      },
      {
        "key": "B",
        "text": "SOA, CNAME và PTR."
      },
      {
        "key": "C",
        "text": "MIME-Version, Content-Transfer-Encoding (vd: base64) và Content-Type (vd: image/jpeg)."
      },
      {
        "key": "D",
        "text": "USER, PASS và RETR."
      }
    ],
    "correctKey": "C",
    "correctText": "MIME-Version, Content-Transfer-Encoding (vd: base64) và Content-Type (vd: image/jpeg).",
    "explanation": "Theo Slide 56, MIME (multimedia mail extension, RFC 2045, 2056) bổ sung các dòng tiêu đề để chỉ rõ phiên bản MIME (`MIME-Version: 1.0`), phương thức mã hóa (`Content-Transfer-Encoding: base64`), và kiểu dữ liệu đa phương tiện (`Content-Type: image/jpeg`).",
    "trapNote": ""
  },
  {
    "id": "C2-46",
    "num": 96,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 57",
    "topic": "FTP và cơ chế điều khiển Out-of-band",
    "question": "Trong giao thức truyền tệp FTP (RFC 959), phát biểu nào đúng về cơ chế điều khiển Out-of-band và các cổng TCP sử dụng?",
    "options": [
      {
        "key": "A",
        "text": "Lệnh FTP đi qua UDP cổng 20, còn dữ liệu đi qua TCP cổng 21."
      },
      {
        "key": "B",
        "text": "Dùng hai kết nối TCP tách biệt: lệnh điều khiển đi qua cổng 21 và dữ liệu tệp đi qua cổng 20."
      },
      {
        "key": "C",
        "text": "Gửi chung cả lệnh lẫn dữ liệu tệp trên duy nhất một kết nối TCP cổng 20."
      },
      {
        "key": "D",
        "text": "Chỉ sử dụng một cổng 21 duy nhất để phát sóng broadcast tới mọi máy trạm."
      }
    ],
    "correctKey": "B",
    "correctText": "Dùng hai kết nối TCP tách biệt: lệnh điều khiển đi qua cổng 21 và dữ liệu tệp đi qua cổng 20.",
    "explanation": "Slide 57 mô tả FTP (RFC 959) hoạt động theo mô hình Client-Server, sử dụng TCP cổng 20 và 21 theo cơ chế điều khiển Out-of-band (ngoài băng): lệnh điều khiển FTP truyền qua cổng 21, dữ liệu truyền qua cổng 20.",
    "trapNote": "Cặp cổng rất dễ lộn ngược trong bài thi: 21 = lệnh điều khiển (Control), 20 = dữ liệu (Data)."
  },
  {
    "id": "C2-47",
    "num": 97,
    "chapter": "C2",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 57",
    "topic": "Xác thực đăng nhập trong FTP",
    "question": "Khi sử dụng giao thức FTP để trao đổi tệp tin với máy chủ, yêu cầu xác thực nào đúng theo slide?",
    "options": [
      {
        "key": "A",
        "text": "FTP không bao giờ yêu cầu đăng nhập đối với mọi máy chủ công cộng."
      },
      {
        "key": "B",
        "text": "Người dùng phải đăng nhập trước khi truyền file; một số server hỗ trợ tài khoản tên `anonymous`."
      },
      {
        "key": "C",
        "text": "Người dùng chỉ cần gửi tên miền lên cổng 53 là tải được file."
      },
      {
        "key": "D",
        "text": "Mọi máy chủ FTP bắt buộc dùng chứng chỉ SSL/TLS cổng 443 để xác thực."
      }
    ],
    "correctKey": "B",
    "correctText": "Người dùng phải đăng nhập trước khi truyền file; một số server hỗ trợ tài khoản tên `anonymous`.",
    "explanation": "Theo Slide 57, trong FTP người dùng phải đăng nhập trước khi truyền file; tuy nhiên một số server cho phép đăng nhập công cộng với tên người dùng là `anonymous`.",
    "trapNote": ""
  },
  {
    "id": "C2-48",
    "num": 98,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 58",
    "topic": "Các lệnh FTP cơ bản",
    "question": "Trong phiên giao tiếp dòng lệnh FTP, bộ ba lệnh nào tương ứng đúng với: (1) xem danh sách tệp, (2) tải tệp từ server về, (3) gửi tệp từ client lên server?",
    "options": [
      {
        "key": "A",
        "text": "HEAD, GET, PUT."
      },
      {
        "key": "B",
        "text": "USER, PASS, LIST."
      },
      {
        "key": "C",
        "text": "DIR, STOR, RETR."
      },
      {
        "key": "D",
        "text": "LIST, RETR, STOR."
      }
    ],
    "correctKey": "D",
    "correctText": "LIST, RETR, STOR.",
    "explanation": "Theo Slide 58: `USER username` và `PASS password` dùng đăng nhập; `LIST` trả về danh sách file; `RETR filename` lấy file từ máy chủ về (retrieve); `STOR filename` gửi file lên máy chủ (store).",
    "trapNote": ""
  },
  {
    "id": "C2-49",
    "num": 99,
    "chapter": "C2",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 58",
    "topic": "Mã trả lời của FTP",
    "question": "Ý nghĩa đúng của các mã trả lời FTP `331`, `125`, `425` và `452` lần lượt là gì?",
    "options": [
      {
        "key": "A",
        "text": "331: Sai mật khẩu; 125: Đóng kênh dữ liệu; 425: Thành công; 452: Hết thời gian chờ."
      },
      {
        "key": "B",
        "text": "331: Đã di chuyển địa chỉ; 125: Đang xác thực; 425: Không tìm thấy file; 452: Thiếu bộ nhớ RAM."
      },
      {
        "key": "C",
        "text": "331: Username OK cần password; 125: Kênh dữ liệu đã mở/bắt đầu truyền; 425: Không mở được kênh dữ liệu; 452: Lỗi ghi file."
      },
      {
        "key": "D",
        "text": "331: Chưa đăng nhập; 125: Chờ DNS; 425: Cổng 21 bị khóa; 452: Sai định dạng MIME."
      }
    ],
    "correctKey": "C",
    "correctText": "331: Username OK cần password; 125: Kênh dữ liệu đã mở/bắt đầu truyền; 425: Không mở được kênh dữ liệu; 452: Lỗi ghi file.",
    "explanation": "Slide 58 đưa ra 4 ví dụ mã trả lời FTP:\n- `331`: Username OK, password required.\n- `125`: data connection already open; transfer starting.\n- `425`: Can’t open data connection.\n- `452`: Error writing file.",
    "trapNote": ""
  },
  {
    "id": "C2-50",
    "num": 100,
    "chapter": "C2",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 57–58",
    "topic": "Số kết nối TCP trong một phiên FTP",
    "question": "Trong một phiên FTP chuẩn, người dùng lần lượt thực hiện: đăng nhập (`USER`/`PASS`), xem danh sách file (`LIST`) 1 lần, tải về 3 tệp (`RETR`), tải lên 2 tệp (`STOR`), sau đó kết thúc phiên. Tổng cộng có bao nhiêu kết nối TCP (gồm cả kênh điều khiển và kênh dữ liệu) đã được thiết lập?",
    "options": [
      {
        "key": "A",
        "text": "7 kết nối TCP."
      },
      {
        "key": "B",
        "text": "6 kết nối TCP."
      },
      {
        "key": "C",
        "text": "2 kết nối TCP."
      },
      {
        "key": "D",
        "text": "5 kết nối TCP."
      }
    ],
    "correctKey": "A",
    "correctText": "7 kết nối TCP.",
    "explanation": "Đếm theo từng loại kênh TCP trong FTP (out-of-band, Slide 57–58):\n- Kênh điều khiển (cổng 21): 1 kết nối TCP được mở và duy trì suốt phiên (truyền cả USER, PASS, LIST, RETR, STOR).\n- Kênh dữ liệu (cổng 20): mỗi thao tác truyền dữ liệu mở một kết nối TCP riêng rồi đóng lại sau khi xong → 1 (`LIST`) + 3 (`RETR`) + 2 (`STOR`) = 6 kết nối.\nTổng cộng = 1 + 6 = 7 kết nối TCP.",
    "trapNote": ""
  },
  {
    "id": "C3-01",
    "num": 101,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 5",
    "topic": "Vị trí cài đặt tầng giao vận",
    "question": "Các giao thức của tầng giao vận (TCP, UDP) được cài đặt ở những thiết bị nào trong mạng?",
    "options": [
      {
        "key": "A",
        "text": "Chỉ trên các router biên và thiết bị chuyển mạch lõi."
      },
      {
        "key": "B",
        "text": "Chỉ trên các hệ thống cuối (end systems / hosts)."
      },
      {
        "key": "C",
        "text": "Trên cả router trung gian, switch tầng 2 và máy chủ đích."
      },
      {
        "key": "D",
        "text": "Chỉ trên máy chủ DNS và các nút mạng ISP cấp quốc gia."
      }
    ],
    "correctKey": "B",
    "correctText": "Chỉ trên các hệ thống cuối (end systems / hosts).",
    "explanation": "Theo slide 5, tầng giao vận cung cấp dịch vụ truyền thông logic giữa các tiến trình ứng dụng nên chỉ được cài đặt trên các hệ thống cuối (end systems), không cài đặt trên router hay switch trung gian (các router chỉ xử lý tối đa đến tầng mạng).",
    "trapNote": "Đừng nhầm với tầng mạng: router và switch KHÔNG chạy TCP/UDP, chỉ hệ thống cuối mới cài đặt tầng giao vận."
  },
  {
    "id": "C3-02",
    "num": 102,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 5",
    "topic": "Đơn vị dữ liệu TCP và UDP",
    "question": "Hai loại dịch vụ giao vận chính trên Internet và tên gọi đơn vị dữ liệu tương ứng của chúng là gì?",
    "options": [
      {
        "key": "A",
        "text": "TCP (tin cậy, hướng liên kết) dùng datagram; UDP (không tin cậy, không liên kết) dùng segment."
      },
      {
        "key": "B",
        "text": "TCP (không tin cậy, không liên kết) dùng frame; UDP (tin cậy, hướng liên kết) dùng packet."
      },
      {
        "key": "C",
        "text": "TCP (tin cậy, hướng liên kết) dùng segment; UDP (không tin cậy, không liên kết) dùng datagram."
      },
      {
        "key": "D",
        "text": "Cả TCP và UDP đều là hướng liên kết và đều sử dụng chung đơn vị dữ liệu packet."
      }
    ],
    "correctKey": "C",
    "correctText": "TCP (tin cậy, hướng liên kết) dùng segment; UDP (không tin cậy, không liên kết) dùng datagram.",
    "explanation": "Slide 5 phân biệt rõ: TCP cung cấp dịch vụ tin cậy, hướng liên kết với đơn vị truyền là segment (đoạn tin); UDP cung cấp dịch vụ không tin cậy, không liên kết với đơn vị truyền là datagram.",
    "trapNote": ""
  },
  {
    "id": "C3-03",
    "num": 103,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 7",
    "topic": "Ánh xạ ứng dụng sang giao thức giao vận",
    "question": "Theo bảng ánh xạ ứng dụng và dịch vụ giao vận trên slide bài giảng, cặp ghép nào sau đây là ĐÚNG?",
    "options": [
      {
        "key": "A",
        "text": "E-mail (SMTP) → UDP; Truyền tệp (FTP) → UDP; Web (HTTP) → TCP."
      },
      {
        "key": "B",
        "text": "E-mail (SMTP) → TCP; Internet telephony → bắt buộc dùng TCP; Telnet → UDP."
      },
      {
        "key": "C",
        "text": "Web (HTTP) → UDP; Streaming multimedia → chỉ dùng TCP; FTP → TCP."
      },
      {
        "key": "D",
        "text": "Telnet → TCP; HTTP → TCP; Internet telephony → thường là UDP."
      }
    ],
    "correctKey": "D",
    "correctText": "Telnet → TCP; HTTP → TCP; Internet telephony → thường là UDP.",
    "explanation": "Theo bảng ở slide 7: E-mail (SMTP), Remote terminal access (Telnet), Web (HTTP), File transfer (FTP) đều dùng TCP; Streaming multimedia dùng TCP hoặc UDP; còn Internet telephony (như Vonage, Dialpad) thường dùng UDP.",
    "trapNote": ""
  },
  {
    "id": "C3-04",
    "num": 104,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 2–3",
    "topic": "Chức năng tầng giao vận phía gửi và nhận",
    "question": "Nhiệm vụ chính của tầng giao vận ở phía GỬI khi nhận dữ liệu từ tầng ứng dụng là gì?",
    "options": [
      {
        "key": "A",
        "text": "Tìm đường đi ngắn nhất xuyên qua các router để tới mạng đích."
      },
      {
        "key": "B",
        "text": "Truyền trực tiếp dòng bit lên môi trường cáp vật lý."
      },
      {
        "key": "C",
        "text": "Chuyển khung dữ liệu giữa hai thiết bị kế tiếp trên cùng một mạng cục bộ."
      },
      {
        "key": "D",
        "text": "Chia nhỏ dữ liệu nếu quá lớn, đặt vào các đoạn tin (segment) và chuyển xuống tầng mạng."
      }
    ],
    "correctKey": "D",
    "correctText": "Chia nhỏ dữ liệu nếu quá lớn, đặt vào các đoạn tin (segment) và chuyển xuống tầng mạng.",
    "explanation": "Theo slide 3, phía gửi tầng giao vận nhận dữ liệu từ tầng ứng dụng, chia thành nhiều phần nếu dữ liệu quá lớn, đóng gói vào các đoạn tin (segment) rồi chuyển xuống tầng mạng. Ba phương án còn lại mô tả lần lượt tầng mạng, tầng vật lý và tầng liên kết dữ liệu (slide 2).",
    "trapNote": ""
  },
  {
    "id": "C3-05",
    "num": 105,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 6",
    "topic": "Lý do cần hai loại dịch vụ giao vận",
    "question": "Vì sao Internet phải cung cấp đồng thời cả dịch vụ TCP và UDP ở tầng giao vận?",
    "options": [
      {
        "key": "A",
        "text": "Vì yêu cầu ứng dụng đa dạng: có ứng dụng cần tin cậy 100% (web, mail) và có ứng dụng cần truyền nhanh, chịu lỗi (VoIP, video streaming)."
      },
      {
        "key": "B",
        "text": "Vì UDP chỉ hoạt động được trên mạng không dây, còn TCP chỉ hoạt động trên mạng cáp quang."
      },
      {
        "key": "C",
        "text": "Vì TCP không hỗ trợ đánh số hiệu cổng (port) nên cần UDP bổ sung."
      },
      {
        "key": "D",
        "text": "Vì router lõi chỉ hiểu tiêu đề của UDP, không thể chuyển tiếp gói tin TCP."
      }
    ],
    "correctKey": "A",
    "correctText": "Vì yêu cầu ứng dụng đa dạng: có ứng dụng cần tin cậy 100% (web, mail) và có ứng dụng cần truyền nhanh, chịu lỗi (VoIP, video streaming).",
    "explanation": "Theo slide 6, các ứng dụng có yêu cầu rất khác nhau: mail, web cần độ tin cậy 100% nên chọn TCP; các ứng dụng thời gian thực như VoIP, Video Streaming ưu tiên tốc độ nhanh và chịu được mất mát nhỏ nên chọn UDP.",
    "trapNote": ""
  },
  {
    "id": "C3-06",
    "num": 106,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 8",
    "topic": "Khái niệm Mux và Demux",
    "question": "Phát biểu nào mô tả đúng quá trình phân kênh (demultiplexing) ở tầng giao vận?",
    "options": [
      {
        "key": "A",
        "text": "Gom dữ liệu từ nhiều tiến trình ứng dụng qua socket rồi thêm tiêu đề giao vận để gửi đi."
      },
      {
        "key": "B",
        "text": "Sử dụng thông tin trên tiêu đề gói tin nhận được để giao dữ liệu tới đúng socket của tiến trình đích."
      },
      {
        "key": "C",
        "text": "Gộp nhiều gói tin nhỏ của các host khác nhau tại router thành một khung dữ liệu lớn."
      },
      {
        "key": "D",
        "text": "Phân tách một địa chỉ IPv4 thành địa chỉ mạng và địa chỉ máy chủ."
      }
    ],
    "correctKey": "B",
    "correctText": "Sử dụng thông tin trên tiêu đề gói tin nhận được để giao dữ liệu tới đúng socket của tiến trình đích.",
    "explanation": "Slide 8 định nghĩa rõ: phía gửi thực hiện dồn kênh (multiplexing — gom dữ liệu từ các socket, đóng gói và gửi đi); phía nhận thực hiện phân kênh (demultiplexing — đọc thông tin trên tiêu đề gói tin để chuyển tới đúng socket).",
    "trapNote": ""
  },
  {
    "id": "C3-07",
    "num": 107,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 17",
    "topic": "Thông tin định danh socket",
    "question": "Những trường thông tin nào từ gói tin mạng và giao vận được nút mạng sử dụng trong cơ chế dồn kênh/phân kênh để xác định socket nhận dữ liệu?",
    "options": [
      {
        "key": "A",
        "text": "Địa chỉ MAC nguồn, MAC đích, IP nguồn và IP đích."
      },
      {
        "key": "B",
        "text": "Số thứ tự gói tin (Seq#), số báo nhận (ACK#) và kích thước cửa sổ (Rwnd)."
      },
      {
        "key": "C",
        "text": "Địa chỉ IP nguồn, địa chỉ IP đích, số hiệu cổng nguồn và số hiệu cổng đích."
      },
      {
        "key": "D",
        "text": "Chỉ duy nhất số hiệu cổng đích (destination port) ở mọi giao thức."
      }
    ],
    "correctKey": "C",
    "correctText": "Địa chỉ IP nguồn, địa chỉ IP đích, số hiệu cổng nguồn và số hiệu cổng đích.",
    "explanation": "Theo slide 17, nút mạng nhận gói tin với 4 thông tin địa chỉ: IP nguồn, IP đích, số hiệu cổng nguồn và số hiệu cổng đích để xác định socket nhận dữ liệu.",
    "trapNote": ""
  },
  {
    "id": "C3-08",
    "num": 108,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 24",
    "topic": "Phân kênh trong UDP",
    "question": "Một máy chủ UDP mở socket gắn với cổng 5000. Hai datagram UDP gửi đến máy chủ này có cùng (IP đích, cổng 5000) nhưng đến từ hai máy khách khác IP nguồn và khác cổng nguồn. Hai datagram đó sẽ được chuyển vào đâu?",
    "options": [
      {
        "key": "A",
        "text": "Cùng một socket duy nhất gắn với cổng 5000 trên máy chủ."
      },
      {
        "key": "B",
        "text": "Hai socket hoàn toàn tách biệt do máy chủ tự sinh ra cho từng máy khách."
      },
      {
        "key": "C",
        "text": "Datagram thứ hai bị hủy vì xung đột cổng nguồn."
      },
      {
        "key": "D",
        "text": "Được gửi trả lại cho máy khách thứ nhất do không có bắt tay 3 bước."
      }
    ],
    "correctKey": "A",
    "correctText": "Cùng một socket duy nhất gắn với cổng 5000 trên máy chủ.",
    "explanation": "Theo slide 24, trong UDP mỗi tiến trình chỉ cần sử dụng một socket duy nhất để trao đổi dữ liệu với nhiều tiến trình khác; socket UDP được định danh bởi bộ 2 thông số đích (IP đích, cổng đích). Do đó cả hai datagram đều đi vào cùng socket cổng 5000.",
    "trapNote": "Bẫy phân kênh: UDP chỉ dựa vào 2-tuple đích (IP đích, port đích) nên nhiều client khác nhau vẫn đổ chung vào 1 socket trên server."
  },
  {
    "id": "C3-09",
    "num": 109,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 45–46",
    "topic": "Phân kênh trong TCP (4-tuple)",
    "question": "Một web server TCP lắng nghe tại cổng 80. Hai yêu cầu HTTP đến từ cùng một máy khách (cùng IP nguồn) nhưng mở từ hai tab trình duyệt sử dụng hai cổng nguồn khác nhau. Máy chủ TCP xử lý chúng như thế nào?",
    "options": [
      {
        "key": "A",
        "text": "Dồn cả hai luồng vào chung một socket duy nhất vì trùng IP nguồn và cổng đích."
      },
      {
        "key": "B",
        "text": "Từ chối kết nối thứ hai vì một địa chỉ IP chỉ được mở một kết nối TCP tới cổng 80."
      },
      {
        "key": "C",
        "text": "Gộp chung số thứ tự Seq# của hai tab thành một dòng byte duy nhất."
      },
      {
        "key": "D",
        "text": "Chuyển hướng tới hai socket riêng biệt vì bộ 4 thông số (4-tuple) khác nhau ở cổng nguồn."
      }
    ],
    "correctKey": "D",
    "correctText": "Chuyển hướng tới hai socket riêng biệt vì bộ 4 thông số (4-tuple) khác nhau ở cổng nguồn.",
    "explanation": "Theo slide 45–46, mỗi liên kết TCP được xác định bởi bộ 4 thông số (4-tuple): (IP nguồn, IP đích, cổng nguồn, cổng đích). Chỉ cần khác một trong bốn giá trị (như cổng nguồn), TCP sẽ tách thành liên kết riêng với socket riêng.",
    "trapNote": "Khác UDP: TCP phân kênh theo 4-tuple đầy đủ; cùng IP nguồn, cùng IP đích, cùng cổng đích nhưng khác cổng nguồn vẫn là 2 socket khác nhau."
  },
  {
    "id": "C3-10",
    "num": 110,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 18",
    "topic": "Đặc điểm và ưu điểm của UDP",
    "question": "Phát biểu nào sau đây KHÔNG phải là lý do khiến các ứng dụng lựa chọn giao thức UDP?",
    "options": [
      {
        "key": "A",
        "text": "Không cần thiết lập liên kết nên giảm độ trễ khi bắt đầu truyền."
      },
      {
        "key": "B",
        "text": "Đơn giản vì không cần lưu trạng thái liên kết ở cả bên gửi và bên nhận."
      },
      {
        "key": "C",
        "text": "Tự động truyền lại các gói tin bị mất nhờ cơ chế báo nhận ACK."
      },
      {
        "key": "D",
        "text": "Phần tiêu đề (header) nhỏ gọn, chỉ chiếm 8 byte."
      }
    ],
    "correctKey": "C",
    "correctText": "Tự động truyền lại các gói tin bị mất nhờ cơ chế báo nhận ACK.",
    "explanation": "Slide 18 nêu rõ UDP là giao thức truyền tin 'best-effort': không sử dụng báo nhận ACK, chỉ gửi 1 lần và không gửi lại. Ba ưu điểm của UDP được slide liệt kê là giảm độ trễ (không thiết lập liên kết), đơn giản (không lưu trạng thái) và header nhỏ (8 byte).",
    "trapNote": ""
  },
  {
    "id": "C3-11",
    "num": 111,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 18–19",
    "topic": "Khuôn dạng gói tin UDP",
    "question": "Một UDP datagram có trường dữ liệu (payload) dài 100 byte. Giá trị của trường Length (độ dài) trong tiêu đề UDP là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "100 byte"
      },
      {
        "key": "B",
        "text": "108 byte"
      },
      {
        "key": "C",
        "text": "120 byte"
      },
      {
        "key": "D",
        "text": "100 bit"
      }
    ],
    "correctKey": "B",
    "correctText": "108 byte",
    "explanation": "Theo slide 18–19, tiêu đề UDP dài đúng 8 byte (gồm 4 trường 16-bit: Cổng nguồn, Cổng đích, Độ dài, Checksum) và trường Length biểu thị độ dài TOÀN BỘ datagram (bao gồm cả header 8 byte và payload) tính theo byte. Vậy Length = 8 + 100 = 108 byte.",
    "trapNote": "Đừng quên cộng 8 byte header! Trường Length của UDP tính cả header lẫn payload (đơn vị byte)."
  },
  {
    "id": "C3-12",
    "num": 112,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 18",
    "topic": "Hai chức năng cơ bản của UDP",
    "question": "Theo slide bài giảng, giao thức UDP chỉ cung cấp hai chức năng cơ bản nào trên dịch vụ của tầng mạng?",
    "options": [
      {
        "key": "A",
        "text": "Dồn kênh/phân kênh và phát hiện lỗi bit bằng checksum."
      },
      {
        "key": "B",
        "text": "Kiểm soát luồng và kiểm soát tắc nghẽn."
      },
      {
        "key": "C",
        "text": "Bắt tay thiết lập liên kết và sắp xếp lại gói tin theo thứ tự."
      },
      {
        "key": "D",
        "text": "Mã hóa dữ liệu đầu cuối và tự động sửa lỗi bit (FEC)."
      }
    ],
    "correctKey": "A",
    "correctText": "Dồn kênh/phân kênh và phát hiện lỗi bit bằng checksum.",
    "explanation": "Slide 18 khẳng định UDP chỉ có 2 chức năng cơ bản: (1) dồn kênh/phân kênh (mux/demux) và (2) phát hiện lỗi bit bằng checksum.",
    "trapNote": ""
  },
  {
    "id": "C3-13",
    "num": 113,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 20",
    "topic": "Các mã phát hiện lỗi EDC",
    "question": "Trong ba nhóm mã phát hiện lỗi (EDC) được nhắc tới trong bài giảng (parity, checksum, CRC), mã nào được sử dụng chủ yếu ở tầng liên kết dữ liệu?",
    "options": [
      {
        "key": "A",
        "text": "Mã checksum 16-bit."
      },
      {
        "key": "B",
        "text": "Mã parity chẵn/lẻ."
      },
      {
        "key": "C",
        "text": "Mã Hamming tự sửa lỗi."
      },
      {
        "key": "D",
        "text": "Mã vòng CRC (Cyclic Redundancy Check)."
      }
    ],
    "correctKey": "D",
    "correctText": "Mã vòng CRC (Cyclic Redundancy Check).",
    "explanation": "Slide 20 ghi chú rõ: ba loại EDC phổ biến là mã parity, mã checksum và mã vòng CRC, trong đó CRC được sử dụng chủ yếu trong các giao thức trên tầng liên kết dữ liệu (còn TCP/UDP ở tầng giao vận dùng checksum).",
    "trapNote": "Cẩn thận nhầm tầng: CRC mạnh hơn nhưng chủ yếu đặt ở tầng Liên kết dữ liệu; tầng Giao vận (UDP/TCP) dùng Internet Checksum."
  },
  {
    "id": "C3-14",
    "num": 114,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 22",
    "topic": "Tính Internet Checksum 16-bit",
    "question": "Cho hai từ dữ liệu 16-bit: W1 = 10110101 10100011 và W2 = 10011100 01101110. Giá trị Internet checksum (cộng bù 1 có wrap-around) của hai từ này là gì?",
    "options": [
      {
        "key": "A",
        "text": "01010010 00010001"
      },
      {
        "key": "B",
        "text": "01010010 00010010"
      },
      {
        "key": "C",
        "text": "10101101 11101101"
      },
      {
        "key": "D",
        "text": "10101101 11101110"
      }
    ],
    "correctKey": "C",
    "correctText": "10101101 11101101",
    "explanation": "Bước 1 — Cộng hai số 16-bit: 0xB5A3 + 0x9C6E = 0x15211 = (1) 01010010 00010001. Bước 2 — Wrap-around (cộng bit nhớ 1 ở vị trí 17 vào LSB): 01010010 00010001 + 1 = 01010010 00010010 (0x5212). Bước 3 — Lấy bù 1 (đảo toàn bộ các bit): 10101101 11101101 (0xADED). Kiểm tra lại: 0x5212 + 0xADED = 0xFFFF (tất cả bit bằng 1).",
    "trapNote": ""
  },
  {
    "id": "C3-15",
    "num": 115,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 23",
    "topic": "Điểm yếu của Internet Checksum",
    "question": "Nhận định nào phản ánh đúng điểm yếu của cơ chế phát hiện lỗi Internet Checksum 16-bit (theo minh họa ở slide 23)?",
    "options": [
      {
        "key": "A",
        "text": "Nó không thể phát hiện lỗi nếu chỉ có duy nhất 1 bit bị đảo."
      },
      {
        "key": "B",
        "text": "Nó tự động sửa lỗi bit mà không cần báo lại cho ứng dụng."
      },
      {
        "key": "C",
        "text": "Nó bắt buộc phải dùng bộ nhớ đệm lớn tương đương mã vòng CRC-32."
      },
      {
        "key": "D",
        "text": "Hai lỗi đảo bit ngược chiều nhau ở cùng vị trí bit trong hai từ 16-bit có thể bù trừ, khiến tổng checksum không đổi và lỗi không bị phát hiện."
      }
    ],
    "correctKey": "D",
    "correctText": "Hai lỗi đảo bit ngược chiều nhau ở cùng vị trí bit trong hai từ 16-bit có thể bù trừ, khiến tổng checksum không đổi và lỗi không bị phát hiện.",
    "explanation": "Slide 23 minh họa trường hợp hai bit ở cùng cột đổi từ (0, 1) thành (1, 0): dù dữ liệu đã bị lỗi, tổng số học không đổi nên giá trị checksum giữ nguyên — chứng tỏ Internet checksum chỉ cung cấp khả năng bảo vệ yếu (weak protection).",
    "trapNote": "Đừng nghĩ checksum phát hiện được 100% lỗi bit! Mọi lỗi có tổng cộng bù trừ nhau (như 0+1 thành 1+0) đều lọt qua checksum."
  },
  {
    "id": "C3-16",
    "num": 116,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 25",
    "topic": "Các vấn đề của UDP",
    "question": "Hai nhược điểm/vấn đề lớn nhất của giao thức UDP được nêu ở slide 25 là gì?",
    "options": [
      {
        "key": "A",
        "text": "Không có kiểm soát tắc nghẽn (làm Internet quá tải) và không bảo đảm độ tin cậy (buộc ứng dụng tự xử lý nếu cần)."
      },
      {
        "key": "B",
        "text": "Tiêu đề quá lớn (64 byte) và bắt tay quá chậm."
      },
      {
        "key": "C",
        "text": "Chỉ hỗ trợ truyền đơn công (half-duplex) và không hỗ trợ cổng đích."
      },
      {
        "key": "D",
        "text": "Tốn nhiều CPU để duy trì bộ đếm RTT cho từng gói tin."
      }
    ],
    "correctKey": "A",
    "correctText": "Không có kiểm soát tắc nghẽn (làm Internet quá tải) và không bảo đảm độ tin cậy (buộc ứng dụng tự xử lý nếu cần).",
    "explanation": "Slide 25 liệt kê đúng 2 vấn đề: (1) Không có kiểm soát tắc nghẽn nên có thể làm Internet bị quá tải; (2) Không bảo đảm độ tin cậy nên nếu cần tin cậy, ứng dụng phải tự cài đặt cơ chế kiểm soát khiến việc phát triển phức tạp hơn.",
    "trapNote": ""
  },
  {
    "id": "C3-17",
    "num": 117,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 27",
    "topic": "Truyền tin cậy trên kênh có lỗi bit",
    "question": "Giả sử kênh truyền chỉ xảy ra lỗi bit và KHÔNG bị mất gói tin. Ba thành phần cơ bản nào cần thiết để xây dựng giao thức truyền tin cậy?",
    "options": [
      {
        "key": "A",
        "text": "Bắt tay 3 bước, cửa sổ Rwnd và Slow Start."
      },
      {
        "key": "B",
        "text": "Phát hiện lỗi (checksum), phản hồi của bên nhận (ACK/NAK) và gửi lại gói khi nhận NAK."
      },
      {
        "key": "C",
        "text": "Chỉ cần tăng kích thước bộ đệm ở bên nhận."
      },
      {
        "key": "D",
        "text": "Chỉ cần dùng mã hóa đầu cuối và bỏ qua mọi phản hồi."
      }
    ],
    "correctKey": "B",
    "correctText": "Phát hiện lỗi (checksum), phản hồi của bên nhận (ACK/NAK) và gửi lại gói khi nhận NAK.",
    "explanation": "Theo slide 27, khi kênh có lỗi bit (nhưng không mất gói), bên nhận dùng checksum để phát hiện lỗi, gửi ACK (nhận đúng) hoặc NAK (bị lỗi); bên gửi nhận được NAK sẽ gửi lại gói tin đó.",
    "trapNote": ""
  },
  {
    "id": "C3-18",
    "num": 118,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 29",
    "topic": "Xử lý lỗi ACK/NAK bằng số thứ tự",
    "question": "Khi bản tin phản hồi ACK/NAK có thể bị lỗi bit trên đường về, bên gửi sẽ truyền lại gói tin. Cơ chế nào giúp bên nhận phân biệt đó là gói mới hay gói bị lặp lại?",
    "options": [
      {
        "key": "A",
        "text": "Tăng kích thước trường Checksum lên gấp đôi."
      },
      {
        "key": "B",
        "text": "Dùng thêm bộ đếm Cwnd ở bên nhận."
      },
      {
        "key": "C",
        "text": "Thay đổi địa chỉ cổng nguồn cho mỗi lần truyền lại."
      },
      {
        "key": "D",
        "text": "Gắn thêm số thứ tự (Seq.#) vào mỗi gói tin."
      }
    ],
    "correctKey": "D",
    "correctText": "Gắn thêm số thứ tự (Seq.#) vào mỗi gói tin.",
    "explanation": "Slide 29 chỉ rõ: nếu ACK/NAK bị lỗi, bên gửi phải truyền lại dẫn đến nguy cơ lặp gói tin ở phía nhận. Để phát hiện và loại bỏ gói lặp, giao thức gắn thêm số thứ tự Seq.# (với Stop-and-Wait chỉ cần 1 bit: 0 và 1).",
    "trapNote": ""
  },
  {
    "id": "C3-19",
    "num": 119,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 30",
    "topic": "Loại bỏ NAK bằng ACK lặp",
    "question": "Làm thế nào một giao thức truyền tin cậy có thể hoạt động mà KHÔNG cần dùng đến bản tin NAK?",
    "options": [
      {
        "key": "A",
        "text": "Bên nhận gửi lại ACK của gói tin nhận đúng gần nhất (duplicate ACK) mỗi khi nhận gói bị lỗi hoặc không đúng thứ tự."
      },
      {
        "key": "B",
        "text": "Bên nhận tắt máy khi phát hiện bit bị sai để buộc bên gửi kết nối lại."
      },
      {
        "key": "C",
        "text": "Bên gửi tự động gửi mọi gói tin 3 lần liên tiếp bất kể có lỗi hay không."
      },
      {
        "key": "D",
        "text": "Dùng trường cờ URG thay cho NAK."
      }
    ],
    "correctKey": "A",
    "correctText": "Bên nhận gửi lại ACK của gói tin nhận đúng gần nhất (duplicate ACK) mỗi khi nhận gói bị lỗi hoặc không đúng thứ tự.",
    "explanation": "Theo slide 30, thay vì gửi NAK, bên nhận chỉ cần gửi ACK kèm số thứ tự của gói tin nhận đúng gần nhất. Khi bên gửi nhận được duplicate ACK (ACK lặp cho gói cũ), nó hiểu rằng gói tiếp theo chưa tới đích đúng và tiến hành gửi lại (chính là nền tảng TCP sau này).",
    "trapNote": ""
  },
  {
    "id": "C3-20",
    "num": 120,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 31",
    "topic": "Xử lý mất gói bằng Timeout",
    "question": "Trên kênh truyền thực tế có cả lỗi bit lẫn mất gói tin (mất dữ liệu hoặc mất ACK), bên gửi xử lý mất gói bằng cơ chế gì và thời gian chờ tối thiểu là bao lâu?",
    "options": [
      {
        "key": "A",
        "text": "Dùng bộ đếm Timeout, với thời gian chờ ít nhất bằng 1/2 RTT."
      },
      {
        "key": "B",
        "text": "Dùng bản tin NAK, không cần bộ đếm thời gian."
      },
      {
        "key": "C",
        "text": "Dùng bộ đếm Timeout, với thời gian chờ ít nhất bằng 1 RTT (Round Trip Time)."
      },
      {
        "key": "D",
        "text": "Dùng trường Rwnd = 0 để báo mất gói."
      }
    ],
    "correctKey": "C",
    "correctText": "Dùng bộ đếm Timeout, với thời gian chờ ít nhất bằng 1 RTT (Round Trip Time).",
    "explanation": "Theo slide 31, khi cả dữ liệu và ACK đều có thể bị mất, bên gửi phải dùng cơ chế timeout (kèm timer) và thời gian chờ tối thiểu phải lớn hơn hoặc bằng 1 RTT (thời gian khứ hồi gói đi + ACK về). Nếu gói dữ liệu đến đích nhưng ACK bị mất, Seq.# sẽ giúp bên nhận loại bỏ bản sao khi bên gửi truyền lại.",
    "trapNote": "Timeout phải >= 1 RTT (cả chiều đi của gói dữ liệu lẫn chiều về của ACK), không phải 1/2 RTT!"
  },
  {
    "id": "C3-21",
    "num": 121,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 34",
    "topic": "Hiệu năng Stop-and-Wait",
    "question": "Một liên kết dùng giao thức Stop-and-Wait có băng thông R = 1 Gbps, kích thước gói tin L = 1000 byte, và thời gian khứ hồi RTT = 30 ms. Hiệu suất sử dụng đường truyền U của bên gửi xấp xỉ bằng bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "2.67%"
      },
      {
        "key": "B",
        "text": "0.0267%"
      },
      {
        "key": "C",
        "text": "0.267%"
      },
      {
        "key": "D",
        "text": "26.7%"
      }
    ],
    "correctKey": "B",
    "correctText": "0.0267%",
    "explanation": "Đổi đơn vị: L = 1000 byte = 8000 bit; R = 10^9 bps; RTT = 30 ms = 0.03 s. Thời gian truyền gói: L/R = 8000 / 10^9 = 8×10^-6 s = 0.008 ms. Áp dụng công thức Stop-and-Wait (slide 34): U = (L/R) / (RTT + L/R) = 0.008 / (30 + 0.008) ≈ 0.0002666 ≈ 0.0267%. Hiệu suất rất thấp do phải chờ hết 1 RTT cho mỗi gói.",
    "trapNote": ""
  },
  {
    "id": "C3-22",
    "num": 122,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 35",
    "topic": "Nguyên lý hoạt động Pipeline",
    "question": "Khác biệt cốt lõi giữa truyền kiểu Pipeline và truyền kiểu Stop-and-Wait là gì?",
    "options": [
      {
        "key": "A",
        "text": "Pipeline không cần đánh số thứ tự cho các gói tin."
      },
      {
        "key": "B",
        "text": "Pipeline không cần bộ đệm ở cả bên gửi lẫn bên nhận."
      },
      {
        "key": "C",
        "text": "Pipeline chỉ truyền được duy nhất một gói tin rồi chờ cho đến khi có ACK."
      },
      {
        "key": "D",
        "text": "Pipeline cho phép bên gửi phát liên tục một lượng hữu hạn gói tin mà không cần chờ ACK từng gói, đòi hỏi số thứ tự tăng dần và bộ đệm ở cả hai phía."
      }
    ],
    "correctKey": "D",
    "correctText": "Pipeline cho phép bên gửi phát liên tục một lượng hữu hạn gói tin mà không cần chờ ACK từng gói, đòi hỏi số thứ tự tăng dần và bộ đệm ở cả hai phía.",
    "explanation": "Slide 35 nêu rõ 3 yêu cầu của Pipeline: gửi liên tục một lượng hữu hạn gói không chờ ACK, số thứ tự gói phải tăng dần, dữ liệu gửi đi chờ ở bộ đệm gửi và dữ liệu tới đích chờ ở bộ đệm nhận.",
    "trapNote": ""
  },
  {
    "id": "C3-23",
    "num": 123,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 36",
    "topic": "Hiệu năng Pipeline",
    "question": "Một giao thức truyền Pipeline gửi liên tục n = 10 gói tin (không chờ ACK) trên đường truyền băng thông R = 10 Mbps, mỗi gói dài L = 1000 byte, RTT = 20 ms. Hiệu suất sử dụng đường truyền U của bên gửi xấp xỉ bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "3.85%"
      },
      {
        "key": "B",
        "text": "38.46%"
      },
      {
        "key": "C",
        "text": "50.00%"
      },
      {
        "key": "D",
        "text": "76.92%"
      }
    ],
    "correctKey": "B",
    "correctText": "38.46%",
    "explanation": "Đổi đơn vị: L = 1000 byte = 8000 bit; R = 10^7 bps; RTT = 20 ms. Thời gian truyền 1 gói: L/R = 8000 / 10^7 = 0.8 ms. Theo công thức Pipeline (slide 36): U = (n × L/R) / (RTT + L/R) = (10 × 0.8) / (20 + 0.8) = 8 / 20.8 ≈ 0.3846 ≈ 38.46% (cao gấp 10 lần Stop-and-Wait). Để đạt 100% cần n ≥ (20 + 0.8)/0.8 = 26 gói.",
    "trapNote": ""
  },
  {
    "id": "C3-24",
    "num": 124,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 37",
    "topic": "Cơ chế Go-Back-N (GBN)",
    "question": "Trong giao thức Pipeline Go-Back-N, khi xảy ra timeout cho gói tin đầu tiên chưa có ACK (pkt_i) trong cửa sổ gửi và khi bên nhận gặp một gói đến sai thứ tự, hai phía xử lý như thế nào?",
    "options": [
      {
        "key": "A",
        "text": "Bên gửi chỉ gửi lại duy nhất pkt_i; bên nhận lưu gói sai thứ tự vào bộ đệm."
      },
      {
        "key": "B",
        "text": "Bên gửi tạm dừng vô thời hạn; bên nhận gửi bản tin RST."
      },
      {
        "key": "C",
        "text": "Bên gửi gửi lại tất cả các gói đang nằm trong cửa sổ; bên nhận hủy gói sai thứ tự và gửi lại ACK của gói đúng thứ tự gần nhất."
      },
      {
        "key": "D",
        "text": "Bên gửi giảm cửa sổ về 1; bên nhận chuyển thẳng gói sai thứ tự lên ứng dụng."
      }
    ],
    "correctKey": "C",
    "correctText": "Bên gửi gửi lại tất cả các gói đang nằm trong cửa sổ; bên nhận hủy gói sai thứ tự và gửi lại ACK của gói đúng thứ tự gần nhất.",
    "explanation": "Theo slide 37: GBN chỉ dùng 1 bộ đếm (timer) cho gói đầu tiên trong cửa sổ gửi; khi timeout sẽ gửi lại TẤT CẢ gói trong cửa sổ. Bên nhận chỉ nhận đúng thứ tự: gặp gói sai thứ tự sẽ HỦY gói đó và gửi lại ACK của gói đúng thứ tự gần nhất (cumulative ACK).",
    "trapNote": "Đừng nhầm GBN với SR: trong GBN, bên nhận KHÔNG đệm gói sai thứ tự mà HỦY luôn, và bên gửi timeout sẽ gửi lại CẢ CỬA SỔ!"
  },
  {
    "id": "C3-25",
    "num": 125,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 39–40",
    "topic": "Cơ chế Selective Repeat (SR)",
    "question": "Đặc điểm nào sau đây mô tả ĐÚNG hoạt động của giao thức Selective Repeat?",
    "options": [
      {
        "key": "A",
        "text": "Bên gửi duy trì 1 timer riêng cho mỗi gói trong cửa sổ; khi timeout chỉ gửi lại đúng gói đó; bên nhận đệm tạm các gói đến sai thứ tự."
      },
      {
        "key": "B",
        "text": "Bên gửi chỉ dùng 1 timer duy nhất cho toàn bộ cửa sổ và không bao giờ dùng bộ đệm ở bên nhận."
      },
      {
        "key": "C",
        "text": "Mọi ACK trong Selective Repeat đều hủy tất cả gói tin có số thứ tự lớn hơn."
      },
      {
        "key": "D",
        "text": "Bên nhận không cần gửi lại ACK nếu gói đến không đúng thứ tự."
      }
    ],
    "correctKey": "A",
    "correctText": "Bên gửi duy trì 1 timer riêng cho mỗi gói trong cửa sổ; khi timeout chỉ gửi lại đúng gói đó; bên nhận đệm tạm các gói đến sai thứ tự.",
    "explanation": "Theo slide 39–40: Selective Repeat dùng cả cửa sổ gửi lẫn cửa sổ nhận. Bên gửi đặt 1 timer riêng cho từng gói trong cửa sổ và khi timeout pkt_i chỉ gửi lại pkt_i. Bên nhận gửi ACK_i riêng, đệm các gói sai thứ tự, và chỉ trượt/chuyển lên ứng dụng khi gói còn thiếu đến nơi.",
    "trapNote": ""
  },
  {
    "id": "C3-26",
    "num": 126,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 37–40",
    "topic": "So sánh Go-Back-N và Selective Repeat",
    "question": "Giả sử cửa sổ gửi gồm 5 gói tin: pkt1, pkt2, pkt3, pkt4, pkt5. Gói pkt2 bị mất trên đường truyền, nhưng pkt1, pkt3, pkt4, pkt5 đều tới nơi nguyên vẹn. Sau khi pkt2 hết timeout, số gói tin bên gửi phải truyền lại ở Go-Back-N và Selective Repeat lần lượt là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "GBN: 1 gói (pkt2); SR: 4 gói (pkt2–pkt5)."
      },
      {
        "key": "B",
        "text": "GBN: 4 gói (pkt2, pkt3, pkt4, pkt5); SR: 1 gói (chỉ pkt2)."
      },
      {
        "key": "C",
        "text": "GBN: 5 gói (pkt1–pkt5); SR: 2 gói (pkt2, pkt3)."
      },
      {
        "key": "D",
        "text": "Cả GBN và SR đều chỉ phải gửi lại duy nhất pkt2."
      }
    ],
    "correctKey": "B",
    "correctText": "GBN: 4 gói (pkt2, pkt3, pkt4, pkt5); SR: 1 gói (chỉ pkt2).",
    "explanation": "Do pkt1 đã được ACK nên cửa sổ bắt đầu từ pkt2. Trong GBN, pkt3–pkt5 bị bên nhận hủy bỏ do sai thứ tự, nên khi pkt2 timeout, bên gửi phải gửi lại cả 4 gói (pkt2, pkt3, pkt4, pkt5). Trong SR, pkt3–pkt5 đã được lưu trong bộ đệm nhận nên khi pkt2 timeout, bên gửi chỉ gửi lại duy nhất pkt2.",
    "trapNote": ""
  },
  {
    "id": "C3-27",
    "num": 127,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 43",
    "topic": "Tổng quan về giao thức TCP",
    "question": "Tập hợp đặc điểm nào sau đây mô tả đầy đủ giao thức TCP?",
    "options": [
      {
        "key": "A",
        "text": "Không liên kết, truyền theo bản tin độc lập, không có bộ đệm và không kiểm soát tắc nghẽn."
      },
      {
        "key": "B",
        "text": "Hướng liên kết (bắt tay 3 bước), truyền theo dòng byte tin cậy, song công (full-duplex), truyền pipeline, có kiểm soát luồng và tắc nghẽn."
      },
      {
        "key": "C",
        "text": "Hướng liên kết nhưng không tin cậy, chỉ hỗ trợ đơn công (simplex)."
      },
      {
        "key": "D",
        "text": "Đa điểm (point-to-multipoint multicast) với tiêu đề cố định 8 byte."
      }
    ],
    "correctKey": "B",
    "correctText": "Hướng liên kết (bắt tay 3 bước), truyền theo dòng byte tin cậy, song công (full-duplex), truyền pipeline, có kiểm soát luồng và tắc nghẽn.",
    "explanation": "Theo slide 43 & 47, TCP là giao thức hướng liên kết (bắt tay 3 bước), truyền dòng byte (byte stream) tin cậy, sử dụng vùng đệm, hoạt động đồng thời hai chiều (duplex), pipeline, đồng thời tích hợp kiểm soát luồng (flow control) và kiểm soát tắc nghẽn (congestion control).",
    "trapNote": ""
  },
  {
    "id": "C3-28",
    "num": 128,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 44",
    "topic": "Các cờ điều khiển trong TCP segment",
    "question": "Trong khuôn dạng tiêu đề TCP segment (slide 44), cờ nào có ý nghĩa yêu cầu bên nhận chuyển dữ liệu ngay lên tầng ứng dụng (không chờ đầy bộ đệm)?",
    "options": [
      {
        "key": "A",
        "text": "URG"
      },
      {
        "key": "B",
        "text": "RST"
      },
      {
        "key": "C",
        "text": "FIN"
      },
      {
        "key": "D",
        "text": "PSH"
      }
    ],
    "correctKey": "D",
    "correctText": "PSH",
    "explanation": "Slide 44 định nghĩa 6 cờ TCP: URG (dữ liệu khẩn), ACK (giá trị trường ACK# hợp lệ), PSH (push — chuyển dữ liệu ngay lên tầng ứng dụng), RST/SYN/FIN (các cờ đặc biệt để thiết lập lại, khởi tạo và đóng liên kết).",
    "trapNote": ""
  },
  {
    "id": "C3-29",
    "num": 129,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 44, 63–65",
    "topic": "Trường Receive Window trong TCP header",
    "question": "Trường Receive Window (Rwnd) trong tiêu đề TCP segment mang thông tin gì và phục vụ cơ chế nào?",
    "options": [
      {
        "key": "A",
        "text": "Số lượng byte tối đa mà bên nhận còn có thể nhận vào bộ đệm — phục vụ điều khiển luồng (flow control)."
      },
      {
        "key": "B",
        "text": "Số lượng router tối đa gói tin được đi qua — phục vụ tránh vòng lặp."
      },
      {
        "key": "C",
        "text": "Thời gian timeout còn lại của bộ đếm — phục vụ gửi lại nhanh."
      },
      {
        "key": "D",
        "text": "Kích thước tiêu đề UDP tương ứng — phục vụ phân kênh."
      }
    ],
    "correctKey": "A",
    "correctText": "Số lượng byte tối đa mà bên nhận còn có thể nhận vào bộ đệm — phục vụ điều khiển luồng (flow control).",
    "explanation": "Theo slide 44 và 64–65, trường Receive Window (Rwnd) cho biết số byte còn trống trong bộ đệm nhận mà bên nhận sẵn sàng tiếp nhận, nhằm giúp bên gửi không làm tràn bộ đệm bên nhận (điều khiển luồng / flow control).",
    "trapNote": ""
  },
  {
    "id": "C3-30",
    "num": 130,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 48",
    "topic": "Quy trình bắt tay 3 bước TCP",
    "question": "Trong giao thức bắt tay 3 bước thiết lập liên kết TCP giữa A (client) và B (server), phát biểu nào sau đây là ĐÚNG?",
    "options": [
      {
        "key": "A",
        "text": "Bước 1 (SYN) bắt buộc mang theo ít nhất 100 byte dữ liệu ứng dụng đầu tiên."
      },
      {
        "key": "B",
        "text": "Bước 2 (SYN/ACK) được B gửi để khởi tạo vùng đệm và báo giá trị khởi tạo Seq# của B; Bước 3 (ACK) do A gửi có thể kèm theo dữ liệu."
      },
      {
        "key": "C",
        "text": "Bước 2 không cần chứa giá trị khởi tạo Seq# của B."
      },
      {
        "key": "D",
        "text": "A khởi tạo vùng đệm ngay từ trước khi gửi SYN ở bước 1 và không gửi ACK ở bước 3."
      }
    ],
    "correctKey": "B",
    "correctText": "Bước 2 (SYN/ACK) được B gửi để khởi tạo vùng đệm và báo giá trị khởi tạo Seq# của B; Bước 3 (ACK) do A gửi có thể kèm theo dữ liệu.",
    "explanation": "Slide 48 ghi rõ: Bước 1 A gửi SYN (chỉ ra Seq# khởi tạo của A, KHÔNG có dữ liệu); Bước 2 B trả lời SYN/ACK (B khởi tạo vùng đệm, báo Seq# khởi tạo của B); Bước 3 A gửi ACK (CÓ THỂ kèm theo dữ liệu).",
    "trapNote": "Nhớ quy tắc payload ở bắt tay 3 bước: SYN (bước 1) không chứa dữ liệu, còn ACK (bước 3) có thể mang theo dữ liệu!"
  },
  {
    "id": "C3-31",
    "num": 131,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 48",
    "topic": "Tính Seq# và ACK# trong bắt tay 3 bước",
    "question": "Client A khởi tạo bắt tay 3 bước TCP bằng segment SYN có Seq = 1200. Server B chọn số thứ tự khởi tạo ISN = 5000. Giá trị (Seq#, ACK#) của segment SYN/ACK (bước 2) và segment ACK không mang dữ liệu (bước 3) lần lượt là gì?",
    "options": [
      {
        "key": "A",
        "text": "Bước 2: (5000, 1200); Bước 3: (1200, 5000)."
      },
      {
        "key": "B",
        "text": "Bước 2: (5001, 1201); Bước 3: (1201, 5001)."
      },
      {
        "key": "C",
        "text": "Bước 2: (5000, 1201); Bước 3: (1201, 5001)."
      },
      {
        "key": "D",
        "text": "Bước 2: (1201, 5000); Bước 3: (5001, 1201)."
      }
    ],
    "correctKey": "C",
    "correctText": "Bước 2: (5000, 1201); Bước 3: (1201, 5001).",
    "explanation": "Cờ SYN tiêu thụ 1 số thứ tự logic. Bước 1: A gửi SYN=1, Seq=1200. Bước 2: B gửi SYN=1, ACK=1 với Seq=5000 (ISN của B) và ACK#=1200+1=1201. Bước 3: A gửi ACK=1 với Seq=1201 và ACK#=5000+1=5001.",
    "trapNote": ""
  },
  {
    "id": "C3-32",
    "num": 132,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 49–50",
    "topic": "Ý nghĩa Seq# và ACK# trong TCP",
    "question": "Trong cơ chế báo nhận của TCP, hai trường Sequence number (Seq.#) và Acknowledgement number (ACK#) được định nghĩa chính xác như thế nào?",
    "options": [
      {
        "key": "A",
        "text": "Seq.# là số thứ tự của gói tin (segment); ACK# là số thứ tự của gói tin vừa nhận đúng gần nhất."
      },
      {
        "key": "B",
        "text": "Seq.# là số hiệu byte cuối cùng của segment; ACK# là tổng số byte đã nhận được từ đầu kết nối."
      },
      {
        "key": "C",
        "text": "Cả Seq.# và ACK# đều tính theo số bit của payload."
      },
      {
        "key": "D",
        "text": "Seq.# là số hiệu của byte đầu tiên trong payload của segment gửi đi; ACK# là số hiệu byte đầu tiên tiếp theo mà bên nhận mong muốn nhận từ đối tác."
      }
    ],
    "correctKey": "D",
    "correctText": "Seq.# là số hiệu của byte đầu tiên trong payload của segment gửi đi; ACK# là số hiệu byte đầu tiên tiếp theo mà bên nhận mong muốn nhận từ đối tác.",
    "explanation": "Theo slide 49–50, TCP truyền theo dòng byte (byte stream): Seq.# là số hiệu byte đầu tiên trên payload của segment gửi đi, còn ACK# là số hiệu byte đầu tiên tiếp theo mà bên nhận mong muốn nhận từ đối tác (cumulative acknowledgement).",
    "trapNote": "Bẫy kinh điển của TCP: Seq# và ACK# đếm theo BYTE (không phải theo số segment), và ACK# là byte ĐANG MONG CHỜ tiếp theo chứ không phải byte cuối vừa nhận!"
  },
  {
    "id": "C3-33",
    "num": 133,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 49–50",
    "topic": "Tính Seq# và ACK# cho 2 segment liên tiếp",
    "question": "Máy A gửi liên tiếp hai TCP segment cho máy B: segment 1 có Seq = 200 và chứa 400 byte dữ liệu; segment 2 đi ngay sau đó chứa 350 byte dữ liệu. Giá trị Seq# của segment 2 và giá trị ACK# mà máy B trả về sau khi nhận đủ cả hai segment đúng thứ tự lần lượt là gì?",
    "options": [
      {
        "key": "A",
        "text": "Seq2 = 600; ACK# = 950."
      },
      {
        "key": "B",
        "text": "Seq2 = 599; ACK# = 949."
      },
      {
        "key": "C",
        "text": "Seq2 = 201; ACK# = 202."
      },
      {
        "key": "D",
        "text": "Seq2 = 600; ACK# = 951."
      }
    ],
    "correctKey": "A",
    "correctText": "Seq2 = 600; ACK# = 950.",
    "explanation": "Segment 1 chứa các byte từ 200 đến 200 + 400 - 1 = 599. Do đó segment 2 bắt đầu tại byte đầu tiên là Seq2 = 600 và chứa các byte từ 600 đến 600 + 350 - 1 = 949. Khi máy B nhận đủ cả 2 segment (byte 200..949), byte tiếp theo B mong muốn nhận là ACK# = 949 + 1 = 950.",
    "trapNote": ""
  },
  {
    "id": "C3-34",
    "num": 134,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 49–50, 59–60",
    "topic": "Giá trị ACK# khi mất gói giữa chừng",
    "question": "Máy A gửi 3 segment liên tiếp: Seg1 (Seq=100, 500 byte), Seg2 (Seq=600, 500 byte), Seg3 (Seq=1100, 500 byte). Giả sử Seg2 bị mất trên đường truyền, máy B nhận được Seg1 và sau đó nhận được Seg3. Giá trị ACK# mà máy B gửi sau khi nhận Seg1 và sau khi nhận Seg3 lần lượt là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "Sau Seg1: ACK# = 600; Sau Seg3: ACK# = 1600."
      },
      {
        "key": "B",
        "text": "Sau Seg1: ACK# = 600; Sau Seg3: ACK# = 1100."
      },
      {
        "key": "C",
        "text": "Sau Seg1: ACK# = 599; Sau Seg3: ACK# = 1599."
      },
      {
        "key": "D",
        "text": "Sau Seg1: ACK# = 600; Sau Seg3: ACK# = 600."
      }
    ],
    "correctKey": "D",
    "correctText": "Sau Seg1: ACK# = 600; Sau Seg3: ACK# = 600.",
    "explanation": "Seg1 chứa byte 100..599 nên sau khi nhận Seg1, B trả ACK# = 600 (đang chờ byte 600). Khi Seg3 (byte 1100..1599) đến mà thiếu Seg2 (600..1099), do TCP dùng báo nhận tích lũy (cumulative ACK), B giữ Seg3 trong bộ đệm và tiếp tục gửi lại ACK# = 600 cho đến khi nhận được các byte bắt đầu từ 600.",
    "trapNote": ""
  },
  {
    "id": "C3-35",
    "num": 135,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 51",
    "topic": "Đóng liên kết TCP",
    "question": "Quá trình đóng một liên kết TCP giữa hai bên A và B được thực hiện thông qua cờ điều khiển nào và theo nguyên tắc nào?",
    "options": [
      {
        "key": "A",
        "text": "Mỗi bên gửi segment có cờ FIN = 1 để đóng chiều truyền của mình và nhận ACK xác nhận từ đối tác (tạo thành quá trình đóng 4 bước cho cả 2 chiều)."
      },
      {
        "key": "B",
        "text": "Chỉ cần một bên gửi cờ SYN = 0 là cả hai chiều lập tức đóng."
      },
      {
        "key": "C",
        "text": "Cả hai bên chờ cho đến khi Rwnd đạt giá trị cực đại thì tự động ngắt."
      },
      {
        "key": "D",
        "text": "Dùng một datagram UDP đặc biệt để thông báo kết thúc phiên TCP."
      }
    ],
    "correctKey": "A",
    "correctText": "Mỗi bên gửi segment có cờ FIN = 1 để đóng chiều truyền của mình và nhận ACK xác nhận từ đối tác (tạo thành quá trình đóng 4 bước cho cả 2 chiều).",
    "explanation": "Do TCP là song công (full-duplex), mỗi chiều truyền phải được đóng độc lập bằng segment mang cờ FIN=1 và xác nhận bằng ACK (thường thành 4 segment: FIN(A→B), ACK(B→A), FIN(B→A), ACK(A→B)). Cờ FIN cũng tiêu thụ 1 số thứ tự logic tương tự SYN.",
    "trapNote": ""
  },
  {
    "id": "C3-36",
    "num": 136,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 52",
    "topic": "TCP là thuật toán lai GBN và SR",
    "question": "Vì sao slide bài giảng khẳng định cơ chế Pipeline trong TCP là một 'thuật toán lai' giữa Go-Back-N (GBN) và Selective Repeat (SR)?",
    "options": [
      {
        "key": "A",
        "text": "Vì TCP dùng 1 timer cho từng gói và không dùng báo nhận tích lũy như GBN."
      },
      {
        "key": "B",
        "text": "Vì TCP dùng ACK tích lũy (giống GBN), nhưng khi timeout chỉ gửi lại gói bị mất và bên nhận đệm các gói sai thứ tự (giống SR)."
      },
      {
        "key": "C",
        "text": "Vì TCP gửi một nửa dữ liệu bằng UDP và một nửa bằng GBN."
      },
      {
        "key": "D",
        "text": "Vì TCP hủy mọi gói sai thứ tự nhưng lại có số lượng timer bằng kích thước cửa sổ."
      }
    ],
    "correctKey": "B",
    "correctText": "Vì TCP dùng ACK tích lũy (giống GBN), nhưng khi timeout chỉ gửi lại gói bị mất và bên nhận đệm các gói sai thứ tự (giống SR).",
    "explanation": "Slide 52 chỉ rõ tính chất lai của TCP: giống GBN ở việc bên gửi dùng báo nhận tích lũy (nhận ACK#=i coi như mọi dữ liệu trước đó đã đến đích) và 1 timer cho gói đầu tiên chưa ACK; giống SR ở chỗ khi timeout chỉ gửi lại gói bị timeout và bên nhận có bộ đệm lưu tạm gói đến không đúng thứ tự.",
    "trapNote": ""
  },
  {
    "id": "C3-37",
    "num": 137,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 54",
    "topic": "Ảnh hưởng của giá trị Timeout TCP",
    "question": "Điều gì xảy ra nếu TCP đặt giá trị TimeOutInterval quá dài hoặc quá ngắn so với RTT thực tế?",
    "options": [
      {
        "key": "A",
        "text": "Quá dài gây gửi lại gói dư thừa; quá ngắn khiến kết nối không bao giờ truyền lại được."
      },
      {
        "key": "B",
        "text": "Cả hai trường hợp đều làm tăng thông lượng truyền gấp đôi."
      },
      {
        "key": "C",
        "text": "Quá dài làm phản ứng chậm khi mất gói (giảm hiệu năng); quá ngắn gây gửi lại không cần thiết khi ACK chưa kịp quay về."
      },
      {
        "key": "D",
        "text": "Giá trị TimeOutInterval hoàn toàn không ảnh hưởng đến hiệu năng TCP."
      }
    ],
    "correctKey": "C",
    "correctText": "Quá dài làm phản ứng chậm khi mất gói (giảm hiệu năng); quá ngắn gây gửi lại không cần thiết khi ACK chưa kịp quay về.",
    "explanation": "Slide 54 giải thích: RTT thay đổi liên tục theo từng lượt gửi; nếu timeout quá dài thì hiệu năng giảm (phải chờ lâu mới gửi lại gói mất); nếu timeout quá ngắn thì không đủ thời gian cho ACK báo về (dẫn đến truyền lại giả/dư thừa).",
    "trapNote": ""
  },
  {
    "id": "C3-38",
    "num": 138,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 54",
    "topic": "Ước lượng EstimatedRTT theo Jacobson",
    "question": "Theo công thức ước lượng RTT trên slide bài giảng: EstimatedRTT_i = α·EstimatedRTT_{i-1} + (1 - α)·SampleRTT_{i-1} với α = 0.875. Nếu EstimatedRTT hiện tại là 100 ms và mẫu đo SampleRTT vừa thu được là 140 ms, thì EstimatedRTT mới bằng bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "105 ms"
      },
      {
        "key": "B",
        "text": "135 ms"
      },
      {
        "key": "C",
        "text": "120 ms"
      },
      {
        "key": "D",
        "text": "110 ms"
      }
    ],
    "correctKey": "A",
    "correctText": "105 ms",
    "explanation": "Thay số vào công thức slide 54 (α = 0.875, nên 1 - α = 0.125): EstimatedRTT_mới = 0.875 × 100 + 0.125 × 140 = 87.5 + 17.5 = 105 ms. Giá trị ước lượng dịch chuyển mượt về phía mẫu mới nhưng không bị giật đột ngột.",
    "trapNote": "Chú ý ký hiệu α! Slide 54 đặt α = 0.875 nhân với EstimatedRTT cũ (còn giáo trình tiếng Anh Kurose đặt α = 0.125 nhân với SampleRTT) — bản chất hoàn toàn giống nhau: 87.5% cũ + 12.5% mới!"
  },
  {
    "id": "C3-39",
    "num": 139,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 55",
    "topic": "Tính DevRTT và TimeOutInterval",
    "question": "Tiếp tục bài toán trước: EstimatedRTT_{i-1} = 100 ms, DevRTT_{i-1} = 10 ms, SampleRTT_{i-1} = 140 ms, α = 0.875, β = 0.25. Theo công thức slide 55, giá trị DevRTT_i và TimeOutInterval_i lần lượt là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "DevRTT = 16.25 ms; TimeOutInterval = 170 ms."
      },
      {
        "key": "B",
        "text": "DevRTT = 17.5 ms; TimeOutInterval = 122.5 ms."
      },
      {
        "key": "C",
        "text": "DevRTT = 10 ms; TimeOutInterval = 145 ms."
      },
      {
        "key": "D",
        "text": "DevRTT = 17.5 ms; TimeOutInterval = 175 ms."
      }
    ],
    "correctKey": "D",
    "correctText": "DevRTT = 17.5 ms; TimeOutInterval = 175 ms.",
    "explanation": "Bước 1: EstimatedRTT_i = 0.875×100 + 0.125×140 = 105 ms. Bước 2 (slide 55): DevRTT_i = (1 - 0.25)×10 + 0.25×|140 - 100| = 7.5 + 0.25×40 = 7.5 + 10 = 17.5 ms. Bước 3: TimeOutInterval_i = EstimatedRTT_i + 4×DevRTT_i = 105 + 4×17.5 = 105 + 70 = 175 ms.",
    "trapNote": "Hai bẫy nhỏ trên slide 55: (1) dùng |SampleRTT - EstimatedRTT_cũ| (ra 40 chứ không phải 35); (2) biên an toàn là cộng 4×DevRTT, không phải 1×DevRTT hay 2×DevRTT."
  },
  {
    "id": "C3-40",
    "num": 140,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 59–60",
    "topic": "Hoạt động bên nhận TCP",
    "question": "Khi bên nhận TCP đang có một đoạn tin không đúng thứ tự (lưu trong bộ đệm) và vừa nhận được đoạn tin còn thiếu đúng thứ tự nằm ngay trước đoạn đệm đó, hành động chuẩn của bên nhận là gì?",
    "options": [
      {
        "key": "A",
        "text": "Hủy cả hai đoạn tin và gửi lại ACK của đoạn cũ trước đó."
      },
      {
        "key": "B",
        "text": "Chỉ báo nhận cho đoạn mới đến, giữ nguyên đoạn trong bộ đệm mãi mãi."
      },
      {
        "key": "C",
        "text": "Chuyển liền cả đoạn mới và các đoạn liền kề đã lấp đầy khoảng trống lên ứng dụng, đồng thời gửi ngay ACK tích lũy trỏ tới byte tiếp theo sau khối liên tục."
      },
      {
        "key": "D",
        "text": "Gửi bản tin RST để thiết lập lại số thứ tự."
      }
    ],
    "correctKey": "C",
    "correctText": "Chuyển liền cả đoạn mới và các đoạn liền kề đã lấp đầy khoảng trống lên ứng dụng, đồng thời gửi ngay ACK tích lũy trỏ tới byte tiếp theo sau khối liên tục.",
    "explanation": "Theo slide 60, khi gói tin đúng thứ tự Seq=i tới lấp đầy khoảng trống trước các gói đang nằm trong bộ đệm, bên nhận TCP gửi ngay 1 ACK tích lũy (cumulative ACK) cho byte chưa nhận đầu tiên kế tiếp sau toàn bộ khối dữ liệu liên tục đã nhận đủ.",
    "trapNote": ""
  },
  {
    "id": "C3-41",
    "num": 141,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 61, 73",
    "topic": "Cơ chế hồi phục nhanh (Fast Retransmit)",
    "question": "Trong cơ chế hồi phục nhanh (Fast Retransmit) của TCP, bên gửi quyết định gửi lại ngay gói tin nghi bị mất (mà không chờ hết Timeout) khi nào?",
    "options": [
      {
        "key": "A",
        "text": "Khi nhận được đúng 1 ACK tích lũy hợp lệ mới."
      },
      {
        "key": "B",
        "text": "Khi nhận được 3 ACK# liên tiếp giống nhau (3 duplicate ACK)."
      },
      {
        "key": "C",
        "text": "Khi giá trị Rwnd tăng lên gấp đôi."
      },
      {
        "key": "D",
        "text": "Khi đồng hồ hệ thống của bên gửi đếm đủ 4 × DevRTT."
      }
    ],
    "correctKey": "B",
    "correctText": "Khi nhận được 3 ACK# liên tiếp giống nhau (3 duplicate ACK).",
    "explanation": "Theo slide 61 và 73, vì timeout khá dài làm giảm hiệu năng, TCP bổ sung cơ chế hồi phục nhanh: khi bên nhận liên tục gửi lại ACK# của gói đúng thứ tự gần nhất do gặp các gói sau đến sai thứ tự, hễ bên gửi nhận được 3 ACK# liên tiếp giống nhau sẽ gửi lại ngay gói tin bị thiếu mà không chờ timeout.",
    "trapNote": "Nhớ phân biệt phản ứng: gặp 3 duplicate ACK (hồi phục nhanh) thì hạ ssthresh = Cwnd/2, đặt Cwnd = ssthresh mới và vào thẳng Congestion Avoidance — KHÔNG hạ Cwnd về 1 MSS như Timeout!"
  },
  {
    "id": "C3-42",
    "num": 142,
    "chapter": "C3",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 53",
    "topic": "Hoạt động bên gửi TCP khi nhận ACK cũ",
    "question": "Theo slide 53, khi bên gửi TCP nhận được một bản tin ACK# = i mà vị trí i nằm bên TRÁI cửa sổ gửi (tức các byte đó đã được xác nhận trước đó), bên gửi xử lý thế nào?",
    "options": [
      {
        "key": "A",
        "text": "Bỏ qua việc trượt cửa sổ đối với ACK cũ này."
      },
      {
        "key": "B",
        "text": "Lập tức trượt ngược cửa sổ về bên trái tại vị trí i."
      },
      {
        "key": "C",
        "text": "Đóng ngay kết nối TCP bằng cờ RST."
      },
      {
        "key": "D",
        "text": "Đặt ngay Cwnd về 1 MSS vì coi đó là tắc nghẽn nghiêm trọng."
      }
    ],
    "correctKey": "A",
    "correctText": "Bỏ qua việc trượt cửa sổ đối với ACK cũ này.",
    "explanation": "Slide 53 ghi rõ quy tắc của bên gửi TCP: nếu nhận ACK# = i nằm bên trái cửa sổ (đã xác nhận rồi) thì bỏ qua (trừ khi tích lũy đủ ngưỡng duplicate ACK của hồi phục nhanh); ngược lại mới trượt cửa sổ sang vị trí mới và khởi động timer cho gói kế tiếp đang chờ ACK.",
    "trapNote": ""
  },
  {
    "id": "C3-43",
    "num": 143,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 43, 63",
    "topic": "Mối quan hệ Swnd, Rwnd và Cwnd",
    "question": "Để đồng thời thực hiện cả kiểm soát luồng (không làm quá tải bên nhận) và kiểm soát tắc nghẽn (không làm nghẽn mạng), lượng dữ liệu được phép gửi đi của bên gửi TCP (Swnd) phải thỏa mãn điều kiện nào?",
    "options": [
      {
        "key": "A",
        "text": "Swnd = Rwnd + Cwnd"
      },
      {
        "key": "B",
        "text": "Swnd = max(Rwnd, Cwnd)"
      },
      {
        "key": "C",
        "text": "Swnd ≤ min(Rwnd, Cwnd)"
      },
      {
        "key": "D",
        "text": "Swnd ≥ Rwnd / Cwnd"
      }
    ],
    "correctKey": "C",
    "correctText": "Swnd ≤ min(Rwnd, Cwnd)",
    "explanation": "Theo slide 63, bên gửi duy trì hai giới hạn: Rwnd (cửa sổ nhận — bảo vệ bộ đệm bên nhận) và Cwnd (cửa sổ tắc nghẽn — bảo vệ mạng lõi). Lượng dữ liệu đang gửi trên đường truyền (Swnd) phải luôn nhỏ hơn hoặc bằng giá trị nhỏ hơn giữa hai cửa sổ: Swnd ≤ min(Rwnd, Cwnd).",
    "trapNote": ""
  },
  {
    "id": "C3-44",
    "num": 144,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 63–64",
    "topic": "Tính Rwnd và số byte được gửi thêm",
    "question": "Bên nhận TCP có bộ đệm RcvBuffer = 16000 byte. Hiện tại LastByteRcvd = 12500 và LastByteRead = 7500. Giả sử phía gửi đang có Cwnd = 9000 byte và đã gửi 4000 byte chưa được ACK (in-flight). Hỏi giá trị Rwnd bên nhận quảng bá và số byte tối đa bên gửi có thể gửi thêm ngay lập tức lần lượt là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "Rwnd = 11000 byte; gửi thêm tối đa 7000 byte."
      },
      {
        "key": "B",
        "text": "Rwnd = 5000 byte; gửi thêm tối đa 1000 byte."
      },
      {
        "key": "C",
        "text": "Rwnd = 11000 byte; gửi thêm tối đa 5000 byte."
      },
      {
        "key": "D",
        "text": "Rwnd = 9000 byte; gửi thêm tối đa 5000 byte."
      }
    ],
    "correctKey": "C",
    "correctText": "Rwnd = 11000 byte; gửi thêm tối đa 5000 byte.",
    "explanation": "Theo slide 64: Rwnd = RcvBuffer - (LastByteRcvd - LastByteRead) = 16000 - (12500 - 7500) = 16000 - 5000 = 11000 byte. Theo slide 63: cửa sổ gửi hiệu dụng Swnd = min(Rwnd, Cwnd) = min(11000, 9000) = 9000 byte. Trừ đi 4000 byte đang in-flight chưa có ACK, bên gửi còn gửi thêm được tối đa 9000 - 4000 = 5000 byte.",
    "trapNote": ""
  },
  {
    "id": "C3-45",
    "num": 145,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 66",
    "topic": "Tính công bằng trong TCP",
    "question": "Một đường truyền nút cổ chai có băng thông R = 120 Mbps ban đầu được chia sẻ bởi 8 kết nối TCP ổn định. Sau đó có 2 kết nối đóng lại (chỉ còn 6 kết nối). Theo nguyên lý tính công bằng của TCP, tốc độ trung bình của mỗi kết nối trước và sau khi 2 kết nối đóng lại lần lượt là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "15 Mbps và 20 Mbps."
      },
      {
        "key": "B",
        "text": "20 Mbps và 15 Mbps."
      },
      {
        "key": "C",
        "text": "12 Mbps và 24 Mbps."
      },
      {
        "key": "D",
        "text": "15 Mbps và 30 Mbps."
      }
    ],
    "correctKey": "A",
    "correctText": "15 Mbps và 20 Mbps.",
    "explanation": "Theo slide 66, nếu có K kết nối TCP chia sẻ chung một đường truyền băng thông R thì mỗi kết nối đạt tốc độ trung bình là R/K. Trước khi đóng: 120 / 8 = 15 Mbps/kết nối. Sau khi còn 6 kết nối: 120 / 6 = 20 Mbps/kết nối.",
    "trapNote": ""
  },
  {
    "id": "C3-46",
    "num": 146,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 67–68",
    "topic": "Nguyên lý tắc nghẽn và điều khiển tắc nghẽn",
    "question": "Theo slide 67–68, khi nào tắc nghẽn mạng xảy ra, hậu quả chính là gì và TCP phát hiện tắc nghẽn dựa vào dấu hiệu nào?",
    "options": [
      {
        "key": "A",
        "text": "Xảy ra khi chỉ có 1 cặp gửi-nhận; hậu quả là RTT về 0; phát hiện bằng cách đọc giá trị CPU của router."
      },
      {
        "key": "B",
        "text": "Xảy ra khi quá nhiều cặp gửi-nhận truyền quá tải mạng; hậu quả là mất gói, thông lượng giảm, độ trễ tăng; phát hiện khi gói tin bị mất (timeout hoặc ACK lặp)."
      },
      {
        "key": "C",
        "text": "Xảy ra khi bên nhận hết bộ đệm; hậu quả là TCP chuyển sang UDP."
      },
      {
        "key": "D",
        "text": "Chỉ xảy ra trên mạng không dây; phát hiện bằng cờ PSH = 1."
      }
    ],
    "correctKey": "B",
    "correctText": "Xảy ra khi quá nhiều cặp gửi-nhận truyền quá tải mạng; hậu quả là mất gói, thông lượng giảm, độ trễ tăng; phát hiện khi gói tin bị mất (timeout hoặc ACK lặp).",
    "explanation": "Slide 67 nêu nguyên nhân tắc nghẽn là quá nhiều nguồn gửi làm mạng quá tải, hậu quả là mất gói, thông lượng giảm, độ trễ tăng và mạng càng tồi tệ hơn. Slide 68 và 72 chỉ ra TCP suy đoán mạng tắc nghẽn khi xảy ra mất gói (phải truyền lại do timeout hoặc nhiều ACK giống nhau).",
    "trapNote": ""
  },
  {
    "id": "C3-47",
    "num": 147,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 69",
    "topic": "Giai đoạn TCP Slow Start",
    "question": "Trong giai đoạn TCP Slow Start, giá trị khởi tạo ban đầu của Cwnd và quy luật tăng trưởng của nó cho tới khi chạm ngưỡng ssthresh là gì?",
    "options": [
      {
        "key": "A",
        "text": "Khởi tạo Cwnd = 1 MSS (thường 1460 byte) và tăng tuyến tính thêm 1 MSS sau mỗi RTT."
      },
      {
        "key": "B",
        "text": "Khởi tạo Cwnd = ssthresh và giảm một nửa sau mỗi RTT."
      },
      {
        "key": "C",
        "text": "Khởi tạo Cwnd = 1 MSS (thường 1460 byte) và tăng gấp đôi (theo hàm mũ) sau mỗi RTT (mỗi khi nhận được ACK thì cộng thêm 1 MSS)."
      },
      {
        "key": "D",
        "text": "Khởi tạo Cwnd = Rwnd và giữ cố định suốt vòng đời kết nối."
      }
    ],
    "correctKey": "C",
    "correctText": "Khởi tạo Cwnd = 1 MSS (thường 1460 byte) và tăng gấp đôi (theo hàm mũ) sau mỗi RTT (mỗi khi nhận được ACK thì cộng thêm 1 MSS).",
    "explanation": "Theo slide 69, Slow Start bắt đầu chậm với Cwnd = 1 MSS (thường 1460 byte, có thể thỏa thuận khi thiết lập liên kết) nhưng tăng gấp đôi sau mỗi RTT (tức hàm số mũ; về mặt xử lý, mỗi ACK nhận về tăng Cwnd thêm 1 MSS) cho đến khi đạt ngưỡng ssthresh thì chuyển sang Congestion Avoidance.",
    "trapNote": ""
  },
  {
    "id": "C3-48",
    "num": 148,
    "chapter": "C3",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 71",
    "topic": "Giai đoạn Congestion Avoidance",
    "question": "Khi giá trị Cwnd đã đạt đến ngưỡng ssthresh, TCP chuyển sang trạng thái tránh tắc nghẽn (Congestion Avoidance). Cwnd thay đổi như thế nào trong trạng thái này?",
    "options": [
      {
        "key": "A",
        "text": "Tiếp tục tăng gấp đôi sau mỗi RTT cho đến khi chạm Rwnd."
      },
      {
        "key": "B",
        "text": "Ngừng tăng hoàn toàn và giữ nguyên tại ssthresh."
      },
      {
        "key": "C",
        "text": "Giảm dần 1 MSS sau mỗi RTT để giải phóng mạng."
      },
      {
        "key": "D",
        "text": "Tăng chậm theo tuyến tính (cấp số cộng): tăng thêm 1 MSS sau mỗi vòng RTT (nhận đủ ACK của cả cửa sổ)."
      }
    ],
    "correctKey": "D",
    "correctText": "Tăng chậm theo tuyến tính (cấp số cộng): tăng thêm 1 MSS sau mỗi vòng RTT (nhận đủ ACK của cả cửa sổ).",
    "explanation": "Theo slide 68 và 71, trong giai đoạn Congestion Avoidance, Cwnd tăng theo hàm tuyến tính (cấp số cộng), cụ thể cộng thêm 1 MSS sau mỗi chu kỳ RTT khi toàn bộ gói trong cửa sổ được báo nhận, nhằm dò tìm băng thông khả dụng một cách thận trọng.",
    "trapNote": ""
  },
  {
    "id": "C3-49",
    "num": 149,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 69–73",
    "topic": "Theo dõi Cwnd & ssthresh khi Timeout",
    "question": "Một kết nối TCP bắt đầu ở Slow Start với Cwnd = 1 MSS và ngưỡng ssthresh = 8 MSS (giả sử mọi gói đều đến đúng cho đến cuối vòng RTT thứ 5). Ngay sau khi Cwnd đạt giá trị cuối vòng RTT thứ 5, xảy ra sự kiện Timeout. Giá trị (ssthresh, Cwnd) và trạng thái ngay sau Timeout là gì?",
    "options": [
      {
        "key": "A",
        "text": "ssthresh = 5 MSS, Cwnd = 1 MSS, quay lại trạng thái Slow Start."
      },
      {
        "key": "B",
        "text": "ssthresh = 5 MSS, Cwnd = 5 MSS, vào trạng thái Congestion Avoidance."
      },
      {
        "key": "C",
        "text": "ssthresh = 4 MSS, Cwnd = 1 MSS, quay lại trạng thái Slow Start."
      },
      {
        "key": "D",
        "text": "ssthresh = 8 MSS, Cwnd = 1 MSS, giữ nguyên Congestion Avoidance."
      }
    ],
    "correctKey": "A",
    "correctText": "ssthresh = 5 MSS, Cwnd = 1 MSS, quay lại trạng thái Slow Start.",
    "explanation": "Theo dõi theo từng vòng RTT: khởi đầu RTT 0: Cwnd = 1. Hết RTT 1: 2 (SS). Hết RTT 2: 4 (SS). Hết RTT 3: 8 (đạt ssthresh = 8, chuyển sang CA). Hết RTT 4: 9 (CA, +1). Hết RTT 5: 10 (CA, +1). Khi xảy ra Timeout lúc Cwnd = 10 MSS, theo slide 73: ssthresh mới = Cwnd / 2 = 10 / 2 = 5 MSS, Cwnd đặt về 1 MSS, và quay lại giai đoạn Slow Start.",
    "trapNote": ""
  },
  {
    "id": "C3-50",
    "num": 150,
    "chapter": "C3",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 73",
    "topic": "Tính Cwnd & ssthresh khi gặp 3 dup ACK",
    "question": "Một kết nối TCP đang ở trạng thái Congestion Avoidance với Cwnd = 16 MSS (MSS = 1460 byte) và ssthresh = 12 MSS. Bên gửi bất ngờ nhận được 3 ACK trùng nhau (3 duplicate ACK). Theo cơ chế phản ứng ở slide 73, giá trị ssthresh mới và Cwnd mới (tính theo MSS và theo byte) là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "ssthresh = 8 MSS; Cwnd = 1 MSS (1460 byte), chuyển về Slow Start."
      },
      {
        "key": "B",
        "text": "ssthresh = 8 MSS; Cwnd = 8 MSS (11680 byte), chuyển sang Congestion Avoidance (bỏ qua Slow Start)."
      },
      {
        "key": "C",
        "text": "ssthresh = 6 MSS; Cwnd = 6 MSS (8760 byte), chuyển sang Congestion Avoidance."
      },
      {
        "key": "D",
        "text": "ssthresh = 12 MSS; Cwnd = 8 MSS (11680 byte), chuyển về Slow Start."
      }
    ],
    "correctKey": "B",
    "correctText": "ssthresh = 8 MSS; Cwnd = 8 MSS (11680 byte), chuyển sang Congestion Avoidance (bỏ qua Slow Start).",
    "explanation": "Theo slide 73, khi nhận được 3 ACK giống nhau liên tiếp (phát hiện tắc nghẽn nhẹ hơn timeout): ssthresh = Cwnd / 2 = 16 / 2 = 8 MSS; Cwnd được đặt bằng ngưỡng ssthresh mới = 8 MSS (= 8 × 1460 = 11680 byte); và TCP chuyển thẳng vào trạng thái Congestion Avoidance (bỏ qua Slow Start).",
    "trapNote": ""
  },
  {
    "id": "C4-01",
    "num": 151,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 2–3",
    "topic": "Tổng quan tầng mạng",
    "question": "Trong kiến trúc phân tầng mạng, khẳng định nào mô tả ĐÚNG nhất vai trò và phạm vi cài đặt của tầng mạng (Network Layer)?",
    "options": [
      {
        "key": "A",
        "text": "Truyền dữ liệu giữa hai tiến trình ứng dụng, đơn vị truyền là segment và chỉ cài đặt trên hệ thống cuối."
      },
      {
        "key": "B",
        "text": "Truyền dữ liệu host-to-host qua liên mạng với đơn vị datagram, được cài đặt trên cả hệ thống cuối và bộ định tuyến."
      },
      {
        "key": "C",
        "text": "Hỗ trợ truyền thông giữa hai nút kế tiếp trên cùng một liên kết vật lý và chỉ cài đặt trên switch tầng 2."
      },
      {
        "key": "D",
        "text": "Biến đổi dữ liệu thành dòng bit tín hiệu điện/quang để truyền trên môi trường vật lý."
      }
    ],
    "correctKey": "B",
    "correctText": "Truyền dữ liệu host-to-host qua liên mạng với đơn vị datagram, được cài đặt trên cả hệ thống cuối và bộ định tuyến.",
    "explanation": "Theo Slide 2–3, tầng mạng điều khiển truyền dữ liệu từ host đến host qua môi trường liên mạng với đơn vị dữ liệu là datagram. Tầng mạng được cài đặt trên mọi hệ thống cuối (đóng gói payload từ tầng giao vận ở bên gửi, mở gói giao lại cho tầng giao vận ở bên nhận) và trên các bộ định tuyến (router) để định tuyến và chuyển tiếp gói tin.",
    "trapNote": ""
  },
  {
    "id": "C4-02",
    "num": 152,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 4",
    "topic": "Chức năng chính tầng mạng",
    "question": "Trong 5 chức năng chính của tầng mạng, cặp khái niệm Định tuyến (Routing) và Chuyển tiếp (Forwarding) được phân biệt như thế nào?",
    "options": [
      {
        "key": "A",
        "text": "Routing là gán địa chỉ IP cho giao diện mạng; Forwarding là thêm tiêu đề điều khiển vào gói tin."
      },
      {
        "key": "B",
        "text": "Routing là chuyển gói tin từ cổng vào sang cổng ra trên một router; Forwarding là tìm đường đi tổng thể từ nguồn tới đích."
      },
      {
        "key": "C",
        "text": "Routing là tìm tuyến đường qua các nút trung gian từ nguồn tới đích; Forwarding là chuyển gói tin từ cổng vào tới cổng ra theo tuyến đường đã chọn."
      },
      {
        "key": "D",
        "text": "Routing đảm bảo chất lượng dịch vụ QoS cho từng ứng dụng; Forwarding đảm bảo độ tin cậy truyền lại khi mất gói."
      }
    ],
    "correctKey": "C",
    "correctText": "Routing là tìm tuyến đường qua các nút trung gian từ nguồn tới đích; Forwarding là chuyển gói tin từ cổng vào tới cổng ra theo tuyến đường đã chọn.",
    "explanation": "Theo Slide 4, 5 chức năng chính của tầng mạng gồm: Định tuyến (Routing – tìm tuyến đường từ nguồn tới đích qua các nút trung gian), Chuyển tiếp (Forwarding – đưa gói tin từ cổng vào tới cổng ra của router theo tuyến đường), Định địa chỉ (Addressing), Đóng gói dữ liệu (Encapsulating) và Đảm bảo chất lượng dịch vụ (QoS).",
    "trapNote": ""
  },
  {
    "id": "C4-03",
    "num": 153,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 5–6",
    "topic": "Data plane vs Control plane",
    "question": "Phát biểu nào phân biệt CHÍNH XÁC giữa Data plane và Control plane trong tầng mạng?",
    "options": [
      {
        "key": "A",
        "text": "Data plane có logic toàn mạng (network-wide) để tìm đường đi; Control plane là chức năng cục bộ trên từng router để đẩy gói tin sang cổng ra."
      },
      {
        "key": "B",
        "text": "Cả Data plane và Control plane đều chỉ thực hiện chức năng chuyển tiếp gói tin bên trong một cổng giao tiếp duy nhất."
      },
      {
        "key": "C",
        "text": "Control plane chỉ tồn tại trong mạng SDN và hoàn toàn không có ở các router truyền thống."
      },
      {
        "key": "D",
        "text": "Data plane là chức năng cục bộ trên từng router (chuyển tiếp datagram từ cổng vào sang cổng ra); Control plane là logic toàn mạng (xác định đường định tuyến giữa các router)."
      }
    ],
    "correctKey": "D",
    "correctText": "Data plane là chức năng cục bộ trên từng router (chuyển tiếp datagram từ cổng vào sang cổng ra); Control plane là logic toàn mạng (xác định đường định tuyến giữa các router).",
    "explanation": "Theo Slide 6, Data plane là chức năng cục bộ theo từng router (local, per-router function) quyết định cách chuyển tiếp datagram từ cổng vào sang cổng ra bằng bảng chuyển tiếp. Control plane mang tính toàn mạng (network-wide logic), xác định cách định tuyến datagram qua các router từ host nguồn tới host đích.",
    "trapNote": "Đừng đảo chiều: Data plane = cục bộ / chuyển tiếp (Forwarding); Control plane = toàn mạng / định tuyến (Routing)."
  },
  {
    "id": "C4-04",
    "num": 154,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 6–8",
    "topic": "Kiến trúc điều khiển SDN",
    "question": "Điểm khác biệt cốt lõi giữa phương pháp thực hiện Control plane truyền thống (per-router) và SDN (Software-Defined Networking) là gì?",
    "options": [
      {
        "key": "A",
        "text": "Ở mô hình truyền thống, thuật toán định tuyến chạy phân tán trên từng router và tương tác với nhau; ở SDN, Remote Controller tập trung tính toán và cài đặt bảng chuyển tiếp xuống các router."
      },
      {
        "key": "B",
        "text": "Ở mô hình SDN, mỗi router tự chạy thuật toán định tuyến độc lập và không cần giao tiếp với máy chủ nào ở xa."
      },
      {
        "key": "C",
        "text": "Ở mô hình truyền thống, bảng chuyển tiếp được lưu trữ ở máy chủ đám mây nên router không có Data plane."
      },
      {
        "key": "D",
        "text": "SDN chỉ dùng để thay thế địa chỉ IPv4 bằng IPv6 và không can thiệp vào việc tính toán bảng chuyển tiếp."
      }
    ],
    "correctKey": "A",
    "correctText": "Ở mô hình truyền thống, thuật toán định tuyến chạy phân tán trên từng router và tương tác với nhau; ở SDN, Remote Controller tập trung tính toán và cài đặt bảng chuyển tiếp xuống các router.",
    "explanation": "Theo Slide 6–8, có hai cách triển khai Control plane: (1) Per-router control plane truyền thống đặt thành phần thuật toán định tuyến ngay trên từng router để tương tác với nhau; (2) SDN control plane tách logic điều khiển lên máy chủ Remote Controller ở xa, controller này tính toán rồi cài đặt bảng chuyển tiếp (forwarding tables) xuống các router qua tác tử điều khiển (CA).",
    "trapNote": ""
  },
  {
    "id": "C4-05",
    "num": 155,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 10–11",
    "topic": "Đặc điểm giao thức IP",
    "question": "Phát biểu nào sau đây là ĐÚNG về đặc điểm cơ bản của giao thức IP (IPv4)?",
    "options": [
      {
        "key": "A",
        "text": "IP là giao thức hướng liên kết, luôn thiết lập kênh truyền cố định trước khi gửi dữ liệu."
      },
      {
        "key": "B",
        "text": "IP là giao thức được định tuyến (routed protocol), hướng không liên kết và truyền theo kiểu \"best effort\" không có cơ chế phục hồi lỗi."
      },
      {
        "key": "C",
        "text": "IP đảm bảo gói tin đến đúng thứ tự và tự động gửi lại khi phát hiện mất gói trên đường truyền."
      },
      {
        "key": "D",
        "text": "IP vừa là giao thức được định tuyến vừa tự tìm đường đi mà không cần các giao thức định tuyến hỗ trợ."
      }
    ],
    "correctKey": "B",
    "correctText": "IP là giao thức được định tuyến (routed protocol), hướng không liên kết và truyền theo kiểu \"best effort\" không có cơ chế phục hồi lỗi.",
    "explanation": "Theo Slide 10–11, IP là routed protocol (cần các giao thức định tuyến để xác định trước đường đi), hướng không liên kết (các gói tin xử lý độc lập), nhanh nhưng không tin cậy (best effort) và không có cơ chế phục hồi lỗi. Khi cần độ tin cậy, ứng dụng dùng giao thức tầng trên như TCP.",
    "trapNote": "Bẫy kinh điển: IP KHÔNG đảm bảo tin cậy, không sửa/phục hồi lỗi gói tin và không giữ thứ tự — việc đó thuộc TCP ở tầng giao vận."
  },
  {
    "id": "C4-06",
    "num": 156,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 13, 15",
    "topic": "Biểu diễn địa chỉ IPv4",
    "question": "Khẳng định nào sau đây ĐÚNG về định danh và biểu diễn địa chỉ IPv4?",
    "options": [
      {
        "key": "A",
        "text": "Địa chỉ 259.12.49.192 là địa chỉ IPv4 hợp lệ vì có đúng 4 phần ngăn cách bởi dấu chấm."
      },
      {
        "key": "B",
        "text": "Mỗi máy tính hoặc router chỉ được phép có duy nhất một địa chỉ IPv4 bất kể số lượng card mạng."
      },
      {
        "key": "C",
        "text": "Địa chỉ IPv4 dài 32 bit (4 octet, mỗi octet từ 0 đến 255) và được gán cho một cổng giao tiếp (interface) duy nhất trong mạng."
      },
      {
        "key": "D",
        "text": "Địa chỉ IPv4 gồm 8 nhóm số thập lục phân (hệ 16), ngăn cách bởi dấu hai chấm."
      }
    ],
    "correctKey": "C",
    "correctText": "Địa chỉ IPv4 dài 32 bit (4 octet, mỗi octet từ 0 đến 255) và được gán cho một cổng giao tiếp (interface) duy nhất trong mạng.",
    "explanation": "Theo Slide 13 và 15, địa chỉ IPv4 có độ dài 32 bit, biểu diễn bằng 4 octet 8 bit (giá trị nguyên từ 0 đến 255) cách nhau bởi dấu chấm. Mỗi địa chỉ IP được gán cho một interface duy nhất (do đó router có nhiều interface sẽ có nhiều địa chỉ IP). Địa chỉ 259.12.49.192 không hợp lệ vì 259 > 255.",
    "trapNote": ""
  },
  {
    "id": "C4-07",
    "num": 157,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 16–19",
    "topic": "Phân lớp địa chỉ & Hạn chế",
    "question": "Trong mỗi mạng IPv4, vì sao số lượng địa chỉ có thể gán cho máy trạm (host) luôn phải trừ đi 2 so với tổng số địa chỉ của khối mạng?",
    "options": [
      {
        "key": "A",
        "text": "Vì 2 địa chỉ đầu tiên luôn được dành riêng cho máy chủ DNS và máy chủ DHCP."
      },
      {
        "key": "B",
        "text": "Vì phải dành 1 địa chỉ mạng (tất cả bit HostID = 0) và 1 địa chỉ quảng bá (tất cả bit HostID = 1) không gán cho host."
      },
      {
        "key": "C",
        "text": "Vì 2 bit cuối cùng của phần NetworkID luôn dùng để kiểm tra lỗi chẵn lẻ."
      },
      {
        "key": "D",
        "text": "Vì trong phân lớp A, B, C luôn có 2 địa chỉ bị trùng với lớp D (Multicast) và lớp E (dự phòng)."
      }
    ],
    "correctKey": "B",
    "correctText": "Vì phải dành 1 địa chỉ mạng (tất cả bit HostID = 0) và 1 địa chỉ quảng bá (tất cả bit HostID = 1) không gán cho host.",
    "explanation": "Theo Slide 17–18, địa chỉ có tất cả bit HostID = 0 là địa chỉ mạng (Network Address – đầu dải) dùng để định danh mạng; địa chỉ có tất cả bit HostID = 1 là địa chỉ quảng bá (Broadcast Address – cuối dải) dùng để gửi tới mọi host trong mạng. Cả hai không được gán cho cổng máy trạm nên số host dùng được = 2^h − 2. Việc phân chia cứng theo lớp A/B/C/D/E cũng gây lãng phí không gian địa chỉ, dẫn đến ra đời CIDR.",
    "trapNote": ""
  },
  {
    "id": "C4-08",
    "num": 158,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 19–21, 23",
    "topic": "CIDR và mặt nạ mạng",
    "question": "Xét địa chỉ IP 203.178.142.128 trong cơ chế địa chỉ hóa không phân lớp CIDR. Phát biểu nào sau đây ĐÚNG?",
    "options": [
      {
        "key": "A",
        "text": "203.178.142.128 chắc chắn luôn là địa chỉ mạng bất kể mặt nạ mạng đi kèm là gì."
      },
      {
        "key": "B",
        "text": "203.178.142.128 là địa chỉ mạng nếu đi kèm mặt nạ /24 và là địa chỉ host nếu đi kèm mặt nạ /25."
      },
      {
        "key": "C",
        "text": "203.178.142.128 là địa chỉ quảng bá nếu đi kèm mặt nạ /25."
      },
      {
        "key": "D",
        "text": "203.178.142.128 là địa chỉ mạng khi đi kèm /25, nhưng lại là địa chỉ máy trạm (unicast) khi đi kèm /24."
      }
    ],
    "correctKey": "D",
    "correctText": "203.178.142.128 là địa chỉ mạng khi đi kèm /25, nhưng lại là địa chỉ máy trạm (unicast) khi đi kèm /24.",
    "explanation": "Theo Slide 23, octet cuối 128 ở dạng nhị phân là 1000 0000. Với /25 (7 bit HostID), phần HostID = 000 0000 (toàn 0) → địa chỉ mạng. Với /24 (8 bit HostID), phần HostID = 1000 0000 (khác toàn 0 và khác toàn 1) → địa chỉ máy trạm. Vì vậy trong CIDR, địa chỉ IP và mặt nạ mạng luôn phải đi kèm nhau. Phép AND giữa IP và netmask cho ra địa chỉ mạng.",
    "trapNote": "Nhớ nguyên tắc Slide 23: KHÔNG nhìn đuôi .128 hay .127 để đoán mạng/broadcast nếu chưa biết prefix /n đi kèm!"
  },
  {
    "id": "C4-09",
    "num": 159,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 21–22",
    "topic": "Tính toán Subnet /26",
    "question": "Cho địa chỉ máy trạm 192.168.10.130/26. Địa chỉ mạng, địa chỉ quảng bá và số địa chỉ host dùng được của mạng con chứa địa chỉ này lần lượt là:",
    "options": [
      {
        "key": "A",
        "text": "Mạng: 192.168.10.128; Broadcast: 192.168.10.191; Số host dùng được: 62."
      },
      {
        "key": "B",
        "text": "Mạng: 192.168.10.0; Broadcast: 192.168.10.255; Số host dùng được: 254."
      },
      {
        "key": "C",
        "text": "Mạng: 192.168.10.128; Broadcast: 192.168.10.255; Số host dùng được: 126."
      },
      {
        "key": "D",
        "text": "Mạng: 192.168.10.128; Broadcast: 192.168.10.159; Số host dùng được: 30."
      }
    ],
    "correctKey": "A",
    "correctText": "Mạng: 192.168.10.128; Broadcast: 192.168.10.191; Số host dùng được: 62.",
    "explanation": "Với /26, số bit HostID là h = 32 − 26 = 6 bit → kích thước mỗi khối mạng là 2^6 = 64 địa chỉ; số host dùng được = 2^6 − 2 = 62. Các mạng con trên octet cuối là 0–63, 64–127, 128–191, 192–255. Vì 130 ∈ [128, 191] nên: địa chỉ mạng = 192.168.10.128, broadcast = 192.168.10.191, dải host dùng được = .129 đến .190 (62 host).",
    "trapNote": ""
  },
  {
    "id": "C4-10",
    "num": 160,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 20–22",
    "topic": "Tính toán Subnet /27",
    "question": "Một giao diện mạng được cấu hình IP 203.178.142.195 với subnet mask 255.255.255.224 (/27). Địa chỉ mạng, địa chỉ broadcast và dải IP gán được cho host là:",
    "options": [
      {
        "key": "A",
        "text": "Mạng: .160; Broadcast: .191; Host: .161–.190 (30 host)."
      },
      {
        "key": "B",
        "text": "Mạng: .192; Broadcast: .223; Host: .193–.222 (30 host)."
      },
      {
        "key": "C",
        "text": "Mạng: .192; Broadcast: .255; Host: .193–.254 (62 host)."
      },
      {
        "key": "D",
        "text": "Mạng: .192; Broadcast: .207; Host: .193–.206 (14 host)."
      }
    ],
    "correctKey": "B",
    "correctText": "Mạng: .192; Broadcast: .223; Host: .193–.222 (30 host).",
    "explanation": "Mặt nạ 255.255.255.224 tương ứng /27 (0xFFFFFFE0) có h = 32 − 27 = 5 bit HostID → bước nhảy khối = 2^5 = 32 địa chỉ; số host dùng được = 32 − 2 = 30. Các bội số của 32: 0, 32, 64, 96, 128, 160, 192, 224. Vì 192 ≤ 195 < 224 nên mạng là 203.178.142.192/27, broadcast là 203.178.142.223, dải host dùng được là .193–.222.",
    "trapNote": ""
  },
  {
    "id": "C4-11",
    "num": 161,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 24, 26",
    "topic": "Chia subnet đều nhau",
    "question": "Chia khối địa chỉ 200.23.16.0/24 thành 4 mạng con (subnet) bằng nhau theo thứ tự tăng dần. Mạng con thứ 3 (tính từ mạng con đầu tiên) có địa chỉ mạng và địa chỉ quảng bá là:",
    "options": [
      {
        "key": "A",
        "text": "200.23.16.64/26 và broadcast 200.23.16.127."
      },
      {
        "key": "B",
        "text": "200.23.16.192/26 và broadcast 200.23.16.255."
      },
      {
        "key": "C",
        "text": "200.23.16.128/26 và broadcast 200.23.16.191."
      },
      {
        "key": "D",
        "text": "200.23.16.128/25 và broadcast 200.23.16.255."
      }
    ],
    "correctKey": "C",
    "correctText": "200.23.16.128/26 và broadcast 200.23.16.191.",
    "explanation": "Để chia thành 4 = 2^2 subnet bằng nhau, ta mượn thêm 2 bit từ phần HostID ghép vào NetworkID → mặt nạ mới là /24 + 2 = /26 (mỗi subnet có 64 địa chỉ). Thứ tự 4 subnet: (1) 200.23.16.0/26 [.0–.63], (2) 200.23.16.64/26 [.64–.127], (3) 200.23.16.128/26 [.128–.191], (4) 200.23.16.192/26 [.192–.255].",
    "trapNote": ""
  },
  {
    "id": "C4-12",
    "num": 162,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 22, 28",
    "topic": "Mặt nạ /28 và /29",
    "question": "Một liên kết nhỏ cần gán IP cho 6 thiết bị (host). Mặt nạ mạng nào tiết kiệm địa chỉ nhất đáp ứng đủ nhu cầu, dạng thập phân có chấm tương ứng và số host tối đa là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "/30 (255.255.255.252), tối đa 2 host."
      },
      {
        "key": "B",
        "text": "/28 (255.255.255.240), tối đa 14 host."
      },
      {
        "key": "C",
        "text": "/29 (255.255.255.248), tối đa 8 host."
      },
      {
        "key": "D",
        "text": "/29 (255.255.255.248), tối đa 6 host."
      }
    ],
    "correctKey": "D",
    "correctText": "/29 (255.255.255.248), tối đa 6 host.",
    "explanation": "Cần h bit HostID sao cho 2^h − 2 ≥ 6 → 2^3 − 2 = 6 (đủ vừa khít!), nên prefix = 32 − 3 = /29. Octet cuối mặt nạ gồm 5 bit 1 và 3 bit 0: 11111000₂ = 248 → 255.255.255.248. Trong 8 địa chỉ của /29, trừ 1 địa chỉ mạng và 1 địa chỉ broadcast còn đúng 6 host dùng được. (So sánh: /28 có 4 bit host → 2^4 − 2 = 14 host, mặt nạ .240.)",
    "trapNote": ""
  },
  {
    "id": "C4-13",
    "num": 163,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 28",
    "topic": "Chia subnet lệch nhau (VLSM)",
    "question": "Từ mạng 192.168.1.0/24 cần chia 4 subnet không đều nhau (VLSM) cho: S1 = 70 máy, S2 = 31 máy, S3 = 30 máy, S4 = 14 máy. Bộ mặt nạ tối ưu nhất lần lượt cho (S1, S2, S3, S4) và số địa chỉ IP còn dư chưa cấp phát trong khối /24 là:",
    "options": [
      {
        "key": "A",
        "text": "(/25, /26, /27, /28) và còn dư 16 địa chỉ."
      },
      {
        "key": "B",
        "text": "(/25, /27, /27, /28) và còn dư 48 địa chỉ."
      },
      {
        "key": "C",
        "text": "(/26, /26, /27, /28) và còn dư 80 địa chỉ."
      },
      {
        "key": "D",
        "text": "(/25, /26, /26, /28) và hết sạch địa chỉ."
      }
    ],
    "correctKey": "A",
    "correctText": "(/25, /26, /27, /28) và còn dư 16 địa chỉ.",
    "explanation": "Xếp theo nhu cầu giảm dần (giống Slide 28): S1 (70 máy) cần /25 (2^7−2 = 126 ≥ 70, dùng 128 IP: .0–.127); S2 (31 máy) không thể dùng /27 (chỉ 30 host!) nên phải dùng /26 (62 host, dùng 64 IP: .128–.191); S3 (30 máy) vừa khít /27 (2^5−2 = 30 host, dùng 32 IP: .192–.223); S4 (14 máy) vừa khít /28 (2^4−2 = 14 host, dùng 16 IP: .224–.239). Tổng đã dùng = 128 + 64 + 32 + 16 = 240 IP → còn dư 256 − 240 = 16 địa chỉ (.240–.255).",
    "trapNote": ""
  },
  {
    "id": "C4-14",
    "num": 164,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 29–30",
    "topic": "Địa chỉ đặc biệt & Quản lý ICANN",
    "question": "Dải địa chỉ nào được dùng cho tự động cấu hình liên kết nội bộ (link-local), và thứ tự phân cấp quản lý địa chỉ IP công cộng tới Việt Nam là gì?",
    "options": [
      {
        "key": "A",
        "text": "192.168.0.0/16; phân cấp: VNNIC → APNIC → ICANN → ISP."
      },
      {
        "key": "B",
        "text": "169.254.0.0/16; phân cấp: ICANN → RIR (APNIC) → VNNIC → ISP → cơ quan, tổ chức."
      },
      {
        "key": "C",
        "text": "127.0.0.0/8; phân cấp: IEEE → IETF → VNNIC → tổ chức."
      },
      {
        "key": "D",
        "text": "172.16.0.0/12; phân cấp: ICANN → VNNIC → ARIN → ISP."
      }
    ],
    "correctKey": "B",
    "correctText": "169.254.0.0/16; phân cấp: ICANN → RIR (APNIC) → VNNIC → ISP → cơ quan, tổ chức.",
    "explanation": "Theo Slide 29–30, địa chỉ riêng tuân theo RFC1918, còn dải địa chỉ liên kết nội bộ tự động cấu hình là 169.254.0.0/16. Quản lý IP công cộng theo phân cấp: ICANN quản lý toàn cầu → RIR theo vùng (châu Á-Thái Bình Dương là APNIC) → cơ quan quốc gia (Việt Nam là VNNIC) → ISP → cơ quan/tổ chức.",
    "trapNote": ""
  },
  {
    "id": "C4-15",
    "num": 165,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 14, 31",
    "topic": "Tổng quan giao thức DHCP",
    "question": "Giao thức DHCP (Dynamic Host Configuration Protocol) thuộc tầng nào trong mô hình mạng và có thể cấp phát những thông số nào cho client?",
    "options": [
      {
        "key": "A",
        "text": "Tầng liên kết dữ liệu; chỉ cấp phát địa chỉ MAC và băng thông đường truyền."
      },
      {
        "key": "B",
        "text": "Tầng mạng; chỉ cấp phát duy nhất địa chỉ IP và thời gian sống TTL."
      },
      {
        "key": "C",
        "text": "Tầng ứng dụng (client/server); cấp phát địa chỉ IP, subnet mask, default gateway và có thể kèm địa chỉ DNS server."
      },
      {
        "key": "D",
        "text": "Tầng giao vận; cấp phát số hiệu cổng TCP/UDP và kích thước cửa sổ trượt."
      }
    ],
    "correctKey": "C",
    "correctText": "Tầng ứng dụng (client/server); cấp phát địa chỉ IP, subnet mask, default gateway và có thể kèm địa chỉ DNS server.",
    "explanation": "Theo Slide 14 và 31, DHCP là một dịch vụ thuộc tầng ứng dụng hoạt động theo mô hình client/server, tự động cấp phát cho nút mạng: địa chỉ IP, mặt nạ mạng (subnet mask), địa chỉ bộ định tuyến mặc định (default router/gateway) và có thể cả địa chỉ máy chủ DNS.",
    "trapNote": "Cực hay nhầm: dù cấp phát thông số IP cho tầng mạng, DHCP lại là dịch vụ tầng ỨNG DỤNG (Application layer)!"
  },
  {
    "id": "C4-16",
    "num": 166,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 32–35",
    "topic": "Các thông điệp DHCP (DORA)",
    "question": "Trong quy trình cấp phát địa chỉ IP mới của DHCP, thứ tự trao đổi 4 thông điệp cơ bản giữa Client (C) và Server (S) là gì?",
    "options": [
      {
        "key": "A",
        "text": "C: DHCP Request → S: DHCP Offer → C: DHCP Discover → S: DHCP ACK."
      },
      {
        "key": "B",
        "text": "C: DHCP Discover → S: DHCP ACK → C: DHCP Request → S: DHCP Offer."
      },
      {
        "key": "C",
        "text": "C: DHCP Offer → S: DHCP Discover → C: DHCP Release → S: DHCP NAK."
      },
      {
        "key": "D",
        "text": "C: DHCP Discover → S: DHCP Offer → C: DHCP Request → S: DHCP ACK."
      }
    ],
    "correctKey": "D",
    "correctText": "C: DHCP Discover → S: DHCP Offer → C: DHCP Request → S: DHCP ACK.",
    "explanation": "Theo Slide 34–35, quy trình DORA diễn ra theo đúng 4 bước: (1) Client gửi DHCP Discover tìm server; (2) Server trả DHCP Offer đề xuất thông số IP; (3) Client gửi DHCP Request đăng ký sử dụng IP đã chọn; (4) Server gửi DHCP ACK xác nhận (hoặc DHCP NAK nếu từ chối). Ngoài ra client còn có DHCP Release (giải phóng IP) và DHCP Decline (từ chối IP được cấp).",
    "trapNote": ""
  },
  {
    "id": "C4-17",
    "num": 167,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 36–37",
    "topic": "DHCP Relay & Gia hạn",
    "question": "Khi máy chủ DHCP đặt ở một mạng con (subnet) khác với client, giải pháp nào bắt buộc phải cấu hình để client vẫn nhận được địa chỉ IP?",
    "options": [
      {
        "key": "A",
        "text": "Cài đặt DHCP Relay trên bộ định tuyến (router) vì mặc định router không chuyển tiếp các gói tin quảng bá DHCP giữa các mạng."
      },
      {
        "key": "B",
        "text": "Bật chế độ Static NAT cho tất cả máy trạm bên trong mạng LAN."
      },
      {
        "key": "C",
        "text": "Đổi giá trị thời hạn thuê T xuống bằng 0 để client bỏ qua bước gửi DHCP Discover."
      },
      {
        "key": "D",
        "text": "Thay đổi trường TTL trong tiêu đề IPv4 lên 255 để gói quảng bá tự xuyên qua router."
      }
    ],
    "correctKey": "A",
    "correctText": "Cài đặt DHCP Relay trên bộ định tuyến (router) vì mặc định router không chuyển tiếp các gói tin quảng bá DHCP giữa các mạng.",
    "explanation": "Theo Slide 37, khi DHCP Server nằm khác mạng với client, gói tin quảng bá (broadcast) của DHCP bị router chặn lại và không được chuyển tiếp sang subnet khác. Do đó cần cấu hình DHCP Relay trên router để chuyển tiếp yêu cầu DHCP giữa client và server ở hai mạng khác nhau.",
    "trapNote": "Router chặn gói broadcast tầng mạng — nên không có DHCP Relay thì client khác subnet sẽ không nhận được IP từ DHCP Server."
  },
  {
    "id": "C4-18",
    "num": 168,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 56–57",
    "topic": "Các chế độ NAT",
    "question": "Một doanh nghiệp chỉ có 1 địa chỉ IP công cộng nhưng muốn cho hàng trăm máy tính trong mạng LAN truy cập Internet đồng thời. Chế độ NAT nào phù hợp nhất?",
    "options": [
      {
        "key": "A",
        "text": "Static NAT (ánh xạ cố định 1-1)."
      },
      {
        "key": "B",
        "text": "PAT (Port Address Translation / NAT Overload)."
      },
      {
        "key": "C",
        "text": "Dynamic NAT không dùng số hiệu cổng."
      },
      {
        "key": "D",
        "text": "DHCP Relay kết hợp với định tuyến tĩnh."
      }
    ],
    "correctKey": "B",
    "correctText": "PAT (Port Address Translation / NAT Overload).",
    "explanation": "Theo Slide 57, Static NAT ánh xạ 1 IP nội bộ sang 1 IP công cộng (thường cho server public dịch vụ); Dynamic NAT ánh xạ 1 dải IP nội bộ sang 1 dải IP công cộng (tại một thời điểm số host ra ngoài bị giới hạn bởi số IP công cộng); PAT (NAT with overloading) dùng thêm số hiệu cổng ứng dụng nên cho phép nhiều host LAN dùng chung 1 địa chỉ IP công cộng.",
    "trapNote": ""
  },
  {
    "id": "C4-19",
    "num": 169,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 58–59",
    "topic": "Cơ chế hoạt động của PAT",
    "question": "Theo ví dụ PAT ở Slide 59, máy 10.0.0.1:3345 gửi gói tới 128.119.40.186:80 qua NAT router có IP WAN 138.76.29.7 (cổng chuyển đổi 5001). Khi gói phản hồi từ web server quay về router, thông tin địa chỉ đích (D) thay đổi như thế nào?",
    "options": [
      {
        "key": "A",
        "text": "Giữ nguyên D = 138.76.29.7:5001 khi chuyển vào mạng LAN cho mọi máy trạm."
      },
      {
        "key": "B",
        "text": "Đổi D từ 10.0.0.1:3345 sang 138.76.29.7:5001 rồi gửi tới web server."
      },
      {
        "key": "C",
        "text": "Nhờ tra bảng NAT, router đổi D từ 138.76.29.7:5001 trở lại thành 10.0.0.1:3345 để giao cho đúng máy trạm nguồn."
      },
      {
        "key": "D",
        "text": "Router xóa bỏ hoàn toàn địa chỉ IP đích và gửi quảng bá gói phản hồi tới 10.0.0.1, 10.0.0.2 và 10.0.0.3."
      }
    ],
    "correctKey": "C",
    "correctText": "Nhờ tra bảng NAT, router đổi D từ 138.76.29.7:5001 trở lại thành 10.0.0.1:3345 để giao cho đúng máy trạm nguồn.",
    "explanation": "Theo Slide 59, khi gói đi ra, NAT router đổi nguồn từ (10.0.0.1, 3345) → (138.76.29.7, 5001) và ghi vào bảng ánh xạ NAT. Khi gói trả lời từ web server về router với đích (138.76.29.7, 5001), router tra ngược bảng NAT và đổi đích lại thành (10.0.0.1, 3345) để chuyển vào đúng host trong mạng LAN.",
    "trapNote": ""
  },
  {
    "id": "C4-20",
    "num": 170,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 39–40",
    "topic": "IPv4 Header Length & Total Length",
    "question": "Trong tiêu đề gói tin IPv4, hai trường Header Length (4 bit) và Length/Total Length (16 bit) có đơn vị tính và giới hạn giá trị tối đa lần lượt là:",
    "options": [
      {
        "key": "A",
        "text": "Header Length tính theo byte (max 15 byte); Total Length tính theo từ 4 byte (max 262.140 byte)."
      },
      {
        "key": "B",
        "text": "Header Length tính theo từ 8 byte (min 40 byte, max 120 byte); Total Length tính theo byte (max 65.535 byte)."
      },
      {
        "key": "C",
        "text": "Cả hai trường đều tính theo đơn vị byte với giá trị tối đa bằng nhau là 65.535 byte."
      },
      {
        "key": "D",
        "text": "Header Length tính theo từ 4 byte (min 5×4 = 20 byte, max 15×4 = 60 byte); Total Length tính theo byte (max 65.535 byte)."
      }
    ],
    "correctKey": "D",
    "correctText": "Header Length tính theo từ 4 byte (min 5×4 = 20 byte, max 15×4 = 60 byte); Total Length tính theo byte (max 65.535 byte).",
    "explanation": "Theo Slide 39–40, Header Length (IHL, 4 bit) tính theo từ 4 byte nên min = 5 × 4 = 20 byte (không có options) và max = 15 × 4 = 60 byte. Trường Total Length (16 bit) tính bằng byte cả header lẫn payload, tối đa 2^16 − 1 = 65.535 byte.",
    "trapNote": "Nhớ 3 đơn vị dễ nhầm trong IPv4 header: Header Length = 4 byte; Total Length = 1 byte; Fragment Offset = 8 byte!"
  },
  {
    "id": "C4-21",
    "num": 171,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 40–43",
    "topic": "Các trường TTL, DS, Checksum",
    "question": "Khẳng định nào sau đây ĐÚNG về các trường điều khiển trong IPv4 header?",
    "options": [
      {
        "key": "A",
        "text": "TTL dài 8 bit (tối đa 255), bị router giảm đi 1 khi xử lý và gói tin bị hủy nếu TTL về 0; trường DS (8 bit, tên cũ Type of Service) dùng cho quản lý QoS."
      },
      {
        "key": "B",
        "text": "TTL dài 16 bit tính bằng mili-giây và chỉ bị giảm tại host đích."
      },
      {
        "key": "C",
        "text": "Checksum của IPv4 kiểm soát lỗi cho toàn bộ phần dữ liệu payload của tầng ứng dụng."
      },
      {
        "key": "D",
        "text": "Trường Version dài 8 bit chỉ phân biệt giữa TCP và UDP."
      }
    ],
    "correctKey": "A",
    "correctText": "TTL dài 8 bit (tối đa 255), bị router giảm đi 1 khi xử lý và gói tin bị hủy nếu TTL về 0; trường DS (8 bit, tên cũ Type of Service) dùng cho quản lý QoS.",
    "explanation": "Theo Slide 39, 41 và 43, Version dài 4 bit (IPv4/IPv6); DS (8 bit, tên cũ ToS) phục vụ QoS; TTL (8 bit, max 255) giới hạn số hop, giảm đi 1 qua mỗi router và hủy gói nếu TTL = 0 để tránh vòng lặp vô hạn; Checksum kiểm soát lỗi cho tiêu đề IPv4.",
    "trapNote": ""
  },
  {
    "id": "C4-22",
    "num": 172,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 44–45",
    "topic": "Cơ chế phân mảnh IPv4",
    "question": "Trong cơ chế phân mảnh gói tin IPv4 khi kích thước datagram vượt quá MTU đường truyền, các mảnh tin sẽ được ghép lại (reassembly) tại đâu và cờ Flags gồm 3 bit có ý nghĩa gì?",
    "options": [
      {
        "key": "A",
        "text": "Ghép lại tại router kế tiếp có MTU lớn hơn; bit thứ 2 là MF (còn phân mảnh), bit thứ 3 là DF (không phân mảnh)."
      },
      {
        "key": "B",
        "text": "Chỉ được ghép lại tại trạm đích; 3 bit Flags gồm: bit 1 dự phòng, bit 2 là DF (không được phép phân mảnh), bit 3 là MF (còn phân mảnh)."
      },
      {
        "key": "C",
        "text": "Ghép lại tại mọi router trung gian trước khi chuyển tiếp; tất cả các mảnh đều có cùng Offset = 0."
      },
      {
        "key": "D",
        "text": "Không bao giờ được ghép lại mà giao từng mảnh trực tiếp cho tầng ứng dụng tự sắp xếp theo số TTL."
      }
    ],
    "correctKey": "B",
    "correctText": "Chỉ được ghép lại tại trạm đích; 3 bit Flags gồm: bit 1 dự phòng, bit 2 là DF (không được phép phân mảnh), bit 3 là MF (còn phân mảnh).",
    "explanation": "Theo Slide 44–45, khi gói tin IPv4 lớn hơn MTU, nó bị chia thành nhiều mảnh có cùng Identification để nhận diện thuộc cùng gói gốc. 3 bit Flags: bit 1 dự phòng, bit 2 là DF (Don't Fragment), bit 3 là MF (More Fragments – bằng 1 nếu còn mảnh phía sau, 0 với mảnh cuối). Các mảnh được tập hợp/ghép lại chỉ tại trạm đích.",
    "trapNote": "Router trung gian chỉ phân mảnh (nếu DF=0 và gói > MTU), TUYỆT ĐỐI không ghép mảnh — việc ghép mảnh chỉ xảy ra tại host đích."
  },
  {
    "id": "C4-23",
    "num": 173,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 46–47",
    "topic": "Phân mảnh IPv4 (4020B / MTU 1500B)",
    "question": "Một gói tin IPv4 dài 4020 byte (tiêu đề 20 byte, payload 4000 byte) đi qua liên kết có MTU = 1500 byte. Bộ thông số (Length, MF, Offset) của 3 mảnh tin thu được lần lượt là:",
    "options": [
      {
        "key": "A",
        "text": "Mảnh 1: (1500, 1, 0); Mảnh 2: (1500, 1, 1480); Mảnh 3: (1060, 0, 2960)."
      },
      {
        "key": "B",
        "text": "Mảnh 1: (1500, 1, 0); Mảnh 2: (1500, 1, 187); Mảnh 3: (1020, 0, 375)."
      },
      {
        "key": "C",
        "text": "Mảnh 1: (1500, 1, 0); Mảnh 2: (1500, 1, 185); Mảnh 3: (1060, 0, 370)."
      },
      {
        "key": "D",
        "text": "Mảnh 1: (1480, 1, 0); Mảnh 2: (1480, 1, 185); Mảnh 3: (1040, 0, 370)."
      }
    ],
    "correctKey": "C",
    "correctText": "Mảnh 1: (1500, 1, 0); Mảnh 2: (1500, 1, 185); Mảnh 3: (1060, 0, 370).",
    "explanation": "Theo đúng ví dụ Slide 46–47: Payload gốc = 4020 − 20 = 4000 byte. Payload tối đa mỗi mảnh = 1500 − 20 = 1480 byte (chia hết cho 8: 1480/8 = 185). Do đó:\n• Mảnh 1: payload 1480, Length = 1480+20 = 1500, MF = 1, Offset = 0/8 = 0.\n• Mảnh 2: payload 1480, Length = 1500, MF = 1, Offset = 1480/8 = 185.\n• Mảnh 3: payload 4000 − 1480 − 1480 = 1040, Length = 1040+20 = 1060, MF = 0, Offset = 2960/8 = 370.",
    "trapNote": ""
  },
  {
    "id": "C4-24",
    "num": 174,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 45–47",
    "topic": "Phân mảnh IPv4 (làm tròn bội số 8)",
    "question": "Một gói tin IPv4 có tổng chiều dài 3520 byte (header 20 byte) đi qua liên kết có MTU = 1200 byte. Giá trị (Length, MF, Offset) của mảnh thứ 2 và mảnh cuối cùng (mảnh thứ 3) lần lượt là:",
    "options": [
      {
        "key": "A",
        "text": "Mảnh 2: (1200, 1, 147.5); Mảnh 3: (1160, 0, 295)."
      },
      {
        "key": "B",
        "text": "Mảnh 2: (1196, 1, 147); Mảnh 3: (1168, 0, 294)."
      },
      {
        "key": "C",
        "text": "Mảnh 2: (1200, 1, 148); Mảnh 3: (1140, 0, 296)."
      },
      {
        "key": "D",
        "text": "Mảnh 2: (1196, 1, 147); Mảnh 3: (1148, 0, 294)."
      }
    ],
    "correctKey": "B",
    "correctText": "Mảnh 2: (1196, 1, 147); Mảnh 3: (1168, 0, 294).",
    "explanation": "Payload gốc = 3520 − 20 = 3500 byte. Phần payload tối đa theo MTU là 1200 − 20 = 1180 byte, nhưng vì Offset tính theo đơn vị 8 byte nên payload của mọi mảnh (trừ mảnh cuối) phải là bội số lớn nhất của 8 ≤ 1180: ⌊1180/8⌋ × 8 = 147 × 8 = 1176 byte.\n• Mảnh 1: payload 1176, Length = 1196, MF = 1, Offset = 0.\n• Mảnh 2: payload 1176, Length = 1196, MF = 1, Offset = 1176/8 = 147.\n• Mảnh 3: payload = 3500 − 2×1176 = 1148, Length = 1148+20 = 1168, MF = 0, Offset = 2352/8 = 294.",
    "trapNote": "Bẫy kinh điển: 1180 không chia hết cho 8! Phải hạ xuống 1176 byte (bội của 8), nếu lấy 1180 sẽ ra Offset lẻ 147.5 (sai)!"
  },
  {
    "id": "C4-25",
    "num": 175,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 41–42",
    "topic": "Trường Protocol & Phân kênh",
    "question": "Trường Upper Protocol (Protocol) trong IPv4 header được dùng để làm gì và có thể chứa mã của những giao thức nào?",
    "options": [
      {
        "key": "A",
        "text": "Dùng để mã hóa dữ liệu trong payload; chỉ hỗ trợ giao thức HTTP và HTTPS."
      },
      {
        "key": "B",
        "text": "Dùng để đánh số thứ tự mảnh tin; chỉ chứa giá trị từ 0 đến 7."
      },
      {
        "key": "C",
        "text": "Dùng để xác định địa chỉ cổng máy trạm đích thay cho subnet mask."
      },
      {
        "key": "D",
        "text": "Dùng để dồn kênh/phân kênh tại tầng mạng; chứa số hiệu của giao thức tầng giao vận (TCP, UDP,...) hoặc các giao thức khác chạy trên IP (ICMP, IGMP, OSPF)."
      }
    ],
    "correctKey": "D",
    "correctText": "Dùng để dồn kênh/phân kênh tại tầng mạng; chứa số hiệu của giao thức tầng giao vận (TCP, UDP,...) hoặc các giao thức khác chạy trên IP (ICMP, IGMP, OSPF).",
    "explanation": "Theo Slide 41–42, trường Protocol giúp bên nhận phân kênh gói tin IP lên đúng giao thức phía trên như TCP, UDP hoặc các giao thức điều khiển/định tuyến chạy trực tiếp trên IP (ICMP, IGMP, OSPF). Có thể tra cứu danh sách số hiệu giao thức tại /etc/protocols (Linux) hoặc C:\\WINDOWS\\system32\\drivers\\etc\\protocols (Windows).",
    "trapNote": ""
  },
  {
    "id": "C4-26",
    "num": 176,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 48–51",
    "topic": "Bảng chuyển tiếp & Lệnh xem",
    "question": "Trong bảng chuyển tiếp (Forwarding Table), mục đích đến 0.0.0.0/0 biểu thị điều gì và ta có thể xem bảng định tuyến trên máy trạm Windows / router Cisco bằng lệnh nào?",
    "options": [
      {
        "key": "A",
        "text": "Biểu thị lối ra mặc định (default route) cho đích bất kỳ chưa khớp mục nào; lệnh lần lượt là netstat -r và show ip route."
      },
      {
        "key": "B",
        "text": "Biểu thị địa chỉ quảng bá cục bộ của mạng LAN; lệnh lần lượt là ipconfig và ping."
      },
      {
        "key": "C",
        "text": "Biểu thị gói tin bị lỗi checksum; lệnh lần lượt là tracert và show mac address-table."
      },
      {
        "key": "D",
        "text": "Biểu thị tuyến đường bị cấm bởi BGP; lệnh lần lượt là arp -a và show interfaces."
      }
    ],
    "correctKey": "A",
    "correctText": "Biểu thị lối ra mặc định (default route) cho đích bất kỳ chưa khớp mục nào; lệnh lần lượt là netstat -r và show ip route.",
    "explanation": "Theo Slide 48–51, bảng chuyển tiếp là một phần của bảng định tuyến gồm thông tin mạng đích (Destination/prefix) và cổng ra (Outgoing port). Mục 0.0.0.0/0 đại diện cho đích bất kỳ chưa biết (lối ra mặc định – default route). Ví dụ xem bảng: netstat -r trên máy trạm Windows (Slide 50) và show ip route trên router Cisco (Slide 51).",
    "trapNote": ""
  },
  {
    "id": "C4-27",
    "num": 177,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 27, 52",
    "topic": "Kết hợp đường đi (Route Aggregation)",
    "question": "Một router có 4 mục định tuyến đi ra cùng một cổng Serial0/0/0: 200.23.16.0/23, 200.23.18.0/23, 200.23.20.0/23 và 200.23.22.0/23. Địa chỉ kết hợp (route aggregation) chính xác nhất của 4 mạng này là:",
    "options": [
      {
        "key": "A",
        "text": "200.23.16.0/22"
      },
      {
        "key": "B",
        "text": "200.23.16.0/21"
      },
      {
        "key": "C",
        "text": "200.23.16.0/20"
      },
      {
        "key": "D",
        "text": "200.23.0.0/16"
      }
    ],
    "correctKey": "B",
    "correctText": "200.23.16.0/21",
    "explanation": "Hai octet đầu (200.23) giống nhau (16 bit). Xét octet thứ 3 dạng nhị phân:\n• 16 = 00010 000\n• 18 = 00010 010\n• 20 = 00010 100\n• 22 = 00010 110\nCó đúng 5 bit đầu giống nhau (00010) → tổng prefix chung = 16 + 5 = /21. Kết quả gộp chính xác, không dư thừa IP nào là 200.23.16.0/21 (bao phủ trọn 16.0 đến 23.255).",
    "trapNote": ""
  },
  {
    "id": "C4-28",
    "num": 178,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 52, 133",
    "topic": "Điều kiện & Mục đích kết hợp đường đi",
    "question": "Hai điều kiện bắt buộc để có thể kết hợp đường đi (route aggregation) trong bảng chuyển tiếp là gì, và lợi ích chính của nó là gì?",
    "options": [
      {
        "key": "A",
        "text": "Cùng giao thức tầng ứng dụng và cùng kích thước MTU; mục đích là mã hóa đường đi."
      },
      {
        "key": "B",
        "text": "Cùng địa chỉ nguồn và khác cổng ra; mục đích là tăng số lượng mục trong bảng định tuyến."
      },
      {
        "key": "C",
        "text": "Chung cổng ra (Outgoing Port) và có k bit đầu tiên (prefix) trong NetworkID giống nhau; mục đích là giảm kích thước bảng chuyển tiếp và tăng tốc độ tìm kiếm đường ra."
      },
      {
        "key": "D",
        "text": "Khác địa chỉ Next hop và cùng chi phí OSPF; mục đích là thay thế thuật toán Longest Prefix Match."
      }
    ],
    "correctKey": "C",
    "correctText": "Chung cổng ra (Outgoing Port) và có k bit đầu tiên (prefix) trong NetworkID giống nhau; mục đích là giảm kích thước bảng chuyển tiếp và tăng tốc độ tìm kiếm đường ra.",
    "explanation": "Theo Slide 52, điều kiện kết hợp đường đi là các tuyến có chung Outgoing Port và k bit đầu tiên của phần NetworkID giống nhau. Việc này giảm kích thước bảng chuyển tiếp và tăng tốc độ tra cứu. Lưu ý nếu gộp không đầy đủ (vd 1.1.0.0/16 và 1.2.0.0/16 thành 1.0.0.0/14) thì khối gộp có thể bao trùm cả mạng 1.0.0.0/16 và 1.3.0.0/16 không thuộc cổng đó — BGP có cơ chế xử lý riêng với Longest Prefix Match.",
    "trapNote": ""
  },
  {
    "id": "C4-29",
    "num": 179,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 51, 53–54",
    "topic": "Longest Prefix Match (LPM)",
    "question": "Một router có bảng chuyển tiếp:\n• 203.238.37.0/24 → FastEthernet0/1\n• 203.238.37.96/27 → Serial0/0/1\n• 203.238.37.128/27 → Serial0/0/0\n• 0.0.0.0/0 → GigabitEthernet0/0\nNhận gói tin có đích 203.238.37.130 và TTL = 5, router sẽ xử lý như thế nào?",
    "options": [
      {
        "key": "A",
        "text": "Chuyển ra FastEthernet0/1 và giữ nguyên TTL = 5."
      },
      {
        "key": "B",
        "text": "Chuyển ra Serial0/0/1 và giảm TTL xuống 4."
      },
      {
        "key": "C",
        "text": "Chuyển ra GigabitEthernet0/0 (mặc định) và giảm TTL xuống 4."
      },
      {
        "key": "D",
        "text": "Chuyển ra Serial0/0/0 và giảm TTL xuống 4."
      }
    ],
    "correctKey": "D",
    "correctText": "Chuyển ra Serial0/0/0 và giảm TTL xuống 4.",
    "explanation": "Kiểm tra TTL = 5 > 1 nên gói được chuyển tiếp. So khớp 203.238.37.130 với từng mục:\n• .0/24 (dải .0–.255): KHỚP (độ dài /24).\n• .96/27 (dải .96–.127): không khớp.\n• .128/27 (dải .128–.159): KHỚP (độ dài /27).\n• 0.0.0.0/0: KHỚP (độ dài /0).\nÁp dụng nguyên tắc Longest Prefix Match, chọn mục có mặt nạ lớn nhất là /27 → đẩy ra Serial0/0/0 và giảm TTL đi 1 còn 4.",
    "trapNote": ""
  },
  {
    "id": "C4-30",
    "num": 180,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 54",
    "topic": "Quy trình chuyển tiếp trên router",
    "question": "Khi một router nhận được một gói tin IPv4 có trường TTL = 1 và địa chỉ đích khớp chính xác với một mạng đích trực tiếp trong bảng chuyển tiếp, router sẽ thực hiện hành động nào?",
    "options": [
      {
        "key": "A",
        "text": "Hủy gói tin và gửi thông báo lỗi ngay ở bước 1 (trước khi tra bảng chuyển tiếp)."
      },
      {
        "key": "B",
        "text": "Chuyển gói tin ra cổng tương ứng và giảm TTL xuống 0."
      },
      {
        "key": "C",
        "text": "Tự động đặt lại TTL = 64 rồi chuyển gói tin đi tiếp theo cổng mặc định."
      },
      {
        "key": "D",
        "text": "Chuyển gói tin ra cổng mặc định 0.0.0.0/0 và giữ nguyên TTL = 1."
      }
    ],
    "correctKey": "A",
    "correctText": "Hủy gói tin và gửi thông báo lỗi ngay ở bước 1 (trước khi tra bảng chuyển tiếp).",
    "explanation": "Theo Slide 54, Bước 1 trong quy trình chuyển tiếp gói tin trên router kiểm tra: nếu TTL = 1 (hoặc TTL = 0) thì hủy gói tin và báo lỗi (ICMP Time Exceeded), kết thúc ngay! Chỉ khi TTL > 1 router mới mặt nạ hóa địa chỉ đích, tra bảng định tuyến, chuyển ra cổng khớp (hoặc cổng mặc định) và giảm TTL đi 1.",
    "trapNote": "Cạm bẫy hay gặp: gói đến router với TTL = 1 sẽ bị hủy ngay tại router đó chứ KHÔNG giảm về 0 rồi gửi tiếp cho chặng sau!"
  },
  {
    "id": "C4-31",
    "num": 181,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 60–61",
    "topic": "Cải tiến của giao thức IPv6",
    "question": "So với IPv4, cải tiến nào sau đây ĐÚNG về khuôn dạng tiêu đề (header) và tốc độ xử lý của IPv6?",
    "options": [
      {
        "key": "A",
        "text": "Địa chỉ 64 bit, thêm trường checksum để tăng độ tin cậy tại tầng mạng."
      },
      {
        "key": "B",
        "text": "Địa chỉ 128 bit, header đơn giản hơn với độ dài cố định, bỏ trường checksum, không phân mảnh tại router trung gian và tích hợp chuẩn IPSec."
      },
      {
        "key": "C",
        "text": "Header có độ dài thay đổi linh hoạt từ 20 đến 120 byte và hỗ trợ phân mảnh tại mọi router."
      },
      {
        "key": "D",
        "text": "Hoàn toàn bỏ hỗ trợ QoS và không có khả năng tự động cấu hình địa chỉ."
      }
    ],
    "correctKey": "B",
    "correctText": "Địa chỉ 128 bit, header đơn giản hơn với độ dài cố định, bỏ trường checksum, không phân mảnh tại router trung gian và tích hợp chuẩn IPSec.",
    "explanation": "Theo Slide 60–61, IPv6 mở rộng địa chỉ lên 128 bit để khắc phục cạn kiệt IPv4; tăng tốc độ nhờ header ít trường hơn, độ dài cố định (40 byte), bỏ checksum (để tầng dưới/trên lo), không phân mảnh trên đường đi; hỗ trợ QoS tốt hơn, tích hợp IPSec như một chuẩn và chuẩn hóa tự động cấu hình.",
    "trapNote": ""
  },
  {
    "id": "C4-32",
    "num": 182,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 62–63",
    "topic": "Biểu diễn & Cấu trúc IPv6",
    "question": "Dạng rút gọn hợp lệ của địa chỉ IPv6 3ffe:0501:100c:e320:0000:0000:0000:0001 là gì và cấu trúc chuẩn EUI-64 chia 128 bit địa chỉ thành hai phần nào?",
    "options": [
      {
        "key": "A",
        "text": "3ffe::501::100c::e320::1; chia 32 bit Network prefix và 96 bit Host ID."
      },
      {
        "key": "B",
        "text": "3ffe.501.100c.e320..1; chia 48 bit Network prefix và 80 bit Interface ID."
      },
      {
        "key": "C",
        "text": "3ffe:501:100c:e320::1; chia 64 bit Network prefix và 64 bit Interface ID (Host ID, sinh từ MAC trên Ethernet)."
      },
      {
        "key": "D",
        "text": "3ffe:501:100c:e320:0::1; chia 16 bit SubnetID và 112 bit Interface ID."
      }
    ],
    "correctKey": "C",
    "correctText": "3ffe:501:100c:e320::1; chia 64 bit Network prefix và 64 bit Interface ID (Host ID, sinh từ MAC trên Ethernet).",
    "explanation": "Theo Slide 62–63, địa chỉ IPv6 gồm 8 nhóm 4 chữ số hệ 16 cách nhau bởi dấu ':'. Có thể bỏ số 0 đứng đầu mỗi nhóm và thay một chuỗi liên tiếp các nhóm 0 bằng '::' (như ví dụ Slide 62: 3ffe:501:100c:e320::1). Cấu trúc tiêu chuẩn gồm 64 bit Network prefix và 64 bit Interface ID/Host ID (trong Ethernet dùng chuẩn EUI-64 suy từ địa chỉ MAC).",
    "trapNote": ""
  },
  {
    "id": "C4-33",
    "num": 183,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 64, 66",
    "topic": "Các dạng địa chỉ IPv6",
    "question": "IPv6 định nghĩa 3 dạng địa chỉ truyền thông nào và đặc điểm của địa chỉ Anycast là gì?",
    "options": [
      {
        "key": "A",
        "text": "Unicast, Broadcast và Multicast; trong đó Anycast là tên gọi khác của Broadcast toàn cầu."
      },
      {
        "key": "B",
        "text": "Unicast, Multicast và Broadcast; trong đó Multicast luôn bắt đầu bằng 001."
      },
      {
        "key": "C",
        "text": "Chỉ có Unicast và Broadcast; địa chỉ Anycast chỉ dùng trong mạng IPv4."
      },
      {
        "key": "D",
        "text": "Unicast, Anycast và Multicast (bắt đầu bằng 1111 1111); gói tin gửi tới Anycast được chuyển tới nút GẦN NHẤT trong nhóm do giao thức định tuyến xác định."
      }
    ],
    "correctKey": "D",
    "correctText": "Unicast, Anycast và Multicast (bắt đầu bằng 1111 1111); gói tin gửi tới Anycast được chuyển tới nút GẦN NHẤT trong nhóm do giao thức định tuyến xác định.",
    "explanation": "Theo Slide 66, IPv6 có 3 dạng địa chỉ: Unicast (1 interface), Anycast (nhóm interface nhưng chỉ giao tới nút gần nhất theo định tuyến) và Multicast (bắt đầu bởi 1111 1111 – ff00::/8, giao tới tất cả nút trong nhóm thuộc một scope). IPv6 cũng phân vùng scope gồm địa chỉ toàn cục (3 bit đầu 001), liên kết nội bộ (1111 1110 10 = fe80::/10) và cục bộ (1111 1110 11).",
    "trapNote": "Đừng mắc bẫy: IPv6 KHÔNG có địa chỉ Broadcast — vai trò này được thay thế bằng Multicast!"
  },
  {
    "id": "C4-34",
    "num": 184,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 68–73",
    "topic": "IPv6 Header & Tunneling",
    "question": "Trong quá trình dịch chuyển từ IPv4 sang IPv6, kỹ thuật Tunneling hoạt động theo nguyên lý nào khi hai router IPv6 phải truyền dữ liệu qua một mạng lõi chỉ hỗ trợ IPv4?",
    "options": [
      {
        "key": "A",
        "text": "Đóng gói toàn bộ datagram IPv6 làm payload bên trong một datagram IPv4 (\"packet within a packet\") khi đi qua mạng IPv4."
      },
      {
        "key": "B",
        "text": "Cắt bỏ 96 bit cuối của địa chỉ IPv6 để nhét vừa vào trường địa chỉ IPv4 32 bit."
      },
      {
        "key": "C",
        "text": "Gửi kèm bảng định tuyến OSPF để yêu cầu tất cả router IPv4 nâng cấp phần cứng tự động."
      },
      {
        "key": "D",
        "text": "Chuyển đổi tạm thời địa chỉ IPv6 sang địa chỉ MAC tầng 2 rồi gửi quảng bá qua mạng IPv4."
      }
    ],
    "correctKey": "A",
    "correctText": "Đóng gói toàn bộ datagram IPv6 làm payload bên trong một datagram IPv4 (\"packet within a packet\") khi đi qua mạng IPv4.",
    "explanation": "Theo Slide 70–73, vì không thể đồng thời nâng cấp mọi router lên IPv6, kỹ thuật Tunneling đóng gói nguyên vẹn IPv6 datagram (gồm IPv6 header với các trường Version, Flow Label, Payload Length, Next Header, Hop Limit, địa chỉ nguồn/đích và dữ liệu) làm payload của một gói tin IPv4 tại router biên IPv6/v4 để đi qua mạng IPv4 tới router IPv6/v4 đầu bên kia mở gói.",
    "trapNote": ""
  },
  {
    "id": "C4-35",
    "num": 185,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 74–77, 79",
    "topic": "Giao thức ICMP và Ping",
    "question": "Phát biểu nào sau đây ĐÚNG về giao thức ICMP và công cụ kiểm tra kết nối ping?",
    "options": [
      {
        "key": "A",
        "text": "ICMP chạy ở tầng giao vận trên nền TCP và không chứa tiêu đề IP."
      },
      {
        "key": "B",
        "text": "ICMP là giao thức tầng mạng nằm \"phía trên\" IP (đóng gói trong datagram IP); ping gửi \"ICMP echo request\" và nhận \"ICMP echo reply\" để kiểm tra kết nối và tính RTT."
      },
      {
        "key": "C",
        "text": "ICMP tự động gửi lại gói tin IP bị lỗi để biến IP thành giao thức tin cậy."
      },
      {
        "key": "D",
        "text": "Gói tin báo lỗi ICMP không bao giờ mang theo thông tin nào từ gói tin IP gốc bị lỗi."
      }
    ],
    "correctKey": "B",
    "correctText": "ICMP là giao thức tầng mạng nằm \"phía trên\" IP (đóng gói trong datagram IP); ping gửi \"ICMP echo request\" và nhận \"ICMP echo reply\" để kiểm tra kết nối và tính RTT.",
    "explanation": "Theo Slide 74–79, ICMP thuộc tầng mạng nhưng thông điệp ICMP (Type, Code, Checksum và 8 byte đầu gói IP bị lỗi) được đóng gói trong datagram IP. Công cụ ping sử dụng cặp ICMP echo request / echo reply kèm số hiệu gói và dấu thời gian để tính thời gian khứ hồi RTT (round-trip time).",
    "trapNote": ""
  },
  {
    "id": "C4-36",
    "num": 186,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 81–82",
    "topic": "Hoạt động của Traceroute",
    "question": "Công cụ traceroute xác định danh sách các router trung gian trên đường từ nguồn tới đích bằng cơ chế nào?",
    "options": [
      {
        "key": "A",
        "text": "Gửi một gói tin duy nhất tới đích để đích hỏi ngược lại toàn bộ các router rồi trả về một bảng danh sách."
      },
      {
        "key": "B",
        "text": "Đọc trộm bảng LSDB của mọi router OSPF trên Internet bằng giao thức BGP."
      },
      {
        "key": "C",
        "text": "Gửi lần lượt các đợt gói tin (mỗi mức lặp 3 lần) với giá trị TTL tăng dần từ 1, 2, 3,...; router thứ n hủy gói khi TTL hết hạn và trả về ICMP Time Exceeded (type 11, code 0) chứa IP/tên của nó."
      },
      {
        "key": "D",
        "text": "Sử dụng DHCP Discover gửi quảng bá kèm cờ DF=1 tới mọi mạng trung gian."
      }
    ],
    "correctKey": "C",
    "correctText": "Gửi lần lượt các đợt gói tin (mỗi mức lặp 3 lần) với giá trị TTL tăng dần từ 1, 2, 3,...; router thứ n hủy gói khi TTL hết hạn và trả về ICMP Time Exceeded (type 11, code 0) chứa IP/tên của nó.",
    "explanation": "Theo Slide 81–82, traceroute gửi các gói tin lặp 3 lần cho mỗi giá trị TTL tăng dần (lượt 1: TTL=1, lượt 2: TTL=2, ...). Khi gói thứ n tới router thứ n, TTL hết hạn nên router hủy gói và gửi về gói ICMP Type 11, Code 0 (Time Exceeded) chứa tên và địa chỉ IP của router đó, giúp nguồn ghi nhận từng hop và tính RTT.",
    "trapNote": "Đừng nhầm: traceroute KHÔNG gửi 1 gói nhờ đích liệt kê đường đi mà ép từng router trung gian \"lộ diện\" bằng cách hết hạn TTL tăng dần."
  },
  {
    "id": "C4-37",
    "num": 187,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 84–86, 89–91",
    "topic": "Định tuyến tĩnh vs động",
    "question": "Sự khác biệt chính về khả năng thích ứng khi có sự cố đường truyền giữa định tuyến tĩnh (static routing) và định tuyến động (dynamic routing) là gì?",
    "options": [
      {
        "key": "A",
        "text": "Định tuyến tĩnh tự động chuyển sang đường dự phòng ngay lập tức khi đứt cáp mà không cần quản trị viên."
      },
      {
        "key": "B",
        "text": "Định tuyến động bắt buộc quản trị viên phải sửa thủ công bảng định tuyến trên mọi router khi mất liên kết."
      },
      {
        "key": "C",
        "text": "Định tuyến từng chặng (hop-by-hop) bắt buộc gói tin nguồn phải ghi sẵn danh sách toàn bộ router sẽ đi qua."
      },
      {
        "key": "D",
        "text": "Ở định tuyến tĩnh, dù có đường dự phòng thì khi sự cố xảy ra vẫn mất kết nối cho tới khi quản trị viên sửa tay; định tuyến động tự động cập nhật đường thay thế qua giao thức định tuyến."
      }
    ],
    "correctKey": "D",
    "correctText": "Ở định tuyến tĩnh, dù có đường dự phòng thì khi sự cố xảy ra vẫn mất kết nối cho tới khi quản trị viên sửa tay; định tuyến động tự động cập nhật đường thay thế qua giao thức định tuyến.",
    "explanation": "Theo Slide 84 và 89–91, mạng IP định tuyến từng chặng (mỗi nút chỉ chọn next hop thay vì liệt kê toàn bộ đường đi). Định tuyến tĩnh sửa bảng thủ công nên không tự đổi đường khi có sự cố dù có liên kết dự phòng; định tuyến động dùng giao thức định tuyến tự động cập nhật bảng khi topo mạng thay đổi.",
    "trapNote": ""
  },
  {
    "id": "C4-38",
    "num": 188,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 92–96",
    "topic": "SPT & Phân loại giải thuật",
    "question": "Phát biểu nào sau đây ĐÚNG khi phân loại các giải thuật định tuyến theo phạm vi thông tin (Global vs Decentralized)?",
    "options": [
      {
        "key": "A",
        "text": "Giải thuật Global (Link-State) yêu cầu mọi router nắm toàn bộ topo và chi phí liên kết toàn mạng; Decentralized (Distance Vector) tính toán lặp đi lặp lại bằng cách chỉ trao đổi với các hàng xóm trực tiếp."
      },
      {
        "key": "B",
        "text": "Giải thuật Distance Vector luôn thu thập toàn bộ sơ đồ mạng của mọi router trước khi chạy."
      },
      {
        "key": "C",
        "text": "Tất cả các nút trong cùng một đồ thị mạng đều dùng chung một cây đường đi ngắn nhất (SPT) duy nhất với cùng một gốc."
      },
      {
        "key": "D",
        "text": "Giải thuật Link-State không bao giờ sử dụng khái niệm chi phí cạnh c(x,y) trên đồ thị mạng."
      }
    ],
    "correctKey": "A",
    "correctText": "Giải thuật Global (Link-State) yêu cầu mọi router nắm toàn bộ topo và chi phí liên kết toàn mạng; Decentralized (Distance Vector) tính toán lặp đi lặp lại bằng cách chỉ trao đổi với các hàng xóm trực tiếp.",
    "explanation": "Theo Slide 93–96, mỗi nút có một cây đường đi ngắn nhất SPT (Shortest Path Tree) riêng của mình. Theo phạm vi thông tin: nhóm Global (link-state) yêu cầu mọi router có thông tin đầy đủ về topology và link cost toàn mạng; nhóm Decentralized (distance vector) ban đầu chỉ biết cost tới hàng xóm rồi lặp lại việc trao đổi DV với hàng xóm để hội tụ.",
    "trapNote": ""
  },
  {
    "id": "C4-39",
    "num": 189,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 97–99",
    "topic": "Hệ tự trị AS, IGP và EGP",
    "question": "Cặp phân loại nào sau đây sắp xếp ĐÚNG các giao thức định tuyến vào nhóm nội vùng (IGP) và liên vùng (EGP)?",
    "options": [
      {
        "key": "A",
        "text": "IGP: BGP, OSPF; EGP: RIP, EIGRP."
      },
      {
        "key": "B",
        "text": "IGP (trong cùng 1 AS): RIP, OSPF, IS-IS, IGRP/EIGRP; EGP (giữa các AS): BGP (v4)."
      },
      {
        "key": "C",
        "text": "IGP: ICMP, DHCP; EGP: ARP, NAT."
      },
      {
        "key": "D",
        "text": "IGP: RIPv1 và BGP; EGP: OSPF và IS-IS."
      }
    ],
    "correctKey": "B",
    "correctText": "IGP (trong cùng 1 AS): RIP, OSPF, IS-IS, IGRP/EIGRP; EGP (giữa các AS): BGP (v4).",
    "explanation": "Theo Slide 97–99, mỗi hệ tự trị (Autonomous System – AS) được định danh bởi số hiệu ASN (16 bit hoặc 32 bit) gồm tập hợp nút mạng có chung chính sách định tuyến. Giao thức nội vùng IGP chạy bên trong một AS gồm RIP, OSPF, IS-IS, IGRP/EIGRP; giao thức liên vùng EGP chạy giữa các AS là BGP (v4).",
    "trapNote": ""
  },
  {
    "id": "C4-40",
    "num": 190,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 101–102",
    "topic": "Phương trình Bellman-Ford",
    "question": "Router u có 3 hàng xóm trực tiếp v, x, w với chi phí liên kết c(u,v) = 3, c(u,x) = 1, c(u,w) = 4. Vector khoảng cách hiện tại tới đích z của các hàng xóm lần lượt là dv(z) = 4, dx(z) = 5, dw(z) = 1. Theo phương trình Bellman-Ford, chi phí du(z) và nút kế tiếp (next hop) tối ưu là:",
    "options": [
      {
        "key": "A",
        "text": "du(z) = 7 qua nút kế tiếp v."
      },
      {
        "key": "B",
        "text": "du(z) = 6 qua nút kế tiếp x."
      },
      {
        "key": "C",
        "text": "du(z) = 5 qua nút kế tiếp w."
      },
      {
        "key": "D",
        "text": "du(z) = 4 qua nút kế tiếp x."
      }
    ],
    "correctKey": "C",
    "correctText": "du(z) = 5 qua nút kế tiếp w.",
    "explanation": "Áp dụng phương trình Bellman-Ford (Slide 101–102):\ndu(z) = min { c(u,v) + dv(z), c(u,x) + dx(z), c(u,w) + dw(z) }\n     = min { 3 + 4, 1 + 5, 4 + 1 }\n     = min { 7, 6, 5 } = 5.\nGiá trị nhỏ nhất đạt được qua hàng xóm w, nên u cập nhật du(z) = 5 và chọn w làm next hop tới z.",
    "trapNote": ""
  },
  {
    "id": "C4-41",
    "num": 191,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 103, 110",
    "topic": "Count-to-infinity trong DV",
    "question": "Hiện tượng \"đếm tới vô cùng\" (count-to-infinity) trong giải thuật Distance Vector xảy ra trong tình huống nào?",
    "options": [
      {
        "key": "A",
        "text": "Khi một liên kết mới được thêm vào với chi phí bằng 1 (tin tốt lan truyền chậm)."
      },
      {
        "key": "B",
        "text": "Khi chi phí liên kết giảm mạnh xuống gần bằng 0."
      },
      {
        "key": "C",
        "text": "Khi mọi router trong mạng đều nâng cấp lên chạy giao thức OSPF."
      },
      {
        "key": "D",
        "text": "Khi chi phí một liên kết tăng lên (hoặc đứt liên kết), các router hàng xóm không biết đường đi của router kia thực chất đi qua chính mình nên cứ cộng dồn tăng dần tới vô cùng."
      }
    ],
    "correctKey": "D",
    "correctText": "Khi chi phí một liên kết tăng lên (hoặc đứt liên kết), các router hàng xóm không biết đường đi của router kia thực chất đi qua chính mình nên cứ cộng dồn tăng dần tới vô cùng.",
    "explanation": "Theo Slide 110, count-to-infinity xảy ra khi chi phí một liên kết TĂNG lên so với ban đầu (\"tin xấu lan truyền chậm\"). Do DV chỉ trao đổi khoảng cách chứ không kèm toàn bộ đường đi, router không biết tuyến đường mà hàng xóm quảng bá lại đi qua chính nó, dẫn tới sau mỗi lần trao đổi ước lượng khoảng cách tăng dần lặp vô hạn.",
    "trapNote": "Nhớ quy luật DV: \"tin tốt đi nhanh, tin xấu đi chậm\" — Count-to-infinity xảy ra khi chi phí liên kết TĂNG lên (hoặc đứt link), KHÔNG phải khi giảm cost!"
  },
  {
    "id": "C4-42",
    "num": 192,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 111–113",
    "topic": "Giao thức RIP",
    "question": "Phát biểu nào sau đây ĐÚNG về thông số hoạt động và cơ chế chống lặp vô hạn của giao thức RIP (Routing Information Protocol)?",
    "options": [
      {
        "key": "A",
        "text": "Là giao thức Distance Vector, chọn đường theo số hop, trao đổi định kỳ 30 giây (tối đa 25 mục/thông điệp), RIPv1 giới hạn tối đa 15 hop (16 là vô cùng) và dùng Split horizon / Poison reverse."
      },
      {
        "key": "B",
        "text": "Là giao thức Link-State dùng giải thuật Dijkstra, metric mặc định là 100Mbps/bandwidth."
      },
      {
        "key": "C",
        "text": "Không bao giờ gửi cập nhật khi có sự kiện thay đổi, chỉ trao đổi bảng định tuyến mỗi 30 phút."
      },
      {
        "key": "D",
        "text": "Không giới hạn số hop tối đa và luôn chạy trên nền TCP cổng 179."
      }
    ],
    "correctKey": "A",
    "correctText": "Là giao thức Distance Vector, chọn đường theo số hop, trao đổi định kỳ 30 giây (tối đa 25 mục/thông điệp), RIPv1 giới hạn tối đa 15 hop (16 là vô cùng) và dùng Split horizon / Poison reverse.",
    "explanation": "Theo Slide 111–113, RIP là giao thức Distance Vector chọn đường theo số hop (nút mạng đi qua), trao đổi định kỳ mỗi 30 giây (mỗi thông điệp tối đa 25 mục) hoặc khi có thay đổi. Để chống count-to-infinity, RIP giới hạn số hop tối đa (RIPv1: 15, giá trị 16 coi như không đến được; lưu ý Slide 113 có ghi chú v2: 30, còn theo chuẩn RFC 2453 RIPv2 cũng giữ 15 hop), áp dụng Split horizon (không gửi thông tin quay lại nguồn) và Poison reverse (báo chi phí vô cùng 16 khi link lỗi).",
    "trapNote": ""
  },
  {
    "id": "C4-43",
    "num": 193,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 114–117, 124",
    "topic": "So sánh Link-State và Distance Vector",
    "question": "Xét một đồ thị mạng có n nút và E cạnh. Theo bảng so sánh trong Slide 124, nhận định nào ĐÚNG về Link-State (LS) so với Distance Vector (DV)?",
    "options": [
      {
        "key": "A",
        "text": "LS chỉ gửi thông điệp tới hàng xóm trực tiếp nên độ phức tạp thông điệp chỉ là O(1)."
      },
      {
        "key": "B",
        "text": "LS cần O(nE) thông điệp và thuật toán cơ bản có độ phức tạp O(n²); khi một router báo sai chi phí, LS chắc chắn (bền vững) hơn DV vì mỗi nút tự tính bảng riêng thay vì lan truyền trực tiếp ước lượng sai."
      },
      {
        "key": "C",
        "text": "DV luôn bền vững hơn LS vì nếu một router gửi DV sai thì lỗi hoàn toàn không thể lan truyền sang nút khác."
      },
      {
        "key": "D",
        "text": "Tốc độ hội tụ của LS phụ thuộc hoàn toàn vào giới hạn số hop 15."
      }
    ],
    "correctKey": "B",
    "correctText": "LS cần O(nE) thông điệp và thuật toán cơ bản có độ phức tạp O(n²); khi một router báo sai chi phí, LS chắc chắn (bền vững) hơn DV vì mỗi nút tự tính bảng riêng thay vì lan truyền trực tiếp ước lượng sai.",
    "explanation": "Theo Slide 124, với mạng n nút và E cạnh: LS phát tán trạng thái liên kết nên tốn O(nE) thông điệp và thuật toán Dijkstra cơ bản tốn O(n²). Về độ chắc chắn khi một router hỏng/báo sai: ở LS nút chỉ báo sai link cost gắn với nó và mỗi router vẫn tự tính bảng riêng; ở DV một ước lượng sai sẽ bị các router khác lấy làm đầu vào tính toán nên lỗi lan truyền khắp mạng.",
    "trapNote": ""
  },
  {
    "id": "C4-44",
    "num": 194,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 116–118",
    "topic": "Thuật toán Dijkstra",
    "question": "Cho đồ thị vô hướng 5 nút với trọng số cạnh: A–B(2), A–C(5), B–C(1), B–D(4), C–D(2), C–E(7), D–E(1). Khi chạy thuật toán Dijkstra từ nguồn A, chi phí ngắn nhất tới E và thứ tự đưa các nút vào tập T là:",
    "options": [
      {
        "key": "A",
        "text": "Chi phí 12; thứ tự: A, B, D, C, E."
      },
      {
        "key": "B",
        "text": "Chi phí 7; thứ tự: A, B, C, E, D."
      },
      {
        "key": "C",
        "text": "Chi phí 6; thứ tự: A, B, C, D, E (đường đi A → B → C → D → E)."
      },
      {
        "key": "D",
        "text": "Chi phí 8; thứ tự: A, C, B, D, E."
      }
    ],
    "correctKey": "C",
    "correctText": "Chi phí 6; thứ tự: A, B, C, D, E (đường đi A → B → C → D → E).",
    "explanation": "Thực hiện từng bước theo Slide 116–117:\n• Khởi tạo: d[A]=0; các nút khác ∞.\n• Bước 1: Chọn u=A (0), T={A}. Cập nhật: d[B]=2 (p=A), d[C]=5 (p=A).\n• Bước 2: Chọn u=B (2), T={A,B}. Cập nhật: d[C]=min(5, 2+1)=3 (p=B), d[D]=2+4=6 (p=B).\n• Bước 3: Chọn u=C (3), T={A,B,C}. Cập nhật: d[D]=min(6, 3+2)=5 (p=C), d[E]=3+7=10 (p=C).\n• Bước 4: Chọn u=D (5), T={A,B,C,D}. Cập nhật: d[E]=min(10, 5+1)=6 (p=D).\n• Bước 5: Chọn u=E (6), T={A,B,C,D,E}.\nVậy chi phí ngắn nhất A→E bằng 6 qua đường A→B→C→D→E.",
    "trapNote": ""
  },
  {
    "id": "C4-45",
    "num": 195,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 119–121",
    "topic": "Giao thức OSPF",
    "question": "Hoạt động cơ bản của giao thức OSPF (Open Shortest Path First) dựa trên cơ chế nào?",
    "options": [
      {
        "key": "A",
        "text": "Gửi toàn bộ bảng định tuyến định kỳ 30 giây cho hàng xóm và tính bằng Bellman-Ford."
      },
      {
        "key": "B",
        "text": "Quảng bá danh sách AS-path qua phiên TCP cổng 179 giữa các hệ tự trị."
      },
      {
        "key": "C",
        "text": "Chỉ sử dụng địa chỉ multicast 255.255.255.255 để xin địa chỉ IP động."
      },
      {
        "key": "D",
        "text": "Phát tán (flooding) thông tin trạng thái liên kết LSA khi có thay đổi để mọi router dựng topology chung, sau đó chạy thuật toán Dijkstra tìm đường ngắn nhất (và có thể cân bằng tải khi cost bằng nhau)."
      }
    ],
    "correctKey": "D",
    "correctText": "Phát tán (flooding) thông tin trạng thái liên kết LSA khi có thay đổi để mọi router dựng topology chung, sau đó chạy thuật toán Dijkstra tìm đường ngắn nhất (và có thể cân bằng tải khi cost bằng nhau).",
    "explanation": "Theo Slide 119–122 (slide bài giảng dẫn chiếu RFC 2740 — thực tế RFC 2740 là OSPFv3 cho IPv6, OSPFv2 cho IPv4 là RFC 2328), OSPF sử dụng gói LSA mô tả nút nối tới ai với cost bao nhiêu, phát tán bằng flooding để các nút thu thập xây dựng topology mạng rồi tự chạy Dijkstra tính SPT. Nếu có nhiều đường chi phí bằng nhau, OSPF có thể cân bằng tải.",
    "trapNote": ""
  },
  {
    "id": "C4-46",
    "num": 196,
    "chapter": "C4",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 122–123",
    "topic": "Tính cost OSPF",
    "question": "Dùng công thức cost mặc định của OSPF (100 Mbps / bandwidth), một router có 3 tuyến tới cùng một đích:\n• Tuyến 1: qua các liên kết 10 Mbps + 10 Mbps + 100 Mbps\n• Tuyến 2: qua các liên kết 100 Mbps + 100 Mbps + 2 Mbps\n• Tuyến 3: qua các liên kết 100 Mbps + 25 Mbps + 25 Mbps\nOSPF sẽ chọn tuyến nào và với tổng cost bằng bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "Tuyến 3 với tổng cost = 9."
      },
      {
        "key": "B",
        "text": "Tuyến 1 với tổng cost = 21."
      },
      {
        "key": "C",
        "text": "Tuyến 2 với tổng cost = 52."
      },
      {
        "key": "D",
        "text": "Cả 3 tuyến có cùng cost vì đều đi qua đúng 3 chặng (hop)."
      }
    ],
    "correctKey": "A",
    "correctText": "Tuyến 3 với tổng cost = 9.",
    "explanation": "Áp dụng công thức cost = 100 Mbps / BW (Slide 122):\n• Tuyến 1: 100/10 + 100/10 + 100/100 = 10 + 10 + 1 = 21.\n• Tuyến 2: 100/100 + 100/100 + 100/2 = 1 + 1 + 50 = 52.\n• Tuyến 3: 100/100 + 100/25 + 100/25 = 1 + 4 + 4 = 9.\nOSPF chọn đường có tổng cost nhỏ nhất → Tuyến 3 (cost = 9).",
    "trapNote": ""
  },
  {
    "id": "C4-47",
    "num": 197,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 126–128",
    "topic": "Yêu cầu định tuyến liên vùng & BGP",
    "question": "Vì sao không thể dùng nguyên xi giao thức Link-State hay Distance Vector để định tuyến giữa các Hệ tự trị (AS) trên Internet mà phải dùng BGP?",
    "options": [
      {
        "key": "A",
        "text": "Vì Link-State không chạy được trên cáp quang và Distance Vector không hỗ trợ địa chỉ IPv4."
      },
      {
        "key": "B",
        "text": "Vì BGP chỉ cho phép các ISP chia sẻ toàn bộ topology nội bộ chi tiết cho đối thủ cạnh tranh."
      },
      {
        "key": "C",
        "text": "Vì mỗi AS cần thực thi chính sách riêng tư/tự trị (không thể chỉ tối ưu \"đường ngắn nhất\"), thiếu đơn vị chi phí chung; LS có CSDL quá lớn còn DV khó hội tụ trên mạng rộng."
      },
      {
        "key": "D",
        "text": "Vì định tuyến liên vùng bắt buộc không được phép trao đổi thông tin đường đi NLRI."
      }
    ],
    "correctKey": "C",
    "correctText": "Vì mỗi AS cần thực thi chính sách riêng tư/tự trị (không thể chỉ tối ưu \"đường ngắn nhất\"), thiếu đơn vị chi phí chung; LS có CSDL quá lớn còn DV khó hội tụ trên mạng rộng.",
    "explanation": "Theo Slide 126–128, giữa các AS có yêu cầu mới: chính sách riêng (vd không trung chuyển lưu lượng cho đối thủ), tính tự trị và tính riêng tư (ẩn topology nội bộ). LS gặp khó khăn vì chi phí không đồng nhất và CSDL quá lớn; DV khó hội tụ trên mạng quy mô Internet. Do đó BGP dùng path-vector trao đổi thông tin khả năng tiếp cận NLRI và chọn đường dựa trên chính sách.",
    "trapNote": ""
  },
  {
    "id": "C4-48",
    "num": 198,
    "chapter": "C4",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 130–136",
    "topic": "4 điểm khác biệt BGP vs DV",
    "question": "BGP kế thừa ý tưởng cơ bản của Distance Vector nhưng có 4 điểm khác biệt then chốt. Phát biểu nào sau đây mô tả SAI về sự khác biệt này?",
    "options": [
      {
        "key": "A",
        "text": "BGP ưu tiên chọn đường theo chính sách trước rồi mới xét đường đi ít AS nhất."
      },
      {
        "key": "B",
        "text": "BGP quảng bá toàn bộ các chặng (path vector) để dễ phát hiện vòng lặp (loop) thay vì chỉ gửi chi phí."
      },
      {
        "key": "C",
        "text": "BGP bắt buộc mọi AS phải quảng bá mọi đường đi nó biết và phải trung chuyển toàn bộ lưu lượng của mọi AS lân cận."
      },
      {
        "key": "D",
        "text": "BGP hỗ trợ kết hợp đường đi tới các mạng con không đầy đủ và cho phép áp dụng chính sách quảng bá có chọn lựa (kể cả kiểu \"hot potato\")."
      }
    ],
    "correctKey": "C",
    "correctText": "BGP bắt buộc mọi AS phải quảng bá mọi đường đi nó biết và phải trung chuyển toàn bộ lưu lượng của mọi AS lân cận.",
    "explanation": "Theo Slide 130–136, 4 điểm khác biệt của BGP so với DV gồm: (1) ưu tiên chính sách trước ngắn nhất (vd chọn \"2,3,1\" thay vì \"2,1\"); (2) định tuyến theo path-vector (quảng bá toàn bộ dãy chặng để tránh loop); (3) có khả năng kết hợp đường đi tới các mạng con không đầy đủ; (4) quảng bá có chọn lựa (AS có quyền không quảng bá tuyến đường nào đó nếu không muốn vận chuyển lưu lượng hộ AS khác). Do đó đáp án C sai.",
    "trapNote": "Bẫy rất dễ dính: BGP KHÔNG bắt buộc chọn đường ít AS nhất và KHÔNG bắt buộc vận chuyển mọi lưu lượng đi qua AS — chính sách & quảng bá có chọn lựa luôn đứng trước!"
  },
  {
    "id": "C4-49",
    "num": 199,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 137–138",
    "topic": "eBGP, iBGP và IGP",
    "question": "Theo mô hình hoạt động tại Slide 137–138, router biên 1c của AS1 học được đường đi tới đích bên ngoài từ router biên 3a của AS3 rồi phổ biến vào bên trong AS1 cho 1b và 1d bằng những giao thức nào?",
    "options": [
      {
        "key": "A",
        "text": "3a → 1c dùng iBGP; 1c → 1b dùng eBGP; nội bộ AS1 không cần IGP."
      },
      {
        "key": "B",
        "text": "3a → 1c dùng OSPF; 1c → 1b dùng RIP."
      },
      {
        "key": "C",
        "text": "3a → 1c dùng ICMP; 1c → 1b dùng DHCP."
      },
      {
        "key": "D",
        "text": "3a → 1c dùng eBGP; 1c → (1b, 1d) dùng iBGP; các router nội vùng dùng IGP để tìm đường tới router biên bên trong AS1."
      }
    ],
    "correctKey": "D",
    "correctText": "3a → 1c dùng eBGP; 1c → (1b, 1d) dùng iBGP; các router nội vùng dùng IGP để tìm đường tới router biên bên trong AS1.",
    "explanation": "Theo Slide 137–138: eBGP (External BGP) trao đổi thông điệp giữa các router biên thuộc hai AS khác nhau (3a → 1c); iBGP (Internal BGP) trao đổi giữa router biên và các router cùng AS để quảng bá đường ra ngoài AS (1c → 1b, 1d); còn IGP (RIP, OSPF...) tìm đường đi nội bộ bên trong AS và đưa lưu lượng tới router biên khi đích ở ngoài AS.",
    "trapNote": ""
  },
  {
    "id": "C4-50",
    "num": 200,
    "chapter": "C4",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 139–140",
    "topic": "Thông điệp BGP & Cổng TCP",
    "question": "Giao thức BGP sử dụng kết nối tầng giao vận nào để trao đổi và vai trò của 4 loại thông điệp OPEN, UPDATE, KEEPALIVE, NOTIFICATION lần lượt là gì?",
    "options": [
      {
        "key": "A",
        "text": "TCP cổng 179 (nửa duy trì – semipersistent); OPEN thiết lập phiên, UPDATE báo đường mới/rút đường hỏng, KEEPALIVE duy trì kết nối TCP, NOTIFICATION báo sự kiện bất thường."
      },
      {
        "key": "B",
        "text": "UDP cổng 520; OPEN đóng phiên, UPDATE tính cost OSPF, KEEPALIVE xin địa chỉ IP, NOTIFICATION thay thế ICMP."
      },
      {
        "key": "C",
        "text": "Chạy trực tiếp trên IP (không dùng TCP/UDP); chỉ dùng duy nhất một thông điệp UPDATE định kỳ 30 giây."
      },
      {
        "key": "D",
        "text": "TCP cổng 80; OPEN truyền dữ liệu người dùng, KEEPALIVE phân mảnh datagram, NOTIFICATION gán số hiệu ASN."
      }
    ],
    "correctKey": "A",
    "correctText": "TCP cổng 179 (nửa duy trì – semipersistent); OPEN thiết lập phiên, UPDATE báo đường mới/rút đường hỏng, KEEPALIVE duy trì kết nối TCP, NOTIFICATION báo sự kiện bất thường.",
    "explanation": "Theo Slide 139, BGP thiết lập kết nối nửa duy trì (semipersistent) dựa trên TCP cổng 179. Bốn loại thông điệp BGP gồm: OPEN (thiết lập phiên trao đổi), UPDATE (thông báo đường đi mới hoặc đường không còn khả dụng), KEEPALIVE (duy trì kết nối TCP khi không có cập nhật) và NOTIFICATION (thông báo các sự kiện/lỗi bất thường).",
    "trapNote": "Đừng nhầm tầng giao vận của 3 giao thức định tuyến: RIP dùng UDP (520), OSPF chạy trực tiếp trên IP, còn BGP dùng TCP cổng 179!"
  },
  {
    "id": "C5-01",
    "num": 201,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 3",
    "topic": "Tầng con LLC và MAC",
    "question": "Trong mô hình TCP/IP, hai tầng con của tầng Liên kết dữ liệu (Data-link) là LLC và MAC. Chức năng nào sau đây thuộc tầng con LLC (Logical Link Control)?",
    "options": [
      {
        "key": "A",
        "text": "Kiểm soát luồng và dồn kênh, phân kênh các giao thức"
      },
      {
        "key": "B",
        "text": "Mã hóa tín hiệu điện từ để truyền lên cáp đồng trục"
      },
      {
        "key": "C",
        "text": "Đóng gói frame và phát hiện, sửa lỗi bit trên khung tin"
      },
      {
        "key": "D",
        "text": "Định địa chỉ vật lý và điều khiển truy nhập đường truyền"
      }
    ],
    "correctKey": "A",
    "correctText": "Kiểm soát luồng và dồn kênh, phân kênh các giao thức",
    "explanation": "Theo Slide 3, tầng con LLC (Logic Link Control) đảm nhận: kiểm soát luồng; dồn kênh, phân kênh các giao thức. Trong khi đó tầng con MAC đảm nhận: đóng gói dữ liệu, định địa chỉ vật lý, phát hiện và sửa lỗi, điều khiển truy nhập đường truyền.",
    "trapNote": "Hay nhầm lẫn LLC làm đóng gói/sửa lỗi: theo slide, các việc đó thuộc tầng con MAC, còn LLC chỉ làm kiểm soát luồng và dồn/phân kênh giao thức."
  },
  {
    "id": "C5-02",
    "num": 202,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 3",
    "topic": "Tầng con MAC",
    "question": "Chức năng nào KHÔNG thuộc tầng con MAC (Media Access Control)?",
    "options": [
      {
        "key": "A",
        "text": "Định địa chỉ vật lý (MAC)"
      },
      {
        "key": "B",
        "text": "Đóng gói dữ liệu thành frame"
      },
      {
        "key": "C",
        "text": "Định tuyến gói tin qua nhiều mạng khác nhau"
      },
      {
        "key": "D",
        "text": "Phát hiện và sửa lỗi bit"
      }
    ],
    "correctKey": "C",
    "correctText": "Định tuyến gói tin qua nhiều mạng khác nhau",
    "explanation": "Định tuyến gói tin qua nhiều mạng khác nhau là chức năng của tầng Mạng (Network), không phải tầng con MAC. Slide 3 liệt kê 4 chức năng của MAC: đóng gói dữ liệu, định địa chỉ vật lý, phát hiện và sửa lỗi, điều khiển truy nhập đường truyền.",
    "trapNote": ""
  },
  {
    "id": "C5-03",
    "num": 203,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 4–5",
    "topic": "Phạm vi truyền hop-by-hop",
    "question": "Nhận định nào mô tả đúng phạm vi truyền thông của tầng Liên kết dữ liệu?",
    "options": [
      {
        "key": "A",
        "text": "Truyền datagram từ nút này tới nút bên cạnh qua một liên kết (hop-by-hop)"
      },
      {
        "key": "B",
        "text": "Đảm bảo giao vận dữ liệu tin cậy xuyên suốt từ máy nguồn tới máy đích cuối cùng"
      },
      {
        "key": "C",
        "text": "Truyền thông điệp trực tiếp giữa hai tiến trình ứng dụng (process-to-process)"
      },
      {
        "key": "D",
        "text": "Chỉ hoạt động trên mạng không dây WiFi và mạng cục bộ Ethernet"
      }
    ],
    "correctKey": "A",
    "correctText": "Truyền datagram từ nút này tới nút bên cạnh qua một liên kết (hop-by-hop)",
    "explanation": "Slide 4–5 nêu rõ tầng liên kết dữ liệu thực hiện truyền thông qua từng chặng (hop-by-hop): chịu trách nhiệm truyền datagram (đóng gói trong frame) từ một node (host hoặc router) tới node kế tiếp qua một link vật lý.",
    "trapNote": ""
  },
  {
    "id": "C5-04",
    "num": 204,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 6",
    "topic": "Dịch vụ giao thức liên kết",
    "question": "Trên đường đi từ máy nguồn tới máy đích, một IP datagram có thể đi qua mạng WiFi rồi qua mạng Ethernet. Điều này cho thấy đặc điểm gì của tầng Liên kết dữ liệu?",
    "options": [
      {
        "key": "A",
        "text": "WiFi và Ethernet đều bắt buộc phải cung cấp truyền dữ liệu tin cậy như TCP"
      },
      {
        "key": "B",
        "text": "Datagram bắt buộc phải dùng cùng một giao thức liên kết trên toàn tuyến"
      },
      {
        "key": "C",
        "text": "Mỗi chặng liên kết có thể dùng giao thức và cung cấp dịch vụ khác nhau"
      },
      {
        "key": "D",
        "text": "Tầng liên kết dữ liệu không cần quan tâm đến việc đóng gói datagram"
      }
    ],
    "correctKey": "C",
    "correctText": "Mỗi chặng liên kết có thể dùng giao thức và cung cấp dịch vụ khác nhau",
    "explanation": "Theo Slide 6, datagram được truyền bởi các giao thức liên kết khác nhau qua các link khác nhau (ví dụ: WiFi ở link đầu, Ethernet ở link kế tiếp), và mỗi giao thức có thể cung cấp dịch vụ khác nhau (có thể tin cậy hoặc không tin cậy).",
    "trapNote": ""
  },
  {
    "id": "C5-05",
    "num": 205,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 7",
    "topic": "Đóng gói dữ liệu và chế độ truyền",
    "question": "Khi bên gửi ở tầng Liên kết dữ liệu nhận gói tin từ tầng Mạng, thao tác đóng gói và đơn vị dữ liệu tương ứng là gì?",
    "options": [
      {
        "key": "A",
        "text": "Thêm header và trailer tạo thành frame (khung tin)"
      },
      {
        "key": "B",
        "text": "Thêm header tạo thành packet/datagram"
      },
      {
        "key": "C",
        "text": "Thêm header tạo thành segment"
      },
      {
        "key": "D",
        "text": "Chuyển thẳng thành chuỗi bit mà không thêm header hay trailer"
      }
    ],
    "correctKey": "A",
    "correctText": "Thêm header và trailer tạo thành frame (khung tin)",
    "explanation": "Slide 7 cho biết đơn vị dữ liệu của tầng Liên kết dữ liệu là khung tin (frame). Bên gửi thêm cả header và trailer (ví dụ FCS/CRC) cho gói tin nhận từ tầng mạng; bên nhận bỏ header và trailer rồi đẩy gói tin lên tầng mạng.",
    "trapNote": ""
  },
  {
    "id": "C5-06",
    "num": 206,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 8",
    "topic": "Đặc điểm địa chỉ MAC",
    "question": "Phát biểu nào sau đây ĐÚNG về địa chỉ MAC?",
    "options": [
      {
        "key": "A",
        "text": "Dài 32 bit, có tính phân cấp và thay đổi khi host chuyển sang mạng khác"
      },
      {
        "key": "B",
        "text": "Dài 48 bit, do IEEE quản lý, không phân cấp và không cần đổi khi chuyển mạng"
      },
      {
        "key": "C",
        "text": "Mỗi máy tính chỉ có duy nhất một địa chỉ MAC dù lắp nhiều cạc mạng"
      },
      {
        "key": "D",
        "text": "Địa chỉ quảng bá (broadcast) của MAC trong mạng LAN là 255.255.255.255"
      }
    ],
    "correctKey": "B",
    "correctText": "Dài 48 bit, do IEEE quản lý, không phân cấp và không cần đổi khi chuyển mạng",
    "explanation": "Theo Slide 8: địa chỉ MAC dài 48 bit, do IEEE quản lý, được gán cho từng cổng mạng (interface), không thể thay đổi (địa chỉ vật lý), không phân cấp và có tính di động. Địa chỉ quảng bá LAN là FF-FF-FF-FF-FF-FF.",
    "trapNote": "Phân biệt với IP: MAC là địa chỉ phẳng/không phân cấp (48 bit, gắn với cổng mạng, broadcast FF-FF-FF-FF-FF-FF), còn IP mới là phân cấp (32 bit với IPv4, broadcast 255.255.255.255)."
  },
  {
    "id": "C5-07",
    "num": 207,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 13–14",
    "topic": "Triển khai tầng Liên kết dữ liệu",
    "question": "Trên các nút mạng, tầng Liên kết dữ liệu thường được triển khai ở đâu?",
    "options": [
      {
        "key": "A",
        "text": "Trong bộ nhớ RAM cùng với tầng Ứng dụng"
      },
      {
        "key": "B",
        "text": "Chỉ trong nhân hệ điều hành (OS kernel) trên máy chủ và host"
      },
      {
        "key": "C",
        "text": "Chỉ trên router và switch trung tâm, không triển khai trên host"
      },
      {
        "key": "D",
        "text": "Trên cạc mạng (NIC) hoặc chip tích hợp, cùng với tầng Vật lý"
      }
    ],
    "correctKey": "D",
    "correctText": "Trên cạc mạng (NIC) hoặc chip tích hợp, cùng với tầng Vật lý",
    "explanation": "Slide 13–14 nêu rõ tầng Liên kết dữ liệu được triển khai trên mọi nút mạng (host, router, switch...), cụ thể được đặt trên cạc mạng (NIC - Network Interface Card) hoặc chip tích hợp cùng với tầng Vật lý, kết nối với bus hệ thống.",
    "trapNote": ""
  },
  {
    "id": "C5-08",
    "num": 208,
    "chapter": "C5",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 12",
    "topic": "Tính toán CRC (Ví dụ trên slide)",
    "question": "Cho frame dữ liệu F = 1101011011 và đa thức sinh G(x) = x⁴ + x + 1 (chuỗi bit P = 10011). Phần dư R và chuỗi bit truyền đi FR lần lượt là:",
    "options": [
      {
        "key": "A",
        "text": "R = 1010; FR = 11010110111010"
      },
      {
        "key": "B",
        "text": "R = 0110; FR = 11010110110110"
      },
      {
        "key": "C",
        "text": "R = 1110; FR = 11010110111110"
      },
      {
        "key": "D",
        "text": "R = 1100; FR = 11010110111100"
      }
    ],
    "correctKey": "C",
    "correctText": "R = 1110; FR = 11010110111110",
    "explanation": "Bậc đa thức k = 4 → thêm 4 bit 0 vào F được Fk = 11010110110000. Chia modulo-2 (XOR) cho P = 10011:\n• pos 0: 11010 ⊕ 10011 = 01001\n• pos 1: 10011 ⊕ 10011 = 00000\n• pos 6: 10110 ⊕ 10011 = 00101\n• pos 8: 10100 ⊕ 10011 = 00111\nPhần dư 4 bit cuối là R = 1110. Ghép vào F được FR = 11010110111110 (đúng Slide 12).",
    "trapNote": ""
  },
  {
    "id": "C5-09",
    "num": 209,
    "chapter": "C5",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 11",
    "topic": "Tính toán CRC phía gửi",
    "question": "Cho dữ liệu F = 1011001 và đa thức sinh G(x) = x³ + x + 1 (P = 1011). Chuỗi bit FR được bên gửi truyền đi là:",
    "options": [
      {
        "key": "A",
        "text": "1011001011"
      },
      {
        "key": "B",
        "text": "1011001110"
      },
      {
        "key": "C",
        "text": "1011001101"
      },
      {
        "key": "D",
        "text": "1011001001"
      }
    ],
    "correctKey": "A",
    "correctText": "1011001011",
    "explanation": "Đa thức G(x) = x³ + x + 1 có bậc k = 3, nên thêm 3 bit 0 vào F được Fk = 1011001000. Chia XOR cho P = 1011:\n• pos 0: 1011 ⊕ 1011 = 0000 (còn lại 001000)\n• pos 6: 1000 ⊕ 1011 = 0011\nPhần dư 3 bit là R = 011. Do đó chuỗi truyền đi FR = 1011001011.",
    "trapNote": "Nhớ thêm đúng k bit 0 (bậc lớn nhất của G(x)), không phải len(P) bit 0! Với P = 1011 (4 bit), k = 3 nên chỉ thêm 3 bit 0."
  },
  {
    "id": "C5-10",
    "num": 210,
    "chapter": "C5",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 11",
    "topic": "Kiểm tra CRC phía nhận",
    "question": "Bên nhận sử dụng đa thức sinh P = 1011 và nhận được chuỗi bit FR' = 1011101011. Kết quả phép chia modulo-2 (syndrome) và kết luận của bên nhận là gì?",
    "options": [
      {
        "key": "A",
        "text": "Syndrome = 101 → Khung tin bị lỗi nhưng tự động sửa được ngay"
      },
      {
        "key": "B",
        "text": "Syndrome = 111 → Khung tin bị lỗi (chia có dư khác 0)"
      },
      {
        "key": "C",
        "text": "Syndrome = 000 → Khung tin không có lỗi, chấp nhận"
      },
      {
        "key": "D",
        "text": "Syndrome = 011 → Khung tin không có lỗi, bỏ 3 bit cuối"
      }
    ],
    "correctKey": "B",
    "correctText": "Syndrome = 111 → Khung tin bị lỗi (chia có dư khác 0)",
    "explanation": "Thực hiện chia XOR chuỗi FR' = 1011101011 cho P = 1011 (không thêm bit 0 ở phía nhận):\n• pos 0: 1011 ⊕ 1011 = 0000 (còn lại 101011)\n• pos 4: 1010 ⊕ 1011 = 0001 (còn lại 0111)\nPhần dư (syndrome) 3 bit cuối là 111 ≠ 000 → phía nhận phát hiện khung tin bị lỗi (thực tế bit thứ 5 từ trái bị đảo so với FR = 1011001011).",
    "trapNote": ""
  },
  {
    "id": "C5-11",
    "num": 211,
    "chapter": "C5",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 10",
    "topic": "Tính toán Checksum (có nhớ vòng)",
    "question": "Theo nguyên lý mã Checksum (Slide 10) với kích thước mỗi phần n = 4 bit, cho hai phần dữ liệu 1011 và 1101. Giá trị Checksum được gửi kèm là:",
    "options": [
      {
        "key": "A",
        "text": "0110"
      },
      {
        "key": "B",
        "text": "0111"
      },
      {
        "key": "C",
        "text": "1001"
      },
      {
        "key": "D",
        "text": "1000"
      }
    ],
    "correctKey": "A",
    "correctText": "0110",
    "explanation": "Bước 1: Cộng nhị phân 1011 + 1101 = 11000 (5 bit, tràn 1 bit cao).\nBước 2: Cộng bit tràn (wrap-around) vào 4 bit thấp: 1000 + 1 = 1001.\nBước 3: Đảo toàn bộ bit của 1001 để được Checksum = 0110.\n(Kiểm tra phía nhận: 1011 + 1101 + 0110 → 1111, không có bit 0 nào nên dữ liệu đúng.)",
    "trapNote": "Nhiều bạn quên bước cộng bit tràn hoặc quên bước đảo bit cuối cùng nên chọn nhầm 1001 (đó chỉ là tổng sau wrap-around, chưa phải checksum)."
  },
  {
    "id": "C5-12",
    "num": 212,
    "chapter": "C5",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 9",
    "topic": "Mã Parity chẵn và lẻ",
    "question": "Một chuỗi dữ liệu 7 bit là 1011010. Nếu sử dụng mã phát hiện lỗi 1 bit parity, giá trị bit parity thêm vào theo quy tắc parity chẵn (even) và parity lẻ (odd) lần lượt là:",
    "options": [
      {
        "key": "A",
        "text": "Parity chẵn = 1; Parity lẻ = 1"
      },
      {
        "key": "B",
        "text": "Parity chẵn = 0; Parity lẻ = 1"
      },
      {
        "key": "C",
        "text": "Parity chẵn = 0; Parity lẻ = 0"
      },
      {
        "key": "D",
        "text": "Parity chẵn = 1; Parity lẻ = 0"
      }
    ],
    "correctKey": "B",
    "correctText": "Parity chẵn = 0; Parity lẻ = 1",
    "explanation": "Đếm số bit 1 trong chuỗi 1011010: có 4 bit 1 (là số chẵn).\n• Parity chẵn: tổng số bit 1 sau khi thêm bit parity phải là chẵn → thêm bit 0.\n• Parity lẻ: tổng số bit 1 sau khi thêm bit parity phải là lẻ → thêm bit 1.",
    "trapNote": ""
  },
  {
    "id": "C5-13",
    "num": 213,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 9–10",
    "topic": "Kiểm soát lỗi bằng Checksum",
    "question": "Ở phía nhận khi kiểm tra mã Checksum (Slide 10), dấu hiệu nào cho biết dữ liệu đã bị lỗi?",
    "options": [
      {
        "key": "A",
        "text": "Kết quả tổng cuối cùng chia hết cho 2"
      },
      {
        "key": "B",
        "text": "Kết quả tổng cuối cùng (đã cộng bit tràn) xuất hiện ít nhất một bit 0"
      },
      {
        "key": "C",
        "text": "Tổng các phần dữ liệu và checksum có bit 1 nào đó"
      },
      {
        "key": "D",
        "text": "Tổng số bit 1 của checksum khác số bit 1 của phần dữ liệu đầu tiên"
      }
    ],
    "correctKey": "B",
    "correctText": "Kết quả tổng cuối cùng (đã cộng bit tràn) xuất hiện ít nhất một bit 0",
    "explanation": "Slide 10 ghi rõ: phía nhận chia dữ liệu thành các phần n bit, cộng tất cả các phần dữ liệu với checksum (nếu tràn quá n bit thì cộng bit tràn vào kết quả). Nếu kết quả cuối toàn bit 1 thì không phát hiện lỗi; nếu xuất hiện bit 0 → dữ liệu bị lỗi.",
    "trapNote": ""
  },
  {
    "id": "C5-14",
    "num": 214,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 15–16",
    "topic": "Phân loại liên kết và đa truy nhập",
    "question": "Loại liên kết nào sau đây là liên kết điểm-điểm (point-to-point) nên KHÔNG đòi hỏi giao thức điều khiển đa truy nhập phức tạp như mạng quảng bá?",
    "options": [
      {
        "key": "A",
        "text": "Mạng LAN có cấu trúc Bus (dạng trục)"
      },
      {
        "key": "B",
        "text": "Mạng LAN không dây (WiFi)"
      },
      {
        "key": "C",
        "text": "Mạng LAN hình sao sử dụng Hub"
      },
      {
        "key": "D",
        "text": "Đường truyền ADSL hoặc Leased line"
      }
    ],
    "correctKey": "D",
    "correctText": "Đường truyền ADSL hoặc Leased line",
    "explanation": "Theo Slide 15, ADSL, Telephone modem, Leased line là các liên kết điểm-điểm (point-to-point). Còn LAN dạng bus, LAN hình sao dùng hub và mạng không dây là các liên kết điểm-đa điểm (broadcast/multipoint) dễ xảy ra xung đột nên cần giao thức đa truy nhập.",
    "trapNote": ""
  },
  {
    "id": "C5-15",
    "num": 215,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 16–18",
    "topic": "Giao thức chia kênh FDMA và TDMA",
    "question": "Khác biệt cơ bản giữa FDMA và TDMA trong nhóm phân hoạch tài nguyên kênh truyền là gì?",
    "options": [
      {
        "key": "A",
        "text": "FDMA chỉ dùng cho cáp đồng; TDMA chỉ dùng cho mạng không dây"
      },
      {
        "key": "B",
        "text": "Cả FDMA và TDMA đều gán mã trực giao khác nhau cho từng nút mạng"
      },
      {
        "key": "C",
        "text": "FDMA chia phổ tần thành nhiều băng tần con; TDMA chia thời gian thành các khe (time slot)"
      },
      {
        "key": "D",
        "text": "FDMA chia theo khe thời gian luân phiên; TDMA chia theo dải tần số riêng biệt"
      }
    ],
    "correctKey": "C",
    "correctText": "FDMA chia phổ tần thành nhiều băng tần con; TDMA chia thời gian thành các khe (time slot)",
    "explanation": "Theo Slide 16–18: FDMA (Frequency Division Multiple Access) chia tài nguyên theo tần số; TDMA (Time Division Multiple Access) chia theo khe thời gian; còn CDMA (Code Division Multiple Access) chia theo mã trực giao.",
    "trapNote": ""
  },
  {
    "id": "C5-16",
    "num": 216,
    "chapter": "C5",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 19",
    "topic": "Mã hóa và giải mã CDMA",
    "question": "Trong hệ thống CDMA 4 chip, hai trạm A và B dùng hai mã trực giao cA = (+1, +1, +1, +1) và cB = (+1, −1, +1, −1). Giả sử quy ước bit 1 → +1, bit 0 → −1. Nếu A gửi bit 1 và B gửi bit 0 cùng lúc, tín hiệu tổng hợp S trên kênh và giá trị giải mã của trạm B là:",
    "options": [
      {
        "key": "A",
        "text": "S = (+1, −1, +1, −1); giải mã B thu được 0 (im lặng)"
      },
      {
        "key": "B",
        "text": "S = (0, +2, 0, +2); giải mã B thu được +1 (bit 1)"
      },
      {
        "key": "C",
        "text": "S = (+2, 0, +2, 0); giải mã B thu được +1 (bit 1)"
      },
      {
        "key": "D",
        "text": "S = (0, +2, 0, +2); giải mã B thu được −1 (bit 0)"
      }
    ],
    "correctKey": "D",
    "correctText": "S = (0, +2, 0, +2); giải mã B thu được −1 (bit 0)",
    "explanation": "Bước 1 (mã hóa): A gửi bit 1 (+1) → +1·cA = (+1, +1, +1, +1). B gửi bit 0 (−1) → −1·cB = (−1, +1, −1, +1).\nBước 2 (tín hiệu tổng trên kênh): S = (1−1, 1+1, 1−1, 1+1) = (0, +2, 0, +2).\nBước 3 (giải mã cho B): tích vô hướng (S·cB)/4 = (0·1 + 2·(−1) + 0·1 + 2·(−1))/4 = −4/4 = −1 → bit 0.\n(Tương tự cho A: (S·cA)/4 = (0+2+0+2)/4 = +1 → bit 1.)",
    "trapNote": ""
  },
  {
    "id": "C5-17",
    "num": 217,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 20–21",
    "topic": "Hiệu suất Pure Aloha và Slotted Aloha",
    "question": "Xác suất truyền thành công (hiệu suất cực đại) của giao thức Pure Aloha và Slotted Aloha theo slide lần lượt xấp xỉ là:",
    "options": [
      {
        "key": "A",
        "text": "Pure Aloha ≈ 50%; Slotted Aloha ≈ 100%"
      },
      {
        "key": "B",
        "text": "Pure Aloha ≈ 36,8%; Slotted Aloha ≈ 18,4%"
      },
      {
        "key": "C",
        "text": "Pure Aloha ≈ 10%; Slotted Aloha ≈ 25%"
      },
      {
        "key": "D",
        "text": "Pure Aloha ≈ 18,4%; Slotted Aloha ≈ 36,8%"
      }
    ],
    "correctKey": "D",
    "correctText": "Pure Aloha ≈ 18,4%; Slotted Aloha ≈ 36,8%",
    "explanation": "Theo Slide 20–21: Pure Aloha có xác suất truyền thành công khoảng 18,4% (1/2e), còn Slotted Aloha yêu cầu mọi nút đồng bộ khe frame-time bằng nhau nên nâng hiệu suất gấp đôi lên khoảng 36,8% (1/e).",
    "trapNote": "Đừng đảo ngược hai con số! Slotted Aloha luôn hiệu quả GẤP ĐÔI Pure Aloha (36,8% so với 18,4%) nhờ đồng bộ hóa thời gian giảm vùng dễ đụng độ."
  },
  {
    "id": "C5-18",
    "num": 218,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 21",
    "topic": "Điều kiện hoạt động của Slotted Aloha",
    "question": "So với Pure Aloha, giao thức Slotted Aloha đặt thêm yêu cầu bắt buộc nào?",
    "options": [
      {
        "key": "A",
        "text": "Các nút phải dùng cáp quang riêng biệt nối tới switch"
      },
      {
        "key": "B",
        "text": "Frame-time như nhau với mọi nút và tất cả các nút phải đồng bộ về thời gian"
      },
      {
        "key": "C",
        "text": "Các nút phải lắng nghe sóng mang trước khi truyền và phát tín hiệu JAM khi đụng độ"
      },
      {
        "key": "D",
        "text": "Mỗi nút phải sở hữu một thẻ bài rỗi trước khi gửi dữ liệu"
      }
    ],
    "correctKey": "B",
    "correctText": "Frame-time như nhau với mọi nút và tất cả các nút phải đồng bộ về thời gian",
    "explanation": "Slide 21 nêu rõ hai yêu cầu bổ sung của Slotted Aloha so với Pure Aloha: (1) Frame-time là như nhau với mọi nút; (2) Tất cả các nút phải đồng bộ về thời gian (chỉ bắt đầu truyền ở đầu mỗi khe).",
    "trapNote": ""
  },
  {
    "id": "C5-19",
    "num": 219,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 22–23",
    "topic": "Nguyên nhân đụng độ trong CSMA",
    "question": "Trong giao thức CSMA, dù mỗi nút đều \"nghe trước khi nói\" (cảm nhận sóng mang rỗi rồi mới truyền), đụng độ vẫn có thể xảy ra vì lý do chính nào?",
    "options": [
      {
        "key": "A",
        "text": "Các nút cố tình phát đồng thời để tăng tốc độ đường truyền"
      },
      {
        "key": "B",
        "text": "Trễ lan truyền tín hiệu điện từ trên đường truyền khiến nút B chưa nghe kịp tín hiệu do nút A đã phát"
      },
      {
        "key": "C",
        "text": "Header của frame quá dài khiến bộ đệm router bị tràn"
      },
      {
        "key": "D",
        "text": "Tất cả các nút đều dùng chung một địa chỉ MAC quảng bá"
      }
    ],
    "correctKey": "B",
    "correctText": "Trễ lan truyền tín hiệu điện từ trên đường truyền khiến nút B chưa nghe kịp tín hiệu do nút A đã phát",
    "explanation": "Theo Slide 22–23, tín hiệu điện từ lan truyền từ nút này sang nút kia mất một khoảng thời gian (trễ lan truyền - propagation delay). Vì vậy một nút có thể cảm nhận kênh đang rỗi trong khi thực tế nút khác đã bắt đầu truyền.",
    "trapNote": ""
  },
  {
    "id": "C5-20",
    "num": 220,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 22, 24–25",
    "topic": "Cơ chế CSMA/CD",
    "question": "Trong quy trình CSMA/CD (Slide 25), ngay sau khi phát hiện có đụng độ khi đang truyền frame, nút gửi sẽ thực hiện bước nào trước tiên?",
    "options": [
      {
        "key": "A",
        "text": "Gửi gói tin ARP Request để tìm lại địa chỉ MAC đích"
      },
      {
        "key": "B",
        "text": "Đổi địa chỉ MAC nguồn của mình và gửi lại ngay lập tức không chờ"
      },
      {
        "key": "C",
        "text": "Tiếp tục truyền cho hết phần dữ liệu còn lại rồi mới báo lỗi"
      },
      {
        "key": "D",
        "text": "Dừng truyền dữ liệu và phát tín hiệu JAM, tăng bộ đếm attempts rồi chờ backoff"
      }
    ],
    "correctKey": "D",
    "correctText": "Dừng truyền dữ liệu và phát tín hiệu JAM, tăng bộ đếm attempts rồi chờ backoff",
    "explanation": "Theo lưu đồ CSMA/CD ở Slide 24–25: khi phát hiện đụng độ (bước 5), nút dừng truyền frame để giảm thời gian lãng phí, truyền tín hiệu JAM (bước 9), tăng số lần thử attempts (bước 10). Nếu vượt Max Attempts thì báo lỗi, ngược lại tính thời gian backoff = t và Delay(t) rồi thử lại.",
    "trapNote": ""
  },
  {
    "id": "C5-21",
    "num": 221,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 22",
    "topic": "So sánh CSMA/CD và CSMA/CA",
    "question": "Điểm khác biệt đặc trưng của CSMA/CA (dùng trong WLAN 802.11) so với CSMA/CD (dùng trong Ethernet) là gì?",
    "options": [
      {
        "key": "A",
        "text": "CSMA/CA lắng nghe trong khi nói và phát tín hiệu JAM khi có va chạm"
      },
      {
        "key": "B",
        "text": "CSMA/CA chia dải tần thành các băng tần con cố định như FDMA"
      },
      {
        "key": "C",
        "text": "CSMA/CA tránh xung đột bằng cơ chế thỏa thuận RTS-CTS giữa bên gửi và bên nhận trước khi truyền"
      },
      {
        "key": "D",
        "text": "CSMA/CA đạt hiệu suất 100% bất kể số lượng nút trong mạng"
      }
    ],
    "correctKey": "C",
    "correctText": "CSMA/CA tránh xung đột bằng cơ chế thỏa thuận RTS-CTS giữa bên gửi và bên nhận trước khi truyền",
    "explanation": "Slide 22 nêu rõ: CSMA/CD là \"nghe trong khi nói\" (phát hiện đụng độ), còn CSMA/CA (Collision Avoidance) dùng cơ chế thỏa thuận RTS–CTS trước khi truyền nhằm tránh xung đột.",
    "trapNote": "Nhớ rõ: CD = Collision Detection (Ethernet hữu tuyến, nghe khi nói + JAM); CA = Collision Avoidance (WLAN vô tuyến, RTS-CTS)."
  },
  {
    "id": "C5-22",
    "num": 222,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 26",
    "topic": "So sánh chia kênh, truy nhập ngẫu nhiên và quay vòng",
    "question": "Khi lưu lượng mạng rất nhỏ (chỉ có 1 nút cần truyền dữ liệu liên tục), nhóm giao thức nào hiệu quả hơn và vì sao?",
    "options": [
      {
        "key": "A",
        "text": "Cả chia kênh và truy nhập ngẫu nhiên đều lãng phí như nhau khi tải nhỏ"
      },
      {
        "key": "B",
        "text": "Token Ring luôn hiệu quả nhất vì không cần truyền dữ liệu đi qua các nút khác"
      },
      {
        "key": "C",
        "text": "Chia kênh (FDMA/TDMA), vì mỗi nút luôn được cấp sẵn một phần nhỏ kênh truyền"
      },
      {
        "key": "D",
        "text": "Truy nhập ngẫu nhiên, vì một nút có thể tận dụng toàn bộ băng thông kênh truyền"
      }
    ],
    "correctKey": "D",
    "correctText": "Truy nhập ngẫu nhiên, vì một nút có thể tận dụng toàn bộ băng thông kênh truyền",
    "explanation": "Theo Slide 26: khi tải nhỏ, truy nhập ngẫu nhiên rất hiệu quả vì nút có dữ liệu dùng được toàn bộ băng thông; ngược lại chia kênh sẽ lãng phí kênh con của các nút rỗi. Khi tải lớn, chia kênh hiệu quả và công bằng hơn còn truy nhập ngẫu nhiên tăng xung đột. Phương pháp quay vòng dung hòa hai ưu điểm này.",
    "trapNote": ""
  },
  {
    "id": "C5-23",
    "num": 223,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 27",
    "topic": "Nguyên lý Token Passing",
    "question": "Trong giao thức truyền thẻ bài (Token Passing), khi một nút mạng đang có dữ liệu cần gửi nhận được thẻ bài rỗi, chuỗi hành động đúng là gì?",
    "options": [
      {
        "key": "A",
        "text": "Xóa thẻ bài khỏi vòng để tránh nút khác truyền đè lên"
      },
      {
        "key": "B",
        "text": "Đặt trạng thái thẻ bài sang bận, đóng dữ liệu vào frame (thẻ bài thành tiêu đề frame); sau khi truyền xong đặt lại thẻ bài rỗi"
      },
      {
        "key": "C",
        "text": "Chờ hết một frame-time rồi truyền ngẫu nhiên với xác suất p"
      },
      {
        "key": "D",
        "text": "Sao chép thẻ bài thành 2 bản và gửi broadcast cho tất cả các nút"
      }
    ],
    "correctKey": "B",
    "correctText": "Đặt trạng thái thẻ bài sang bận, đóng dữ liệu vào frame (thẻ bài thành tiêu đề frame); sau khi truyền xong đặt lại thẻ bài rỗi",
    "explanation": "Slide 27 trình bày quy trình: nút nhận được thẻ bài rỗi sẽ chuyển bit trạng thái sang bận, tổ chức dữ liệu truyền đi (thẻ bài trở thành tiêu đề frame). Nút đích sao chép dữ liệu và trả lại frame về nút nguồn; sau khi xong, thẻ bài được đặt lại trạng thái rỗi.",
    "trapNote": ""
  },
  {
    "id": "C5-24",
    "num": 224,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 27",
    "topic": "Token Ring vs Token Bus",
    "question": "Phân biệt vòng luân chuyển thẻ bài trong Token Ring và Token Bus:",
    "options": [
      {
        "key": "A",
        "text": "Token Ring dùng vòng logic; Token Bus dùng vòng vật lý"
      },
      {
        "key": "B",
        "text": "Cả hai đều bắt buộc phải dùng cáp đồng trục hình trục thẳng"
      },
      {
        "key": "C",
        "text": "Token Ring dùng vòng vật lý; Token Bus dùng vòng logic"
      },
      {
        "key": "D",
        "text": "Token Bus không sử dụng thẻ bài mà dùng CSMA/CD"
      }
    ],
    "correctKey": "C",
    "correctText": "Token Ring dùng vòng vật lý; Token Bus dùng vòng logic",
    "explanation": "Theo Slide 27: ở Token Ring, vòng luân chuyển thẻ bài là vòng vật lý; còn ở Token Bus, vòng luân chuyển thẻ bài là vòng logic.",
    "trapNote": ""
  },
  {
    "id": "C5-25",
    "num": 225,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 28",
    "topic": "Khuôn dạng thẻ bài trống",
    "question": "Trong khuôn dạng thẻ bài trống (Slide 28), trường Access Control (AC, 8 bit) chứa những thông tin điều khiển nào?",
    "options": [
      {
        "key": "A",
        "text": "Mức ưu tiên (3 bit), bit trạng thái thẻ bài (1 bit) và bit giám sát (1 bit)"
      },
      {
        "key": "B",
        "text": "Kiểu frame dữ liệu FC (8 bit) và báo nhận FS (8 bit)"
      },
      {
        "key": "C",
        "text": "Địa chỉ MAC nguồn (6 byte) và địa chỉ MAC đích (6 byte)"
      },
      {
        "key": "D",
        "text": "Checksum 16 bit và giá trị TTL 8 bit"
      }
    ],
    "correctKey": "A",
    "correctText": "Mức ưu tiên (3 bit), bit trạng thái thẻ bài (1 bit) và bit giám sát (1 bit)",
    "explanation": "Theo Slide 28: thẻ bài trống gồm SD (8 bit), AC (8 bit — chứa mức ưu tiên 3 bit, trạng thái thẻ bài 1 bit, giám sát 1 bit) và ED (8 bit). Các trường FC (8 bit) và FS (8 bit) thuộc khuôn dạng frame dữ liệu mang theo trong thẻ bài.",
    "trapNote": ""
  },
  {
    "id": "C5-26",
    "num": 226,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 29–30",
    "topic": "Cấu trúc bảng MAC Table của Switch",
    "question": "Mỗi dòng (entry) trong bảng MAC Table của Switch gồm ba thành phần thông tin cơ bản nào?",
    "options": [
      {
        "key": "A",
        "text": "Địa chỉ IP, Subnet Mask, Next-hop IP"
      },
      {
        "key": "B",
        "text": "VLAN ID, địa chỉ IP nguồn, mã CRC"
      },
      {
        "key": "C",
        "text": "Địa chỉ MAC của host, cổng (interface) kết nối, thời gian sống TTL"
      },
      {
        "key": "D",
        "text": "Tên miền DNS, địa chỉ IP, cổng TCP"
      }
    ],
    "correctKey": "C",
    "correctText": "Địa chỉ MAC của host, cổng (interface) kết nối, thời gian sống TTL",
    "explanation": "Slide 29–30 nêu rõ bảng MAC Table của Switch lưu ánh xạ: <Địa chỉ MAC của host, Cổng kết nối (interface), TTL> trong đó TTL là thời gian giữ lại thông tin trong bảng.",
    "trapNote": ""
  },
  {
    "id": "C5-27",
    "num": 227,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 30–31",
    "topic": "Cơ chế tự học của Switch",
    "question": "Switch cập nhật địa chỉ MAC nguồn và cổng nhận frame vào bảng MAC Table trong trường hợp nào?",
    "options": [
      {
        "key": "A",
        "text": "Khi địa chỉ MAC nguồn chưa có trong bảng, hoặc đã có nhưng frame lại đến từ một cổng khác"
      },
      {
        "key": "B",
        "text": "Switch học địa chỉ MAC đích từ gói tin trả về chứ không bao giờ học địa chỉ MAC nguồn"
      },
      {
        "key": "C",
        "text": "Chỉ khi nhận được frame quảng bá FF-FF-FF-FF-FF-FF"
      },
      {
        "key": "D",
        "text": "Chỉ khi người quản trị nhập tay từng địa chỉ MAC vào switch"
      }
    ],
    "correctKey": "A",
    "correctText": "Khi địa chỉ MAC nguồn chưa có trong bảng, hoặc đã có nhưng frame lại đến từ một cổng khác",
    "explanation": "Slide 30 ghi nguyên văn quy tắc tự học: Switch cập nhật địa chỉ MAC nguồn và cổng nhận frame vào bảng MAC Table nếu (1) địa chỉ nguồn chưa có trong bảng, hoặc (2) địa chỉ nguồn đã có nhưng nhận được gói tin trên cổng khác.",
    "trapNote": "Switch LUÔN tự học từ địa chỉ MAC NGUỒN của frame đi vào, tuyệt đối không học từ MAC đích."
  },
  {
    "id": "C5-28",
    "num": 228,
    "chapter": "C5",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 30–31",
    "topic": "Trace bảng tự học MAC của Switch",
    "question": "Một Switch 4 cổng (1: A, 2: B, 3: C, 4: D) có bảng MAC ban đầu RỖNG. Lần lượt xảy ra 3 frame:\n(1) A → B\n(2) C → A\n(3) D → C\nHỏi ở frame (3), Switch sẽ chuyển tiếp frame ra cổng nào và bảng MAC sau frame (3) chứa những host nào?",
    "options": [
      {
        "key": "A",
        "text": "Flood ra tất cả các cổng 1, 2, 3; bảng MAC gồm {A:1, B:2, C:3, D:4}"
      },
      {
        "key": "B",
        "text": "Hủy bỏ frame vì D chưa biết địa chỉ của C; bảng MAC gồm {A:1, C:3}"
      },
      {
        "key": "C",
        "text": "Chuyển tiếp chỉ ra cổng 1 và 3; bảng MAC gồm {A:1, C:3, D:4}"
      },
      {
        "key": "D",
        "text": "Chuyển tiếp chỉ ra cổng 3; bảng MAC gồm {A:1, C:3, D:4}"
      }
    ],
    "correctKey": "D",
    "correctText": "Chuyển tiếp chỉ ra cổng 3; bảng MAC gồm {A:1, C:3, D:4}",
    "explanation": "Trace từng bước:\n• Frame (1) A→B vào cổng 1: học {A:1}. Đích B chưa có trong bảng → flood ra cổng 2, 3, 4.\n• Frame (2) C→A vào cổng 3: học {C:3}. Đích A đã có ở cổng 1 ≠ 3 → chuyển tiếp chỉ ra cổng 1.\n• Frame (3) D→C vào cổng 4: học {D:4}. Đích C đã có ở cổng 3 ≠ 4 → chuyển tiếp CHỈ ra cổng 3. Bảng MAC hiện có {A:1, C:3, D:4} (chưa có B vì B chưa từng gửi frame).",
    "trapNote": ""
  },
  {
    "id": "C5-29",
    "num": 229,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 31",
    "topic": "Hành động lọc bỏ (filtering) của Switch",
    "question": "Khi Switch nhận được một frame ở cổng X, tra cứu bảng chuyển tiếp thấy địa chỉ MAC đích cũng nằm ở chính cổng X thì Switch sẽ làm gì?",
    "options": [
      {
        "key": "A",
        "text": "Đóng gói lại frame và gửi cho router mặc định"
      },
      {
        "key": "B",
        "text": "Quảng bá (flood) frame ra mọi cổng còn lại trừ cổng X"
      },
      {
        "key": "C",
        "text": "Chuyển tiếp ngược frame trở lại cổng X"
      },
      {
        "key": "D",
        "text": "Hủy bỏ frame (filtering)"
      }
    ],
    "correctKey": "D",
    "correctText": "Hủy bỏ frame (filtering)",
    "explanation": "Theo thuật toán ở Slide 31: \"if tìm thấy cổng ra: if (cổng ra == cổng vào) then hủy bỏ frame; else chuyển tiếp frame đến cổng ra. else quảng bá frame\". Trường hợp này cho thấy máy nguồn và đích ở cùng phân đoạn mạng gắn vào cổng X nên switch lọc bỏ frame.",
    "trapNote": ""
  },
  {
    "id": "C5-30",
    "num": 230,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 32",
    "topic": "Nối nhiều Switch với nhau",
    "question": "Trong mạng có nhiều Switch nối tiếp nhau (như S1, S2, S3, S4 ở Slide 32), khi máy A gửi frame lần đầu tới máy G (chưa từng gửi dữ liệu), bằng cách nào S1 học được đường đi tới G qua S4 và S3?",
    "options": [
      {
        "key": "A",
        "text": "Không thể tự học khi có nhiều switch; bắt buộc cấu hình định tuyến tĩnh"
      },
      {
        "key": "B",
        "text": "Các switch chạy thuật toán định tuyến OSPF để trao đổi bảng MAC"
      },
      {
        "key": "C",
        "text": "Các switch cũng dùng đúng cơ chế tự học MAC (học qua cổng nhận khi G gửi frame phản hồi hoặc quảng bá)"
      },
      {
        "key": "D",
        "text": "Switch S1 phải gửi truy vấn ARP đến S4 và S3"
      }
    ],
    "correctKey": "C",
    "correctText": "Các switch cũng dùng đúng cơ chế tự học MAC (học qua cổng nhận khi G gửi frame phản hồi hoặc quảng bá)",
    "explanation": "Slide 32 khẳng định khi nối nhiều switch với nhau, chúng vẫn sử dụng cơ chế tự học MAC: frame đi tới đích sẽ được flood khi chưa biết cổng, và khi G gửi frame trở về, S3, S4, S1 lần lượt học được cổng hướng về G.",
    "trapNote": ""
  },
  {
    "id": "C5-31",
    "num": 231,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 33",
    "topic": "Các chế độ chuyển mạch của Switch",
    "question": "Chế độ chuyển mạch nào của Switch kiểm tra đúng 64 byte đầu tiên của frame trước khi chuyển tiếp nhằm loại bỏ các frame lỗi do đụng độ?",
    "options": [
      {
        "key": "A",
        "text": "Fragment free"
      },
      {
        "key": "B",
        "text": "Broadcast flood"
      },
      {
        "key": "C",
        "text": "Cut and through"
      },
      {
        "key": "D",
        "text": "Store and forward"
      }
    ],
    "correctKey": "A",
    "correctText": "Fragment free",
    "explanation": "Slide 33 mô tả 4 chế độ chuyển mạch: Store and forward (nhận đủ frame, kiểm tra lỗi rồi chuyển), Cut and through (chuyển ngay khi xác định cổng đích), Fragment free (kiểm tra 64 byte đầu tiên vì frame lỗi do đụng độ có kích thước < 64 byte), và Adaptive (tự chọn 1 trong 3 chế độ).",
    "trapNote": ""
  },
  {
    "id": "C5-32",
    "num": 232,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 34",
    "topic": "Repeater, Hub, Bridge, Switch",
    "question": "Nhận định nào sau đây ĐÚNG về chức năng phân tầng của các thiết bị kết nối mạng LAN (Slide 34)?",
    "options": [
      {
        "key": "A",
        "text": "Repeater và Hub là thiết bị tầng 1; không được vượt quá 4 repeater trên một đoạn mạng"
      },
      {
        "key": "B",
        "text": "Bridge và Switch chỉ hoạt động ở tầng 3 để lọc theo địa chỉ IP"
      },
      {
        "key": "C",
        "text": "Repeater kiểm tra mã CRC và bảng MAC trước khi khuếch đại tín hiệu"
      },
      {
        "key": "D",
        "text": "Hub và Switch đều chia nhỏ miền đụng độ như nhau"
      }
    ],
    "correctKey": "A",
    "correctText": "Repeater và Hub là thiết bị tầng 1; không được vượt quá 4 repeater trên một đoạn mạng",
    "explanation": "Theo Slide 34: Repeater và Hub đảm nhiệm chức năng tầng 1 (tăng cường tín hiệu, ≤ 4 repeater / 1 đoạn mạng). Bridge và Switch đảm nhiệm tầng 1 và 2 (nối đường truyền vật lý khác nhau, chia nhỏ miền đụng độ, chuyển mạch theo MAC).",
    "trapNote": "Hay nhầm Hub với Switch: Hub hoạt động tầng 1 (cùng 1 miền đụng độ), Switch hoạt động tầng 1–2 (mỗi cổng là một miền đụng độ riêng)."
  },
  {
    "id": "C5-33",
    "num": 233,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 35",
    "topic": "So sánh Router và Switch",
    "question": "Điểm GIỐNG NHAU giữa Router và Switch được nêu ở Slide 35 là gì?",
    "options": [
      {
        "key": "A",
        "text": "Cả hai đều dùng thuật toán định tuyến để tính toán đường đi tối ưu"
      },
      {
        "key": "B",
        "text": "Cả hai đều hoạt động thuần túy ở tầng Mạng (Network layer)"
      },
      {
        "key": "C",
        "text": "Cả hai đều xử lý gói tin theo nguyên lý lưu và chuyển tiếp (store-and-forward)"
      },
      {
        "key": "D",
        "text": "Cả hai đều sử dụng bảng MAC Table để chuyển tiếp gói tin"
      }
    ],
    "correctKey": "C",
    "correctText": "Cả hai đều xử lý gói tin theo nguyên lý lưu và chuyển tiếp (store-and-forward)",
    "explanation": "Slide 35 nêu rõ: cả Router và Switch đều xử lý gói tin theo cơ chế lưu và chuyển tiếp (store-and-forward). Điểm khác: Router ở tầng Mạng dùng thuật toán định tuyến lập Forwarding Table (theo IP đích); Switch ở tầng Liên kết dữ liệu dùng cơ chế tự học lập MAC Table (theo MAC đích).",
    "trapNote": ""
  },
  {
    "id": "C5-34",
    "num": 234,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 36–37",
    "topic": "Mục đích và bảng ARP",
    "question": "Giao thức ARP (Address Resolution Protocol) được sử dụng để làm gì và bảng ARP Table lưu các thông tin nào?",
    "options": [
      {
        "key": "A",
        "text": "Tìm địa chỉ IP khi biết địa chỉ MAC; bảng lưu <MAC, Port, Hop count>"
      },
      {
        "key": "B",
        "text": "Tìm địa chỉ MAC khi đã biết địa chỉ IP; bảng lưu <Địa chỉ IP, Địa chỉ MAC, TTL>"
      },
      {
        "key": "C",
        "text": "Phân giải tên miền sang địa chỉ IP; bảng lưu <Domain, IP, TTL>"
      },
      {
        "key": "D",
        "text": "Cấp phát động địa chỉ IP cho máy trạm; bảng lưu <IP, Subnet Mask, Lease time>"
      }
    ],
    "correctKey": "B",
    "correctText": "Tìm địa chỉ MAC khi đã biết địa chỉ IP; bảng lưu <Địa chỉ IP, Địa chỉ MAC, TTL>",
    "explanation": "Slide 36–37 nêu rõ: ARP tìm địa chỉ MAC của một nút mạng khi đã biết địa chỉ IP. Mỗi nút trong LAN duy trì bảng ARP Table ánh xạ <Địa chỉ IP, Địa chỉ MAC, TTL> (TTL là thời gian giữ ánh xạ trong bảng).",
    "trapNote": "Đừng nhầm ARP (IP → MAC) với DNS (tên miền → IP) hoặc DHCP (cấp phát IP tự động)."
  },
  {
    "id": "C5-35",
    "num": 235,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 36–37",
    "topic": "ARP Request và ARP Reply",
    "question": "Khi máy A cần biết địa chỉ MAC ứng với một IP không có trong ARP Table, gói tin ARP Request và ARP Reply được gửi theo phương thức nào?",
    "options": [
      {
        "key": "A",
        "text": "Cả ARP Request và ARP Reply đều gửi broadcast tới mọi máy trong Internet"
      },
      {
        "key": "B",
        "text": "ARP Request gửi unicast; ARP Reply gửi broadcast"
      },
      {
        "key": "C",
        "text": "ARP Request gửi broadcast trong mạng LAN; nút có IP được hỏi trả lời bằng ARP Reply"
      },
      {
        "key": "D",
        "text": "ARP Request chỉ gửi riêng cho Switch; Switch tự tra bảng MAC để trả lời"
      }
    ],
    "correctKey": "C",
    "correctText": "ARP Request gửi broadcast trong mạng LAN; nút có IP được hỏi trả lời bằng ARP Reply",
    "explanation": "Theo Slide 37, khi không tìm thấy IP trong ARP Table, nút mạng gửi quảng bá (broadcast) gói tin ARP Request lên mạng LAN để hỏi; nút mang địa chỉ IP được hỏi sẽ gửi ARP Reply (unicast) trả lời trực tiếp cho nút hỏi.",
    "trapNote": ""
  },
  {
    "id": "C5-36",
    "num": 236,
    "chapter": "C5",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 39–43",
    "topic": "Trace IP/MAC khi đi qua Router sang LAN khác",
    "question": "Dùng sơ đồ Slide 39–43:\n• Host A: IP 111.111.111.111 | MAC 74-29-9C-E8-FF-55\n• Router R (cổng LAN 1): IP 111.111.111.110 | MAC E6-E9-00-17-BB-4B\n• Router R (cổng LAN 2): IP 222.222.222.220 | MAC 1A-23-F9-CD-06-9B\n• Host B: IP 222.222.222.222 | MAC 49-BD-D2-C7-56-2A\nKhi Router R đóng gói lại và chuyển tiếp frame từ R đến B (trên LAN 2), bộ địa chỉ (IP src, IP dest, MAC src, MAC dest) trong frame đó là:",
    "options": [
      {
        "key": "A",
        "text": "IP src: 111.111.111.111 | IP dest: 222.222.222.222 | MAC src: 49-BD-D2-C7-56-2A | MAC dest: 49-BD-D2-C7-56-2A"
      },
      {
        "key": "B",
        "text": "IP src: 222.222.222.220 | IP dest: 222.222.222.222 | MAC src: 1A-23-F9-CD-06-9B | MAC dest: 49-BD-D2-C7-56-2A"
      },
      {
        "key": "C",
        "text": "IP src: 111.111.111.111 | IP dest: 222.222.222.222 | MAC src: 1A-23-F9-CD-06-9B | MAC dest: 49-BD-D2-C7-56-2A"
      },
      {
        "key": "D",
        "text": "IP src: 111.111.111.111 | IP dest: 222.222.222.222 | MAC src: 74-29-9C-E8-FF-55 | MAC dest: 49-BD-D2-C7-56-2A"
      }
    ],
    "correctKey": "C",
    "correctText": "IP src: 111.111.111.111 | IP dest: 222.222.222.222 | MAC src: 1A-23-F9-CD-06-9B | MAC dest: 49-BD-D2-C7-56-2A",
    "explanation": "Trong quá trình đi qua Router R (Slide 40–42): địa chỉ IP nguồn và đích (end-to-end) LUÔN GIỮ NGUYÊN là A → B (111.111.111.111 → 222.222.222.222). Còn địa chỉ MAC (hop-by-hop) đổi theo từng chặng:\n• Chặng 1 (A→R): MAC src = 74-29-9C-E8-FF-55 (A), MAC dest = E6-E9-00-17-BB-4B (cổng LAN 1 của R).\n• Chặng 2 (R→B): MAC src = 1A-23-F9-CD-06-9B (cổng LAN 2 của R), MAC dest = 49-BD-D2-C7-56-2A (B).",
    "trapNote": "Bẫy kinh điển trên chính Slide 42: dòng chữ thuyết minh bị gõ nhầm thành \"MAC nguồn là của B\", nhưng hình vẽ chuẩn trên Slide 42 ghi rõ MAC src = 1A-23-F9-CD-06-9B (cổng LAN 2 của R)!"
  },
  {
    "id": "C5-37",
    "num": 237,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 36, 40",
    "topic": "Đích MAC khi gửi gói tin ra ngoài LAN",
    "question": "Khi máy A muốn gửi IP datagram tới máy B nằm ở một mạng LAN khác (qua bộ định tuyến mặc định R), địa chỉ MAC đích mà máy A đặt vào frame gửi đi là địa chỉ MAC của ai?",
    "options": [
      {
        "key": "A",
        "text": "Địa chỉ MAC của cổng giao tiếp LAN trên bộ định tuyến mặc định R"
      },
      {
        "key": "B",
        "text": "Địa chỉ MAC của máy B"
      },
      {
        "key": "C",
        "text": "Địa chỉ MAC quảng bá FF-FF-FF-FF-FF-FF"
      },
      {
        "key": "D",
        "text": "Địa chỉ MAC của Switch trung tâm nối trực tiếp với máy A"
      }
    ],
    "correctKey": "A",
    "correctText": "Địa chỉ MAC của cổng giao tiếp LAN trên bộ định tuyến mặc định R",
    "explanation": "Slide 36 & 40 nhấn mạnh: nếu gửi trong cùng LAN thì máy nguồn cần MAC của máy đích; nếu gửi ra ngoài LAN thì máy nguồn phải đặt địa chỉ MAC đích là MAC của bộ định tuyến mặc định (default router R).",
    "trapNote": ""
  },
  {
    "id": "C5-38",
    "num": 238,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 44–46",
    "topic": "Các hình trạng cơ bản của LAN",
    "question": "Trong ba hình trạng LAN cơ bản (dạng trục Bus, hình sao Star, hình vòng Ring), đặc điểm nào sau đây mô tả ĐÚNG?",
    "options": [
      {
        "key": "A",
        "text": "Hình vòng (Ring) bắt buộc gắn Terminator ở hai đầu hở của dây cáp"
      },
      {
        "key": "B",
        "text": "Dạng trục (Bus) chỉ cho phép dữ liệu truyền theo đúng một chiều duy nhất"
      },
      {
        "key": "C",
        "text": "Hình sao (Star) truyền điểm-điểm khi thiết bị trung tâm là Switch/Router, và điểm-đa điểm khi dùng Hub"
      },
      {
        "key": "D",
        "text": "Dạng trục (Bus) dùng thiết bị trung tâm Switch và truyền điểm-điểm"
      }
    ],
    "correctKey": "C",
    "correctText": "Hình sao (Star) truyền điểm-điểm khi thiết bị trung tâm là Switch/Router, và điểm-đa điểm khi dùng Hub",
    "explanation": "Theo Slide 44–46: dạng trục (Bus) dùng trục chung, nối chữ T, truyền 2 hướng điểm-đa điểm và cần Terminator. Hình sao (Star) có thiết bị trung tâm: dùng Switch/Router là truyền điểm-điểm, dùng Hub là điểm-đa điểm. Hình vòng (Ring) là đường truyền khép kín.",
    "trapNote": ""
  },
  {
    "id": "C5-39",
    "num": 239,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 47",
    "topic": "Đặc trưng chuẩn Ethernet IEEE 802.3",
    "question": "Phát biểu nào sau đây ĐÚNG về chuẩn Ethernet IEEE 802.3?",
    "options": [
      {
        "key": "A",
        "text": "Chỉ hỗ trợ tốc độ cố định 10 Mbps trên duy nhất cáp đồng trục"
      },
      {
        "key": "B",
        "text": "Sử dụng giao thức điều khiển truy nhập CSMA/CD, hướng không liên kết và không báo nhận–phát lại"
      },
      {
        "key": "C",
        "text": "Là giao thức hướng liên kết, luôn có báo nhận ACK và phát lại frame lỗi như TCP"
      },
      {
        "key": "D",
        "text": "Chỉ hoạt động ở tầng Mạng (Network) và tầng Giao vận (Transport)"
      }
    ],
    "correctKey": "B",
    "correctText": "Sử dụng giao thức điều khiển truy nhập CSMA/CD, hướng không liên kết và không báo nhận–phát lại",
    "explanation": "Slide 47 nêu rõ Ethernet IEEE 802.3: thuộc tầng Data-link & Physical, điều khiển truy nhập bằng CSMA/CD, hướng không liên kết, không báo nhận–phát lại; có nhiều chuẩn tốc độ (2 Mbps, 100 Mbps, 1 Gbps, 10 Gbps, 40 Gbps, 80 Gbps) và phương tiện truyền khác nhau.",
    "trapNote": ""
  },
  {
    "id": "C5-40",
    "num": 240,
    "chapter": "C5",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 48",
    "topic": "Kích thước Ethernet 802.3 frame",
    "question": "Cấu trúc một khung Ethernet 802.3 gồm Preamble (8 byte), Dest Address (6 byte), Src Address (6 byte), Type (2 byte), Data (payload) và CRC (4 byte). Nếu gói tin IP (payload) dài 1500 byte thì tổng kích thước khung Ethernet (tính CẢ Preamble) là:",
    "options": [
      {
        "key": "A",
        "text": "1524 byte (12.192 bit)"
      },
      {
        "key": "B",
        "text": "1526 byte (12.208 bit)"
      },
      {
        "key": "C",
        "text": "1518 byte (12.144 bit)"
      },
      {
        "key": "D",
        "text": "1522 byte (12.176 bit)"
      }
    ],
    "correctKey": "B",
    "correctText": "1526 byte (12.208 bit)",
    "explanation": "Tổng các trường cố định (có tính Preamble) = 8 (Preamble) + 6 (Dest) + 6 (Src) + 2 (Type) + 4 (CRC) = 26 byte.\nCộng payload 1500 byte → 1500 + 26 = 1526 byte = 1526 × 8 = 12.208 bit.\n(Nếu không tính Preamble 8 byte thì frame là 1518 byte.)",
    "trapNote": "Đọc kỹ đề có tính Preamble 8 byte hay không: có Preamble → overhead 26 byte (1526 B); không tính Preamble → overhead 18 byte (1518 B)."
  },
  {
    "id": "C5-41",
    "num": 241,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 48",
    "topic": "Trường Preamble và Type của Ethernet",
    "question": "Trong Ethernet 802.3 frame (Slide 48), mẫu bit của trường Preamble (8 byte) và chức năng của trường Type (2 byte) là gì?",
    "options": [
      {
        "key": "A",
        "text": "Preamble: 10101010…10101011 (đánh dấu bắt đầu khung); Type: cho biết giao thức tầng trên (IP, IPX…)"
      },
      {
        "key": "B",
        "text": "Preamble: 11111111…11111111 (địa chỉ quảng bá); Type: kích thước CRC"
      },
      {
        "key": "C",
        "text": "Preamble: địa chỉ cổng TCP; Type: mức độ ưu tiên QoS của frame"
      },
      {
        "key": "D",
        "text": "Preamble: 00000000…00000000 (xóa bộ đệm); Type: số thứ tự sequence number"
      }
    ],
    "correctKey": "A",
    "correctText": "Preamble: 10101010…10101011 (đánh dấu bắt đầu khung); Type: cho biết giao thức tầng trên (IP, IPX…)",
    "explanation": "Theo Slide 48: Preamble (8 byte) có dạng 10101010…10101011 báo bắt đầu một khung tin; trường Type (2 byte) xác định giao thức tầng trên (ví dụ IP, Novell IPX, AppleTalk…); trường CRC (4 byte) để kiểm soát lỗi.",
    "trapNote": ""
  },
  {
    "id": "C5-42",
    "num": 242,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 50–51",
    "topic": "Khái niệm VLAN và broadcast domain",
    "question": "Phát biểu nào sau đây mô tả ĐÚNG nhất về mạng LAN ảo (VLAN)?",
    "options": [
      {
        "key": "A",
        "text": "Hai máy tính ở cùng một phòng ban bắt buộc phải cắm vào cùng một switch mới chung VLAN được"
      },
      {
        "key": "B",
        "text": "Một VLAN là một miền đụng độ duy nhất nối các máy tính bằng cáp đồng trục"
      },
      {
        "key": "C",
        "text": "Mỗi switch vật lý chỉ được phép chứa duy nhất một VLAN"
      },
      {
        "key": "D",
        "text": "Một VLAN là một broadcast domain logic được tạo trên một hoặc nhiều switch, không bị ràng buộc địa lý"
      }
    ],
    "correctKey": "D",
    "correctText": "Một VLAN là một broadcast domain logic được tạo trên một hoặc nhiều switch, không bị ràng buộc địa lý",
    "explanation": "Slide 50–51 nêu rõ: VLAN nhóm các trạm thành một mạng LAN logic không bị ràng buộc địa lý. Một VLAN là một broadcast domain được tạo ra trên một hoặc nhiều switch, và một switch có thể chứa một hoặc nhiều VLAN.",
    "trapNote": "Đừng nhầm: Switch vật lý chia nhỏ miền đụng độ (collision domain), còn VLAN chia nhỏ miền quảng bá (broadcast domain)!"
  },
  {
    "id": "C5-43",
    "num": 243,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 52",
    "topic": "Cấu trúc nhãn IEEE 802.1Q",
    "question": "Chuẩn VLAN IEEE 802.1Q chèn thêm 4 byte thẻ (tag) vào Ethernet frame gồm 2 byte TPID và 2 byte TCI. Giá trị của trường TPID và độ dài trường VLAN ID trong TCI lần lượt là:",
    "options": [
      {
        "key": "A",
        "text": "TPID = 0xFFFF; VLAN ID dài 16 bit"
      },
      {
        "key": "B",
        "text": "TPID = 0x86DD; VLAN ID dài 10 bit"
      },
      {
        "key": "C",
        "text": "TPID = 0x0800; VLAN ID dài 8 bit"
      },
      {
        "key": "D",
        "text": "TPID = 0x8100 (81-00); VLAN ID dài 12 bit"
      }
    ],
    "correctKey": "D",
    "correctText": "TPID = 0x8100 (81-00); VLAN ID dài 12 bit",
    "explanation": "Theo Slide 52: 802.1Q chèn 2 byte Tag Protocol Identifier (TPID) có giá trị cố định 81-00 (0x8100) và 2 byte Tag Control Information (TCI) chứa trường VLAN ID 12 bit và trường priority 3 bit (giống IP TOS). Vì thêm tag nên CRC phải được tính toán lại (Recomputed CRC).",
    "trapNote": ""
  },
  {
    "id": "C5-44",
    "num": 244,
    "chapter": "C5",
    "category": "calc",
    "categoryLabel": "Tính toán",
    "slideRef": "Slide 52",
    "topic": "Kích thước frame 802.1Q & số VLAN ID",
    "question": "Một payload IP có kích thước 1000 byte được đóng gói vào khung VLAN 802.1Q. Tổng kích thước khung (tính CẢ Preamble 8 byte) và số giá trị lý thuyết tối đa của trường VLAN ID (12 bit) lần lượt là:",
    "options": [
      {
        "key": "A",
        "text": "1026 byte; 256 giá trị"
      },
      {
        "key": "B",
        "text": "1030 byte; 4096 giá trị"
      },
      {
        "key": "C",
        "text": "1030 byte; 1024 giá trị"
      },
      {
        "key": "D",
        "text": "1022 byte; 4096 giá trị"
      }
    ],
    "correctKey": "B",
    "correctText": "1030 byte; 4096 giá trị",
    "explanation": "Ethernet frame thường (có Preamble) = 8 + 6 + 6 + 2 + 1000 + 4 = 1026 byte. Thêm 4 byte tag 802.1Q (TPID 2 B + TCI 2 B) = 1030 byte (8.240 bit).\nTrường VLAN ID dài 12 bit → số tổ hợp bit tối đa là 2¹² = 4096 giá trị (0..4095; trong thực tế 0 và 4095 thường dành riêng nên dùng được 4094 VLAN).",
    "trapNote": ""
  },
  {
    "id": "C5-45",
    "num": 245,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 53",
    "topic": "Static VLAN vs Dynamic VLAN",
    "question": "Sự khác biệt giữa VLAN tĩnh (Static VLAN) và VLAN động (Dynamic VLAN) theo Slide 53 là gì?",
    "options": [
      {
        "key": "A",
        "text": "VLAN tĩnh chia theo cổng trên switch; VLAN động chia theo địa chỉ MAC của thiết bị"
      },
      {
        "key": "B",
        "text": "VLAN tĩnh chia theo địa chỉ IP; VLAN động chia theo tốc độ cổng switch"
      },
      {
        "key": "C",
        "text": "VLAN tĩnh chỉ dùng trên Trunk link; VLAN động chỉ dùng trên Access link"
      },
      {
        "key": "D",
        "text": "VLAN tĩnh không cần dùng switch; VLAN động bắt buộc dùng Hub"
      }
    ],
    "correctKey": "A",
    "correctText": "VLAN tĩnh chia theo cổng trên switch; VLAN động chia theo địa chỉ MAC của thiết bị",
    "explanation": "Slide 53 phân biệt 3 cách chia VLAN: (1) Static VLAN — chia theo cổng trên switch (mọi thiết bị cắm cổng đó cùng VLAN); (2) Dynamic VLAN — chia theo địa chỉ MAC (linh hoạt); (3) Chia theo giao thức tầng 3 / địa chỉ IP (phụ thuộc tầng trên).",
    "trapNote": ""
  },
  {
    "id": "C5-46",
    "num": 246,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 54",
    "topic": "Access link vs Trunk link",
    "question": "Phát biểu nào sau đây ĐÚNG về liên kết Access và liên kết Trunk trong mạng chuyển mạch có VLAN?",
    "options": [
      {
        "key": "A",
        "text": "Trunk link chỉ thuộc một VLAN duy nhất và Switch luôn gỡ thông tin VLAN trên đường Trunk"
      },
      {
        "key": "B",
        "text": "Các thiết bị nối vào Access link có thể giao tiếp trực tiếp với VLAN khác mà không cần định tuyến"
      },
      {
        "key": "C",
        "text": "Access link dùng nối giữa các switch với nhau để truyền nhiều VLAN cùng lúc"
      },
      {
        "key": "D",
        "text": "Access link thuộc một VLAN đơn lẻ (Switch gỡ tag VLAN trước khi đẩy ra cổng); Trunk link dùng chung cho nhiều VLAN"
      }
    ],
    "correctKey": "D",
    "correctText": "Access link thuộc một VLAN đơn lẻ (Switch gỡ tag VLAN trước khi đẩy ra cổng); Trunk link dùng chung cho nhiều VLAN",
    "explanation": "Theo Slide 54: Access link thuộc một VLAN đơn lẻ (thường nối tới máy trạm) — switch gỡ bỏ thông tin VLAN trước khi chuyển ra cổng access link; muốn liên lạc khác VLAN không thể trực tiếp. Trunk link dùng chung cho nhiều VLAN cùng lúc (thường nối switch–switch hoặc switch–router).",
    "trapNote": "Hay bị hỏi ngược: Switch GỠ tag 802.1Q khi ra cổng Access link, và GIỮ/GẮN tag khi đi qua đường Trunk link."
  },
  {
    "id": "C5-47",
    "num": 247,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 55",
    "topic": "Ưu và nhược điểm của WLAN",
    "question": "So với mạng LAN hữu tuyến, nhược điểm nào sau đây ĐƯỢC liệt kê cho Wireless LAN (WLAN) ở Slide 55?",
    "options": [
      {
        "key": "A",
        "text": "Khả năng di động kém và khó mở rộng"
      },
      {
        "key": "B",
        "text": "Bảo mật, phạm vi, độ tin cậy và tốc độ"
      },
      {
        "key": "C",
        "text": "Không thể kết nối được vào mạng Ethernet hữu tuyến"
      },
      {
        "key": "D",
        "text": "Triển khai rất khó khăn và tốn nhiều cáp đồng trục"
      }
    ],
    "correctKey": "B",
    "correctText": "Bảo mật, phạm vi, độ tin cậy và tốc độ",
    "explanation": "Slide 55 liệt kê ưu điểm WLAN: khả năng di động, triển khai dễ dàng, khả năng mở rộng. Nhược điểm WLAN: bảo mật, phạm vi, độ tin cậy và tốc độ.",
    "trapNote": ""
  },
  {
    "id": "C5-48",
    "num": 248,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 56",
    "topic": "Giao thức lớp MAC và chuẩn 802.11",
    "question": "Ở tầng MAC của mạng LAN không dây (Slide 56), kỹ thuật truy nhập đường truyền nào được sử dụng và chuẩn nào hoạt động ở băng tần 5 GHz với tốc độ 54 Mbps?",
    "options": [
      {
        "key": "A",
        "text": "CSMA/CA; chuẩn 802.11a"
      },
      {
        "key": "B",
        "text": "Pure Aloha; chuẩn 802.11 Infrared"
      },
      {
        "key": "C",
        "text": "Token Passing; chuẩn 802.11g"
      },
      {
        "key": "D",
        "text": "CSMA/CD; chuẩn 802.11b"
      }
    ],
    "correctKey": "A",
    "correctText": "CSMA/CA; chuẩn 802.11a",
    "explanation": "Theo Slide 56: tầng MAC của WLAN dùng phân kênh FDM hoặc CDM và truy nhập đường truyền CSMA/CA. Các chuẩn: 802.11 Infrared (1–4 Mbps), 802.11a (5 GHz, 54 Mbps), 802.11b (2,4 GHz, 11 Mbps), 802.11g (2,4 GHz, 54 Mbps).",
    "trapNote": "Phân biệt 802.11a/b/g: a và g cùng 54 Mbps nhưng a ở 5 GHz còn g ở 2,4 GHz; b cũng ở 2,4 GHz nhưng chỉ 11 Mbps."
  },
  {
    "id": "C5-49",
    "num": 249,
    "chapter": "C5",
    "category": "protocol",
    "categoryLabel": "Giao thức & Kỹ thuật",
    "slideRef": "Slide 56",
    "topic": "Tốc độ và băng tần chuẩn 802.11b và 802.11g",
    "question": "Cặp chuẩn WLAN nào cùng hoạt động ở băng tần 2,4 GHz?",
    "options": [
      {
        "key": "A",
        "text": "802.11a (54 Mbps) và 802.11b (11 Mbps)"
      },
      {
        "key": "B",
        "text": "802.11b (11 Mbps) và 802.11g (54 Mbps)"
      },
      {
        "key": "C",
        "text": "802.11 Infrared (1–4 Mbps) và 802.11a (54 Mbps)"
      },
      {
        "key": "D",
        "text": "802.11a (54 Mbps) và 802.11g (54 Mbps)"
      }
    ],
    "correctKey": "B",
    "correctText": "802.11b (11 Mbps) và 802.11g (54 Mbps)",
    "explanation": "Theo Slide 56: 802.11b hoạt động ở 2,4 GHz (tốc độ 11 Mbps) và 802.11g cũng ở 2,4 GHz (tốc độ 54 Mbps). Riêng 802.11a hoạt động ở 5 GHz (54 Mbps).",
    "trapNote": ""
  },
  {
    "id": "C5-50",
    "num": 250,
    "chapter": "C5",
    "category": "theory",
    "categoryLabel": "Lý thuyết",
    "slideRef": "Slide 58–60",
    "topic": "Các mô hình triển khai WLAN (Ad-hoc, BSS, ESS)",
    "question": "Đặc điểm nào sau đây mô tả ĐÚNG ba mô hình triển khai WLAN: Ad-hoc, BSS và ESS?",
    "options": [
      {
        "key": "A",
        "text": "Trong mô hình BSS, các cell không bao giờ được chồng lấn lên nhau"
      },
      {
        "key": "B",
        "text": "Trong mô hình Ad-hoc, các thiết bị bắt buộc giao tiếp qua Access Point (AP)"
      },
      {
        "key": "C",
        "text": "Trong mô hình ESS, các nút chỉ kết nối ngang cấp peer-to-peer mà không cần quản trị"
      },
      {
        "key": "D",
        "text": "Trong mô hình BSS, các thiết bị di động giao tiếp qua AP (các cell chồng lấn ~10–15%); tập hợp nhiều BSS tạo thành ESS"
      }
    ],
    "correctKey": "D",
    "correctText": "Trong mô hình BSS, các thiết bị di động giao tiếp qua AP (các cell chồng lấn ~10–15%); tập hợp nhiều BSS tạo thành ESS",
    "explanation": "Theo Slide 58–60:\n• Ad-hoc: các nút di động kết nối ngang cấp (peer-to-peer) trực tiếp, không cần AP.\n• BSS (Basic/Base Service Set): có AP điều khiển cell; thiết bị di động giao tiếp qua AP chứ không trực tiếp với nhau; các cell có thể chồng lấn 10–15%.\n• ESS (Extended Service Set): tập hợp nhiều BSS.",
    "trapNote": ""
  }
];
