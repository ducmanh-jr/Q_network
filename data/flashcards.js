// Mạng máy tính (TH02038) — 50 Flashcard (Chương 1–5)
window.MMT_FLASHCARDS = [
  {
    "id": "FC-C1-01",
    "chapter": "C1",
    "topic": "Phân loại mạng & Vùng Internet",
    "front": "Phân loại PAN, LAN, MAN, WAN, GAN theo phạm vi trong bài giảng và 3 vùng kiến trúc Internet là gì?",
    "hint": "Từ vài chục mét đến toàn cầu; biên – truy cập – lõi",
    "back": "Phân loại mạng:\n• PAN: vài chục mét (vài người dùng)\n• LAN: vài km (vài → hàng trăm nghìn người dùng)\n• MAN: hàng trăm km (hàng triệu, thành phố/khu vực)\n• WAN: vài nghìn km (hàng tỉ, quốc gia/châu lục)\n• GAN: toàn cầu (Internet)\n\n3 vùng Internet: Mạng biên (end-system/host, data center) • Mạng truy cập (link có/không dây) • Mạng lõi (router nối nhau thành mạng của các mạng, kết nối ISP qua peering & IXP).",
    "keywords": "PAN, LAN, MAN, WAN, GAN, network edge, network core, IXP",
    "trap": "Nhớ đúng thang đo trong slide VNUA: LAN là 'vài km', MAN là 'hàng trăm km', WAN là 'vài nghìn km'."
  },
  {
    "id": "FC-C1-02",
    "chapter": "C1",
    "topic": "Chuyển mạch kênh vs Chuyển mạch gói",
    "front": "So sánh Chuyển mạch kênh (FDM/TDM) và Chuyển mạch gói (Store-and-Forward).",
    "hint": "Kênh riêng 4 bước vs chia gói dùng chung",
    "back": "• Chuyển mạch kênh: Cấp tài nguyên vật lý dành riêng qua 4 bước (yêu cầu thiết lập → thiết lập kênh → truyền → hủy kênh). Ghép kênh: FDM (chia dải tần riêng) / TDM (chia khe thời gian). Ưu: trễ chuyển mạch thấp, đảm bảo QoS. Nhược: lãng phí khi rỗi, lỗi giữa chừng phải làm lại.\n• Chuyển mạch gói: Chia dữ liệu thành packet (header, payload, trailer), chuyển tiếp theo header (unicast/multicast/broadcast), cơ chế store-and-forward, xử lý độc lập, dùng chung đường truyền & bộ đệm → phục vụ nhiều người dùng hơn nhưng có thể trễ hàng đợi/mất gói.",
    "keywords": "circuit switching, packet switching, FDM, TDM, store-and-forward, QoS",
    "trap": "Store-and-forward: router phải nhận TOÀN BỘ gói tin trước khi chuyển tiếp sang chặng sau."
  },
  {
    "id": "FC-C1-03",
    "chapter": "C1",
    "topic": "Thông lượng & Nút thắt cổ chai",
    "front": "Công thức tính thông lượng nút thắt cổ chai (bottleneck) cho 1 kết nối và cho N kết nối chia sẻ đường lõi R?",
    "hint": "Lấy giá trị nhỏ nhất (min) trên các chặng",
    "back": "• 1 cặp server–client: Throughput = min(Rs, Rc) (khi lõi rất lớn).\n• N kết nối dùng chung đường lõi R: Throughput mỗi kết nối = min(Rs, Rc, R/N).\n• Nút thắt cổ chai là điểm có năng lực thấp nhất giới hạn tốc độ trên cả tuyến.\n• Thời gian tải tệp kích thước F (bit) = F / Throughput.",
    "keywords": "throughput, bottleneck, min(Rs, Rc, R/N), MTU",
    "trap": "Khi nhiều kết nối dùng chung đường truyền lõi R, đừng quên chia R/N trước khi lấy min!"
  },
  {
    "id": "FC-C1-04",
    "chapter": "C1",
    "topic": "4 thành phần độ trễ & Hệ số lưu lượng",
    "front": "Liệt kê 4 thành phần độ trễ tại nút mạng, công thức tính và ý nghĩa của La/R.",
    "hint": "d_nodal = d_proc + d_queue + d_trans + d_prop",
    "back": "• d_proc (xử lý): kiểm tra lỗi bit, chọn cổng ra (thường < μs).\n• d_queue (hàng đợi): phụ thuộc số gói đang chờ trong bộ đệm.\n• d_trans (truyền tin) = L / R (L: bit, R: bps) — đẩy cả gói lên dây.\n• d_prop (lan truyền) = d / s (s ≈ 2×10⁸ m/s) — 1 bit chạy qua dây.\n• Hệ số lưu lượng I = La/R (a: tốc độ đến gói/s): ~0 trễ nhỏ; →1 trễ lớn; >1 trễ vô cùng (mất gói).",
    "keywords": "d_trans, d_prop, d_proc, d_queue, La/R",
    "trap": "Tăng R không làm giảm d_prop! Và khi tính La/R phải đổi L từ byte sang bit (×8)."
  },
  {
    "id": "FC-C1-05",
    "chapter": "C1",
    "topic": "Mốc lịch sử Internet",
    "front": "Ghi nhớ các mốc năm quan trọng nhất trong lịch sử Internet (1969 → 1990s).",
    "hint": "ARPANET → ALOHAnet/Ethernet → NSFNET/TCP-IP → Web",
    "back": "• 12/1969: ARPANET gồm 4 nút (UCLA, SRI, UCSB, UTAH), tốc độ 56 kbps.\n• 1971: thêm ~1 nút/tháng; 1974: >3 triệu gói/ngày, Cerf & Kahn (hệ thống mở).\n• Đầu 1970s: ALOHAnet (Hawaii), DECnet, IBM SNA; 1976: Ethernet (Xerox PARC).\n• 1980: Chuẩn hóa TCP/IP (BSD Unix); 1981: NSFNET (giảm tải ARPANET); 1986: nối USENET & NSFNET.\n• Đầu 1990s: Web, HTML, HTTP (Berners-Lee); 1994: Mosaic, Netscape; cuối 90s: thương mại hóa & an ninh thông tin.",
    "keywords": "ARPANET 1969, ALOHAnet, Ethernet 1976, NSFNET 1981, TCP/IP 1980",
    "trap": ""
  },
  {
    "id": "FC-C1-06",
    "chapter": "C1",
    "topic": "Phân tầng, SAP/API & Giao thức",
    "front": "Định nghĩa SAP (điểm truy cập dịch vụ) và Network Protocol (giao thức mạng)?",
    "hint": "4 yếu tố của giao thức: khuôn dạng, ngữ nghĩa, thứ tự, hành vi",
    "back": "• SAP: điểm trừu tượng tại đó tầng trên gọi dịch vụ tầng dưới mà không cần biết cách cài đặt (tương tự API: giữ nguyên tên hàm/tham số, ruột có thể thay đổi).\n• Giao thức mạng: tập hợp quy tắc quy định (1) khuôn dạng, (2) ngữ nghĩa, (3) thứ tự thông điệp gửi/nhận giữa các nút mạng và (4) hành vi khi trao đổi thông điệp đó.\n• 3 ưu điểm lớn của phân tầng: Cộng tác, Trừu tượng & tái sử dụng, Trong suốt.",
    "keywords": "SAP, API, protocol, transparency, interoperability",
    "trap": ""
  },
  {
    "id": "FC-C1-07",
    "chapter": "C1",
    "topic": "Hướng liên kết vs Không liên kết",
    "front": "Phân biệt truyền thông hướng liên kết (connection-oriented) và hướng không liên kết (connectionless).",
    "hint": "3 giai đoạn tin cậy vs 'best effort'",
    "back": "• Hướng liên kết: 3 giai đoạn (Thiết lập liên kết → Truyền dữ liệu → Hủy liên kết). Tin cậy (đảm bảo bên B nhận đúng và đủ).\n• Hướng không liên kết: KHÔNG thiết lập liên kết, chỉ có giai đoạn truyền dữ liệu. Không tin cậy, hoạt động theo kiểu \"best effort\" (truyền ngay với khả năng tối đa).",
    "keywords": "connection-oriented, connectionless, best effort",
    "trap": "'Best effort' không phải là 'đảm bảo giao hàng' mà là 'không đảm bảo tin cậy'."
  },
  {
    "id": "FC-C1-08",
    "chapter": "C1",
    "topic": "Mô hình OSI 7 tầng vs TCP/IP 5 tầng",
    "front": "Liệt kê 7 tầng OSI đối chiếu sang TCP/IP 5 tầng và số tầng triển khai trên PC, Router, Switch.",
    "hint": "Gộp 3 tầng trên cùng; Router 3 tầng, Switch 2 tầng",
    "back": "OSI (7 tầng — tham chiếu lý thuyết, không dùng thực tế):\n7. Application, 6. Presentation (mã hóa/nén), 5. Session (đồng bộ phiên) → gộp thành tầng Application trong TCP/IP.\n4. Transport → Transport.\n3. Network → Network.\n2. Data Link → Link.\n1. Physical → Physical.\n\nTriển khai TCP/IP:\n• End-system (PC/Server): 5 tầng.\n• Router: 3 tầng dưới (Network, Link, Physical).\n• Switch: 2 tầng dưới (Link, Physical).",
    "keywords": "OSI, TCP/IP, Presentation, Session, Router 3 tầng, Switch 2 tầng",
    "trap": "Đừng gán tầng Transport hay Application cho Router/Switch."
  },
  {
    "id": "FC-C1-09",
    "chapter": "C1",
    "topic": "Encapsulation & Mô hình đồng hồ cát IP",
    "front": "Tên gọi PDU qua 4 tầng TCP/IP từ trên xuống và ưu/nhược điểm của mô hình đồng hồ cát (IP)?",
    "hint": "Búp bê Nga Matryoshka; eo hẹp duy nhất là IP",
    "back": "Tên PDU (Encapsulation – thêm header khi đi xuống):\n• Application → Message (M)\n• Transport → Segment (Ht + M)\n• Network → Datagram (Hn + Ht + M)\n• Link → Frame (Hl + Hn + Ht + M)\n\nMô hình đồng hồ cát IP:\n• Ưu: Dễ kết nối công nghệ tầng dưới mới, tách rời ứng dụng tầng cao, thay đổi song song trên & dưới IP.\n• Nhược: Rất khó nâng cấp chính giao thức IP (chuyển đổi IPv4 → IPv6).",
    "keywords": "message, segment, datagram, frame, encapsulation, hourglass IP",
    "trap": "Điểm yếu chí mạng của đồng hồ cát là rất khó nâng cấp chính lớp IP."
  },
  {
    "id": "FC-C1-10",
    "chapter": "C1",
    "topic": "Định danh 4 tầng TCP/IP",
    "front": "So sánh 4 loại định danh trong TCP/IP: tầng áp dụng, độ dài, phạm vi và đặc điểm.",
    "hint": "Tên miền → Port → IP → MAC",
    "back": "• Tên miền (Domain name): Tầng Ứng dụng | chuỗi ký tự gợi nhớ, phân cấp (vd fita.vnua.edu.vn) | không dùng làm địa chỉ truyền dữ liệu.\n• Số hiệu cổng (Port): Tầng Giao vận | 16 bit | định danh ứng dụng (HTTP: 80; FTP: 20, 21) — như số phòng.\n• Địa chỉ IP: Tầng Mạng | IPv4: 32 bit, IPv6: 128 bit | phụ thuộc mạng — như địa chỉ tòa nhà.\n• Địa chỉ MAC (vật lý): Tầng Liên kết dữ liệu | 48 bit | cố định trên NIC, phạm vi mạng cục bộ.",
    "keywords": "Domain name, Port 16-bit, IPv4 32-bit, IPv6 128-bit, MAC 48-bit",
    "trap": "Không nhầm IPv4 (32 bit) với MAC (48 bit), và tên miền KHÔNG dùng để định tuyến!"
  },
  {
    "id": "FC-C2-01",
    "chapter": "C2",
    "topic": "Tầng ứng dụng TCP/IP & Socket",
    "front": "Trong mô hình TCP/IP không có 2 tầng nào của OSI, và một tiến trình ứng dụng được định danh bằng gì?",
    "hint": "Xem Slide 2 và Slide 5 (ví dụ 220.231.107.134:80).",
    "back": "TCP/IP không có tầng Trình diễn (Presentation) và tầng Phiên (Session) — chức năng của chúng do chính giao thức tầng ứng dụng đảm nhận. Tiến trình giao tiếp qua Socket và được định danh bởi cặp (Địa chỉ IP, Số hiệu cổng).",
    "keywords": "Trình diễn, Phiên, Socket, IP:Port",
    "trap": "Đừng nghĩ TCP/IP bỏ luôn việc biểu diễn dữ liệu và điều khiển phiên; thực tế chúng nằm trong tầng ứng dụng."
  },
  {
    "id": "FC-C2-02",
    "chapter": "C2",
    "topic": "Ba mô hình ứng dụng mạng",
    "front": "Phân biệt nhanh Client/Server, P2P thuần túy và Mô hình lai cùng ví dụ trên slide.",
    "hint": "Web/Mail vs Gnutella/BitTorrent vs Skype.",
    "back": "Client/Server (Web, Mail): server thường xuyên online, các client không liên lạc trực tiếp. P2P thuần túy (Gnutella, BitTorrent): không có server trung tâm, máy ngang vai liên lạc trực tiếp. Lai (Skype): server quản lý đăng nhập/tìm kiếm, sau đó các máy gọi VoIP trực tiếp.",
    "keywords": "Client/Server, P2P, Skype, BitTorrent",
    "trap": "Skype thuộc mô hình lai chứ KHÔNG phải P2P thuần túy vì vẫn cần server quản lý phiên đăng nhập."
  },
  {
    "id": "FC-C2-03",
    "chapter": "C2",
    "topic": "Tên miền & Quản lý DNS",
    "front": "Nêu giới hạn độ dài tên miền/label và tên tổ chức quản lý tên miền quốc tế & Việt Nam.",
    "hint": "255/63 ký tự và hai tổ chức viết tắt 5 ký tự.",
    "back": "Quốc tế: ICANN; Việt Nam: VNNIC. Độ dài tối đa toàn tên miền: 255 ký tự; mỗi label: 63 ký tự (bắt đầu bằng chữ hoặc số).",
    "keywords": "ICANN, VNNIC, 255 ký tự, 63 ký tự",
    "trap": "Tránh đảo ngược 255 (toàn tên miền) và 63 (label)."
  },
  {
    "id": "FC-C2-04",
    "chapter": "C2",
    "topic": "Phân cấp & Cơ chế phân giải DNS",
    "front": "Ba cấp máy chủ phân cấp DNS là gì? Có bao nhiêu hệ thống Root? Cơ chế mặc định trên DNS server là gì?",
    "hint": "Root, TLD, Authoritative; nhớ ISP DNS nằm ngoài phân cấp.",
    "back": "3 cấp: Root (13 hệ thống gốc — root-servers.org) → TLD (.com, .edu, .vn) → Authoritative. DNS ISP và Local DNS nằm NGOÀI phân cấp DNS. Chạy trên UDP cổng 53. Cơ chế mặc định trên các server DNS là phân giải tương tác; đệ quy là tùy chọn mở rộng.",
    "keywords": "13 Root, TLD, Authoritative, UDP 53, Tương tác",
    "trap": "Hai bẫy hay gặp: (1) tưởng ISP/Local DNS thuộc cây phân cấp; (2) nhầm đệ quy là mặc định trên server DNS."
  },
  {
    "id": "FC-C2-05",
    "chapter": "C2",
    "topic": "Bản ghi & Thông điệp DNS",
    "front": "Kể tên 5 bản ghi DNS và 4 phần trong khuôn dạng chung của DNS Query/Reply.",
    "hint": "SOA/NS/A/PTR/CNAME và Q/A/AU/AD.",
    "back": "5 bản ghi: SOA (Start of Authority), NS (Name Server), A (Address), PTR (Pointer), CNAME (Canonical Name). 4 phần thông điệp: QUESTION, ANSWER, AUTHORITY, ADDITIONAL.",
    "keywords": "SOA, NS, A, PTR, CNAME, QUESTION, ANSWER, AUTHORITY, ADDITIONAL",
    "trap": "DNS Query và DNS Reply dùng CHUNG một khuôn dạng thông điệp."
  },
  {
    "id": "FC-C2-06",
    "chapter": "C2",
    "topic": "HTTP Request, Methods & Status Codes",
    "front": "HTTP dùng cổng nào, các method HTTP/1.0 vs HTTP/1.1 và 5 mã trạng thái cần nhớ?",
    "hint": "200, 301, 400, 404, 505.",
    "back": "TCP cổng 80, định dạng ASCII. HTTP/1.0: GET, POST, HEAD. HTTP/1.1 thêm: PUT (tải lên), DELETE (xóa). Mã trạng thái: 200 OK, 301 Moved Permanently (kèm Location:), 400 Bad Request, 404 Not Found, 505 HTTP Version Not Supported.",
    "keywords": "TCP 80, ASCII, PUT, DELETE, 301, 404, 505",
    "trap": "PUT/DELETE thuộc HTTP/1.1; đừng nhầm với RETR/STOR của FTP."
  },
  {
    "id": "FC-C2-07",
    "chapter": "C2",
    "topic": "Tính RTT HTTP/1.0 vs HTTP/1.1",
    "front": "Viết nhanh công thức RTT (bỏ qua thời gian truyền) tải 1 HTML + N ảnh theo 3 chế độ HTTP.",
    "hint": "Non-persistent, Persistent không pipeline, Persistent có pipeline.",
    "back": "• HTTP/1.0 non-persistent tuần tự (RFC 1945): 2 × (N + 1) RTT.\n• HTTP/1.1 persistent không pipeline (RFC 2068): 1 + 1 + N = (N + 2) RTT.\n• HTTP/1.1 persistent có pipeline: ≈ 1 + 1 + 1 = 3 RTT.",
    "keywords": "RFC 1945, RFC 2068, 2(N+1), N+2, 3 RTT",
    "trap": "Đừng quên 1 RTT đầu tiên để bắt tay TCP và 1 RTT riêng để tải file HTML cơ sở trước khi biết URL của N ảnh."
  },
  {
    "id": "FC-C2-08",
    "chapter": "C2",
    "topic": "Stateless, Cookie & Web Proxy Cache",
    "front": "HTTP dùng gì để khắc phục tính stateless và dùng gì để tránh truyền lại đối tượng cache chưa đổi?",
    "hint": "Set-Cookie và Conditional GET.",
    "back": "Stateless (server không nhớ trạng thái) được khắc phục bằng Cookie: server trả `Set-Cookie: key=value; options;`, trình duyệt lưu và gửi kèm Request sau. Kiểm tra cache dùng Conditional GET (`If-modified-since: <date>`) → nếu chưa đổi server trả `304 Not Modified`.",
    "keywords": "Stateless, Set-Cookie, If-modified-since, 304 Not Modified",
    "trap": "Server gửi `Set-Cookie:` trong Response; trình duyệt mới là bên lưu giữ Cookie."
  },
  {
    "id": "FC-C2-09",
    "chapter": "C2",
    "topic": "HTTPS và hiểu nhầm bảo mật",
    "front": "HTTPS dùng công nghệ/cổng nào để bảo vệ HTTP, và hạn chế nhận thức ở Slide 50 là gì?",
    "hint": "SSL/TLS, 443 và lỗ hổng website.",
    "back": "HTTPS chạy HTTP trên lớp SSL/TLS (cổng 443), cung cấp Xác thực (đúng website, toàn vẹn dữ liệu) và Bảo mật (mã hóa kênh truyền). Tuy nhiên dễ gây hiểu nhầm vì người dùng chỉ nhìn biểu tượng ổ khóa — HTTPS KHÔNG chống được tấn công khai thác điểm yếu của bản thân Website.",
    "keywords": "SSL/TLS, 443, Xác thực, Mã hóa, Điểm yếu website",
    "trap": "Có ổ khóa xanh KHÔNG có nghĩa website không có lỗ hổng hoặc không lừa đảo."
  },
  {
    "id": "FC-C2-10",
    "chapter": "C2",
    "topic": "Email (SMTP/POP/IMAP/MIME) & FTP",
    "front": "Tóm tắt cổng, chuẩn RFC và vai trò của SMTP, POP, IMAP, MIME và FTP.",
    "hint": "25, 1939, 1730, 2045/2056, 959 (20/21).",
    "back": "• SMTP (RFC 2821, TCP 25): đẩy/chuyển thư ASCII.\n• POP (RFC 1939): lấy hết thư về; IMAP (RFC 1730): lưu & xử lý trên server.\n• RFC 822: khuôn dạng thư ASCII; MIME (RFC 2045, 2056): đa phương tiện (base64, Content-Type).\n• FTP (RFC 959): out-of-band, TCP 21 (lệnh), TCP 20 (dữ liệu); lệnh USER/PASS/LIST/RETR/STOR.",
    "keywords": "SMTP 25, POP 1939, IMAP 1730, MIME, FTP 20/21, Out-of-band",
    "trap": "FTP: cổng 21 là lệnh điều khiển, cổng 20 là dữ liệu — đừng đảo ngược hai cổng này."
  },
  {
    "id": "FC-C3-01",
    "chapter": "C3",
    "topic": "Vị trí & Đơn vị tầng giao vận",
    "front": "Tầng giao vận được cài đặt ở đâu và đơn vị dữ liệu của TCP/UDP gọi là gì?",
    "hint": "Phân biệt hệ thống cuối vs thiết bị mạng trung gian.",
    "back": "Chỉ cài đặt trên hệ thống cuối (end systems), KHÔNG cài trên router/switch. TCP dùng đơn vị segment (tin cậy, hướng liên kết); UDP dùng đơn vị datagram (không tin cậy, không liên kết).",
    "keywords": "end system, segment, datagram, TCP, UDP",
    "trap": "Đừng nhầm router xử lý tầng giao vận — router chỉ xử lý đến tầng mạng."
  },
  {
    "id": "FC-C3-02",
    "chapter": "C3",
    "topic": "Mux/Demux UDP vs TCP",
    "front": "So sánh thông tin định danh socket khi phân kênh (demultiplexing) trong UDP và TCP.",
    "hint": "2-tuple vs 4-tuple.",
    "back": "UDP dùng 2-tuple đích (IP đích, port đích) — nhiều client khác nhau đổ chung về 1 socket. TCP dùng 4-tuple (IP nguồn, IP đích, port nguồn, port đích) — mỗi kết nối 1 socket riêng.",
    "keywords": "mux/demux, 2-tuple, 4-tuple, socket",
    "trap": "Trong TCP, cùng IP nguồn nhưng khác port nguồn vẫn là 2 socket tách biệt."
  },
  {
    "id": "FC-C3-03",
    "chapter": "C3",
    "topic": "UDP Header & Nhược điểm",
    "front": "Header UDP rộng bao nhiêu byte, gồm những trường nào và 2 nhược điểm lớn của UDP là gì?",
    "hint": "4 trường × 16 bit.",
    "back": "Header UDP dài 8 byte: Cổng nguồn, Cổng đích, Độ dài (tính cả header + payload theo byte), Checksum. Nhược điểm: không kiểm soát tắc nghẽn và không đảm bảo độ tin cậy.",
    "keywords": "8 byte, Length, checksum, best-effort",
    "trap": "Trường Length của UDP tính CẢ 8 byte header, không phải chỉ riêng phần dữ liệu."
  },
  {
    "id": "FC-C3-04",
    "chapter": "C3",
    "topic": "Internet Checksum 16-bit",
    "front": "Nêu 3 bước tính Internet Checksum 16-bit và điểm yếu cố hữu của nó.",
    "hint": "Cộng bù 1, wrap-around, đảo bit.",
    "back": "(1) Chia dữ liệu thành các từ 16-bit và cộng nhị phân; (2) nếu tràn sang bit 17 thì cộng vòng bit nhớ về LSB (wrap-around); (3) đảo toàn bộ bit (bù 1). Điểm yếu: lỗi đảo bit bù trừ nhau (như 0+1 thành 1+0) không đổi checksum.",
    "keywords": "checksum, wrap-around, bù 1, weak protection",
    "trap": "CRC chủ yếu nằm ở tầng Liên kết dữ liệu; UDP/TCP dùng Checksum."
  },
  {
    "id": "FC-C3-05",
    "chapter": "C3",
    "topic": "Hiệu năng Stop-and-Wait vs Pipeline",
    "front": "Viết công thức hiệu suất đường truyền U của Stop-and-Wait và Pipeline (gửi n gói).",
    "hint": "Tỷ lệ thời gian bận truyền bit trên tổng chu kỳ.",
    "back": "Stop-and-Wait: U = (L/R) / (RTT + L/R). Pipeline: U = (n · L/R) / (RTT + L/R) (tối đa 100%). L là kích thước gói (bit), R là băng thông (bps), RTT là thời gian khứ hồi.",
    "keywords": "L/R, RTT, Stop-and-Wait, Pipeline",
    "trap": "Luôn đổi L từ byte sang bit (×8) và RTT sang giây trước khi chia L/R!"
  },
  {
    "id": "FC-C3-06",
    "chapter": "C3",
    "topic": "Go-Back-N vs Selective Repeat",
    "front": "So sánh Go-Back-N (GBN) và Selective Repeat (SR) về timer, xử lý timeout và gói sai thứ tự.",
    "hint": "Ai hủy gói sai thứ tự? Ai giữ trong bộ đệm?",
    "back": "GBN: 1 timer cho gói đầu cửa sổ; timeout gửi lại cả cửa sổ; bên nhận HỦY gói sai thứ tự và gửi lại ACK cũ nhất đúng thứ tự. SR: mỗi gói 1 timer; timeout chỉ gửi lại gói đó; bên nhận ĐỆM tạm gói sai thứ tự.",
    "keywords": "GBN, SR, cumulative ACK, bộ đệm",
    "trap": "TCP là thuật toán LAI giữa GBN (ACK tích lũy) và SR (timeout gửi lại gói lỗi + bên nhận đệm gói sai thứ tự)."
  },
  {
    "id": "FC-C3-07",
    "chapter": "C3",
    "topic": "Bắt tay 3 bước & Seq#/ACK# TCP",
    "front": "Tóm tắt bắt tay 3 bước TCP và định nghĩa chính xác Seq#, ACK# theo dòng byte.",
    "hint": "SYN không data, ACK bước 3 có thể có data.",
    "back": "B1: A→B SYN (Seq=x, không data). B2: B→A SYN/ACK (Seq=y, ACK=x+1, B tạo buffer). B3: A→B ACK (Seq=x+1, ACK=y+1, có thể kèm data). Seq#: số hiệu byte đầu tiên của payload; ACK#: byte đầu tiên tiếp theo bên nhận đang chờ.",
    "keywords": "SYN, SYN/ACK, byte stream, cumulative",
    "trap": "TCP đếm Seq# và ACK# theo BYTE, không phải theo số segment; SYN và FIN mỗi cờ tiêu tốn 1 số thứ tự."
  },
  {
    "id": "FC-C3-08",
    "chapter": "C3",
    "topic": "Tính Timeout RTT (Jacobson)",
    "front": "Viết bộ 3 công thức tính EstimatedRTT, DevRTT và TimeOutInterval của TCP theo slide.",
    "hint": "α = 0.875, β = 0.25, hệ số nhân 4.",
    "back": "EstimatedRTT_i = α·EstimatedRTT_{i-1} + (1−α)·SampleRTT_{i-1} (α = 0.875); DevRTT_i = (1−β)·DevRTT_{i-1} + β·|SampleRTT_{i-1} − EstimatedRTT_{i-1}| (β = 0.25); TimeOutInterval_i = EstimatedRTT_i + 4·DevRTT_i.",
    "keywords": "EstimatedRTT, DevRTT, Timeout, Jacobson",
    "trap": "Slide 54 đặt α=0.875 nhân với EstimatedRTT cũ (một số sách đặt α=0.125 nhân với SampleRTT)."
  },
  {
    "id": "FC-C3-09",
    "chapter": "C3",
    "topic": "Kiểm soát luồng (Rwnd) & Công bằng",
    "front": "Công thức tính Rwnd, ràng buộc cửa sổ gửi Swnd và băng thông công bằng R/K là gì?",
    "hint": "Không làm tràn bộ đệm nhận và không làm nghẽn mạng.",
    "back": "Rwnd = RcvBuffer − [LastByteRcvd − LastByteRead]. Bên gửi giữ Swnd ≤ min(Rwnd, Cwnd). Khi K kết nối TCP chia sẻ đường truyền R, tốc độ trung bình mỗi kết nối là R/K.",
    "keywords": "Rwnd, Cwnd, Swnd, R/K",
    "trap": "Đừng quên trừ số byte in-flight (đã gửi chưa ACK) khỏi min(Rwnd, Cwnd) khi tính số byte gửi thêm!"
  },
  {
    "id": "FC-C3-10",
    "chapter": "C3",
    "topic": "Điều khiển tắc nghẽn TCP",
    "front": "Phân biệt Slow Start, Congestion Avoidance và phản ứng khi Timeout so với 3 duplicate ACK.",
    "hint": "Tăng mũ vs tuyến tính; về 1 MSS vs về ssthresh.",
    "back": "Slow Start: khởi đầu 1 MSS (1460B), nhân đôi mỗi RTT tới ssthresh. CA: +1 MSS mỗi RTT. Timeout: ssthresh=Cwnd/2, Cwnd=1 MSS, quay lại Slow Start. 3 dup ACK (slide 73): ssthresh=Cwnd/2, Cwnd=ssthresh mới, vào thẳng CA.",
    "keywords": "Slow Start, Congestion Avoidance, ssthresh, 3 dup ACK",
    "trap": "Gặp 3 dup ACK là hồi phục nhanh: KHÔNG hạ Cwnd xuống 1 MSS mà hạ xuống ssthresh mới!"
  },
  {
    "id": "FC-C4-01",
    "chapter": "C4",
    "topic": "Data plane vs Control plane",
    "front": "Phân biệt Data plane và Control plane trong tầng mạng (kèm 2 hướng triển khai Control plane)?",
    "hint": "Cục bộ vs Toàn mạng; Chuyển tiếp vs Định tuyến.",
    "back": "• Data plane: cục bộ trên từng router (per-router), chuyển tiếp datagram từ cổng vào sang cổng ra theo bảng chuyển tiếp.\n• Control plane: logic toàn mạng (network-wide), xác định tuyến đường từ nguồn tới đích.\n• 2 cách triển khai: (1) Per-router truyền thống (thuật toán chạy trên mọi router); (2) SDN (Remote Controller ở xa tính toán và cài bảng xuống router).",
    "keywords": "Data plane, Control plane, Forwarding, Routing, SDN",
    "trap": "Không đảo ngược: Data plane = local/forwarding; Control plane = network-wide/routing."
  },
  {
    "id": "FC-C4-02",
    "chapter": "C4",
    "topic": "Đặc điểm IPv4 & Phân lớp",
    "front": "IPv4 có những đặc điểm cốt lõi nào? Vì sao phải chuyển từ Classful sang CIDR?",
    "hint": "Routed protocol, best-effort, độ dài mặt nạ cố định gây lãng phí.",
    "back": "• IPv4 là routed protocol (cần giao thức định tuyến hỗ trợ), hướng không liên kết, các gói độc lập, truyền \"best effort\" (không tin cậy, không phục hồi lỗi).\n• Classful (A/B/C/D/E) chia cứng gây lãng phí không gian IP.\n• CIDR (Classless): prefix /n linh hoạt (slide ghi 8–30); IP luôn phải đi kèm mặt nạ /n. Số host dùng được = 2^(32−n) − 2 (trừ mạng & broadcast).",
    "keywords": "Best effort, Routed protocol, Classful, CIDR, 2^(32-n)-2",
    "trap": "IP không tự sửa lỗi hay giữ thứ tự gói — việc đó thuộc TCP."
  },
  {
    "id": "FC-C4-03",
    "chapter": "C4",
    "topic": "Subnetting & VLSM",
    "front": "Công thức nhanh tính mạng con khi gặp mặt nạ /n (từ /24 đến /30)?",
    "hint": "Tính số bit host h = 32 − n và bước nhảy khối.",
    "back": "• Số bit HostID: h = 32 − n.\n• Tổng số địa chỉ (bước nhảy khối): 2^h.\n• Số host dùng được: 2^h − 2.\n• Bảng nhanh octet cuối: /25→128 (126 host), /26→64 (62), /27→32 (30), /28→16 (14), /29→8 (6), /30→4 (2).\n• Chia VLSM lệch nhau: luôn cấp phát từ subnet LỚN NHẤT xuống nhỏ nhất.",
    "keywords": "VLSM, Subnetting, Block size, Netmask",
    "trap": "31 máy tính không thể nhét vào /27 (chỉ 30 host dùng được) mà phải nâng lên /26!"
  },
  {
    "id": "FC-C4-04",
    "chapter": "C4",
    "topic": "Giao thức DHCP",
    "front": "DHCP thuộc tầng nào? Trình tự 4 bước DORA và khi nào cần DHCP Relay?",
    "hint": "Dịch vụ client/server cấp IP, subnet mask, gateway, DNS.",
    "back": "• Tầng ứng dụng (client/server).\n• 4 bước DORA: Discover (C) → Offer (S) → Request (C) → ACK (S). Ngoài ra có NAK, Release, Decline.\n• Gia hạn cấu hình theo thời hạn thuê T.\n• Khi DHCP Server khác subnet với client: router chặn broadcast nên phải cấu hình DHCP Relay trên router.",
    "keywords": "DHCP, DORA, DHCP Relay, Application Layer",
    "trap": "Dù cấp phát IP, DHCP là dịch vụ tầng ỨNG DỤNG, không phải tầng mạng."
  },
  {
    "id": "FC-C4-05",
    "chapter": "C4",
    "topic": "NAT & PAT",
    "front": "So sánh nhanh 3 chế độ NAT: Static NAT, Dynamic NAT và PAT (NAT Overload)?",
    "hint": "Tỷ lệ ánh xạ IP và có dùng số hiệu cổng (port) hay không.",
    "back": "• Static NAT: ánh xạ cố định 1 IP riêng ↔ 1 IP công cộng (dùng cho server nội bộ cung cấp dịch vụ ra ngoài).\n• Dynamic NAT: dải IP riêng ↔ dải IP công cộng (không dùng port).\n• PAT (NAT Overload): ánh xạ (IP riêng, port) ↔ (IP công cộng, port) — cho phép nhiều host LAN dùng chung 1 IP công cộng.\n• Lợi ích chung: tiết kiệm IPv4 public, che giấu IP nội bộ, dễ đổi ISP.",
    "keywords": "Static NAT, Dynamic NAT, PAT, NAT Overload",
    "trap": "Khi gói phản hồi đi từ ngoài vào trong, PAT tra bảng NAT để đổi lại cả IP đích VÀ port đích."
  },
  {
    "id": "FC-C4-06",
    "chapter": "C4",
    "topic": "IPv4 Header & Phân mảnh",
    "front": "Đơn vị tính của Header Length, Total Length, Fragment Offset và quy tắc phân mảnh IPv4?",
    "hint": "Nhớ bộ số 4 – 1 – 8 byte.",
    "back": "• Header Length (4 bit): đơn vị 4 byte (min 20B, max 60B).\n• Total Length (16 bit): đơn vị 1 byte (max 65.535B).\n• Fragment Offset (13 bit): đơn vị 8 byte.\n• Flags (3 bit): Reserved | DF (cấm phân mảnh) | MF (1=còn mảnh, 0=mảnh cuối).\n• Payload mảnh không cuối = ⌊(MTU − Header)/8⌋ × 8.\n• Các mảnh chỉ được ghép lại (reassembly) tại host ĐÍCH.",
    "keywords": "IHL, MTU, Fragment Offset, DF, MF",
    "trap": "Quên làm tròn payload xuống bội số của 8 khi (MTU−Header) không chia hết cho 8."
  },
  {
    "id": "FC-C4-07",
    "chapter": "C4",
    "topic": "LPM & Quy trình Router",
    "front": "Trình bày nguyên tắc Longest Prefix Match (LPM) và quy trình 4 bước chuyển tiếp TTL trên router?",
    "hint": "Kiểm tra TTL trước khi tra bảng!",
    "back": "• B1: Nếu TTL = 1 hoặc TTL = 0 → hủy gói và báo lỗi ngay!\n• B2: Nếu TTL > 1 → mặt nạ hóa địa chỉ đích DA với các prefix trong bảng.\n• B3: Nếu nhiều mục khớp, chọn mục có mặt nạ /n LỚN NHẤT (LPM), đẩy ra cổng tương ứng và giảm TTL đi 1.\n• B4: Không khớp mục nào → kiểm tra default route 0.0.0.0/0 (có thì gửi + giảm TTL; không thì hủy và báo lỗi).",
    "keywords": "LPM, TTL, 0.0.0.0/0, Forwarding Table",
    "trap": "TTL = 1 đến router sẽ bị hủy ngay tại router đó, không giảm xuống 0 rồi gửi tiếp."
  },
  {
    "id": "FC-C4-08",
    "chapter": "C4",
    "topic": "IPv6 & ICMP",
    "front": "Nêu các cải tiến chính của IPv6, 3 loại địa chỉ IPv6 và cách ping/traceroute dùng ICMP?",
    "hint": "128 bit, header cố định, bỏ Broadcast, Type 11 Code 0.",
    "back": "• IPv6: 128 bit (8 nhóm hex, rút gọn '::'), 64 bit prefix + 64 bit Interface ID (EUI-64), header cố định đơn giản (bỏ checksum, router không phân mảnh, chuẩn IPSec). Dịch chuyển qua Tunneling (IPv6 trong IPv4).\n• 3 dạng: Unicast, Anycast (nút gần nhất), Multicast (ff00::/8). KHÔNG có Broadcast.\n• ICMP (nằm trên IP): ping dùng Echo Request/Reply tính RTT; traceroute tăng TTL = 1, 2, ... (3 gói/mức), router trung gian trả ICMP Type 11 Code 0 (Time Exceeded).",
    "keywords": "IPv6, Anycast, Tunneling, ICMP, Traceroute",
    "trap": "IPv6 không dùng Broadcast; ICMP tuy đóng gói trong IP nhưng vẫn thuộc tầng mạng."
  },
  {
    "id": "FC-C4-09",
    "chapter": "C4",
    "topic": "DV/RIP vs LS/OSPF",
    "front": "So sánh nhanh Distance Vector (RIP) và Link-State (OSPF) về thuật toán, metric, thông điệp & hạn chế?",
    "hint": "Bellman-Ford vs Dijkstra; hop count vs 100Mbps/BW.",
    "back": "• DV / RIP: phân tán (chỉ trao đổi với hàng xóm), Bellman-Ford: dx(y)=min{c(x,v)+dv(y)}. Metric = số hop. Chu kỳ 30s (max 25 mục/gói). Nhược điểm: Count-to-infinity khi cost tăng. Chống lặp: max 15 hop (16=∞), Split horizon, Poison reverse.\n• LS / OSPF: toàn cục (LSA flooding toàn vùng), chạy Dijkstra O(n²), O(nE) thông điệp. Metric mặc định = 100Mbps / BW. Chi phí bằng nhau → có thể cân bằng tải.",
    "keywords": "Bellman-Ford, Dijkstra, RIP, OSPF, Count-to-infinity",
    "trap": "Count-to-infinity xảy ra khi link xấu đi (cost tăng/đứt), không phải khi thêm link tốt."
  },
  {
    "id": "FC-C4-10",
    "chapter": "C4",
    "topic": "Định tuyến liên vùng BGP",
    "front": "Vì sao BGP dùng Path Vector thay vì DV/LS? Phân biệt eBGP, iBGP và 4 thông điệp BGP?",
    "hint": "TCP cổng 179; chính sách, chống loop, quảng bá có chọn lựa.",
    "back": "• 4 điểm khác DV: (1) Ưu tiên chính sách trước ngắn nhất; (2) Mang toàn bộ AS-path để chống loop; (3) Kết hợp đường đi không đầy đủ; (4) Quảng bá có chọn lựa (hot potato, không ép trung chuyển hộ).\n• eBGP: giữa 2 router biên khác AS. iBGP: giữa router biên và router cùng AS.\n• Giao vận: TCP cổng 179 (semipersistent).\n• 4 thông điệp: OPEN, UPDATE, KEEPALIVE, NOTIFICATION.",
    "keywords": "BGP, Path Vector, eBGP, iBGP, TCP 179",
    "trap": "RIP dùng UDP 520; OSPF chạy thẳng trên IP; BGP dùng TCP cổng 179!"
  },
  {
    "id": "FC-C5-01",
    "chapter": "C5",
    "topic": "Tầng con LLC & MAC",
    "front": "Phân biệt chức năng của 2 tầng con LLC và MAC trong tầng Liên kết dữ liệu?",
    "hint": "Slide 3: LLC quản lý luồng & giao thức tầng trên; MAC làm việc trực tiếp với khung tin và đường truyền.",
    "back": "• LLC (Logic Link Control): Kiểm soát luồng; dồn kênh, phân kênh các giao thức.\n• MAC (Media Access Control): Đóng gói dữ liệu; định địa chỉ vật lý (MAC); phát hiện và sửa lỗi; điều khiển truy nhập đường truyền.",
    "keywords": "LLC, MAC, kiểm soát luồng, dồn kênh, đóng gói, địa chỉ vật lý",
    "trap": "Đừng nhầm phát hiện/sửa lỗi hay đóng gói frame là việc của LLC — cả hai đều thuộc tầng con MAC."
  },
  {
    "id": "FC-C5-02",
    "chapter": "C5",
    "topic": "Địa chỉ MAC (48 bit)",
    "front": "Nêu các đặc điểm cốt lõi của địa chỉ MAC và địa chỉ quảng bá LAN?",
    "hint": "Slide 8: Độ dài, cơ quan quản lý, tính phân cấp và địa chỉ toàn chữ F.",
    "back": "• Dài 48 bit, do IEEE quản lý, gắn cố định cho từng cổng mạng (NIC).\n• Không thay đổi (địa chỉ vật lý), không phân cấp, có tính di động (không cần đổi khi chuyển sang mạng khác).\n• Địa chỉ broadcast LAN: FF-FF-FF-FF-FF-FF.",
    "keywords": "48 bit, IEEE, không phân cấp, di động, FF-FF-FF-FF-FF-FF",
    "trap": "Địa chỉ MAC KHÔNG phân cấp và gắn với cổng mạng, khác với địa chỉ IP (phân cấp, đổi theo mạng)."
  },
  {
    "id": "FC-C5-03",
    "chapter": "C5",
    "topic": "Mã vòng CRC",
    "front": "Tóm tắt quy trình tính và kiểm tra mã vòng CRC ở phía gửi và phía nhận?",
    "hint": "Slide 11–12: Đa thức sinh bậc k, thêm k bit 0, chia XOR.",
    "back": "• Phía gửi: chọn đa thức sinh bậc k → chuỗi P (k+1 bit). Thêm k bit 0 vào F được Fk. Chia modulo-2 (XOR) Fk cho P lấy phần dư R (k bit). Gửi FR = F ghép R.\n• Phía nhận: lấy FR chia cho P. Nếu chia hết (dư = 0) → đúng; nếu dư ≠ 0 (syndrome) → phát hiện lỗi (và sửa nếu được).",
    "keywords": "CRC, đa thức sinh, bậc k, modulo-2, syndrome, phần dư",
    "trap": "Chỉ thêm k bit 0 (bậc lớn nhất của G(x)), KHÔNG phải thêm bằng độ dài của P (k+1 bit)."
  },
  {
    "id": "FC-C5-04",
    "chapter": "C5",
    "topic": "Aloha & Slotted Aloha",
    "front": "So sánh Pure Aloha và Slotted Aloha về yêu cầu đồng bộ và xác suất thành công?",
    "hint": "Slide 20–21: Tỷ lệ hiệu suất gấp đôi (1/2e vs 1/e).",
    "back": "• Pure Aloha: truyền ngay khi có frame đầu; đụng độ thì truyền lại với xác suất p. Không cần đồng bộ thời gian. Hiệu suất cực đại ~18,4%.\n• Slotted Aloha: frame-time giống nhau và MỌI nút phải đồng bộ thời gian (chỉ truyền đầu khe). Hiệu suất cực đại ~36,8%.",
    "keywords": "Pure Aloha, Slotted Aloha, 18.4%, 36.8%, đồng bộ, frame-time",
    "trap": "Đừng đảo ngược hai con số: Slotted Aloha luôn cao gấp đôi (36,8% > 18,4%)."
  },
  {
    "id": "FC-C5-05",
    "chapter": "C5",
    "topic": "CSMA, CSMA/CD & CSMA/CA",
    "front": "Phân biệt nguyên lý của CSMA, CSMA/CD và CSMA/CA?",
    "hint": "Slide 22–25: \"Nghe trước khi nói\", \"Nghe khi nói\", \"RTS–CTS\".",
    "back": "• CSMA: \"nghe trước khi nói\" (vẫn đụng độ do trễ lan truyền).\n• CSMA/CD (Ethernet): \"nghe trong khi nói\"; khi đụng độ → dừng truyền, phát JAM, tăng attempts, backoff chờ truyền lại (giảm xác suất p).\n• CSMA/CA (WLAN 802.11): tránh xung đột bằng thỏa thuận RTS–CTS trước khi truyền.",
    "keywords": "CSMA/CD, CSMA/CA, JAM, backoff, RTS-CTS, trễ lan truyền",
    "trap": "Ethernet dùng CSMA/CD (phát hiện đụng độ), WLAN dùng CSMA/CA (tránh đụng độ)."
  },
  {
    "id": "FC-C5-06",
    "chapter": "C5",
    "topic": "Token Passing",
    "front": "Cơ chế quay vòng Token Passing hoạt động thế nào và khác nhau giữa Token Ring với Token Bus?",
    "hint": "Slide 27–28: Thẻ bài rỗi/bận; vòng vật lý vs vòng logic.",
    "back": "• Nút nhận thẻ bài rỗi → đổi bit trạng thái sang bận, đóng dữ liệu vào frame (thẻ bài thành tiêu đề) → nút đích sao chép dữ liệu và trả frame về nguồn → nút nguồn đặt lại thẻ bài rỗi.\n• Token Ring: vòng luân chuyển vật lý. Token Bus: vòng luân chuyển logic.",
    "keywords": "Token Ring, Token Bus, thẻ bài rỗi, vòng vật lý, vòng logic, AC 8 bit",
    "trap": "Trong Access Control (8 bit) có: ưu tiên 3 bit, trạng thái thẻ bài 1 bit, giám sát 1 bit."
  },
  {
    "id": "FC-C5-07",
    "chapter": "C5",
    "topic": "Switch & Chế độ chuyển mạch",
    "front": "Quy tắc tự học, chuyển tiếp và 4 chế độ chuyển mạch của Switch?",
    "hint": "Slide 29–33: Học MAC nguồn; lọc/chuyển tiếp/quảng bá; Store-and-forward, Cut-through, Fragment-free.",
    "back": "• Bảng MAC: <MAC, interface, TTL>. Học MAC NGUỒN khi chưa có hoặc đổi cổng.\n• Tra MAC ĐÍCH: tìm thấy & khác cổng vào → chuyển tiếp; trùng cổng vào → hủy (filter); chưa thấy → flood.\n• 4 chế độ: Store-and-forward (kiểm tra đủ frame), Cut-through (chuyển ngay khi đọc đích), Fragment-free (kiểm tra 64B đầu), Adaptive.",
    "keywords": "MAC Table, tự học, flood, Store-and-forward, Cut-through, Fragment-free",
    "trap": "Switch học MAC NGUỒN nhưng chuyển tiếp dựa trên MAC ĐÍCH."
  },
  {
    "id": "FC-C5-08",
    "chapter": "C5",
    "topic": "ARP & Chuyển tiếp liên LAN",
    "front": "Khi gói tin đi từ Host A qua Router R sang Host B ở LAN khác, IP và MAC thay đổi thế nào?",
    "hint": "Slide 36–43: So sánh hành vi đầu-cuối (IP) và từng chặng (MAC).",
    "back": "• ARP Table: <IP, MAC, TTL>. Request gửi broadcast; Reply gửi unicast.\n• Chặng A→R: IP (A→B), MAC (A → cổng LAN1 của R).\n• Chặng R→B: IP vẫn GIỮ NGUYÊN (A→B), MAC đổi thành (cổng LAN2 của R → B).",
    "keywords": "ARP, IP không đổi, MAC đổi từng chặng, broadcast, default router",
    "trap": "Gửi ra ngoài LAN thì MAC đích ban đầu là MAC của Router mặc định (chứ không phải MAC của Host B). Chú ý Slide 42 có lỗi chữ nhỏ (\"MAC nguồn là của B\"), đúng phải là MAC cổng LAN2 của R."
  },
  {
    "id": "FC-C5-09",
    "chapter": "C5",
    "topic": "Ethernet 802.3 & VLAN 802.1Q",
    "front": "Cấu trúc khung Ethernet 802.3 và 4 byte thẻ VLAN 802.1Q gồm những trường nào?",
    "hint": "Slide 48 & 52: 8 + 6 + 6 + 2 + payload + 4; tag 81-00 + 12-bit VLAN ID.",
    "back": "• Ethernet 802.3: Preamble (8B), Dest MAC (6B), Src MAC (6B), Type (2B), Payload, CRC (4B) → overhead 26B (không tính Preamble là 18B).\n• 802.1Q VLAN tag (4B): TPID 2B (81-00) + TCI 2B (12-bit VLAN ID + 3-bit priority) và tính lại CRC.\n• Access link (1 VLAN, gỡ tag) vs Trunk link (nhiều VLAN).",
    "keywords": "Preamble 8B, 802.1Q, 81-00, 12-bit VLAN ID, Access link, Trunk link",
    "trap": "1 VLAN = 1 broadcast domain (không phải collision domain). Switch gắn/giữ tag trên Trunk, gỡ tag khi ra Access."
  },
  {
    "id": "FC-C5-10",
    "chapter": "C5",
    "topic": "WLAN 802.11 & Mô hình triển khai",
    "front": "Tóm tắt các chuẩn WLAN 802.11 trên slide và 3 mô hình Ad-hoc, BSS, ESS?",
    "hint": "Slide 56–60: a (5GHz/54), b (2.4GHz/11), g (2.4GHz/54); peer-to-peer vs AP.",
    "back": "• Chuẩn: 802.11 Infrared (1–4 Mbps), 802.11a (5 GHz, 54 Mbps), 802.11b (2,4 GHz, 11 Mbps), 802.11g (2,4 GHz, 54 Mbps). Lớp MAC dùng FDM/CDM & CSMA/CA.\n• Ad-hoc: ngang cấp peer-to-peer, không cần AP.\n• BSS: có AP điều khiển cell (các cell chồng lấn 10–15%).\n• ESS: tập hợp nhiều BSS.",
    "keywords": "802.11a, 802.11b, 802.11g, Ad-hoc, BSS, ESS, Access Point",
    "trap": "802.11a và 802.11g cùng 54 Mbps nhưng khác băng tần (a: 5 GHz, g: 2,4 GHz)."
  }
];
