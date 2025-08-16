'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

type CancellationStep = 'initial' | 'found-job' | 'still-looking' | 'feedback' | 'confirm' | 'complete';

interface FormData {
  foundJobWithMigrateMate: boolean | null;
  cancellationReason: string | null;
  rolesApplied: string | null;
  companiesEmailed: string | null;
  companiesInterviewed: string | null;
  feedback: string;
  visaSupport: boolean | null;
  visaType: string;
}

// Reusable button components using Tailwind classes
const TAILWIND_CLASSES = {
  button: {
    primary: 'bg-[#8952fc] text-white hover:bg-[#7b40fc] transition-colors duration-200',
    option: 'w-full p-4 text-left rounded-lg border-2 transition-all duration-200',
    optionSelected: 'border-[#8952fc] bg-[#8952fc] text-white',
    optionUnselected: 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50',
    gridOption: 'p-4 text-center rounded-lg border-2 transition-all duration-200',
    gridOptionSelected: 'border-[#8952fc] bg-[#8952fc] text-white',
    gridOptionUnselected: 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50',
    primaryDisabled: 'bg-gray-300 text-gray-500 cursor-not-allowed',
  },
};

export default function CancellationPage() {
  const [currentStep, setCurrentStep] = useState<CancellationStep>('initial');
  const [formData, setFormData] = useState<FormData>({
    foundJobWithMigrateMate: null,
    cancellationReason: null,
    rolesApplied: null,
    companiesEmailed: null,
    companiesInterviewed: null,
    feedback: '',
    visaSupport: null,
    visaType: '',
  });

  // 🚀 ADD THIS: Monitor all formData changes
  useEffect(() => {
    console.log('🔄 FormData Changed:', {
      currentStep,
      formData,
      timestamp: new Date().toISOString()
    });
  }, [formData, currentStep]);

  const handleOptionSelect = (hasFoundJob: boolean) => {
    setFormData(prev => ({ ...prev, foundJobWithMigrateMate: hasFoundJob }));
    if (hasFoundJob) {
      setCurrentStep('found-job');
    } else {
      // If they haven't found a job yet, go to still-looking
      setCurrentStep('still-looking');
    }
    
    // 🚀 ADD THIS: Log the formData after selection
    console.log('🚀 Step 1 Selection:', { hasFoundJob, currentStep: hasFoundJob ? 'found-job' : 'still-looking' });
    console.log('📊 Current FormData:', { foundJobWithMigrateMate: hasFoundJob });
  };

  const handleGoBack = () => {
    if (currentStep === 'initial') {
      // Go back to profile
      window.history.back();
    } else {
      // Go back to previous step
      setCurrentStep('initial');
      setFormData({
        foundJobWithMigrateMate: null,
        cancellationReason: null,
        rolesApplied: null,
        companiesEmailed: null,
        companiesInterviewed: null,
        feedback: '',
        visaSupport: null,
        visaType: '',
      });
    }
  };

  const handleInputChange = (field: keyof FormData, value: string | boolean | null) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // 🚀 ADD THIS: Log every form field change
    console.log(' Form Field Updated:', { field, value });
    console.log('📊 Updated FormData:', { ...formData, [field]: value });
  };

  const handleContinue = () => {
    // 🚀 ADD THIS: Log before navigation
    console.log('🔄 Continue Button Clicked:', { 
      currentStep, 
      formData,
      nextStep: currentStep === 'found-job' || currentStep === 'still-looking' ? 'feedback' : 
                currentStep === 'feedback' ? 'confirm' : 
                currentStep === 'confirm' ? 'complete' : 'unknown'
    });
    
    switch (currentStep) {
      case 'found-job':
      case 'still-looking':
        setCurrentStep('feedback');
        break;
      case 'feedback':
        setCurrentStep('confirm');
        break;
      case 'confirm':
        // Move to the final completion step
        setCurrentStep('complete');
        break;
      default:
        console.log('Continue clicked for step:', currentStep);
    }
    
    // 🚀 ADD THIS: Log after navigation
    console.log('✅ Navigated to:', currentStep === 'found-job' || currentStep === 'still-looking' ? 'feedback' : 
                currentStep === 'feedback' ? 'confirm' : 
                currentStep === 'confirm' ? 'complete' : 'unknown');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'initial':
        return (
          <div className="w-full">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 leading-tight text-center xl:text-left">
              <span className="block">Hey mate,</span>
              <span className="block">Quick one before you go.</span>
              <span className="text-[#8952fc] block">Have you found a job yet?</span>
            </h2>
            
            <p className="text-base sm:text-lg xl:text-xl text-gray-600 mb-8 leading-relaxed text-center xl:text-left max-w-2xl xl:max-w-none">
              Whatever your answer, we just want to help you take the next step. With visa support, or by hearing how we can do better.
            </p>

            <div className="space-y-4 max-w-md xl:max-w-lg">
              <button
                onClick={() => handleOptionSelect(true)}
                className={`w-full px-6 py-4 text-lg font-medium rounded-lg border-2 transition-all duration-200 ${
                  formData.foundJobWithMigrateMate === true
                    ? 'border-[#8952fc] bg-[#8952fc] text-white'
                    : 'border-[#8952fc] text-[#8952fc] hover:bg-[#8952fc] hover:text-white'
                }`}
              >
                Yes, I've found a job
              </button>
              
              <button
                onClick={() => handleOptionSelect(false)}
                className={`w-full px-6 py-4 text-lg font-medium rounded-lg border-2 transition-all duration-200 ${
                  formData.foundJobWithMigrateMate === false
                    ? 'border-[#8952fc] bg-[#8952fc] text-white'
                    : 'border-[#8952fc] text-[#8952fc] hover:bg-[#8952fc] hover:text-white'
                }`}
              >
                Not yet - I'm still looking
              </button>
            </div>
          </div>
        );

      case 'found-job':
        //  ADD THIS: Log when entering found-job step
        console.log(' Entering found-job step:', { formData, currentStep });
        return (
          <div className="w-full">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 leading-tight text-center xl:text-left">
              <span className="block">Congrats on the new role! 🎉</span>
            </h2>
            
            <div className="space-y-6 max-w-2xl xl:max-w-none">
              {/* Question 1 */}
              <div>
                <p className="text-lg xl:text-xl font-medium text-gray-900 mb-3">Did you find this job with MigrateMate?*</p>
                <div className="space-y-3 max-w-md xl:max-w-lg">
                  {['Yes', 'No'].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleInputChange('foundJobWithMigrateMate', option === 'Yes')}
                      className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                        formData.foundJobWithMigrateMate === (option === 'Yes')
                          ? 'border-[#8952fc] bg-gray-100'
                          : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2 */}
              <div>
                <p className="text-lg xl:text-xl font-medium text-gray-900 mb-3">How many roles did you apply for through Migrate Mate?*</p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-md xl:max-w-lg">
                  {['0', '1-5', '6-20', '20+'].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleInputChange('rolesApplied', option)}
                      className={`p-4 text-center rounded-lg border-2 transition-all duration-200 ${
                        formData.rolesApplied === option
                          ? 'border-[#8952fc] bg-[#8952fc] text-white'
                          : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 3 */}
              <div>
                <p className="text-lg xl:text-xl font-medium text-gray-900 mb-3">How many companies did you email directly?*</p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-md xl:max-w-lg">
                  {['0', '1-5', '6-20', '20+'].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleInputChange('companiesEmailed', option)}
                      className={`p-4 text-center rounded-lg border-2 transition-all duration-200 ${
                        formData.companiesEmailed === option
                          ? 'border-[#8952fc] bg-[#8952fc] text-white'
                          : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 4 */}
              <div>
                <p className="text-lg xl:text-xl font-medium text-gray-900 mb-3">How many different companies did you interview with?*</p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-md xl:max-w-lg">
                  {['0', '1-2', '3-5', '5+'].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleInputChange('companiesInterviewed', option)}
                      className={`p-4 text-center rounded-lg border-2 transition-all duration-200 ${
                        formData.companiesInterviewed === option
                          ? 'border-[#8952fc] bg-[#8952fc] text-white'
                          : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Continue Button */}
              <button
                onClick={handleContinue}
                disabled={formData.foundJobWithMigrateMate === null || !formData.rolesApplied || !formData.companiesEmailed || !formData.companiesInterviewed}
                className={`w-full max-w-md xl:max-w-lg px-6 py-4 text-lg font-medium rounded-lg transition-all duration-200 ${
                  formData.foundJobWithMigrateMate !== null && formData.rolesApplied && formData.companiesEmailed && formData.companiesInterviewed
                    ? 'bg-[#8952fc] text-white hover:bg-[#7b40fc]'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Continue
              </button>
            </div>
          </div>
        );

             case 'still-looking':
         // 🎯 Entering still-looking step: { formData: {...}, currentStep: "still-looking" }
         console.log('🎯 Entering still-looking step:', { formData, currentStep });
         return (
           <div className="w-full">
             <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 leading-tight text-center xl:text-left">
               <span className="block">We're Sorry to See You Go</span>
             </h2>
             
             <p className="text-base sm:text-lg xl:text-xl text-gray-600 mb-8 leading-relaxed text-center xl:text-left max-w-2xl xl:max-w-none">
               To help us serve you better, could you tell us why you're considering cancellation?
             </p>

             <div className="space-y-3 max-w-md xl:max-w-lg">
               {['Too expensive', 'Not using it enough', 'Found alternative service', 'Moving to different country', 'Personal circumstances', 'Other'].map((reason) => (
                 <button
                   key={reason}
                   onClick={() => handleInputChange('cancellationReason', reason)}
                   className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                     formData.cancellationReason === reason
                       ? 'border-[#8952fc] bg-[#8952fc] text-white'
                       : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                   }`}
                 >
                   {reason}
                 </button>
               ))}
             </div>

             {/* Continue Button */}
             <button
               onClick={handleContinue}
               disabled={!formData.cancellationReason}
               className={`w-full max-w-md xl:max-w-lg px-6 py-4 text-lg font-medium rounded-lg mt-6 transition-all duration-200 ${
                 formData.cancellationReason
                   ? 'bg-[#8952fc] text-white hover:bg-[#7b40fc]'
                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
               }`}
             >
               Continue
             </button>
           </div>
         );

               case 'feedback':
          // 🎯 Entering feedback step: { formData: {...}, currentStep: "feedback" }
          console.log('🎯 Entering feedback step:', { formData, currentStep });
          return (
            <div className="w-full">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 leading-tight text-center xl:text-left">
                <span className="block">What's one thing you wish we could've helped you with?</span>
              </h2>
              
              <p className="text-base sm:text-lg xl:text-xl text-gray-600 mb-6 leading-relaxed text-center xl:text-left max-w-2xl xl:max-w-none">
                We're always looking to improve, your thoughts can help us make Migrate Mate more useful for others.*
              </p>

              <div className="space-y-4 max-w-2xl xl:max-w-none">
                <textarea
                  value={formData.feedback}
                  onChange={(e) => handleInputChange('feedback', e.target.value)}
                  placeholder="Share your thoughts here..."
                  className="w-full p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-[#8952fc] focus:border-transparent transition-all duration-200"
                  rows={6}
                  minLength={25}
                />
                
                <div className="text-sm text-gray-500 text-center xl:text-left">
                  Min 25 characters ({formData.feedback.length}/25)
                </div>

                {/* Continue Button */}
                <button
                  onClick={handleContinue}
                  disabled={formData.feedback.length < 25}
                  className={`w-full max-w-md xl:max-w-lg px-6 py-4 text-lg font-medium rounded-lg transition-all duration-200 ${
                    formData.feedback.length >= 25
                      ? 'bg-[#8952fc] text-white hover:bg-[#7b40fc]'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Continue
                </button>
              </div>
            </div>
          );

        case 'confirm':
          // Show different content based on whether they found job with MigrateMate
          // 🎯 Entering confirm step: { formData: {...}, currentStep: "confirm" }
          console.log('🎯 Entering confirm step:', { formData, currentStep });
          if (formData.foundJobWithMigrateMate === true) {
            // User found job with MigrateMate - show visa support question
            console.log('🎯 Entered: True');
            return (
              <div className="w-full">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 leading-tight text-center xl:text-left">
                  <span className="block">We helped you land the job,</span>
                  <span className="block">now let's help you secure your visa.</span>
                </h2>
                
                <div className="space-y-6 max-w-2xl xl:max-w-none">
                  <div>
                    <p className="text-lg xl:text-xl font-medium text-gray-900 mb-4">Is your company providing an immigration lawyer to help with your visa?</p>
                    <div className="space-y-3 max-w-md xl:max-w-lg">
                      {/* Show Yes option only if not selected No, or if Yes is selected */}
                      {(formData.visaSupport === null || formData.visaSupport === true) && (
                        <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300 transition-all duration-200">
                          <input
                            type="radio"
                            name="visaSupport"
                            value="true"
                            checked={formData.visaSupport === true}
                            onChange={() => handleInputChange('visaSupport', true)}
                            className="w-4 h-4 text-[#8952fc] border-gray-300 focus:ring-[#8952fc] mr-3"
                          />
                          <span className="text-gray-700 font-medium">Yes</span>
                        </label>
                      )}
                      
                      {/* Show No option only if not selected Yes, or if No is selected */}
                      {(formData.visaSupport === null || formData.visaSupport === false) && (
                        <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300 transition-all duration-200">
                          <input
                            type="radio"
                            name="visaSupport"
                            value="false"
                            checked={formData.visaSupport === false}
                            onChange={() => handleInputChange('visaSupport', false)}
                            className="w-4 h-4 text-[#8952fc] border-gray-300 focus:ring-[#8952fc] mr-3"
                          />
                          <span className="text-gray-700 font-medium">No</span>
                        </label>
                      )}
                    </div>
                  </div>

                                     {/* Conditional Visa Type Question - Only show when Yes is selected */}
                   {formData.visaSupport === true && (
                     <div>
                       <p className="text-lg xl:text-xl font-medium text-gray-900 mb-4">What visa will you be applying for?*</p>
                       <input
                         type="text"
                         value={formData.visaType}
                         onChange={(e) => handleInputChange('visaType', e.target.value)}
                         placeholder="Enter visa type"
                         className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8952fc] focus:border-transparent transition-all duration-200"
                       />
                     </div>
                   )}

                   {/* Conditional Content for No answer - Only show when No is selected */}
                   {formData.visaSupport === false && (
                     <div className="space-y-6">
                       <div>
                         <h3 className="text-xl xl:text-2xl font-bold text-gray-900 mb-4">We're sorry to hear that.</h3>
                         <p className="text-base xl:text-lg text-gray-600 mb-6">
                           We can connect you with one of our trusted partners to help you secure your visa.
                         </p>
                       </div>
                       
                       <div>
                         <p className="text-lg xl:text-xl font-medium text-gray-900 mb-4">Which visa would you like to apply for?*</p>
                         <input
                           type="text"
                           value={formData.visaType}
                           onChange={(e) => handleInputChange('visaType', e.target.value)}
                           placeholder="Enter visa type"
                           className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8952fc] focus:border-transparent transition-all duration-200"
                         />
                       </div>
                     </div>
                   )}

                                     {/* Complete Cancellation Button */}
                   <button
                     onClick={handleContinue}
                     disabled={formData.visaSupport === null || !formData.visaType.trim()}
                     className={`w-full max-w-md xl:max-w-lg px-6 py-4 text-lg font-medium rounded-lg transition-all duration-200 ${
                       formData.visaSupport !== null && formData.visaType.trim()
                         ? 'bg-[#8952fc] text-white hover:bg-[#7b40fc]'
                         : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                     }`}
                   >
                     Complete cancellation
                   </button>
                </div>
              </div>
              
            );
            //  console.log("hello mate")
          } else {
            // User did NOT find job with MigrateMate - show different content
            //console.log("hiii")
            return (
              <div className="w-full">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 leading-tight text-center xl:text-left">
                  <span className="block">You landed the job!</span>
                  <span className="block italic">That's what we live for.</span>
                </h2>
                
                <p className="text-base sm:text-lg xl:text-xl text-gray-600 mb-8 leading-relaxed text-center xl:text-left max-w-2xl xl:max-w-none">
                  Even if it wasn't through Migrate Mate, let us help get your visa sorted.
                </p>

                <div className="space-y-6 max-w-2xl xl:max-w-none">
                  <div>
                    <p className="text-lg xl:text-xl font-medium text-gray-900 mb-4">Is your company providing an immigration lawyer to help with your visa?</p>
                    <div className="space-y-3 max-w-md xl:max-w-lg">
                      {/* Show Yes option only if not selected No, or if Yes is selected */}
                      {(formData.visaSupport === null || formData.visaSupport === true) && (
                        <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300 transition-all duration-200">
                          <input
                            type="radio"
                            name="visaSupport"
                            value="true"
                            checked={formData.visaSupport === true}
                            onChange={() => handleInputChange('visaSupport', true)}
                            className="w-4 h-4 text-[#8952fc] border-gray-300 focus:ring-[#8952fc] mr-3"
                          />
                          <span className="text-gray-700 font-medium">Yes</span>
                        </label>
                      )}
                      
                      {/* Show No option only if not selected Yes, or if No is selected */}
                      {(formData.visaSupport === null || formData.visaSupport === false) && (
                        <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300 transition-all duration-200">
                          <input
                            type="radio"
                            name="visaSupport"
                            value="false"
                            checked={formData.visaSupport === false}
                            onChange={() => handleInputChange('visaSupport', false)}
                            className="w-4 h-4 text-[#8952fc] border-gray-300 focus:ring-[#8952fc] mr-3"
                          />
                          <span className="text-gray-700 font-medium">No</span>
                        </label>
                      )}
                    </div>
                  </div>

                  {/* Conditional Visa Type Question - Only show when Yes is selected */}
                  {formData.visaSupport === true && (
                    <div>
                      <p className="text-lg xl:text-xl font-medium text-gray-900 mb-4">What visa will you be applying for?*</p>
                      <input
                        type="text"
                        value={formData.visaType}
                        onChange={(e) => handleInputChange('visaType', e.target.value)}
                        placeholder="Enter visa type"
                        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8952fc] focus:border-transparent transition-all duration-200"
                      />
                    </div>
                  )}

                  {/* Conditional Content for No answer - Only show when No is selected */}
                  {formData.visaSupport === false && (
                    <div className="space-y-6">
                      <div>
                        
                        <p className="text-base xl:text-lg text-gray-600 mb-6">
                          We can connect you with one of our trusted partners.
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-lg xl:text-xl font-medium text-gray-900 mb-4">Which visa would you like to apply for?*</p>
                        <input
                          type="text"
                          value={formData.visaType}
                          onChange={(e) => handleInputChange('visaType', e.target.value)}
                          placeholder="Enter visa type"
                          className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8952fc] focus:border-transparent transition-all duration-200"
                        />
                      </div>
                    </div>
                  )}

                  {/* Complete Cancellation Button */}
                  <button
                    onClick={handleContinue}
                    disabled={formData.visaSupport === null || !formData.visaType.trim()}
                    className={`w-full max-w-md xl:max-w-lg px-6 py-4 text-lg font-medium rounded-lg transition-all duration-200 ${
                      formData.visaSupport !== null && formData.visaType.trim()
                        ? 'bg-[#8952fc] text-white hover:bg-[#7b40fc]'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Complete cancellation
                  </button>
                </div>
              </div>
            );
          }

             case 'complete':
  // Show different content based on visa support answer
  if (formData.visaSupport === true) {
    // User said "Yes" to immigration lawyer - show Mihailo's contact info
    return (
      <div className="w-full">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 leading-tight text-center xl:text-left">
          <span className="block">Your cancellation's all sorted, mate,</span>
          <span className="block">no more charges.</span>
        </h2>
        
        {/* Contact Information Block */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8 max-w-2xl xl:max-w-none">
          <div className="flex items-start space-x-4">
          <img 
              src="/images/ui/mihailo-profile.jpeg" 
              alt="Mihailo Bozic" 
              className="w-12 h-12 rounded-full flex-shrink-0 object-cover"
            />

            
            
            {/* Contact Details */}
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-1">Mihailo Bozic</h3>
              <p className="text-sm text-gray-600 mb-4">mihailo@migratemate.co</p>
              
              <p className="text-base text-gray-700 mb-3">
                I'll be reaching out soon to help with the visa side of things.
              </p>
              
              <p className="text-base text-gray-700 mb-3">
                We've got your back, whether it's questions, paperwork, or just figuring out your options.
              </p>
              
              <p className="text-base text-gray-700">
                Keep an eye on your inbox, I'll be in touch shortly.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => window.history.back()}
          className="w-full max-w-md xl:max-w-lg px-6 py-4 text-lg font-medium rounded-lg bg-[#8952fc] text-white hover:bg-[#7b40fc] transition-all duration-200"
        >
          Finish
        </button>
      </div>
    );
  } else {
    // User said "No" to immigration lawyer - show current completion screen
    return (
      <div className="w-full">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 leading-tight text-center xl:text-left">
          <span className="block">All done, your cancellation's</span>
          <span className="block">been processed.</span>
        </h2>
        
        <p className="text-base sm:text-lg xl:text-xl text-gray-600 mb-8 leading-relaxed text-center xl:text-left max-w-2xl xl:max-w-none">
          We're stoked to hear you've landed a job and sorted your visa. Big congrats from the team. 👋
        </p>

        <button
          onClick={() => window.history.back()}
          className="w-full max-w-md xl:max-w-lg px-6 py-4 text-lg font-medium rounded-lg bg-[#8952fc] text-white hover:bg-[#7b40fc] transition-all duration-200"
        >
          Finish
        </button>
      </div>
    );
  }

       default:
         return null;
     }
   };

  const getStepTitle = () => {
    switch (currentStep) {
      case 'initial':
        return 'Subscription Cancellation';
      case 'found-job':
        return 'Subscription Cancellation';
      case 'still-looking':
        return 'Subscription Cancellation';
      case 'feedback':
        return 'Subscription Cancellation';
      case 'confirm':
        return 'Subscription Cancellation';
      case 'complete':
        return 'Subscription Cancelled';
      default:
        return 'Subscription Cancellation';
    }
  };

  const getStepNumber = () => {
    switch (currentStep) {
      case 'initial':
        return 1;
      case 'found-job':
        return 1;
      case 'still-looking':
        return 1;
      case 'feedback':
        return 2;
      case 'confirm':
        return 3;
      case 'complete':
        return 3;
      default:
        return 1;
    }
  };

  const getTotalSteps = () => {
    switch (currentStep) {
      case 'initial':
        return 3;
      case 'found-job':
        return 3;
      case 'still-looking':
        return 3;
      default:
        return 3;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
      <div className="max-w-4xl sm:max-w-5xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content Card - Now includes the header */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Header Section - Now inside the card */}
          <div className="p-4 sm:p-6 lg:p-8 xl:p-12 border-b border-gray-100">
            <div className="flex items-center justify-between">
              {/* Left side - Back button */}
              <button
                onClick={handleGoBack}
                className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                {currentStep === 'initial' ? 'Back' : 'Back'}
              </button>
              
              {/* Center - Title */}
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {getStepTitle()}
              </h1>
              
              {/* Right side - Progress indicator */}
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-500">
                  {currentStep === 'complete' ? 'Completed' : `Step ${getStepNumber()} of ${getTotalSteps()}`}
                </span>
                <div className="flex space-x-1">
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      className={`w-3 h-1 rounded-full ${
                        step < getStepNumber() 
                          ? 'bg-green-500' 
                          : step === getStepNumber() 
                          ? currentStep === 'complete' ? 'bg-green-500' : 'bg-[#8952fc]'
                          : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Content Grid - Now below the header */}
          <div className="flex flex-col xl:flex-row min-h-[600px]">
            {/* Left Section - Content */}
            <div className="flex-1 p-4 sm:p-6 lg:p-8 xl:p-12 flex flex-col justify-center order-2 xl:order-1">
              <div className="w-full max-w-none xl:max-w-2xl">
                {renderStepContent()}
              </div>
            </div>

            {/* Right Section - Empire State Building Image */}
            <div className="flex-1 relative overflow-hidden order-1 xl:order-2 h-64 sm:h-80 lg:h-96 xl:h-auto">
              <div className="w-full h-full p-2 sm:p-4 lg:p-6 xl:p-8">
                <div className="w-full h-full border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg">
                  <Image 
                    src="/images/ui/empire-state-compressed.jpg" 
                    alt="New York City Skyline with Empire State Building"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              {/* Responsive overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent xl:from-black/20 rounded-2xl pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


