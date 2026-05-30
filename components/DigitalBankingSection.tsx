import Image from "next/image";
import phoneDashboard from "@/app/image3.png";
import phoneAnalytics from "@/app/image4.png";
import phoneProfile from "@/app/image5.png";

const complianceItems = [
  "Pre-integrated Security System",
  "Fully Compliant With Regulatory Requirement",
  "Digitally Connected Core",
];

const legacyItems = [
  "Adaptive & Intelligent API monetization",
  "Ambient User Experience",
  "Cloud-native With lower TCO",
];

const branchItems = [
  "Branchless & Paperless Banking",
  "Digital Transformation Capability",
  "Optimized, Adoptable and Scalable",
];

function ComplianceItem({ children }: { children: string }) {
  return (
    <li>
      <span className="digital-check" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

function MarqueeStar() {
  return (
    <svg
      className="digital-marquee-star"
      width="58"
      height="58"
      viewBox="0 0 58 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        opacity="0.3"
        d="M56.4857 27.4845H37.6496C35.8088 27.4845 34.8861 25.2584 36.1896 23.9572L49.508 10.6389C50.0997 10.0472 50.0997 9.08594 49.508 8.49654C48.9163 7.90486 47.9551 7.90486 47.3635 8.49654L34.0451 21.8149C32.7439 23.1161 30.5177 22.1957 30.5177 20.3527V1.51658C30.5177 0.677806 29.8399 0 29.0011 0C28.1624 0 27.4846 0.677806 27.4846 1.51658V20.3527C27.4846 22.1935 25.2584 23.1161 23.9572 21.8149L10.6388 8.49654C10.0471 7.90486 9.08597 7.90486 8.49429 8.49654C7.90262 9.08821 7.90262 10.0472 8.49429 10.6389L21.8126 23.9572C23.1139 25.2584 22.1935 27.4845 20.3527 27.4845H1.51661C0.6801 27.4845 0 28.1624 0 29.0012C0 29.8399 0.677833 30.5177 1.51661 30.5177H20.3527C22.1935 30.5177 23.1161 32.7439 21.8126 34.0451L8.49429 47.3635C7.90262 47.9552 7.90262 48.9141 8.49429 49.5058C9.08597 50.0974 10.0449 50.0974 10.6388 49.5058L23.9572 36.1874C25.2584 34.8862 27.4846 35.8065 27.4846 37.6473V56.4834C27.4846 57.3199 28.1624 58 29.0011 58C29.8399 58 30.5177 57.3199 30.5177 56.4834V37.6473C30.5177 35.8065 32.7439 34.8839 34.0451 36.1851L47.3635 49.5035C47.9551 50.0952 48.914 50.0952 49.508 49.5035C50.0997 48.9118 50.0997 47.9506 49.508 47.3612L36.1896 34.0429C34.8884 32.7416 35.8088 30.5155 37.6496 30.5155H56.4857C57.3222 30.5155 58.0023 29.8377 58.0023 28.9989C58.0023 28.1601 57.3245 27.4823 56.4857 27.4823V27.4845Z"
        fill="#000D12"
      />
    </svg>
  );
}

function Marquee() {
  return (
    <div className="digital-marquee" aria-hidden="true">
      <MarqueeStar />
      <span className="is-blue">N7</span>
      <MarqueeStar />
      <strong>Say</strong>
      <b>👋</b>
      <strong>to the new way of banking</strong>
      <MarqueeStar />
      <span className="is-blue">CB7</span>
      <MarqueeStar />
      <strong>Say</strong>
    </div>
  );
}

function DigitalLeftMotif() {
  return (
    <svg
      className="digital-left-motif"
      width="480"
      height="1246"
      viewBox="0 0 480 1246"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        opacity="0.2"
        d="M33.1956 538.126C157.377 601.232 237.949 728.515 238.029 870.85H237.969L237.976 871.356C240.81 1073.92 65.8693 1249.57 -139.259 1244.61H-139.264C-285.886 1242.87 -412.648 1158.07 -473.278 1030.19C-187.523 1092.73 87.3893 823.433 33.1956 538.126ZM-553.623 271.374C-613.841 504.571 -451.604 753.94 -216.27 794.709L-216.228 794.717H-216.178C-169.085 803.771 -117.259 804.8 -69.5662 797.271C-182.753 1003.3 -492.941 1044.04 -655.307 871.771L-655.318 871.758L-655.331 871.747L-657.436 869.78C-746.094 786.212 -776.69 661.764 -757.045 545.701C-737.3 429.048 -666.814 320.939 -553.623 271.374ZM41.5647 242.412C158.756 221.114 285.41 251.802 371.906 343.775L371.917 343.787L371.929 343.799C459.239 425.168 491.549 545.77 475.56 659.528C459.614 772.976 395.641 879.547 290.372 933.562C309.803 804.157 266.597 670.64 179.924 578.621L177.864 576.449C77.0354 466.629 -86.0167 417.205 -231.416 451.885C-182.687 336.575 -75.2986 263.651 41.5647 242.412ZM-508.657 372.146C-509.425 -5.98137 -0.871364 -142.183 187.751 185.001C-106.877 121.604 -384.639 410.676 -312.147 701.036C-431.945 636.28 -508.657 511.425 -508.657 372.146Z"
        stroke="url(#digital-left-motif-gradient)"
      />
      <defs>
        <linearGradient
          id="digital-left-motif-gradient"
          x1="-465.784"
          y1="-1313.1"
          x2="907.438"
          y2="-906.258"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#00B4FD" />
          <stop offset="1" stopColor="#003ACE" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function DigitalBankingSection() {
  return (
    <section className="digital-banking" aria-labelledby="digital-title">
      <div className="digital-marquee-strip">
        <Marquee />
      </div>
      <div className="digital-frame">
        <DigitalLeftMotif />
        <span className="digital-bg-n7" aria-hidden="true">
          N7
        </span>

        <div className="digital-copy">
          <h2 id="digital-title">Digital banking out-of-the-box</h2>
          <p>
            N7 helps your financial institution improve the client experience,
            automate and optimize procedures
          </p>
          <a className="digital-demo" href="#">
            Request Demo
          </a>
          <a className="digital-learn" href="#">
            <span>Learn More</span>
            <i aria-hidden="true" />
          </a>
        </div>

        <div className="digital-phone phone-main" aria-label="Mobile banking app preview">
          <Image
            src={phoneDashboard}
            alt="N7 mobile banking app"
            className="digital-phone-image"
            priority={false}
          />
        </div>

        <div className="digital-phone phone-analytics" aria-label="Mobile analytics preview">
          <Image
            src={phoneAnalytics}
            alt="N7 mobile analytics screen"
            className="digital-phone-image"
            priority={false}
          />
        </div>

        <div className="digital-phone phone-profile" aria-label="Mobile profile preview">
          <Image
            src={phoneProfile}
            alt="N7 mobile profile screen"
            className="digital-phone-image"
            priority={false}
          />
        </div>

        <div className="digital-compliance">
          <h3>Fully compliant with regulatory requirement</h3>
          <p>
            The governance of risk management with regulations is achieved by
            our risk management framework that is fully integrated to work with
            digital bank&apos;s operational-risk protocols and procedures.
          </p>
          <ul>
            {complianceItems.map((item) => (
              <ComplianceItem key={item}>{item}</ComplianceItem>
            ))}
          </ul>
        </div>

        <div className="digital-info digital-info-legacy">
          <h3>No legacy IT systems</h3>
          <p>
            Our Digital Banking solution and multilayered approach help financial
            institutions take advantage of digital transformation by ensuring
            customer trust and regulatory compliance.
          </p>
          <ul>
            {legacyItems.map((item) => (
              <ComplianceItem key={item}>{item}</ComplianceItem>
            ))}
          </ul>
        </div>

        <div className="digital-info digital-info-branches">
          <h3>No traditional branches</h3>
          <p>
            Our Digital Banking out-of-the-box helps you to accelerate innovation
            while reducing risks and optimising operational costs for a seamless
            branchless experience.?
          </p>
          <ul>
            {branchItems.map((item) => (
              <ComplianceItem key={item}>{item}</ComplianceItem>
            ))}
          </ul>
        </div>

        <div className="digital-bottom-cta">
          <span className="digital-bottom-watermark" aria-hidden="true">
            N7
          </span>
          <div className="digital-bottom-copy">
            <h3>Take the full advantage of going paper-less now.</h3>
            <p>
              N7 helps your financial institution improve the client
              experience, automate and optimize procedures, simplify banking
              operations
            </p>
          </div>
          <div className="digital-bottom-actions">
            <a className="digital-bottom-contact" href="#">
              Contact Us
            </a>
            <a className="digital-bottom-demo" href="#">
              Request Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
