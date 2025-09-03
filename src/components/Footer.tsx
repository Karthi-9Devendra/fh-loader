import { Heart, Shield } from "lucide-react";
import { useEffect } from "react";

export function Footer() {
  useEffect(() => {
    // LinkedIn Insights Tag
    (window as any)._linkedin_partner_id = "7777154";
    (window as any)._linkedin_data_partner_ids = (window as any)._linkedin_data_partner_ids || [];
    (window as any)._linkedin_data_partner_ids.push((window as any)._linkedin_partner_id);

    // Load LinkedIn Insights script
    const loadLinkedInScript = () => {
      if (!(window as any).lintrk) {
        (window as any).lintrk = function(a: any, b: any) {
          (window as any).lintrk.q.push([a, b]);
        };
        (window as any).lintrk.q = [];
      }
      
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.async = true;
      script.src = 'https://snap.licdn.com/li.lms-analytics/insight.min.js';
      
      const firstScript = document.getElementsByTagName('script')[0];
      if (firstScript && firstScript.parentNode) {
        firstScript.parentNode.insertBefore(script, firstScript);
      }
    };

    loadLinkedInScript();

    // Add noscript fallback for LinkedIn tracking
    const noscriptImg = document.createElement('img');
    noscriptImg.height = 1;
    noscriptImg.width = 1;
    noscriptImg.style.display = 'none';
    noscriptImg.alt = '';
    noscriptImg.src = 'https://px.ads.linkedin.com/collect/?pid=7777154&fmt=gif';
    
    // Only add if noscript is supported (this will work in most cases)
    document.body.appendChild(noscriptImg);

    // Cleanup function
    return () => {
      // Remove the tracking pixel on unmount if needed
      if (document.body.contains(noscriptImg)) {
        document.body.removeChild(noscriptImg);
      }
    };
  }, []);

  return (
    <footer className="bg-[#2C77B8] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Faith Health Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#1FB8A6] rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl text-white" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>Faith Health Care</h3>
              <p className="text-[#E8F3F8] text-sm" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>Compassionate Care</p>
            </div>
          </div>
          
          {/* MedMatch Logo */}
          <div className="flex items-center justify-center space-x-3">
            <div className="w-10 h-10 bg-[#4CAF50] rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl text-white" style={{fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>MedMatch Network</h3>
              <p className="text-[#E8F3F8] text-sm" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>Healthcare Technology</p>
            </div>
          </div>
          
          {/* Links */}
          <div className="flex flex-col md:items-end space-y-2">
            <a 
              href="#" 
              className="text-[#E8F3F8] hover:text-white transition-colors duration-200"
              style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              className="text-[#E8F3F8] hover:text-white transition-colors duration-200"
              style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}
            >
              Terms of Service
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-[#1FB8A6] text-center">
          <p className="text-[#E8F3F8]" style={{fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 400}}>
            © 2025 Faith Health Care. Powered by MedMatch Network. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}