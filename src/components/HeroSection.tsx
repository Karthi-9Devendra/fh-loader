import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Search, X } from "lucide-react";
import { getDoctorByNPI } from "../api/dbOperations";

export function HeroSection() {
  const [npiNumber, setNpiNumber] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNpiSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!npiNumber || npiNumber.length !== 10) {
      alert('Please enter a valid 10-digit NPI number.');
      return;
    }
    
    try {
      console.log('Searching for NPI:', npiNumber);
      alert('Searching NPI Registry...');
      const doctor = await getDoctorByNPI(npiNumber); // API Call

      if (doctor) {
        alert(`Doctor Found: ${doctor.user.firstName} ${doctor.user.lastName}`);
        // TODO: Redirect to a profile page or show details
      } else {
        alert('Doctor with that NPI number was not found.');
      }
      setIsModalOpen(false);

    } catch (error) {
      console.error("NPI search failed:", error);
      alert('An error occurred while searching. Please try again.');
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-white to-[#E8F3F8] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl text-[#5A6B7A] leading-tight font-bold" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 700}}>
                Connect with Faith Health Care – Powered by{" "}
                <span className="text-[#2C77B8]">MedMatch Network</span>
              </h1>
              <div className="space-y-4">
                <p className="text-xl text-[#5A6B7A] max-w-2xl" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                  Learn how Faith Health Care is using the MedMatch Network to automate their home healthcare services
                </p>
                <p className="text-lg text-[#5A6B7A] max-w-2xl" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                  Network with a trusted partner and grow your practice through seamless referrals and care coordination.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-[#2C77B8] hover:bg-[#1FB8A6] text-white px-8 py-6 text-lg shadow-lg transition-all duration-200 hover:shadow-xl"
                    style={{borderRadius: '10px', fontFamily: 'Source Sans Pro, sans-serif'}}
                  >
                    Connect Now
                  </Button>
                </DialogTrigger>
                
                <DialogContent className="sm:max-w-md bg-white border-0 shadow-2xl p-0" style={{borderRadius: '16px'}}>
                  <div className="relative">
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className="absolute top-4 right-4 text-[#5A6B7A] hover:text-[#2C77B8] transition-colors z-10"
                    >
                      <X className="h-5 w-5" />
                    </button>
                    
                    <div className="p-6">
                      <DialogHeader className="space-y-2 mb-6">
                        <DialogTitle className="text-2xl text-[#5A6B7A] text-left" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>
                          Join MedMatch - It's Free!
                        </DialogTitle>
                        <p className="text-[#5A6B7A] text-left" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                          Claim your professional profile and connect with patients
                        </p>
                      </DialogHeader>
                      
                      <div className="space-y-6">
                        <div className="flex justify-center">
                          <div className="bg-[#E8F3F8] rounded-full p-4">
                            <Search className="h-8 w-8 text-[#2C77B8]" />
                          </div>
                        </div>
                        
                        <div className="text-center space-y-2">
                          <h3 className="text-xl text-[#5A6B7A]" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>
                            Find Your Profile
                          </h3>
                          <p className="text-[#5A6B7A]" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                            Enter your NPI number to search for your existing medical profile
                          </p>
                        </div>
                        
                        <form onSubmit={handleNpiSearch} className="space-y-4">
                          <div className="space-y-2 text-left">
                            <Label htmlFor="npiNumber" className="text-[#5A6B7A]" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                              NPI Number
                            </Label>
                            <Input
                              id="npiNumber"
                              type="text"
                              value={npiNumber}
                              onChange={(e) => setNpiNumber(e.target.value)}
                              required
                              pattern="[0-9]{10}"
                              maxLength={10}
                              className="h-12 bg-white border-2 border-[#E8F3F8] focus:border-[#2C77B8] shadow-sm"
                              style={{borderRadius: '8px', fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}
                              placeholder="Enter your 10-digit NPI number"
                            />
                            <p className="text-sm text-[#5A6B7A]" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                              Your National Provider Identifier is a unique 10-digit number assigned to healthcare providers
                            </p>
                          </div>
                          
                          <Button
                            type="submit"
                            className="w-full bg-[#5A6B7A] hover:bg-[#2C77B8] text-white h-12 shadow-sm"
                            style={{borderRadius: '8px', fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}
                          >
                            <Search className="h-4 w-4 mr-2" />
                            Search NPI Registry
                          </Button>
                        </form>
                        
                        <div className="text-center">
                          <p className="text-sm text-[#5A6B7A]" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
                            Don't have an NPI number? You can{" "}
                            <a 
                              href="https://nppes.cms.hhs.gov/NPPES/StaticForward.do?forward=static.nppesreg" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-[#2C77B8] hover:text-[#1FB8A6] underline"
                            >
                              apply for one here
                            </a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1624727828489-a1e03b79bba8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwcHJvZmVzc2lvbmFsJTIwZG9jdG9yJTIwbWVkaWNhbHxlbnwxfHx8fDE3NTUwOTUzNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Healthcare professional"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C77B8]/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}