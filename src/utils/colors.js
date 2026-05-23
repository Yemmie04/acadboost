export const COLORS = {
    primary: "#1D9E75",
    primaryDark: "#0F6E56",
    primaryLight: "#E1F5EE",
    accent: "#F59E0B",
    accentLight: "#FEF3C7",
  };
  
  export function subjectColor(subject) {
    const map = {
      "Computer Science": "#534AB7",
      "Mathematics": "#1D9E75",
      "Biology": "#D85A30",
      "English": "#185FA5",
      "Physics": "#993556",
      "Chemistry": "#BA7517",
      "Economics": "#639922",
      "Accounting": "#888780",
    };
    return map[subject] || "#888780";
  }
  
  export function subjectBg(subject) {
    const map = {
      "Computer Science": "#EEEDFE",
      "Mathematics": "#E1F5EE",
      "Biology": "#FAECE7",
      "English": "#E6F1FB",
      "Physics": "#FBEAF0",
      "Chemistry": "#FAEEDA",
      "Economics": "#EAF3DE",
      "Accounting": "#F1EFE8",
    };
    return map[subject] || "#F1EFE8";
  }