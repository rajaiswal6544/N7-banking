import Image from "next/image";
import amlDashboard from "@/app/image1.png";

function CoreLaptopMockup() {
  return (
    <div className="core-laptop" aria-label="AML dashboard preview">
      <div className="core-laptop-screen">
        <Image
          src={amlDashboard}
          alt="AML Dashboard"
          className="core-laptop-image"
          priority={false}
        />
      </div>
      <div className="core-laptop-base" aria-hidden="true" />
    </div>
  );
}

export function CoreBankingSection() {
  return (
    <section className="core-banking" aria-labelledby="core-banking-title">
      <div className="core-banking-frame">
        <span className="core-banking-watermark" aria-hidden="true">
          CB7
        </span>

        <div className="core-banking-copy">
          <div className="core-banking-stack">
            <div className="core-banking-heading">
              <h2 id="core-banking-title">
                A complete cloud-based core banking.
              </h2>
              <p>
                Faster time to market with our cloud-based core banking
                services
              </p>
            </div>
            <a className="core-demo" href="#">
              Request Demo
            </a>
          </div>
          <a className="core-learn" href="#">
            <span>Learn More</span>
            <i aria-hidden="true" />
          </a>
        </div>

        <CoreLaptopMockup />
      </div>
    </section>
  );
}
