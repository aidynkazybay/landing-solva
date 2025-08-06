// static
import carbonNeutralImg from 'assets/images/certifications/carbon_neutral.png';
import pciDssCompliantImg
  from 'assets/images/certifications/pci_dss_compliant.png';
// types
import type { CertificationType } from 'types/certification';

export const CERTIFICATIONS: CertificationType[] = [
  {
    id: 'cert1',
    img: carbonNeutralImg,
    label: 'Сертификат Carbon Neutral',
  },
  {
    id: 'cert2',
    img: pciDssCompliantImg,
    label: 'Сертификат PCI DSS',
  },
];
