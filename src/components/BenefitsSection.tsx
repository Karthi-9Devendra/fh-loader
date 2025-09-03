import { Users, Heart, Zap, MousePointer, Shield } from "lucide-react";
import { Card, CardContent } from "./ui/card";

export function BenefitsSection() {
  const benefits = [
    {
      icon: MousePointer,
      title: "One-Click Referrals for Your Patients",
      description: "Experience seamless patient referrals with our intuitive one-click system, making care coordination effortless.",
      color: "text-[#2C77B8] bg-[#E8F3F8]"
    },
    {
      icon: Shield,
      title: "Insurance Prequalification",
      description: "Streamlined insurance verification and prequalification processes ensure faster approvals and reduced administrative burden.",
      color: "text-[#1FB8A6] bg-[#E8F3F8]"
    },
    {
      icon: Heart,
      title: "Enhanced Care Coordination",
      description: "Collaborate with a trusted home healthcare team to improve patient outcomes and continuity of care.",
      color: "text-[#4CAF50] bg-[#E8F3F8]"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl text-[#2C77B8] mb-4" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>
            Why Choose Faith Health Care?
          </h2>
          <p className="text-xl text-[#5A6B7A] max-w-3xl mx-auto" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
            Join a network of healthcare professionals committed to excellence in patient care
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 rounded-full ${benefit.color} flex items-center justify-center mx-auto mb-6`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl text-[#2C77B8] mb-4" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>
                    {benefit.title}
                  </h3>
                  <p className="text-[#5A6B7A] leading-relaxed" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}