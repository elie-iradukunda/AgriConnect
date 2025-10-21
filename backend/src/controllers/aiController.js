export const getRecommendations = async (req, res) => {
  // Mock AI logic (replace with real AI integration later)
  const recommendations = [
    'Increase maize planting for upcoming season',
    'Consider selling beans at cooperative X for higher price',
    'Store rice in dry warehouse for better quality'
  ];
  res.json(recommendations);
};
