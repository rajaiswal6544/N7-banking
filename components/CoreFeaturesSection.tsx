import Image from "next/image";
import ckycDashboard from "@/app/image2.png";

const leftFeatures = [
  "Customer-On Boarding",
  "Managing deposits and withdrawals",
  "Transaction management",
  "Interest Calculation",
  "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
];

const rightFeatures = [
  "CRM Activities",
  "Configuring New Banking Products",
  "Loan disbursal and Loan management",
  "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.",
];

function CheckItem({ children }: { children: string }) {
  return (
    <li className="core-feature-item">
      <span className="core-feature-check" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

function FeatureLaptopMockup() {
  return (
    <div className="feature-laptop" aria-label="CKYC dashboard preview">
      <div className="feature-laptop-screen">
        <Image
          src={ckycDashboard}
          alt="CKYC Dashboard"
          className="feature-laptop-image"
          priority={false}
        />
      </div>
      <div className="feature-laptop-base" aria-hidden="true" />
    </div>
  );
}

export function CoreFeaturesSection() {
  return (
    <section className="core-features" aria-labelledby="core-features-title">
      <div className="core-features-frame">
        <FeatureLaptopMockup />

        <div className="core-features-copy">
          <h2 id="core-features-title">
            Run a more efficient, flexible,and digitally connected corebanking
            system
          </h2>

          <div className="core-features-list-wrap">
            <h3>What you will get:</h3>
            <div className="core-features-lists">
              <ul>
                {leftFeatures.map((feature) => (
                  <CheckItem key={feature}>{feature}</CheckItem>
                ))}
              </ul>
              <ul>
                {rightFeatures.map((feature) => (
                  <CheckItem key={feature}>{feature}</CheckItem>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
