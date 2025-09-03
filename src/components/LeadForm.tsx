import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Search, X } from "lucide-react";
import { getDoctorByNPI } from "../api/dbOperations";


export function LeadForm() {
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
    <section id="lead-form" className="py-20 bg-[#E8F3F8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="shadow-2xl border-0 bg-white">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-3xl sm:text-4xl text-[#2C77B8] mb-4" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>
              Get Started Today
            </CardTitle>
            <p className="text-xl text-[#5A6B7A]" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
              Connect with Faith Health Care via MedMatch Network and start receiving referrals right away.
            </p>
          </CardHeader>
          
          <CardContent className="px-8 pb-8 text-center">
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger asChild>
                <Button
                  className="bg-[#2C77B8] hover:bg-[#1FB8A6] text-white px-12 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
                  style={{borderRadius: '10px', fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}
                >
                  Connect with Faith Health Care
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
            
            <p className="text-sm text-[#5A6B7A] text-center mt-6" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
              <strong>Note:</strong> By connecting, you will be linked to Faith Health Care as an ancillary service in MedMatch Network.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}