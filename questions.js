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
    },
    {
        "id": "se433cis-003",
        "q": "What is the main output of requirements analysis?",
        "code": "",
        "o": [
            "Requirements specification",
            "Executable code",
            "User training plan",
            "Server logs"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Phân tích yêu cầu tạo cơ sở cho bản đặc tả yêu cầu, mô tả điều hệ thống cần thực hiện. Mã thực thi thuộc giai đoạn triển khai.",
        "tip": "Requirements analysis → Requirements specification.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-004",
        "q": "Which model follows sequential phases with limited iteration?",
        "code": "",
        "o": [
            "Spiral",
            "Waterfall",
            "Scrum",
            "Incremental"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Waterfall tổ chức công việc theo các giai đoạn tuần tự, với khả năng lặp lại hạn chế trong mô hình mô tả ở đề.",
        "tip": "Sequential phases → Waterfall.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-005",
        "q": "Which model delivers software in multiple usable releases?",
        "code": "",
        "o": [
            "Big Bang",
            "Waterfall only",
            "Incremental development",
            "Code-and-fix"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Incremental development bàn giao sản phẩm theo các phần tăng trưởng có thể sử dụng được, thay vì đợi một lần bàn giao duy nhất.",
        "tip": "Multiple usable releases → Incremental development.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-006",
        "q": "What is a major limitation of the Waterfall model?",
        "code": "",
        "o": [
            "No documentation",
            "Difficulty accommodating late requirement changes",
            "No testing phase",
            "No project planning"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Các giai đoạn tuần tự của Waterfall khiến thay đổi yêu cầu muộn thường kéo theo việc làm lại nhiều sản phẩm đã hoàn thành. Mô hình vẫn có tài liệu, kiểm thử và kế hoạch.",
        "tip": "Waterfall + limitation → late requirement changes.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-008",
        "q": "Which statement best describes validation?",
        "code": "",
        "o": [
            "Are we building the product right?",
            "Are we building the right product?",
            "Is the code formatted?",
            "Is the server online?"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Validation xem sản phẩm có giải quyết đúng nhu cầu sử dụng hay không. Cụm building the right product phân biệt với verification là building the product right.",
        "tip": "Validation → right product; Verification → product right.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-009",
        "q": "What is the purpose of software architecture design?",
        "code": "",
        "o": [
            "Define high-level components and their relationships",
            "Write user manuals only",
            "Eliminate all defects",
            "Estimate salaries"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Thiết kế kiến trúc xác định cấu trúc tổng thể, các thành phần cấp cao và quan hệ giữa chúng; không thể tự bảo đảm loại bỏ mọi lỗi.",
        "tip": "Architecture → components + relationships.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-010",
        "q": "Which artifact records changes and versions of source code?",
        "code": "",
        "o": [
            "Risk matrix",
            "Version control repository",
            "Invoice",
            "Organizational chart"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Kho quản lý phiên bản lưu lịch sử thay đổi và các phiên bản mã nguồn. Risk matrix dùng cho rủi ro, không quản lý phiên bản code.",
        "tip": "Changes and versions of source code → Version control repository.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-011",
        "q": "Which testing level examines individual functions or classes?",
        "code": "",
        "o": [
            "Acceptance testing",
            "System testing",
            "Unit testing",
            "Deployment testing"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Unit testing tập trung vào đơn vị nhỏ như hàm hoặc lớp, giúp kiểm tra hành vi của từng đơn vị trước khi xét toàn hệ thống.",
        "tip": "Individual functions/classes → Unit testing.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-012",
        "q": "Which testing level focuses on interactions among components?",
        "code": "",
        "o": [
            "Integration testing",
            "Unit testing",
            "Static analysis",
            "User training"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Integration testing kiểm tra tương tác và giao tiếp giữa các thành phần khi chúng được kết hợp với nhau.",
        "tip": "Interactions among components → Integration testing.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-013",
        "q": "What is a key objective of software maintenance?",
        "code": "",
        "o": [
            "Prevent all future changes",
            "Modify software after delivery to fix or improve it",
            "Replace all developers",
            "Stop monitoring defects"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Bảo trì diễn ra sau bàn giao để sửa lỗi, thích nghi hoặc cải thiện phần mềm. Bảo trì không có nghĩa ngăn mọi thay đổi.",
        "tip": "After delivery + fix/improve → Maintenance.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-014",
        "q": "Which is a functional requirement?",
        "code": "",
        "o": [
            "Response time below two seconds",
            "Encrypt data at rest",
            "Users can reset passwords",
            "99.9% availability"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Cho phép người dùng đặt lại mật khẩu là một chức năng hệ thống cung cấp. Các lựa chọn về thời gian đáp ứng và độ sẵn sàng nêu thuộc tính chất lượng.",
        "tip": "Functional → hệ thống làm được việc gì.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-015",
        "q": "Which is a non-functional requirement?",
        "code": "",
        "o": [
            "Create a customer account",
            "Generate a receipt",
            "Search products",
            "Support 1,000 concurrent users"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Hỗ trợ 1.000 người dùng đồng thời mô tả năng lực hoặc hiệu năng của hệ thống, không phải một thao tác nghiệp vụ như tạo tài khoản hay tìm kiếm.",
        "tip": "Concurrent users → Non-functional requirement.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-016",
        "q": "Why is traceability important?",
        "code": "",
        "o": [
            "It replaces testing",
            "It links requirements to design, code, and tests",
            "It removes the need for documentation",
            "It guarantees zero defects"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Traceability liên kết yêu cầu với thiết kế, mã và kiểm thử để kiểm tra độ bao phủ và đánh giá ảnh hưởng khi thay đổi. Nó không thay thế kiểm thử.",
        "tip": "Traceability → links requirements, design, code, tests.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-017",
        "q": "Which approach explicitly addresses risks in repeated cycles?",
        "code": "",
        "o": [
            "Waterfall",
            "V-model",
            "Spiral model",
            "Big Bang"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Spiral phát triển theo các vòng lặp có chú trọng xác định và xử lý rủi ro. Chính yếu tố rủi ro lặp lại là dấu hiệu phân biệt trong đề.",
        "tip": "Risks + repeated cycles → Spiral.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-018",
        "q": "In the V-model, test planning is closely associated with what?",
        "code": "",
        "o": [
            "Development stages",
            "Payroll",
            "Hardware disposal",
            "Marketing campaigns"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "V-model liên hệ các hoạt động kiểm thử với các giai đoạn phát triển tương ứng, hỗ trợ lập kế hoạch kiểm thử sớm.",
        "tip": "V-model → development stages đi cùng test planning.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-019",
        "q": "Which metric directly describes defect density?",
        "code": "",
        "o": [
            "Defects per unit of software size",
            "Number of meetings",
            "Total staff salary",
            "Number of customers"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Defect density là số lỗi trên một đơn vị kích thước phần mềm, ví dụ số lỗi trên một nghìn dòng mã. Chỉ đếm số lỗi chưa thể hiện mật độ nếu không có kích thước.",
        "tip": "Density → defects / software size.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-020",
        "q": "Which activity ensures changes are evaluated and controlled?",
        "code": "",
        "o": [
            "Change management",
            "Random refactoring",
            "Unreviewed deployment",
            "Informal coding"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Change management giúp thay đổi được ghi nhận, đánh giá và kiểm soát trước khi thực hiện; triển khai không xem xét đi ngược mục tiêu đó.",
        "tip": "Evaluated and controlled changes → Change management.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-022",
        "q": "Which cycle is commonly used for continuous improvement?",
        "code": "",
        "o": [
            "PDCA",
            "FIFO",
            "HTTP",
            "CRUD"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "PDCA gồm Plan, Do, Check, Act: lập kế hoạch, thực hiện, kiểm tra và điều chỉnh để tiếp tục cải tiến.",
        "tip": "Continuous improvement → PDCA.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-023",
        "q": "In PDCA, what does Check involve?",
        "code": "",
        "o": [
            "Implementing the plan",
            "Measuring results against objectives",
            "Hiring staff",
            "Writing new code only"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Check đo lường, xem xét kết quả so với mục tiêu. Thực hiện kế hoạch thuộc bước Do, còn điều chỉnh thuộc Act.",
        "tip": "Check → measuring results against objectives.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-026",
        "q": "Which level emphasizes statistical and quantitative management of performance?",
        "code": "",
        "o": [
            "Level 1",
            "Level 2",
            "Level 3",
            "Level 4"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Trong các mức trưởng thành CMMI, Level 4 là Quantitatively Managed, nhấn mạnh quản lý hiệu suất bằng định lượng và phương pháp thống kê.",
        "tip": "Statistical/quantitative management → Level 4.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-027",
        "q": "What is the purpose of a CMMI appraisal?",
        "code": "",
        "o": [
            "Evaluate implementation against model practices and identify strengths/gaps",
            "Guarantee zero defects",
            "Replace customer testing",
            "Approve a product license"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "CMMI appraisal đánh giá việc áp dụng các thực hành của mô hình, xác định điểm mạnh và khoảng thiếu để cải tiến. Nó không bảo đảm sản phẩm không có lỗi.",
        "tip": "Appraisal → evaluate practices + strengths/gaps.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-028",
        "q": "Which activity best demonstrates requirements management?",
        "code": "",
        "o": [
            "Tracking requirement changes and maintaining traceability",
            "Writing code without approval",
            "Ignoring stakeholder feedback",
            "Skipping acceptance criteria"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Quản lý yêu cầu bao gồm theo dõi thay đổi và duy trì khả năng truy vết, giúp các bên biết tác động của yêu cầu mới hoặc được sửa.",
        "tip": "Requirements management → changes + traceability.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-029",
        "q": "What is a process asset?",
        "code": "",
        "o": [
            "A reusable organizational process template, guideline, or checklist",
            "A physical server only",
            "A customer invoice",
            "An untracked bug"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Process asset là tài sản quy trình có thể tái sử dụng như mẫu biểu, hướng dẫn hoặc checklist của tổ chức; không chỉ là thiết bị vật lý.",
        "tip": "Process asset → reusable template/guideline/checklist.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-030",
        "q": "What is a common mistake when implementing CMMI?",
        "code": "",
        "o": [
            "Using evidence to improve decisions",
            "Treating documentation as the goal instead of improving performance",
            "Training process owners",
            "Reviewing outcomes"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Xem tài liệu là đích đến thay vì công cụ cải thiện hiệu suất là lỗi triển khai CMMI. Các lựa chọn còn lại hỗ trợ quản lý và cải tiến thực chất.",
        "tip": "Common mistake → documentation as the goal.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-031",
        "q": "What is the purpose of Sprint Planning?",
        "code": "",
        "o": [
            "Plan why, what, and how for the Sprint",
            "Approve annual budgets",
            "Conduct a final audit",
            "Replace the Product Backlog"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Sprint Planning làm rõ lý do Sprint có giá trị, công việc sẽ làm và cách thực hiện. Nó không thay thế Product Backlog.",
        "tip": "Sprint Planning → why, what, how.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-032",
        "q": "What is the purpose of the Sprint Review?",
        "code": "",
        "o": [
            "Inspect the outcome and adapt the Product Backlog",
            "Evaluate employee salaries",
            "Assign blame for defects",
            "Approve timesheets"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Sprint Review kiểm tra kết quả Sprint với các bên liên quan và xác định điều chỉnh tiếp theo, gồm điều chỉnh Product Backlog.",
        "tip": "Sprint Review → inspect outcome + adapt backlog.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-033",
        "q": "What is the Scrum commitment for the Product Backlog?",
        "code": "",
        "o": [
            "Definition of Done",
            "Sprint Goal",
            "Product Goal",
            "Release Plan"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Cam kết gắn với Product Backlog là Product Goal. Sprint Goal gắn với Sprint Backlog; Definition of Done gắn với Increment.",
        "tip": "Product Backlog → Product Goal.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-034",
        "q": "What is the Scrum commitment for the Increment?",
        "code": "",
        "o": [
            "Product Goal",
            "Sprint Goal",
            "Definition of Done",
            "Velocity"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Definition of Done là cam kết về trạng thái chất lượng cần đạt để công việc trở thành một phần của Increment.",
        "tip": "Increment → Definition of Done.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-035",
        "q": "What happens to work that does not meet the Definition of Done?",
        "code": "",
        "o": [
            "It becomes part of the Increment",
            "It is not part of the Increment",
            "It is automatically released",
            "It counts as completed"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Công việc chưa đạt Definition of Done không được tính là một phần của Increment. Không được coi là hoàn thành chỉ vì đã hết Sprint.",
        "tip": "Not Done → not part of Increment.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-036",
        "q": "Who may cancel a Sprint?",
        "code": "",
        "o": [
            "Scrum Master",
            "Developers",
            "Product Owner",
            "Any stakeholder"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Theo Scrum, chỉ Product Owner có quyền hủy Sprint. Việc hủy có thể xảy ra nếu Sprint Goal trở nên lỗi thời.",
        "tip": "Cancel a Sprint → Product Owner.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-037",
        "q": "Which statement about Scrum Teams is correct?",
        "code": "",
        "o": [
            "They must have separate testing subteams",
            "They are cross-functional and self-managing",
            "They require a project manager role",
            "They never interact with stakeholders"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Scrum Team có đầy đủ kỹ năng cần thiết để tạo giá trị và tự quản lý cách tổ chức công việc; không bắt buộc có nhóm kiểm thử tách riêng.",
        "tip": "Scrum Team → cross-functional + self-managing.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-038",
        "q": "What is an Increment?",
        "code": "",
        "o": [
            "A concrete step toward the Product Goal that meets the Definition of Done",
            "A list of unestimated ideas",
            "A project contract",
            "A meeting agenda"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Increment là bước tiến cụ thể hướng tới Product Goal và phải đạt Definition of Done. Một danh sách ý tưởng hay biên bản họp không đáp ứng điều này.",
        "tip": "Increment → concrete step + Product Goal + Done.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-039",
        "q": "Which Scrum event is designed for stakeholders to discuss product progress with the Scrum Team?",
        "code": "",
        "o": [
            "Daily Scrum",
            "Sprint Review",
            "Sprint Retrospective",
            "Sprint Planning"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Sprint Review là dịp Scrum Team và các bên liên quan cùng xem kết quả, thảo luận tiến độ sản phẩm và bước tiếp theo. Daily Scrum tập trung vào Developers.",
        "tip": "Stakeholders + product progress → Sprint Review.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-040",
        "q": "When does a new Sprint start?",
        "code": "",
        "o": [
            "Immediately after the previous Sprint concludes",
            "Only after a quarterly approval",
            "After a two-week break",
            "Whenever the Scrum Master chooses"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Sprint mới bắt đầu ngay sau khi Sprint trước kết thúc, tạo nhịp phát triển liên tục; không có khoảng nghỉ hai tuần bắt buộc.",
        "tip": "New Sprint → immediately after previous Sprint.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-041",
        "q": "What does CMMI stand for?",
        "code": "",
        "o": [
            "Computer Management Maturity Integration",
            "Capability Maturity Model Integration",
            "Capability Management Method Integration",
            "Computer Maturity Model Improvement"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "CMMI viết tắt của Capability Maturity Model Integration, một mô hình giúp tổ chức đánh giá và cải thiện năng lực thực hiện.",
        "tip": "Nhớ bốn chữ: Capability → Maturity → Model → Integration.",
        "sourceNote": "CMMI, câu 1 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-043",
        "q": "How many maturity levels are defined in the traditional CMMI staged representation?",
        "code": "",
        "o": [
            "Three",
            "Four",
            "Five",
            "Six"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Cách phân mức trưởng thành truyền thống được hỏi ở đây có năm mức từ 1 đến 5. Tài liệu CMMI hiện hành còn mô tả Maturity Level 0 (Incomplete), nên cần chú ý chữ traditional trong câu hỏi.",
        "tip": "Traditional staged → 1 đến 5.",
        "sourceNote": "CMMI, câu 3 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-044",
        "q": "Which CMMI maturity level is characterized by unpredictable and reactive processes?",
        "code": "",
        "o": [
            "Level 1 – Initial",
            "Level 2 – Managed",
            "Level 3 – Defined",
            "Level 4 – Quantitatively Managed"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Level 1 (Initial) mô tả quy trình thiếu ổn định, khó dự đoán và thường xử lý khi vấn đề đã phát sinh.",
        "tip": "Unpredictable và reactive → Level 1.",
        "sourceNote": "CMMI, câu 4 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-048",
        "q": "What is the purpose of Configuration Management in CMMI?",
        "code": "",
        "o": [
            "To increase the number of developers",
            "To eliminate documentation",
            "To maintain the integrity and control of work products",
            "To replace project planning"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Configuration Management giữ tính toàn vẹn của sản phẩm công việc bằng cách nhận diện các hạng mục, quản lý phiên bản và kiểm soát thay đổi.",
        "tip": "Integrity + version/change control → Configuration Management.",
        "sourceNote": "CMMI, câu 10 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-049",
        "q": "Which process area focuses on identifying potential problems before they occur?",
        "code": "",
        "o": [
            "Product Integration",
            "Risk Management",
            "Supplier Agreement Management",
            "Technical Solution"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Risk Management xác định và đánh giá vấn đề có thể xảy ra, rồi lên cách ứng phó trước khi chúng trở thành sự cố.",
        "tip": "Potential problems before they occur → Risk Management.",
        "sourceNote": "CMMI, câu 11 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-050",
        "q": "What is the primary objective of Process and Product Quality Assurance (PPQA)?",
        "code": "",
        "o": [
            "To write application source code",
            "To objectively evaluate processes and work products against applicable standards",
            "To purchase software licenses",
            "To design user interfaces"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "PPQA đánh giá khách quan cả quy trình và sản phẩm công việc theo chuẩn áp dụng, giúp phát hiện điểm không phù hợp cần xử lý.",
        "tip": "Objectively evaluate processes and work products → PPQA.",
        "sourceNote": "CMMI, câu 12 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-051",
        "q": "What is the difference between Verification and Validation?",
        "code": "",
        "o": [
            "Verification checks customer satisfaction only",
            "Verification checks whether products meet specifications, while Validation checks whether they meet intended use",
            "Verification and Validation are identical",
            "Validation is performed only before coding"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Verification đối chiếu sản phẩm với đặc tả. Validation xác nhận sản phẩm phù hợp với nhu cầu và mục đích sử dụng thực tế.",
        "tip": "Verification → đúng đặc tả; Validation → đúng nhu cầu sử dụng.",
        "sourceNote": "CMMI, câu 13 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-052",
        "q": "What does ITIL stand for?",
        "code": "",
        "o": [
            "Information Technology Integration Language",
            "Information Technology Infrastructure Library",
            "International Technology Information Library",
            "Information Technology Implementation Lifecycle"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "ITIL là tên viết tắt có nguồn gốc từ Information Technology Infrastructure Library. Đây là tên khung hướng dẫn quản lý dịch vụ CNTT.",
        "tip": "ITIL có chữ Infrastructure Library ở cuối.",
        "sourceNote": "ITIL, câu 16 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-054",
        "q": "What does ITSM stand for?",
        "code": "",
        "o": [
            "Information Technology Software Model",
            "Information Technology Service Management",
            "Integrated Technical System Monitoring",
            "Information Technology Security Method"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "ITSM là Information Technology Service Management, tức quản lý dịch vụ công nghệ thông tin. ITIL là một khung hướng dẫn áp dụng trong ITSM.",
        "tip": "ITSM → Service Management; ITIL → khung hướng dẫn.",
        "sourceNote": "ITIL, câu 18 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-055",
        "q": "Which ITIL 4 concept describes how organizational components work together to facilitate value creation?",
        "code": "",
        "o": [
            "Software Development Lifecycle",
            "Service Value System",
            "Database Management System",
            "Network Operating Model"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Service Value System mô tả cách các thành phần và hoạt động phối hợp để tạo giá trị thông qua dịch vụ.",
        "tip": "Các thành phần phối hợp tạo giá trị → SVS.",
        "sourceNote": "ITIL, câu 19 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-056",
        "q": "How many guiding principles are defined in ITIL 4?",
        "code": "",
        "o": [
            "Four",
            "Five",
            "Six",
            "Seven"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "ITIL 4 có bảy nguyên tắc định hướng. Đừng nhầm với bốn chiều của quản lý dịch vụ.",
        "tip": "7 guiding principles; 4 dimensions.",
        "sourceNote": "ITIL, câu 20 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-057",
        "q": "Which of the following is an ITIL 4 guiding principle?",
        "code": "",
        "o": [
            "Avoid customer feedback",
            "Focus on value",
            "Eliminate all documentation",
            "Maximize organizational complexity"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Focus on value hướng quyết định về giá trị mà công việc mang lại cho khách hàng và các bên liên quan.",
        "tip": "Guiding principle → Focus on value.",
        "sourceNote": "ITIL, câu 21 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-060",
        "q": "What is the main purpose of Change Enablement in ITIL 4?",
        "code": "",
        "o": [
            "To prevent all changes to IT services",
            "To maximize successful changes by assessing risks and authorizing changes",
            "To eliminate the need for testing",
            "To automatically approve every change"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Change Enablement giúp tăng khả năng thay đổi thành công bằng cách đánh giá rủi ro, phê duyệt phù hợp và quản lý lịch thay đổi.",
        "tip": "Assess risk + authorize changes → Change Enablement.",
        "sourceNote": "ITIL, câu 24 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-061",
        "q": "What is a Service Level Agreement (SLA)?",
        "code": "",
        "o": [
            "A programming language specification",
            "A documented agreement between a service provider and a customer",
            "A software testing algorithm",
            "A hardware maintenance manual"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "SLA là thỏa thuận được ghi lại giữa nhà cung cấp và khách hàng về dịch vụ và mức dịch vụ kỳ vọng, ví dụ thời gian phản hồi.",
        "tip": "SLA → thỏa thuận mức dịch vụ.",
        "sourceNote": "ITIL, câu 25 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-062",
        "q": "Which ITIL practice serves as a point of communication between users and the service provider?",
        "code": "",
        "o": [
            "Capacity and Performance Management",
            "Deployment Management",
            "Service Desk",
            "Supplier Management"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Service Desk là điểm liên hệ để người dùng trao đổi với nhà cung cấp dịch vụ, chẳng hạn báo sự cố hoặc gửi yêu cầu hỗ trợ.",
        "tip": "Point of contact with users → Service Desk.",
        "sourceNote": "ITIL, câu 26 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-064",
        "q": "Which of the following is one of the four dimensions of ITIL 4 service management?",
        "code": "",
        "o": [
            "Programming and Compilation",
            "Organizations and People",
            "Hardware and Software Testing",
            "Marketing and Advertising"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Organizations and People là một chiều của ITIL 4, cùng với thông tin và công nghệ, đối tác và nhà cung cấp, dòng giá trị và quy trình.",
        "tip": "Four dimensions → Organizations and People.",
        "sourceNote": "ITIL, câu 28 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-065",
        "q": "What is the main difference between Incident Management and Problem Management?",
        "code": "",
        "o": [
            "Both practices focus only on developing new software",
            "Incident Management restores services, while Problem Management addresses underlying causes",
            "Problem Management only manages user passwords",
            "Incident Management focuses exclusively on long-term strategic planning"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Incident Management xử lý gián đoạn để dịch vụ hoạt động lại; Problem Management tìm nguyên nhân để hạn chế sự cố tái diễn hoặc giảm tác động.",
        "tip": "Incident = khôi phục; Problem = xử lý nguyên nhân.",
        "sourceNote": "ITIL, câu 30 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-066",
        "q": "What does COBIT originally stand for?",
        "code": "",
        "o": [
            "Computer Operations and Business Information Technology",
            "Control Objectives for Information and Related Technologies",
            "Corporate Business Operations and Information Technology",
            "Control Organization for Business Information Technology"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Theo cách gọi gốc trong đề, COBIT là Control Objectives for Information and Related Technologies. Trong tài liệu COBIT 2019, ISACA sử dụng COBIT như tên của khung.",
        "tip": "Câu hỏi có originally → chọn tên đầy đủ lịch sử.",
        "sourceNote": "COBIT, câu 31 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-068",
        "q": "Which organization develops and maintains COBIT?",
        "code": "",
        "o": [
            "IEEE",
            "ISO",
            "ISACA",
            "ACM"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "ISACA là tổ chức phát triển và duy trì COBIT. IEEE, ISO và ACM không phải đáp án của câu này.",
        "tip": "COBIT ↔ ISACA.",
        "sourceNote": "COBIT, câu 33 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-069",
        "q": "Which version of COBIT introduced the governance and management objectives model with 40 objectives?",
        "code": "",
        "o": [
            "COBIT 3",
            "COBIT 4.1",
            "COBIT 5",
            "COBIT 2019"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Mô hình lõi COBIT 2019 có 40 mục tiêu quản trị và quản lý. Con số 37 thường gắn với các quy trình của COBIT 5.",
        "tip": "COBIT 2019 → 40 objectives.",
        "sourceNote": "COBIT, câu 34 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-070",
        "q": "Which COBIT domain focuses on governance activities?",
        "code": "",
        "o": [
            "Evaluate, Direct and Monitor (EDM)",
            "Align, Plan and Organize (APO)",
            "Build, Acquire and Implement (BAI)",
            "Deliver, Service and Support (DSS)"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "EDM là miền quản trị: đánh giá nhu cầu và lựa chọn, định hướng thực hiện, rồi giám sát kết quả. Bốn miền còn lại thuộc quản lý.",
        "tip": "Governance → EDM (Evaluate, Direct and Monitor).",
        "sourceNote": "COBIT, câu 36 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-071",
        "q": "Which COBIT domain focuses on aligning IT strategy with business objectives?",
        "code": "",
        "o": [
            "EDM",
            "APO",
            "DSS",
            "MEA"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "APO bao gồm các mục tiêu về định hướng và tổ chức quản lý CNTT, trong đó có việc gắn chiến lược CNTT với mục tiêu doanh nghiệp.",
        "tip": "Align strategy → APO.",
        "sourceNote": "COBIT, câu 37 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-072",
        "q": "What does the BAI domain primarily address?",
        "code": "",
        "o": [
            "Financial auditing only",
            "Building, acquiring, and implementing information and technology solutions",
            "Monitoring employee attendance",
            "Managing customer complaints only"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "BAI bao gồm việc xây dựng hoặc mua sắm giải pháp thông tin và công nghệ rồi đưa giải pháp vào sử dụng.",
        "tip": "Build, Acquire and Implement → BAI.",
        "sourceNote": "COBIT, câu 38 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-073",
        "q": "Which COBIT domain focuses on delivering and supporting IT services?",
        "code": "",
        "o": [
            "EDM",
            "APO",
            "BAI",
            "DSS"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "DSS tập trung vào vận hành, cung cấp và hỗ trợ dịch vụ CNTT, bao gồm xử lý sự cố và yêu cầu dịch vụ.",
        "tip": "Deliver, Service and Support → DSS.",
        "sourceNote": "COBIT, câu 39 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-074",
        "q": "What does the MEA domain stand for in COBIT?",
        "code": "",
        "o": [
            "Manage, Evaluate and Approve",
            "Monitor, Execute and Analyze",
            "Monitor, Evaluate and Assess",
            "Measure, Establish and Audit"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "MEA là Monitor, Evaluate and Assess: theo dõi, đánh giá và thẩm định hiệu suất, kiểm soát và tuân thủ.",
        "tip": "MEA → Monitor, Evaluate, Assess.",
        "sourceNote": "COBIT, câu 40 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-076",
        "q": "Which of the following is a key component of a COBIT governance system?",
        "code": "",
        "o": [
            "Programming language syntax",
            "Organizational structures",
            "Computer screen resolution",
            "Software installation files"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Cơ cấu tổ chức là một thành phần của hệ thống quản trị COBIT: nó xác định trách nhiệm và quyền ra quyết định.",
        "tip": "Governance system component → organizational structures.",
        "sourceNote": "COBIT, câu 42 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-077",
        "q": "What is the purpose of risk management in COBIT?",
        "code": "",
        "o": [
            "To ignore potential IT threats",
            "To eliminate the need for internal controls",
            "To identify, assess, and manage information and technology-related risks",
            "To focus only on reducing hardware costs"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Quản lý rủi ro CNTT gồm nhận diện, đánh giá và xử lý rủi ro liên quan đến thông tin và công nghệ, để chúng nằm trong mức chấp nhận được.",
        "tip": "Risk management → identify, assess, manage.",
        "sourceNote": "COBIT, câu 43 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-078",
        "q": "An organization wants to evaluate whether its IT processes comply with internal policies and external regulations. Which COBIT domain is most relevant?",
        "code": "",
        "o": [
            "APO",
            "BAI",
            "DSS",
            "MEA"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "MEA là miền phù hợp khi theo dõi và đánh giá việc tuân thủ chính sách hoặc quy định; trong COBIT 2019, MEA03 tập trung vào yêu cầu bên ngoài.",
        "tip": "Compliance assessment → MEA.",
        "sourceNote": "COBIT, câu 44 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-079",
        "q": "What is the main difference between COBIT and ITIL?",
        "code": "",
        "o": [
            "COBIT focuses only on programming, while ITIL focuses on hardware",
            "COBIT focuses on enterprise governance and management of information and technology, while ITIL focuses on IT service management",
            "COBIT and ITIL are programming languages",
            "ITIL completely replaces COBIT in all organizations"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "COBIT tập trung quản trị và quản lý thông tin, công nghệ ở cấp doanh nghiệp; ITIL tập trung thực hành quản lý dịch vụ CNTT. Hai khung có thể bổ trợ nhau.",
        "tip": "COBIT → governance; ITIL → service management.",
        "sourceNote": "COBIT, câu 45 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-081",
        "q": "In COBIT 2019, how is a governance objective defined?",
        "code": "",
        "o": [
            "A mandatory daily coding schedule for developers",
            "An intended outcome of governance activities",
            "A technical specification for computer servers",
            "A financial penalty applied to non-compliant employees"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Mục tiêu quản trị (governance objective) trong COBIT 2019 là kết quả dự kiến (intended outcome) mà các hoạt động quản trị của tổ chức hướng tới.",
        "tip": "Governance objective → An intended outcome of governance activities.",
        "sourceNote": "COBIT 2019, câu 9 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-082",
        "q": "Which component of a COBIT 2019 governance system describes organized sets of practices and activities to achieve specific objectives?",
        "code": "",
        "o": [
            "Processes",
            "Source code compilers",
            "Display monitor resolutions",
            "Network bandwidth limits"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Trong COBIT 2019, thành phần Quy trình (Processes) mô tả tập hợp các thực hành và hoạt động có tổ chức nhằm đạt được các mục tiêu quản trị và quản lý.",
        "tip": "Organized activities to achieve objectives → Processes.",
        "sourceNote": "COBIT 2019, câu 10 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-083",
        "q": "What is the primary purpose of applying design factors in COBIT 2019?",
        "code": "",
        "o": [
            "Enforce identical governance rules across all industries",
            "Tailor the governance system to their context",
            "Eliminate the need for human management and oversight",
            "Replace national laws and regulatory mandates"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Các yếu tố thiết kế (design factors) giúp doanh nghiệp tùy biến (tailor) hệ thống quản trị sao cho phù hợp nhất với bối cảnh, chiến lược, hồ sơ rủi ro và quy mô thực tế.",
        "tip": "Design factors → Tailor the governance system to their context.",
        "sourceNote": "COBIT 2019, câu 11 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-084",
        "q": "What does the COBIT 2019 Goals Cascade translate and connect?",
        "code": "",
        "o": [
            "Business needs to alignment and governance/management objectives",
            "Software source code directly to CPU machine instructions",
            "Customer invoices directly to warehouse inventory records",
            "Network device firmware to hardware warranty certificates"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Chuỗi mục tiêu (Goals Cascade) chuyển dịch nhu cầu kinh doanh (business needs) thành các mục tiêu gắn kết (alignment goals) và mục tiêu quản trị/quản lý (governance/management objectives).",
        "tip": "Goals Cascade connects → Business needs to alignment and governance/management objectives.",
        "sourceNote": "COBIT 2019, câu 12 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-085",
        "q": "What is the primary purpose of evaluating processes using COBIT 2019 performance management?",
        "code": "",
        "o": [
            "Measure capability and maturity",
            "Calculate employee overtime bonuses",
            "Determine hardware replacement warranties",
            "Replace independent external financial tax audits"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Đánh giá quy trình theo COBIT 2019 (thang 0-5 dựa trên mô hình CMMI) dùng để đo lường năng lực và độ trưởng thành (capability and maturity) của các quy trình I&T.",
        "tip": "COBIT performance management → Measure capability and maturity.",
        "sourceNote": "COBIT 2019, câu 13 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-086",
        "q": "What is the fundamental distinction between governance and management in COBIT 2019?",
        "code": "",
        "o": [
            "Governance evaluates, directs, and monitors; management plans, builds, runs, and monitors",
            "Governance writes source code; management conducts unit and integration testing",
            "Governance applies only to non-profit entities; management applies to commercial firms",
            "Governance buys hardware devices; management installs operating systems"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Quản trị (Governance - EDM) đánh giá, định hướng và giám sát; Quản lý (Management - PBRM: APO, BAI, DSS, MEA) lập kế hoạch, xây dựng, vận hành và theo dõi hoạt động.",
        "tip": "Governance vs Management → Governance evaluates, directs, monitors; management plans, builds, runs, monitors.",
        "sourceNote": "COBIT 2019, câu 14 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-088",
        "q": "Which COBIT 2019 principle requires the governance system to adapt whenever enterprise strategy or context changes?",
        "code": "",
        "o": [
            "Dynamic governance system",
            "Static governance system",
            "Rigid regulatory model",
            "Uncontrolled operating system"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Nguyên tắc Dynamic governance system yêu cầu hệ thống quản trị phải linh hoạt điều chỉnh khi có sự thay đổi về chiến lược hoặc các yếu tố thiết kế.",
        "tip": "Adapts to changes in strategy/context → Dynamic governance system.",
        "sourceNote": "COBIT 2019, câu 16 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-089",
        "q": "Which of the following scenarios represents an information security incident requiring an IT governance and operational response?",
        "code": "",
        "o": [
            "Unauthorized access to customer data",
            "Scheduled software security patching during maintenance window",
            "Purchasing certified enterprise server equipment",
            "Upgrading software development tools to the latest release"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Truy cập trái phép vào dữ liệu khách hàng (unauthorized access to customer data) là sự cố an ninh nghiêm trọng đòi hỏi ứng phó vận hành và đánh giá quản trị rủi ro.",
        "tip": "Security incident example → Unauthorized access to customer data.",
        "sourceNote": "COBIT 2019, câu 17 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-090",
        "q": "Why is establishing clear organizational structures and decision rights critical in a COBIT governance system?",
        "code": "",
        "o": [
            "It clarifies responsibility for decisions and outcomes",
            "It eliminates the need for organizational oversight",
            "It ensures software projects never experience delays",
            "It removes the need for documented policies and procedures"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Cơ cấu tổ chức rõ ràng phân định rành mạch thẩm quyền ra quyết định và trách nhiệm giải trình đối với các kết quả (clarifies responsibility for decisions and outcomes).",
        "tip": "Organizational structures benefit → It clarifies responsibility for decisions and outcomes.",
        "sourceNote": "COBIT 2019, câu 18 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-091",
        "q": "What is the primary objective of the COBIT 2019 process DSS02?",
        "code": "",
        "o": [
            "Managed service requests and incidents",
            "Managed corporate mergers and acquisitions",
            "Managed physical building infrastructure",
            "Managed warehouse inventory replenishment"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "DSS02 trong COBIT 2019 là Managed Service Requests and Incidents, chuyên trách tiếp nhận và xử lý nhanh chóng các yêu cầu dịch vụ và sự cố vận hành.",
        "tip": "COBIT DSS02 → Managed service requests and incidents.",
        "sourceNote": "COBIT 2019, câu 19 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-092",
        "q": "What is the primary organizational benefit of implementing the COBIT 2019 Goals Cascade?",
        "code": "",
        "o": [
            "Better alignment of I&T with enterprise goals",
            "Total elimination of all project operational expenditures",
            "Automated software development without software engineers",
            "Immediate exemption from all government compliance inspections"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Goals Cascade giúp gắn kết tốt hơn giữa các mục tiêu thông tin - công nghệ và mục tiêu chiến lược của doanh nghiệp (Better alignment of I&T with enterprise goals).",
        "tip": "Goals Cascade primary benefit → Better alignment of I&T with enterprise goals.",
        "sourceNote": "COBIT 2019, câu 20 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-093",
        "q": "What is the official English name of the organization designated by the universal short name ISO?",
        "code": "",
        "o": [
            "International Software Operations",
            "International Organization for Standardization",
            "Information Systems Organization",
            "Internal Standards Office"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Tên chính thức bằng tiếng Anh của tổ chức là International Organization for Standardization. ISO là tên gọi ngắn gọn phổ quát (từ tiếng Hy Lạp isos).",
        "tip": "ISO English name → International Organization for Standardization.",
        "sourceNote": "ISO Standards, câu 21 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-095",
        "q": "What are the two core objectives consistently emphasized throughout the ISO 9001 standard?",
        "code": "",
        "o": [
            "Customer satisfaction and continual improvement",
            "Maximizing short-term profit and reducing technical staff",
            "Replacing human software developers completely with AI",
            "Eliminating all documentation and formal procedures"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Trọng tâm của ISO 9001 là nâng cao sự hài lòng của khách hàng (customer satisfaction) và duy trì cải tiến liên tục (continual improvement) trong hoạt động.",
        "tip": "ISO 9001 core objectives → Customer satisfaction and continual improvement.",
        "sourceNote": "ISO Standards, câu 23 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-096",
        "q": "Which management cycle provides the operating framework for process control and continual improvement across ISO standards such as ISO 9001?",
        "code": "",
        "o": [
            "Plan-Do-Check-Act",
            "Extreme Programming",
            "Big Bang deployment",
            "Ad-hoc troubleshooting"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Chu trình Plan-Do-Check-Act (PDCA) kết hợp cùng tư duy dựa trên rủi ro là nền tảng vận hành của các hệ thống quản lý theo tiêu chuẩn ISO.",
        "tip": "ISO operating framework → Plan-Do-Check-Act.",
        "sourceNote": "ISO Standards, câu 24 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-097",
        "q": "Which international standard specifies requirements for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS)?",
        "code": "",
        "o": [
            "ISO 9001",
            "ISO/IEC 27001",
            "ISO 14001",
            "ISO 45001"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "ISO/IEC 27001 là tiêu chuẩn quốc tế quy định các yêu cầu đối với Hệ thống Quản lý An toàn Thông tin (Information Security Management System - ISMS).",
        "tip": "ISMS standard → ISO/IEC 27001.",
        "sourceNote": "ISO Standards, câu 25 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-098",
        "q": "Which international standard defines a quality model comprising characteristics and sub-characteristics for evaluating software product quality?",
        "code": "",
        "o": [
            "ISO/IEC 25010",
            "ISO/IEC 20000",
            "ISO 31000",
            "ISO 50001"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "ISO/IEC 25010 định nghĩa mô hình chất lượng sản phẩm phần mềm với 8 đặc tính: chức năng, hiệu năng, tương thích, khả năng sử dụng, độ tin cậy, bảo mật, bảo trì và khả chuyển.",
        "tip": "Software product quality model → ISO/IEC 25010.",
        "sourceNote": "ISO Standards, câu 26 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-099",
        "q": "Which standard provides a comprehensive common framework for systems and software engineering software life cycle processes?",
        "code": "",
        "o": [
            "ISO/IEC/IEEE 12207",
            "ISO 9001",
            "ISO/IEC 27002",
            "ISO 22000"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "ISO/IEC/IEEE 12207 là tiêu chuẩn quốc tế thiết lập khung quy trình vòng đời phần mềm (software life cycle processes) chuẩn mực cho ngành công nghệ.",
        "tip": "Software life cycle processes → ISO/IEC/IEEE 12207.",
        "sourceNote": "ISO Standards, câu 27 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-101",
        "q": "According to ISO 9000, how is a nonconformity formally defined?",
        "code": "",
        "o": [
            "Failure to fulfill a requirement",
            "A critical defect discovered exclusively in production deployment",
            "An unexpected expansion in customer order volume",
            "A request by management for additional software features"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Theo từ vựng tiêu chuẩn ISO 9000, sự không phù hợp (nonconformity) là sự không đáp ứng hay không thỏa mãn một yêu cầu (failure to fulfill a requirement).",
        "tip": "Nonconformity definition → Failure to fulfill a requirement.",
        "sourceNote": "ISO Standards, câu 29 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-103",
        "q": "Which of the following is recognized as one of the seven foundational quality management principles in ISO 9001?",
        "code": "",
        "o": [
            "Evidence-based decision making",
            "Intuition-based decision making",
            "Maximizing administrative paperwork",
            "Individual heroism in defect fixing"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Ra quyết định dựa trên bằng chứng (Evidence-based decision making) là một trong 7 nguyên tắc quản lý chất lượng nền tảng của bộ tiêu chuẩn ISO 9000/9001.",
        "tip": "ISO 9001 principle → Evidence-based decision making.",
        "sourceNote": "ISO Standards, câu 31 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-104",
        "q": "What is the central concept of risk-based thinking introduced in ISO 9001:2015?",
        "code": "",
        "o": [
            "Identifying and addressing risks and opportunities",
            "Avoiding all software projects that have strict delivery deadlines",
            "Halting all software updates to prevent introducing new bugs",
            "Outsourcing all project accountability to external insurance firms"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Tư duy dựa trên rủi ro trong ISO 9001 yêu cầu tổ chức chủ động nhận diện và xử lý cả rủi ro lẫn cơ hội (identifying and addressing risks and opportunities).",
        "tip": "Risk-based thinking → Identifying and addressing risks and opportunities.",
        "sourceNote": "ISO Standards, câu 32 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-105",
        "q": "Which of the following serves as an example of controlled documented information required for operational process control in software quality?",
        "code": "",
        "o": [
            "An approved test procedure",
            "An informal transient instant chat message between two developers",
            "An unverified casual assumption regarding customer requirements",
            "A handwritten scrap of paper discarded after a meeting"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Quy trình kiểm thử được phê duyệt (An approved test procedure) là ví dụ điển hình về thông tin dạng văn bản được kiểm soát nhằm đảm bảo tính lặp lại và chất lượng.",
        "tip": "Documented information example → An approved test procedure.",
        "sourceNote": "ISO Standards, câu 33 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-106",
        "q": "What is the primary purpose of top management conducting a management review under ISO 9001?",
        "code": "",
        "o": [
            "Evaluate the continuing suitability, adequacy, and effectiveness of the QMS",
            "Inspect daily Git commit messages of individual software developers",
            "Bargain for supplier price cuts on office utility bills",
            "Organize annual company recreational social events"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Xem xét của lãnh đạo (management review) định kỳ đánh giá sự phù hợp, thỏa đáng và hiệu lực liên tục của QMS (suitability, adequacy, and effectiveness).",
        "tip": "Management review purpose → Evaluate the continuing suitability, adequacy, and effectiveness of the QMS.",
        "sourceNote": "ISO Standards, câu 34 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-107",
        "q": "Which of the following is one of the eight product quality characteristics defined in the ISO/IEC 25010 quality model?",
        "code": "",
        "o": [
            "Maintainability",
            "Marketability",
            "Profitability",
            "Affordability"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Khả năng bảo trì (Maintainability) là một trong 8 đặc tính chất lượng của ISO/IEC 25010; các yếu tố thương mại như Marketability hay Profitability không thuộc mô hình này.",
        "tip": "ISO/IEC 25010 characteristic → Maintainability.",
        "sourceNote": "ISO Standards, câu 35 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-108",
        "q": "In software defect management aligned with continual improvement, what action is necessary to prevent defect recurrence?",
        "code": "",
        "o": [
            "Analyzing defects and taking improvement actions",
            "Closing bug tickets immediately without conducting root cause analysis",
            "Disciplining front-line support staff whenever defects are reported",
            "Disabling system logging to hide application error messages"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Để cải tiến liên tục và ngăn lỗi tái phát, cần phân tích nguyên nhân lỗi và triển khai các hành động cải tiến tương ứng (Analyzing defects and taking improvement actions).",
        "tip": "Prevent defect recurrence → Analyzing defects and taking improvement actions.",
        "sourceNote": "ISO Standards, câu 36 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-109",
        "q": "What does the acronym ISMS stand for in the context of ISO/IEC 27001?",
        "code": "",
        "o": [
            "Information Security Management System",
            "Integrated Software Monitoring Suite",
            "Internal Security Measurement Standard",
            "International System Maintenance Service"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "ISMS là viết tắt của Information Security Management System (Hệ thống Quản lý An toàn Thông tin theo ISO/IEC 27001).",
        "tip": "ISMS → Information Security Management System.",
        "sourceNote": "ISO Standards, câu 37 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-110",
        "q": "In ISO/IEC 27001, what is the primary purpose of selecting and implementing security controls?",
        "code": "",
        "o": [
            "Select measures to address assessed information security risks",
            "Impose arbitrary technical restrictions on all employee communications",
            "Mandate the immediate replacement of all software development frameworks",
            "Require all developers to work continuous overtime shifts"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Mục đích của việc chọn các biện pháp kiểm soát là xử lý các rủi ro an toàn thông tin đã được đánh giá (Select measures to address assessed information security risks).",
        "tip": "Security controls purpose → Select measures to address assessed information security risks.",
        "sourceNote": "ISO Standards, câu 38 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-111",
        "q": "Why does an organization establish measurable quality objectives at relevant functions under ISO 9001?",
        "code": "",
        "o": [
            "To track progress and evaluate performance",
            "To fulfill purely decorative public relations marketing goals",
            "To prevent development teams from adapting to any customer feedback",
            "To automatically generate quarterly tax exemption forms"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Mục tiêu chất lượng có thể đo lường được nhằm theo dõi tiến độ và đánh giá kết quả thực hiện (To track progress and evaluate performance) của hệ thống.",
        "tip": "Quality objectives purpose → To track progress and evaluate performance.",
        "sourceNote": "ISO Standards, câu 39 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    },
    {
        "id": "se433cis-112",
        "q": "What is the primary objective of a third-party certification audit against ISO management system standards?",
        "code": "",
        "o": [
            "Assess conformity against certifiable standard requirements",
            "Advise the company on competitor pricing and sales strategies",
            "Acquire majority ownership of the audited business entity",
            "Guarantee that the software product will be 100% bug-free"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Đánh giá chứng nhận nhằm xác nhận độc lập sự phù hợp của hệ thống quản lý với các yêu cầu của tiêu chuẩn (Assess conformity against certifiable standard requirements).",
        "tip": "Certification audit objective → Assess conformity against certifiable standard requirements.",
        "sourceNote": "ISO Standards, câu 40 trong bảng Answer Key 40 câu; đáp án theo phương án đúng."
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = quizData;
}
