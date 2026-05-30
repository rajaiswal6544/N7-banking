export function PaperlessCtaSection() {
  return (
    <section className="paperless-cta" aria-labelledby="paperless-cta-title">
      <div className="paperless-cta-frame">
        <div className="paperless-card">
          <svg
            className="paperless-watermark"
            width="744"
            height="687"
            viewBox="0 0 744 687"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="paperless-n7-stroke"
                x1="-42.26"
                y1="0"
                x2="646.56"
                y2="510.98"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#00B4FD" />
                <stop offset="1" stopColor="#003ACE" />
              </linearGradient>
              <linearGradient
                id="paperless-n7-shadow"
                x1="140"
                y1="210"
                x2="548"
                y2="520"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#02171F" />
                <stop offset="1" stopColor="#000000" stopOpacity="0" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="548"
              fill="transparent"
              stroke="url(#paperless-n7-shadow)"
              strokeWidth="1.59"
              fontFamily="Archivo, Arial, sans-serif"
              fontSize="620"
              fontWeight="500"
              letterSpacing="0"
            >
              N7
            </text>
            <text
              x="0"
              y="548"
              fill="transparent"
              stroke="url(#paperless-n7-stroke)"
              strokeWidth="1.59"
              fontFamily="Archivo, Arial, sans-serif"
              fontSize="620"
              fontWeight="500"
              letterSpacing="0"
            >
              N7
            </text>
          </svg>

          <div className="paperless-copy">
            <h2 id="paperless-cta-title">
              Take the full advantage of going paper-less now.
            </h2>
            <p>
              CB7 helps your financial institution improve the client
              experience, automate and optimize procedures, simplify banking
              operations
            </p>
          </div>

          <div className="paperless-actions">
            <a className="paperless-contact" href="#">
              Contact Us
            </a>
            <a className="paperless-demo" href="#">
              Request Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
