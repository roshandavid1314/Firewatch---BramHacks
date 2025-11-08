function SafetyTips() {
  const tips = [
    'Stay informed about local fire conditions and evacuation orders',
    'Have an emergency evacuation plan ready for your family',
    'Keep important documents and emergency supplies in an easily accessible location',
    'Monitor air quality and stay indoors if smoke is heavy',
    'Follow evacuation orders immediately - do not wait',
    'Keep your vehicle fueled and ready to go',
    'Have a communication plan with family members',
    'Stay away from areas with active fires',
    'If trapped, call 911 and provide your exact location',
    'Wear N95 masks if you must be outside during smoke events'
  ];

  return (
    <div className="safety-tips">
      <h3>🛡️ Safety Tips</h3>
      <ul>
        {tips.map((tip, index) => (
          <li key={index}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}

export default SafetyTips;

