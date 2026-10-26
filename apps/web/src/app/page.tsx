// will enable these after next section completion.

import {
  ArsenalSection,
  DashboardContainer,
  HeroSection,
  ProductionEngineSection,
  ProofOfBuildSection,
} from '@/features/dashboard';

const HomePage = () => {
  return (
    <DashboardContainer>
      <HeroSection />
      <ArsenalSection />
      <ProofOfBuildSection />
      <ProductionEngineSection />
    </DashboardContainer>
  );
};

export default HomePage;
