function BenefitCard({ icon, benefitText, description }) {
  const Icon = icon;

  return (
    <div className="BenefitCardStyle">
      <Icon size={28} strokeWidth={1.7} />
      <div>
        <h3>{benefitText}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default BenefitCard;
