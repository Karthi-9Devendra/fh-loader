import faithHealthImage from "figma:asset/6c55d01d7e217be74077e7d7d57e97a3305b500e.png";
import medMatchNetworkImage from "figma:asset/f339450e199333791bf38f032976759ecf481956.png";

export function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-20">
          {/* About Faith Health */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl text-[#2C77B8]" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>
                About Faith Health Care
              </h2>
              <p className="text-lg text-[#5A6B7A] leading-relaxed" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                Faith Health Care is a trusted home healthcare service provider dedicated to 
                delivering personalized, compassionate care to patients across South Florida. 
                From skilled nursing to in-home therapy, Faith Health Care supports physicians 
                with high-quality post-acute care solutions.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-[#E8F3F8] text-[#2C77B8] px-4 py-2 rounded-full text-sm" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                  Skilled Nursing
                </div>
                <div className="bg-[#E8F3F8] text-[#1FB8A6] px-4 py-2 rounded-full text-sm" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                  In-Home Therapy
                </div>
                <div className="bg-[#E8F3F8] text-[#4CAF50] px-4 py-2 rounded-full text-sm" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                  Post-Acute Care
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src={faithHealthImage}
                  alt="Faith Health Care - Healthcare professional with elderly patient"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* About MedMatch */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2 space-y-6">
              <h2 className="text-3xl sm:text-4xl text-[#2C77B8]" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>
                About MedMatch Network
              </h2>
              <p className="text-lg text-[#5A6B7A] leading-relaxed" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                MedMatch Network is an innovative healthcare technology platform that connects 
                physicians, ancillary services, and patients to streamline care delivery. 
                Our secure, HIPAA-compliant platform enables seamless communication and 
                collaboration across the healthcare continuum.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-[#E8F3F8] text-[#2C77B8] px-4 py-2 rounded-full text-sm" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                  HIPAA Compliant
                </div>
                <div className="bg-[#E8F3F8] text-[#1FB8A6] px-4 py-2 rounded-full text-sm" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                  Secure Platform
                </div>
                <div className="bg-[#E8F3F8] text-[#4CAF50] px-4 py-2 rounded-full text-sm" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                  Care Coordination
                </div>
              </div>
            </div>
            
            <div className="lg:order-1 relative">
              <div className="rounded-2xl overflow-hidden shadow-xl bg-white p-6">
                <img 
                  src={medMatchNetworkImage}
                  alt="MedMatch Network - Doctor profile showing David Barrel MD with connections and ratings"
                  className="w-full h-[400px] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}