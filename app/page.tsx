import Header from "./components/header";
import Hero from "./components/Hero";
import FaqFooter from "./components/footer";
import TreatmentsProcedures from "./components/TreatmentsProcedures";
import Best from "./components/Best";
import WhyChoose from "./components/WhyChoose";
import OurFacilities from "./components/OurFacility";
import PatientExperiences from "./components/PatientExperiences";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      < TreatmentsProcedures/>
      <Best/>
      <WhyChoose/>
      <OurFacilities/>
      <PatientExperiences/>
      <FaqFooter/>
      
    </>
  );
}
