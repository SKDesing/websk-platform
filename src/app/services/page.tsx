import { Header, Footer } from '@/components';
import { CodeBracketIcon, DevicePhoneMobileIcon, MegaphoneIcon, ChartBarIcon } from '@heroicons/react/24/outline';

const services = [
  {
    icon: CodeBracketIcon,
    title: 'Développement Web',
    description: 'Sites web modernes, applications React/Next.js, e-commerce',
    features: ['React/Next.js', 'TypeScript', 'Tailwind CSS', 'API REST']
  },
  {
    icon: DevicePhoneMobileIcon,
    title: 'Applications Mobile',
    description: 'Apps natives et cross-platform pour iOS et Android',
    features: ['React Native', 'Flutter', 'App Store', 'Play Store']
  },
  {
    icon: MegaphoneIcon,
    title: 'Marketing Digital',
    description: 'Stratégies digitales, réseaux sociaux, publicité en ligne',
    features: ['SEO/SEA', 'Social Media', 'Content Marketing', 'Analytics']
  },
  {
    icon: ChartBarIcon,
    title: 'Consulting Tech',
    description: 'Audit technique, architecture, optimisation performance',
    features: ['Architecture', 'Performance', 'Sécurité', 'Scalabilité']
  }
];

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="py-16">
        <div className="container">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Nos <span className="text-websk-blue">Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expertise complète en développement web, mobile et marketing digital
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300">
                  <div className="w-16 h-16 bg-websk-blue rounded-xl flex items-center justify-center mb-6">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-2 h-2 bg-websk-blue rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}