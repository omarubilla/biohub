
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 px-5">
      <div className="max-container grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
        {/* Column 1: Policies and Company Info */}
        <div>
          <h3 className="text-lg font-bold mb-3">South Bay Bio</h3>
          <p className="text-sm">
            We offer a variety of custom biochemistry services with an emphasis on assay development and custom protein labeling.
          </p>
          <p className="text-sm mt-3">
            Our goal is to advance into lead identification & provide you with the tools and knowledge to succeed.
          </p>
        </div>

        {/* Column 2: Custom Biochemistry */}
        <div>
          <h3 className="text-lg font-bold mb-3">Custom Biochemistry</h3>
          <ul className="text-sm space-y-2">
            <li>Assay design & development: TR-FRET, ELISA, Fluorescence Polarization</li>
            <li>Protein & antibody labeling: Maleimide, NHS, Hydrazide coupling & more</li>
            <li>Expression & purification: E. coli, Yeast, Insect, Mammalian</li>
            <li>Protein characterization, enzyme kinetics, IC50 & Ki determination</li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div>
          <h3 className="text-lg font-bold mb-3">Contact Us</h3>
          <ul className="text-sm space-y-2">
            <li>CALL: (415) 935-3226</li>
            <li>General Help: <a href="mailto:support@south-bay-bio.com" className="text-blue-400 hover:underline">support@south-bay-bio.com</a></li>
            <li>Orders and Shipping: <a href="mailto:orders@south-bay-bio.com" className="text-blue-400 hover:underline">orders@south-bay-bio.com</a></li>
          </ul>
          <address className="text-sm mt-3 not-italic">
            5941 Optical Court, Suite 229<br />
            San Jose, CA 95138
          </address>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 border-t border-gray-700 pt-5 text-center">
        <ul className="flex justify-center space-x-5 text-sm">
          <li><a href="/privacy-policy" className="hover:underline">Privacy and Cookie Policy</a></li>
          <li><a href="/orders-returns" className="hover:underline">Orders and Returns</a></li>
          <li><a href="/terms-of-sale" className="hover:underline">Terms of Sale</a></li>
        </ul>
        <p className="mt-5 text-xs text-gray-400">
          © 2025 by South Bay Bio LLC
        </p>
      </div>
    </footer>
  );
};

export default Footer;
