import { createContext, useContext, useState } from "react";

interface CareerData {
  previousRole: string;
  experience: string;
  gapDuration: string;
  gapReason: string;
  targetRole: string;
  currentSkills: string;
}

interface CareerContextType {
  careerData: CareerData;
  setCareerData: React.Dispatch<React.SetStateAction<CareerData>>;
}

const CareerContext = createContext<CareerContextType | undefined>(undefined);

export const CareerProvider = ({ children }: { children: React.ReactNode }) => {
  const [careerData, setCareerData] = useState({
    previousRole: "",
    experience: "",
    gapDuration: "",
    gapReason: "",
    targetRole: "",
    currentSkills: "",
  });

  return (
    <CareerContext.Provider
      value={{
        careerData,
        setCareerData,
      }}
    >
      {children}
    </CareerContext.Provider>
  );
};

export const useCareer = () => {
  const context = useContext(CareerContext);

  if (!context) {
    throw new Error("useCareer must be used inside CareerProvider");
  }

  return context;
};
