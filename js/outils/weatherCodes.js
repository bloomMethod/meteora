
// Obtenir la description météorologique à partir du code météo
export function getWeatherDescription(code) {
  switch (code) {
    case 0:
      return {
        icon: "☀️",
        description: "Ciel dégagé",
      };

    case 1:
    case 2:
      return {
        icon: "🌤️",
        description: "Partiellement nuageux",
      };

    case 3:
      return {
        icon: "☁️",
        description: "Nuageux",
      };

    case 45:
    case 48:
      return {
        icon: "🌫️",
        description: "Brouillard",
      };

    case 51:
    case 53:
    case 55:
    case 61:
    case 63:
    case 65:
      return {
        icon: "🌧️",
        description: "Pluie",
      };

    case 56:
    case 57:
      return {
        icon: "🌧️",
        description: "Pluie verglaçante",
      };

    case 66:
    case 67:
      return {
        icon: "🌧️",
        description: "Pluie verglaçante",
      };

    case 71:
    case 73:
    case 75:
      return {
        icon: "❄️",
        description: "Neige",
      };

    case 77:
      return {
        icon: "🌨️",
        description: "Grésil",
      };

    case 80:
    case 81:
    case 82:
      return {
        icon: "🌦️",
        description: "Averses",
      };

    case 85:
    case 86:
      return {
        icon: "🌨️",
        description: "Averses de neige",
      };

    case 95:
    case 96:
    case 99:
      return {
        icon: "⛈️",
        description: "Orage",
      };

    default:
      return {
        icon: "🌡️",
        description: "Conditions météorologiques inconnues",
      };
  }
}