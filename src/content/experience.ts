import type { Localized } from './types';

type RoleCopy = {
  role: string;
  summary: string;
  overview?: string;
  points: [string, string][];
  note: string;
  diagram: {
    title: string;
    steps: [string, string][];
    layers: string[];
    support: string;
    outputs: [string, string][];
  };
};
type ExperienceRole = Localized<RoleCopy> & {
  company: string;
  period: Localized<string>;
  employmentType: Localized<string>;
  location: Localized<string>;
  stack: string[];
  related?: string;
};
const internship = { en: 'Internship', vi: 'Thực tập' };
const location = { en: 'Ho Chi Minh City, Vietnam', vi: 'TP. Hồ Chí Minh, Việt Nam' };

export const jobs = {
  bosch: {
    company: 'Bosch', period: { en: 'August 2026 to Present', vi: '08/2026 đến hiện tại' }, employmentType: internship, location,
    stack: ['Microsoft Fabric', 'Dataflow Gen2', 'SharePoint', 'Azure SQL Database', 'Fabric Lakehouse', 'Medallion Architecture', 'Microsoft Fabric Notebooks', 'PySpark', 'SQL', 'Fabric pipelines', 'Power Automate'],
    en: {
      role: 'Data Analyst (Audit - Metric)',
      summary: 'Fabric ELT from SharePoint and Azure SQL Database into Lakehouses; PySpark ETL in Notebooks, SQL validation, Power Automate submission tracking and monthly reporting.',
      overview: 'Data Analyst internship focused on Fabric ELT, PySpark transformation, data validation and quality-metric reporting.',
      points: [
        ['ELT ingestion and Lakehouse', 'Built automated Microsoft Fabric ELT pipelines, including Dataflow Gen2 workflows, to ingest data from SharePoint and Azure SQL Database into Lakehouses organized with Bronze, Silver and Gold layers.'],
        ['PySpark transformation and SQL', 'Built a PySpark-based ETL pipeline in Fabric Notebooks to extract and transform data from tables underlying a semantic model. Used SQL for data validation and query optimization.'],
        ['Submission tracking and reporting', 'Integrated Fabric pipelines with Power Automate for submission tracking. Conducted defect analysis and maintained dashboards for monthly quality-metric reporting.'],
      ],
      note: 'The diagram describes the workflow at a conceptual level. No confidential datasets, internal dashboards or operational metrics are published.',
      diagram: {
        title: 'Quality metrics, from source to reporting',
        steps: [['SharePoint + Azure SQL Database', 'Extract and consolidate'], ['Fabric ELT', 'Dataflow Gen2 · Notebooks / PySpark'], ['Fabric Lakehouse', 'Medallion layers']],
        layers: ['Bronze', 'Silver', 'Gold'],
        support: 'Fabric pipelines + Power Automate: submission tracking. Notebooks / PySpark and SQL support preparation and validation.',
        outputs: [['Validation', 'SQL validation and query optimization'], ['Audit & reporting', 'Defect analysis · quality metrics · monthly reports']],
      },
    },
    vi: {
      role: 'Data Analyst (Audit - Metric)',
      summary: 'ELT trên Fabric từ SharePoint và Azure SQL Database vào Lakehouse; ETL bằng PySpark trong Notebooks, kiểm tra dữ liệu bằng SQL, theo dõi nộp dữ liệu qua Power Automate và báo cáo hằng tháng.',
      overview: 'Kỳ thực tập Data Analyst tập trung vào ELT trên Fabric, biến đổi dữ liệu với PySpark, kiểm tra dữ liệu và báo cáo chỉ số chất lượng.',
      points: [
        ['Thu thập ELT và Lakehouse', 'Xây dựng pipeline ELT tự động trên Microsoft Fabric, gồm các luồng Dataflow Gen2, để nạp dữ liệu từ SharePoint và Azure SQL Database vào Lakehouse theo ba lớp Bronze, Silver và Gold.'],
        ['Biến đổi với PySpark và SQL', 'Xây dựng pipeline ETL bằng PySpark trong Fabric Notebooks để trích xuất và biến đổi dữ liệu từ các bảng nền của một semantic model. Sử dụng SQL để kiểm tra dữ liệu và tối ưu truy vấn.'],
        ['Theo dõi nộp dữ liệu và báo cáo', 'Tích hợp các pipeline Fabric với Power Automate để theo dõi việc nộp dữ liệu. Thực hiện phân tích defect và duy trì dashboard phục vụ báo cáo chỉ số chất lượng hằng tháng.'],
      ],
      note: 'Sơ đồ mô tả quy trình ở mức khái niệm. Không công khai dữ liệu mật, dashboard nội bộ hay số liệu vận hành.',
      diagram: {
        title: 'Từ dữ liệu nguồn đến báo cáo chất lượng',
        steps: [['SharePoint + Azure SQL Database', 'Trích xuất và tổng hợp'], ['Fabric ELT', 'Dataflow Gen2 · Notebooks / PySpark'], ['Fabric Lakehouse', 'Các lớp Medallion']],
        layers: ['Bronze', 'Silver', 'Gold'],
        support: 'Fabric pipelines + Power Automate: theo dõi nộp dữ liệu. Notebooks / PySpark và SQL hỗ trợ chuẩn bị, kiểm tra dữ liệu.',
        outputs: [['Kiểm tra dữ liệu', 'Kiểm tra SQL và tối ưu truy vấn'], ['Audit và báo cáo', 'Phân tích defect · chỉ số chất lượng · báo cáo hằng tháng']],
      },
    },
  },
  sgoddata: {
    company: 'SGOD', period: { en: 'September 2025 to March 2026', vi: '09/2025 đến 03/2026' }, employmentType: internship, location,
    stack: ['Python', 'Selenium', 'Apache Kafka', 'MongoDB', 'MinIO'], related: 'tiki',
    en: {
      role: 'Data Engineer',
      summary: 'Built a Selenium-to-Kafka collection pipeline for Tiki catalog data, storing metadata in MongoDB and images in MinIO. Used manual commits, deduplication and upserts to support retries.',
      points: [
        ['Collection and messaging', 'Built a collection pipeline for Tiki catalog data. Python and Selenium discovered product URLs and collected product information; URLs were published through Apache Kafka for consumer processing.'],
        ['Processing and storage', 'Kafka consumers processed product URLs, stored structured metadata in MongoDB and downloaded images in MinIO. Manual offset commits followed persistence so a failed attempt could be retried before acknowledging the message.'],
        ['Reliability decisions', 'Long-running Selenium operations could outlast Kafka polling intervals, trigger a consumer rebalance and cause replay. Manual commits, URL deduplication and MongoDB upserts supported recoverable processing. The trade-off is that a failure after storage but before commit can repeat work; persistence must tolerate retries.'],
        ['Maintainability', 'Separated configuration, crawling, API clients and persistence into maintainable modules. This kept browser collection, service calls and storage changes within explicit boundaries.'],
      ],
      note: 'Recoverable processing is not an exactly-once guarantee. Replayed work remains possible; no throughput or duplicate-elimination metric is claimed.',
      diagram: {
        title: 'Collect, consume and persist before committing',
        steps: [['Python + Selenium', 'Discover URLs · collect products'], ['Apache Kafka', 'Product URL messages'], ['Kafka consumers', 'Process and persist']],
        layers: [], support: 'Commit offsets after storage. Replayed messages still need deduplication and upserts.',
        outputs: [['MongoDB', 'Structured metadata · upserts'], ['MinIO', 'Downloaded product images']],
      },
    },
    vi: {
      role: 'Data Engineer',
      summary: 'Phát triển pipeline thu thập dữ liệu catalog Tiki từ Selenium qua Kafka, lưu metadata trong MongoDB và ảnh tại MinIO. Áp dụng manual commit, deduplication và upsert để hỗ trợ xử lý lại.',
      points: [
        ['Thu thập và truyền message', 'Phát triển pipeline thu thập dữ liệu catalog Tiki. Python và Selenium tìm URL, thu thập thông tin sản phẩm; URL được gửi qua Apache Kafka để consumer xử lý.'],
        ['Xử lý và lưu trữ', 'Kafka consumer xử lý URL sản phẩm, lưu metadata có cấu trúc trong MongoDB và tải ảnh về MinIO. Offset được commit thủ công sau khi lưu, để lần xử lý thất bại có thể được thử lại trước khi xác nhận message.'],
        ['Quyết định về độ tin cậy', 'Selenium chạy lâu có thể vượt khoảng thời gian Kafka poll, gây consumer rebalance và replay. Manual commit, loại trùng URL và MongoDB upsert giúp xử lý có khả năng phục hồi. Đánh đổi là lỗi sau khi lưu nhưng trước khi commit vẫn có thể khiến công việc lặp lại; lớp lưu trữ phải chịu được retry.'],
        ['Khả năng bảo trì', 'Tách cấu hình, crawling, API client và persistence thành các module riêng. Nhờ ranh giới rõ ràng, phần thu thập bằng trình duyệt, gọi dịch vụ và lưu trữ có thể được thay đổi độc lập hơn.'],
      ],
      note: 'Khả năng phục hồi không phải bảo đảm exactly-once. Replay vẫn có thể xảy ra; không đưa ra số liệu throughput hay tuyên bố loại bỏ hoàn toàn xử lý trùng.',
      diagram: {
        title: 'Thu thập, xử lý và lưu trước khi commit',
        steps: [['Python + Selenium', 'Tìm URL · thu thập sản phẩm'], ['Apache Kafka', 'Message URL sản phẩm'], ['Kafka consumer', 'Xử lý và lưu dữ liệu']],
        layers: [], support: 'Commit offset sau khi lưu. Message replay vẫn cần loại trùng và upsert.',
        outputs: [['MongoDB', 'Metadata có cấu trúc · upsert'], ['MinIO', 'Ảnh sản phẩm đã tải']],
      },
    },
  },
  backend: {
    company: 'SGOD', period: { en: 'March 2025 to August 2025', vi: '03/2025 đến 08/2025' }, employmentType: internship, location,
    stack: ['NestJS', 'Speech-to-Text', 'Elasticsearch', 'HTTP', 'gRPC', 'Clean Architecture', 'Hexagonal Architecture'],
    en: {
      role: 'Back End Developer',
      summary: 'Developed a NestJS voice-search microservice integrating Speech-to-Text and Elasticsearch over HTTP/gRPC, following Clean and Hexagonal Architecture principles.',
      points: [
        ['Voice-search service', 'Developed and maintained a NestJS microservice for voice search. Service interfaces connected the search application logic to speech recognition and search integrations.'],
        ['Speech and search flow', 'Integrated Speech-to-Text to turn speech into a text query, then used Elasticsearch search services for retrieval. The service coordinated these integrations through defined interfaces.'],
        ['Service communication', 'Used HTTP and gRPC for communication with Speech-to-Text and Elasticsearch services. Kept service interfaces explicit so external integrations could be maintained separately from application logic.'],
        ['Architecture boundaries', 'Applied Clean and Hexagonal Architecture principles to separate business logic from external dependencies. Integration concerns remained outside the application core instead of being mixed into use-case logic.'],
      ],
      note: 'This is a conceptual service flow. No traffic scale, latency reduction or availability guarantee is claimed.',
      diagram: {
        title: 'Voice search across explicit service boundaries',
        steps: [['Voice request', 'Audio input'], ['NestJS service', 'Application logic · interfaces'], ['Search response', 'Retrieved results']],
        layers: [], support: 'Clean + Hexagonal Architecture · integrations over HTTP / gRPC',
        outputs: [['Speech-to-Text', 'Audio → text query'], ['Elasticsearch', 'Text query → search results']],
      },
    },
    vi: {
      role: 'Back End Developer',
      summary: 'Phát triển voice-search microservice bằng NestJS, tích hợp Speech-to-Text và Elasticsearch qua HTTP/gRPC, theo nguyên tắc Clean và Hexagonal Architecture.',
      points: [
        ['Dịch vụ tìm kiếm bằng giọng nói', 'Phát triển và duy trì microservice tìm kiếm bằng giọng nói bằng NestJS. Các interface kết nối logic tìm kiếm của ứng dụng với dịch vụ nhận dạng giọng nói và công cụ tìm kiếm.'],
        ['Luồng giọng nói và tìm kiếm', 'Tích hợp Speech-to-Text để chuyển giọng nói thành câu truy vấn văn bản, sau đó sử dụng dịch vụ tìm kiếm Elasticsearch để truy xuất kết quả. Service điều phối các tích hợp qua interface đã xác định.'],
        ['Giao tiếp giữa các dịch vụ', 'Sử dụng HTTP và gRPC để giao tiếp với các dịch vụ Speech-to-Text và Elasticsearch. Giữ interface rõ ràng để bảo trì phần tích hợp độc lập với logic ứng dụng.'],
        ['Ranh giới kiến trúc', 'Áp dụng nguyên tắc Clean và Hexagonal Architecture để tách logic nghiệp vụ khỏi dependency bên ngoài. Các vấn đề tích hợp nằm ngoài lõi ứng dụng thay vì trộn vào logic của use case.'],
      ],
      note: 'Đây là sơ đồ luồng dịch vụ ở mức khái niệm. Không đưa ra số liệu traffic, mức giảm latency hay bảo đảm availability.',
      diagram: {
        title: 'Tìm kiếm giọng nói với ranh giới dịch vụ rõ ràng',
        steps: [['Yêu cầu giọng nói', 'Âm thanh đầu vào'], ['Dịch vụ NestJS', 'Logic ứng dụng · interface'], ['Phản hồi tìm kiếm', 'Kết quả truy xuất']],
        layers: [], support: 'Clean + Hexagonal Architecture · tích hợp qua HTTP / gRPC',
        outputs: [['Speech-to-Text', 'Âm thanh → truy vấn văn bản'], ['Elasticsearch', 'Truy vấn văn bản → kết quả tìm kiếm']],
      },
    },
  },
} satisfies Record<string, ExperienceRole>;

export const employers = [
  { name: 'Bosch', fullName: 'Bosch Global Software Technologies Vietnam', period: jobs.bosch.period, roles: ['bosch'] },
  { name: 'SGOD', fullName: 'SGOD Solution And Technology Company Limited', period: { en: 'March 2025 to March 2026', vi: '03/2025 đến 03/2026' }, roles: ['sgoddata', 'backend'] },
] as const satisfies readonly { name: string; fullName: string; period: Localized<string>; roles: readonly (keyof typeof jobs)[] }[];
