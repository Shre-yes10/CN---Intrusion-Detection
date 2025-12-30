import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import MitMDiagram from "@/components/MitMDiagram";
import AttackSimulator from "@/components/AttackSimulator";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>IoT Intrusion Detection System | MitM Attack Mitigation Using ML/DL</title>
        <meta name="description" content="Research project on intrusion detection in IoT networks using Machine Learning and Deep Learning approaches for Man-in-the-Middle attack mitigation. Comparing LSTM, Random Forest, and SVM techniques." />
        <meta name="keywords" content="IoT, Intrusion Detection, MitM Attack, Machine Learning, Deep Learning, LSTM, Random Forest, SVM, Network Security" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navigation />
        <main>
          <Hero />
          <MitMDiagram />
          <AttackSimulator />
        </main>
      </div>
    </>
  );
};

export default Index;