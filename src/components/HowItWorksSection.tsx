import { FileText, Link, Shield } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      icon: FileText,
      step: "Step 1",
      title: "Fill out the quick sign-up form",
      description: "Complete our streamlined registration process in just a few minutes."
    },
    {
      icon: Link,
      step: "Step 2", 
      title: "Get automatically connected to Faith Health Care in MedMatch Network",
      description: "Our system instantly links you to Faith Health Care's network through MedMatch Network with automated workflows."
    },
    {
      icon: Shield,
      step: "Step 3",
      title: "Start receiving referrals with insurance prequalification", 
      description: "Begin collaborating on patient care with streamlined insurance verification and automated prequalification processes."
    }
  ];

  return (
    <section className="py-20 bg-[#E8F3F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl text-[#2C77B8] mb-4" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>
            How It Works
          </h2>
          <p className="text-xl text-[#5A6B7A]" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
            Getting started is simple and takes just minutes
          </p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2C77B8] via-[#1FB8A6] to-[#4CAF50] z-0"></div>
          
          <div className="grid lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="relative mb-8">
                    <div className="w-20 h-20 bg-white border-4 border-[#1FB8A6] rounded-full flex items-center justify-center mx-auto shadow-lg">
                      <IconComponent className="w-8 h-8 text-[#1FB8A6]" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#2C77B8] text-white rounded-full flex items-center justify-center text-sm" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                      {index + 1}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl text-[#2C77B8]" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>
                      {step.title}
                    </h3>
                    <p className="text-[#5A6B7A] leading-relaxed max-w-sm mx-auto" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}