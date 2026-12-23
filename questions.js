const quizData = [
    {
        "id": "spqm-pdf-01",
        "q": "What is a software process?",
        "code": "",
        "o": [
            "A set of activities used to develop and maintain software",
            "A programming language",
            "A hardware device",
            "A finished application"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Quy trình phần mềm tập hợp những hoạt động phát triển và bảo trì phần mềm.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 1. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-02",
        "q": "Which activity identifies what users need?",
        "code": "",
        "o": [
            "Deployment",
            "Data backup",
            "Requirements analysis",
            "Code compilation"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Phân tích yêu cầu làm rõ nhu cầu của người dùng trước khi triển khai.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 2. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-03",
        "q": "Which activity checks whether software meets its requirements?",
        "code": "",
        "o": [
            "Hardware purchasing",
            "Recruitment",
            "Budget approval",
            "Software testing"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Kiểm thử kiểm tra hành vi phần mềm so với yêu cầu. Verification rộng hơn và còn có thể gồm rà soát hoặc phân tích.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 3. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-04",
        "q": "What is a key feature of an iterative process?",
        "code": "",
        "o": [
            "Development proceeds through repeated cycles",
            "All work occurs in one activity",
            "Testing is permanently excluded",
            "Requirements are never reviewed"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Quy trình lặp phát triển qua nhiều vòng, dùng kết quả và phản hồi từ vòng trước để điều chỉnh vòng sau.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 4. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-05",
        "q": "Why should a software process be documented?",
        "code": "",
        "o": [
            "To avoid collecting feedback",
            "To guarantee zero defects",
            "To make activities and responsibilities clear",
            "To eliminate all communication"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Tài liệu cho biết mỗi hoạt động cần thực hiện thế nào và ai chịu trách nhiệm.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 5. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-06",
        "q": "What is the main goal of software process improvement?",
        "code": "",
        "o": [
            "Increase unnecessary paperwork",
            "Remove all quality checks",
            "Improve process effectiveness and efficiency",
            "Replace every employee"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Cải tiến quy trình nâng hiệu quả đạt mục tiêu và giảm nguồn lực lãng phí.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 6. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-07",
        "q": "Which is a potential benefit of process improvement?",
        "code": "",
        "o": [
            "Longer delays",
            "Reduced rework",
            "More avoidable defects",
            "Less predictable delivery"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Quy trình tốt phát hiện sai sót sớm và giảm số việc phải làm lại.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 7. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-08",
        "q": "Why establish a baseline before improvement?",
        "code": "",
        "o": [
            "To select a programming language",
            "To compare performance before and after changes",
            "To avoid measuring results",
            "To eliminate project goals"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Baseline ghi nhận hiệu suất ban đầu để so sánh với số liệu sau cải tiến.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 8. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-09",
        "q": "Which measure can indicate improved product quality?",
        "code": "",
        "o": [
            "More meetings",
            "Lower defect density",
            "More office space",
            "Higher electricity usage"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Mật độ lỗi thấp hơn có thể cho thấy chất lượng tăng nếu cách đo và đơn vị kích thước giữ nhất quán.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 9. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-10",
        "q": "Why involve employees in improvement?",
        "code": "",
        "o": [
            "They can eliminate all risks",
            "They understand daily work and can support changes",
            "They make measurement unnecessary",
            "They replace customer feedback"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Nhân viên hiểu các vướng mắc trong công việc hằng ngày và trực tiếp áp dụng thay đổi.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 10. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-11",
        "q": "What is the primary purpose of CMMI?",
        "code": "",
        "o": [
            "Define a programming syntax",
            "Manage computer hardware",
            "Guide process and performance improvement",
            "Provide a database engine"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "CMMI hướng dẫn cải tiến quy trình, năng lực và hiệu suất của tổ chức.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 11. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-12",
        "q": "In the traditional five-level CMMI maturity sequence, what is Level 1?",
        "code": "",
        "o": [
            "Defined",
            "Initial",
            "Optimizing",
            "Managed"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Trong dãy năm mức truyền thống, Level 1 là Initial.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 12. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-13",
        "q": "Which maturity level emphasizes managed project processes?",
        "code": "",
        "o": [
            "Level 3 – Defined",
            "Level 1 – Initial",
            "Level 5 – Optimizing",
            "Level 2 – Managed"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Level 2 là Managed. Quy trình được lập kế hoạch, theo dõi và kiểm soát ở cấp dự án.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 13. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-14",
        "q": "Which maturity level emphasizes organization-wide standard processes?",
        "code": "",
        "o": [
            "Level 2 – Managed",
            "Level 3 – Defined",
            "Level 4 – Quantitatively Managed",
            "Level 1 – Initial"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Level 3 là Defined. Các dự án sử dụng và điều chỉnh quy trình chuẩn của tổ chức.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 14. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-15",
        "q": "Which maturity level emphasizes continuous improvement?",
        "code": "",
        "o": [
            "Level 3 – Defined",
            "Level 5 – Optimizing",
            "Level 2 – Managed",
            "Level 1 – Initial"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Level 5 là Optimizing. Mức này nhấn mạnh cải tiến liên tục.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 15. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-16",
        "q": "What does ITIL primarily support?",
        "code": "",
        "o": [
            "Database normalization",
            "Programming language design",
            "IT service management",
            "Hardware manufacturing"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "ITIL cung cấp hướng dẫn thực hành quản lý dịch vụ CNTT (ITSM).",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 16. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-17",
        "q": "What is the main objective of incident management?",
        "code": "",
        "o": [
            "Approve annual budgets",
            "Find every root cause before restoring service",
            "Restore normal service as quickly as possible",
            "Design new hardware"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Incident Management ưu tiên khôi phục hoạt động dịch vụ bình thường càng sớm càng tốt.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 17. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-18",
        "q": "What is the focus of problem management?",
        "code": "",
        "o": [
            "Identify and manage causes of incidents",
            "Create marketing campaigns",
            "Record employee attendance",
            "Increase service interruptions"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Problem Management tìm và quản lý nguyên nhân để giảm khả năng hoặc tác động của sự cố.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 18. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-19",
        "q": "Which is an example of a service request?",
        "code": "",
        "o": [
            "A network outage interrupts service",
            "A database becomes unavailable",
            "A server unexpectedly crashes",
            "A user requests a standard password reset"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Yêu cầu đặt lại mật khẩu theo quy trình chuẩn là service request. Mất dịch vụ ngoài dự kiến là incident.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 19. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-20",
        "q": "Why is continual improvement important in ITIL?",
        "code": "",
        "o": [
            "To remove service measurement",
            "To prevent all service changes",
            "To align services and practices with changing needs",
            "To ignore customer feedback"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Cải tiến liên tục giúp dịch vụ và thực hành thích ứng với nhu cầu thay đổi.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 20. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-21",
        "q": "What does COBIT primarily provide?",
        "code": "",
        "o": [
            "A programming framework",
            "A framework for governance and management of enterprise information and technology",
            "A testing language",
            "A database engine"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "COBIT cung cấp khung quản trị và quản lý thông tin, công nghệ ở cấp doanh nghiệp.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 21. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-22",
        "q": "Which activity belongs primarily to governance?",
        "code": "",
        "o": [
            "Execute a unit test",
            "Install a printer",
            "Evaluate stakeholder needs and direct priorities",
            "Fix a software bug"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Quản trị đánh giá nhu cầu của các bên liên quan, định hướng ưu tiên và giám sát kết quả.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 22. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-23",
        "q": "Which activity belongs primarily to management?",
        "code": "",
        "o": [
            "Set governing-body direction",
            "Plan and execute activities aligned with governance direction",
            "Replace all business objectives",
            "Ignore performance monitoring"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Quản lý lập kế hoạch và thực hiện công việc theo định hướng đã được xác lập.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 23. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-24",
        "q": "Why should IT objectives align with business goals?",
        "code": "",
        "o": [
            "To avoid risk management",
            "To ensure technology supports organizational value",
            "To increase complexity",
            "To eliminate accountability"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Gắn mục tiêu CNTT với mục tiêu kinh doanh giúp công nghệ đóng góp vào giá trị của tổ chức.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 24. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-25",
        "q": "Which is an example of an IT control?",
        "code": "",
        "o": [
            "Delete all audit records",
            "Require authorization before granting system access",
            "Allow unrestricted access",
            "Disable all reviews"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Yêu cầu phê duyệt trước khi cấp quyền là một biện pháp kiểm soát truy cập.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 25. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-26",
        "q": "What is the main focus of the ISO 9000 family?",
        "code": "",
        "o": [
            "Computer graphics",
            "Quality management systems",
            "Network routing",
            "Programming syntax"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Họ tiêu chuẩn ISO 9000 tập trung vào hệ thống quản lý chất lượng (QMS).",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 26. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-27",
        "q": "Which standard specifies certifiable quality management system requirements?",
        "code": "",
        "o": [
            "ISO 9001",
            "ISO 31000",
            "ISO 9000",
            "ISO 9004"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "ISO 9001 quy định các yêu cầu để đánh giá chứng nhận hệ thống quản lý chất lượng.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 27. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-28",
        "q": "What is a key quality management principle?",
        "code": "",
        "o": [
            "Avoiding feedback",
            "Customer focus",
            "Ignoring evidence",
            "Removing accountability"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Tập trung vào khách hàng là một nguyên tắc quản lý chất lượng.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 28. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-29",
        "q": "Why conduct an internal quality audit?",
        "code": "",
        "o": [
            "To replace all testing",
            "To avoid documenting findings",
            "To guarantee no defects forever",
            "To evaluate conformity and identify improvement opportunities"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Đánh giá nội bộ kiểm tra sự phù hợp và tìm cơ hội cải tiến hệ thống quản lý.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 29. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-30",
        "q": "What is the purpose of corrective action?",
        "code": "",
        "o": [
            "Hide a defect",
            "Eliminate the cause of a nonconformity to prevent recurrence",
            "Ignore a complaint",
            "Increase unnecessary work"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Hành động khắc phục xử lý nguyên nhân của điểm không phù hợp để tránh tái diễn.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 30. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-31",
        "q": "What is the main objective of Six Sigma?",
        "code": "",
        "o": [
            "Increase process variation",
            "Increase rework",
            "Remove all data collection",
            "Reduce defects and process variation"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Six Sigma chú trọng giảm lỗi và độ biến thiên của quy trình bằng dữ liệu.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 31. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-32",
        "q": "What does the D in DMAIC represent?",
        "code": "",
        "o": [
            "Design",
            "Deploy",
            "Define",
            "Delete"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "DMAIC là Define, Measure, Analyze, Improve, Control.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 32. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-33",
        "q": "In which DMAIC phase is baseline performance collected?",
        "code": "",
        "o": [
            "Improve",
            "Define",
            "Control",
            "Measure"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Measure thu thập dữ liệu để xác lập mức hiệu suất hiện tại.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 33. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-34",
        "q": "Which DMAIC phase investigates root causes?",
        "code": "",
        "o": [
            "Analyze",
            "Define",
            "Control",
            "Improve"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Analyze dùng dữ liệu để nhận diện và kiểm chứng nguyên nhân gốc.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 34. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-35",
        "q": "Which DMAIC phase helps sustain improvements?",
        "code": "",
        "o": [
            "Measure",
            "Define",
            "Analyze",
            "Control"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Control theo dõi và chuẩn hóa cách làm mới để duy trì kết quả cải tiến.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 35. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-36",
        "q": "What should a team do first when organizing improvement work?",
        "code": "",
        "o": [
            "Implement random changes",
            "Purchase tools without analysis",
            "Stop collecting feedback",
            "Identify objectives, stakeholders and process issues"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Trước khi chọn giải pháp, xác định mục tiêu, bên liên quan và vấn đề của quy trình.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 36. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-37",
        "q": "Which criteria help prioritize improvement opportunities?",
        "code": "",
        "o": [
            "Employee names",
            "Business impact and implementation effort",
            "Office location",
            "Alphabetical order only"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "So sánh tác động kinh doanh với công sức triển khai để chọn việc ưu tiên.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 37. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-38",
        "q": "What should a process design clearly define?",
        "code": "",
        "o": [
            "Only the software price",
            "Activities, roles, inputs and outputs",
            "Only the project name",
            "Only the office location"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Thiết kế quy trình làm rõ hoạt động, vai trò, đầu vào và đầu ra.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 38. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-39",
        "q": "Which tool helps visualize the sequence of process activities?",
        "code": "",
        "o": [
            "Payroll report",
            "Invoice",
            "Flowchart",
            "Contact list"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Lưu đồ (flowchart) biểu diễn trình tự hoạt động và các điểm quyết định.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 39. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-40",
        "q": "What is the purpose of process assessment?",
        "code": "",
        "o": [
            "Remove all documentation",
            "Hide process problems",
            "Avoid stakeholder involvement",
            "Identify strengths, weaknesses and gaps"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Đánh giá quy trình xác định điểm mạnh, điểm yếu và khoảng cách cần cải thiện.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 40. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-41",
        "q": "Which is useful evidence for a process assessment?",
        "code": "",
        "o": [
            "Random numbers",
            "Unrelated advertisements",
            "Project records and interviews",
            "Unsupported guesses"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Hồ sơ dự án và phỏng vấn cung cấp bằng chứng về quy trình thực tế.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 41. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-42",
        "q": "What should an improvement plan include?",
        "code": "",
        "o": [
            "Only a list of complaints",
            "Only a project logo",
            "Actions, owners, deadlines and success measures",
            "Unassigned tasks without dates"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Kế hoạch cải tiến cần hành động cụ thể, người phụ trách, hạn và thước đo kết quả.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 42. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-43",
        "q": "Which is a measurable improvement objective?",
        "code": "",
        "o": [
            "Avoid all deadlines",
            "Reduce escaped defects by 20% within three months",
            "Make everything better someday",
            "Improve without collecting data"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Giảm 20% lỗi lọt trong ba tháng có chỉ số, mức mục tiêu và thời hạn để kiểm chứng.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 43. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-44",
        "q": "How can a team evaluate whether an improvement worked?",
        "code": "",
        "o": [
            "Ignore previous performance",
            "Count meetings only",
            "Compare current metrics with the baseline and target",
            "Change metrics after every result"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "So sánh chỉ số hiện tại với mốc ban đầu và mục tiêu để biết đã cải thiện bao nhiêu.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 44. Đáp án theo phương án in đậm."
    },
    {
        "id": "spqm-pdf-45",
        "q": "Which metric measures the proportion of defects found after release?",
        "code": "",
        "o": [
            "Number of office desks",
            "Number of developers",
            "Escaped defect percentage",
            "Project name length"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Escaped defect percentage đo tỷ lệ lỗi được phát hiện sau phát hành theo phạm vi đo đã xác định.",
        "sourceNote": "SPQM_Multiple_Choice.pdf, câu 45. Đáp án theo phương án in đậm."
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = quizData;
}
