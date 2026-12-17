import heroMonolith from '../assets/webp/hero_monolith.webp';
import aboutArchitecture from '../assets/webp/about_architecture.webp';
import securityVault from '../assets/webp/security_vault.webp';
import neriCore from '../assets/webp/neri_core.webp';
import workEnterprise from '../assets/webp/work_enterprise.webp';
import workOperations from '../assets/webp/work_operations.webp';
import workPortal from '../assets/webp/work_portal.webp';
import workCommerce from '../assets/webp/work_commerce.webp';
import workStorefront from '../assets/webp/work_storefront.webp';
import domainOperations from '../assets/webp/domain_operations.webp';
import domainFinance from '../assets/webp/domain_finance.webp';
import domainCommerce from '../assets/webp/domain_commerce.webp';
import domainEducation from '../assets/webp/domain_education.webp';
import domainSaas from '../assets/webp/domain_saas.webp';
import aboutEngineeringStudio from '../assets/images/about_engineering_studio_1797446608214.jpg';
import workPortalPlatform from '../assets/images/work_portal_platform_1797446610830.jpg';
import workDigitalStorefront from '../assets/images/work_digital_storefront_1797446611442.jpg';

export const BRAND_IMAGES = {
  // Unique, subject-matched WebP & JPG assets
  heroMonolith,
  aboutArchitecture,
  securityVault,
  neriCore,
  workEnterprise,
  workOperations,
  workPortal,
  workCommerce,
  workStorefront,
  domainOperations,
  domainFinance,
  domainCommerce,
  domainEducation,
  domainSaas,
  trackBrandWebsite: aboutEngineeringStudio,
  trackClientPortal: workPortalPlatform,
  trackDigitalStorefront: workDigitalStorefront,
  industryB2bOperations: domainOperations,
  industryFinanceAdvisory: domainFinance,
  industrySaasPlatforms: domainSaas,
} as const;
