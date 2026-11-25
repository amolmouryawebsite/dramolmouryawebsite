import ContactForm from '../../ContactForm';
import { X } from 'lucide-react';

export default function CourseEnquiryModal({ isOpen, onClose, courseName }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center px-4 py-6 sm:px-6 overflow-y-auto">
      {/* Accessible Backdrop */}
      <button 
        type="button"
        aria-label="Close modal backdrop"
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md transition-opacity border-0 p-0 cursor-default" 
        onClick={onClose}
      />
      
      {/* Floating Close Button - Fixed on mobile so it never scrolls out of view */}
      <button 
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className="fixed top-4 right-4 sm:absolute sm:-top-4 sm:-right-4 w-11 h-11 sm:w-10 sm:h-10 bg-slate-900/95 hover:bg-slate-800 border-2 border-gold/60 text-gold hover:text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-200 z-100 cursor-pointer active:scale-95"
      >
        <X className="w-5 h-5 sm:w-5 sm:h-5" />
      </button>

      {/* Modal Container */}
      <div className="relative w-full max-w-xl my-auto z-10 animate-in fade-in zoom-in-95 duration-200 pt-6 sm:pt-0">

        {/* Reusable Contact Form with context */}
        <ContactForm 
          theme="dark" 
          onClose={onClose} 
          courseName={courseName}
          source="Program Enquiry"
          title={courseName ? `Enquire for ${courseName}` : "Program Advisory & Mentorship"}
          subtitle="Connect directly with Dr. Amol Mourya’s team for curriculum details, eligibility, and upcoming cohort dates."
        />
      </div>
    </div>
  );
}
