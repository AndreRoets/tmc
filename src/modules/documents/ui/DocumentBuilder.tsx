import React, { useState } from 'react';
import { FileCheck, ChevronRight, Sparkles } from 'lucide-react';
import { Card, Button, Input, Badge } from '../../../components/ui/Primitives';

export const DocumentBuilder = () => {
    const [step, setStep] = useState(1);
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Document Builder</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
           <Card title="Wizard">
              <div className="space-y-6">
                  <div className="flex items-center justify-between mb-4">
                      {[1,2,3].map(s => (
                          <div key={s} className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold ${step === s ? 'bg-indigo-600 text-white' : step > s ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                              {step > s ? <FileCheck className="h-4 w-4" /> : s}
                          </div>
                      ))}
                  </div>
                  
                  {step === 1 && (
                      <div className="space-y-4 animate-in fade-in slide-in-from-left-4">
                          <Input label="Property Address" placeholder="e.g. 12 Oak Lane" />
                          <Input label="Seller Full Name" placeholder="e.g. John Doe" />
                          <Input label="Purchaser Full Name" placeholder="e.g. Jane Smith" />
                          <div className="pt-4 flex justify-end">
                              <Button onClick={() => setStep(2)} icon={ChevronRight}>Next: Financials</Button>
                          </div>
                      </div>
                  )}
                   {step === 2 && (
                      <div className="space-y-4 animate-in fade-in slide-in-from-left-4">
                          <Input label="Purchase Price" placeholder="R 2,500,000" />
                          <Input label="Deposit Amount" placeholder="R 250,000" />
                          <label className="block text-sm font-medium text-slate-700">Mortgage Required?</label>
                          <select className="block w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border">
                              <option>Yes</option>
                              <option>No</option>
                          </select>
                          <div className="pt-4 flex justify-between">
                               <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>
                              <Button onClick={() => setStep(3)} icon={ChevronRight}>Next: Clauses</Button>
                          </div>
                      </div>
                  )}
                   {step === 3 && (
                      <div className="space-y-4 animate-in fade-in slide-in-from-left-4">
                          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                              <h4 className="text-sm font-semibold mb-2">Special Conditions</h4>
                              <div className="flex items-center space-x-2 mb-2">
                                  <input type="checkbox" className="rounded text-indigo-600" id="c1" />
                                  <label htmlFor="c1" className="text-sm">Electrical Certificate</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                  <input type="checkbox" className="rounded text-indigo-600" id="c2" />
                                  <label htmlFor="c2" className="text-sm">Beetle Certificate</label>
                              </div>
                          </div>
                          <div className="pt-4 flex justify-between">
                               <Button variant="secondary" onClick={() => setStep(2)}>Back</Button>
                               <Button variant="primary" icon={Sparkles}>Generate Draft</Button>
                          </div>
                      </div>
                  )}
              </div>
           </Card>
        </div>
        <div className="lg:col-span-2">
          <Card className="h-full min-h-[600px] flex flex-col">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-4">
                  <h3 className="font-semibold text-slate-700">Live Preview</h3>
                  <Badge variant="warning">Draft Mode</Badge>
              </div>
              <div className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-8 overflow-y-auto font-serif text-slate-800 leading-relaxed shadow-inner">
                   <h1 className="text-2xl font-bold text-center mb-8 uppercase">Offer to Purchase</h1>
                   <p className="mb-4"><strong>Agreement of Sale</strong> entered into by and between:</p>
                   <div className="bg-indigo-50/50 border border-indigo-100 p-2 mb-4 rounded text-sm text-indigo-800">
                      <span className="font-bold">SELLER:</span> {step > 1 ? 'John Doe' : '[Seller Name]'}
                   </div>
                   <div className="bg-indigo-50/50 border border-indigo-100 p-2 mb-4 rounded text-sm text-indigo-800">
                      <span className="font-bold">PURCHASER:</span> {step > 1 ? 'Jane Smith' : '[Purchaser Name]'}
                   </div>
                   <p className="mb-4">The Seller hereby sells to the Purchaser who hereby purchases the following property...</p>
                   <p className="mb-4 text-slate-400 italic">[Content updates as you type...]</p>
              </div>
          </Card>
        </div>
      </div>
      </div>
    );
};