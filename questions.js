const quizData = [
    {
        "id": "se433cis-001",
        "q": "What is a software process?",
        "code": "",
        "o": [
            "A programming language",
            "A structured set of activities for developing and maintaining software",
            "A hardware configuration",
            "A single testing technique"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Quy trình phần mềm là tập hợp hoạt động có tổ chức để xây dựng và bảo trì phần mềm; không phải một ngôn ngữ hay kỹ thuật kiểm thử riêng lẻ.",
        "tip": "Software process → activities + developing + maintaining.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-002",
        "q": "Which activity focuses on identifying what the software must do?",
        "code": "",
        "o": [
            "Deployment",
            "Maintenance",
            "Requirements engineering",
            "Coding"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Requirements engineering xác định nhu cầu, chức năng và các ràng buộc mà phần mềm phải đáp ứng. Coding là triển khai những yêu cầu đó.",
        "tip": "What the software must do → Requirements engineering.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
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
        "id": "se433cis-007",
        "q": "Which activity checks whether software meets specified requirements?",
        "code": "",
        "o": [
            "Verification",
            "Marketing",
            "Procurement",
            "Recruitment"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Verification kiểm tra sản phẩm có tuân thủ các yêu cầu đã đặc tả hay không. Các lựa chọn còn lại không phải hoạt động kiểm tra sự phù hợp này.",
        "tip": "Specified requirements → Verification.",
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
        "id": "se433cis-021",
        "q": "What is the primary goal of software process improvement?",
        "code": "",
        "o": [
            "Increase paperwork regardless of value",
            "Improve process capability and outcomes",
            "Remove all project roles",
            "Avoid measurement"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Cải tiến quy trình nhằm nâng cao năng lực thực hiện và kết quả thực tế. Tăng giấy tờ không tạo giá trị không phải mục tiêu chính.",
        "tip": "Process improvement → capability + outcomes.",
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
        "id": "se433cis-024",
        "q": "What is a process baseline?",
        "code": "",
        "o": [
            "A starting measurement of current performance",
            "The final product release",
            "A programming standard",
            "A user interface mockup"
        ],
        "a": 0,
        "correctAnswers": [
            0
        ],
        "explanation": "Process baseline là mốc đo lường hiệu suất hiện tại, làm cơ sở so sánh khi đánh giá sự thay đổi hoặc cải tiến.",
        "tip": "Baseline → mốc ban đầu để so sánh.",
        "sourceNote": "Đáp án theo phương án in đậm trong tài liệu Word bạn cung cấp."
    },
    {
        "id": "se433cis-025",
        "q": "What does defect escape rate describe?",
        "code": "",
        "o": [
            "Defects found before coding",
            "Defects that reach a later phase or production",
            "Lines of code written",
            "Test cases executed"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Defect escape mô tả lỗi không được phát hiện ở giai đoạn dự kiến và lọt sang giai đoạn sau hoặc môi trường vận hành.",
        "tip": "Escape → lỗi lọt qua sang later phase/production.",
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
        "id": "se433cis-042",
        "q": "What is the primary purpose of CMMI?",
        "code": "",
        "o": [
            "To develop programming languages",
            "To replace software testing",
            "To improve organizational processes and performance",
            "To manage computer hardware"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "CMMI hướng tới cải thiện cách tổ chức thực hiện công việc và kết quả đo được, chẳng hạn chất lượng hoặc khả năng dự đoán tiến độ.",
        "tip": "CMMI → cải tiến quy trình và hiệu suất tổ chức.",
        "sourceNote": "CMMI, câu 2 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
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
        "id": "se433cis-045",
        "q": "Which CMMI maturity level focuses on managing processes at the project level?",
        "code": "",
        "o": [
            "Level 1 – Initial",
            "Level 2 – Managed",
            "Level 4 – Quantitatively Managed",
            "Level 5 – Optimizing"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Level 2 (Managed) tập trung lập kế hoạch, theo dõi và kiểm soát công việc ở cấp dự án. Chuẩn hóa quy trình toàn tổ chức là dấu hiệu của Level 3.",
        "tip": "Project level → 2; organization-wide → 3.",
        "sourceNote": "CMMI, câu 5 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-046",
        "q": "What is the main characteristic of CMMI Maturity Level 3?",
        "code": "",
        "o": [
            "Processes are unpredictable",
            "Processes are managed only individually",
            "Processes are documented, standardized, and organization-wide",
            "Processes are continuously optimized using statistical techniques"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Level 3 (Defined) sử dụng chuẩn quy trình cấp tổ chức. Từng dự án có thể điều chỉnh chuẩn đó theo quy tắc và nhu cầu của mình.",
        "tip": "Standardized across projects → Level 3.",
        "sourceNote": "CMMI, câu 6 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-047",
        "q": "What is the main focus of CMMI Maturity Level 5?",
        "code": "",
        "o": [
            "Initial project planning",
            "Basic requirements management",
            "Establishing standard processes",
            "Continuous process improvement and optimization"
        ],
        "a": 3,
        "correctAnswers": [
            3
        ],
        "explanation": "Level 5 (Optimizing) tập trung cải tiến liên tục để nâng hiệu suất và thích ứng với thay đổi. Level 4 nhấn mạnh quản lý bằng định lượng.",
        "tip": "4 = định lượng; 5 = tối ưu liên tục.",
        "sourceNote": "CMMI, câu 8 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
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
        "id": "se433cis-053",
        "q": "What is the primary purpose of ITIL?",
        "code": "",
        "o": [
            "To develop programming languages",
            "To design computer processors",
            "To provide best practices for IT service management",
            "To replace software development methodologies"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "ITIL cung cấp hướng dẫn thực hành để quản lý, cung cấp và cải tiến dịch vụ CNTT. Nó không phải phương pháp lập trình.",
        "tip": "ITIL → thực hành quản lý dịch vụ CNTT.",
        "sourceNote": "ITIL, câu 17 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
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
        "id": "se433cis-058",
        "q": "What is the primary purpose of Incident Management?",
        "code": "",
        "o": [
            "To develop new applications",
            "To restore normal service operation as quickly as possible",
            "To eliminate all future software changes",
            "To purchase IT equipment"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Incident Management ưu tiên khôi phục dịch vụ sớm nhất có thể, đôi khi bằng cách xử lý tạm thời. Ví dụ, người dùng mất quyền truy cập email thì ưu tiên khôi phục truy cập.",
        "tip": "Incident → khôi phục ngay; Problem → tìm nguyên nhân.",
        "sourceNote": "ITIL, câu 22 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
    },
    {
        "id": "se433cis-059",
        "q": "What is the primary purpose of Problem Management?",
        "code": "",
        "o": [
            "To create new user accounts",
            "To monitor employee attendance",
            "To reduce the likelihood and impact of incidents by identifying causes",
            "To replace the service desk"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Problem Management xác định và quản lý nguyên nhân của các sự cố để giảm khả năng tái diễn hoặc giảm tác động của chúng.",
        "tip": "Underlying causes → Problem Management.",
        "sourceNote": "ITIL, câu 23 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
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
        "id": "se433cis-063",
        "q": "What is the purpose of the Continual Improvement practice?",
        "code": "",
        "o": [
            "To stop all existing IT services",
            "To reduce communication with customers",
            "To continually align and improve services and practices with changing business needs",
            "To replace all IT employees"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "Continual Improvement giúp dịch vụ và thực hành liên tục được đánh giá, điều chỉnh để theo kịp nhu cầu kinh doanh.",
        "tip": "Changing business needs → Continual Improvement.",
        "sourceNote": "ITIL, câu 27 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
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
        "id": "se433cis-067",
        "q": "What is the primary purpose of COBIT?",
        "code": "",
        "o": [
            "To develop mobile applications",
            "To replace programming standards",
            "To provide a framework for enterprise governance and management of information and technology",
            "To manage only computer hardware"
        ],
        "a": 2,
        "correctAnswers": [
            2
        ],
        "explanation": "COBIT là khung giúp doanh nghiệp quản trị và quản lý thông tin, công nghệ để hỗ trợ mục tiêu kinh doanh.",
        "tip": "Enterprise governance and management of I&T → COBIT.",
        "sourceNote": "COBIT, câu 32 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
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
        "id": "se433cis-075",
        "q": "What is the main purpose of IT governance in COBIT?",
        "code": "",
        "o": [
            "To eliminate business risks completely",
            "To ensure that information and technology support enterprise objectives and deliver value",
            "To replace organizational management",
            "To focus exclusively on software programming"
        ],
        "a": 1,
        "correctAnswers": [
            1
        ],
        "explanation": "Quản trị giúp hoạt động thông tin và công nghệ đi cùng mục tiêu doanh nghiệp và tạo giá trị; quản trị rủi ro không đồng nghĩa loại bỏ hoàn toàn rủi ro.",
        "tip": "Governance outcome → enterprise objectives + value.",
        "sourceNote": "COBIT, câu 41 trong bộ 45 câu; đáp án theo phương án in đậm trong Word."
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
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = quizData;
}
