import React, { useState } from 'react';
import { 
  FileText, Plus, Search, Filter, MoreVertical, FileCheck, UploadCloud, ChevronRight, 
  Sparkles, AlertTriangle, FileInput, GitBranch, History, CheckCircle, Eye, Trash2
} from 'lucide-react';
import { Card, Button, Input, Badge, Table } from '../components/ui/Primitives';
import { MOCK_DOCS } from '../constants';

// --- Components ---

export const DocumentLibrary = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Document Library</h1>
            <p className="text-slate-500">Manage and organize all your legal agreements.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" icon={Filter}>Filter</Button>
            <Button icon={Plus}>New Document</Button>
        </div>
    </div>
    <Card>
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input placeholder="Search documents..." className="pl-10" />
        </div>
      </div>
      <Table headers={['Document Name', 'Type', 'Status', 'Author', 'Last Updated', 'Actions']}>
        {MOCK_DOCS.map((doc) => (
          <tr key={doc.id}>
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="flex items-center">
                <div className="flex-shrink-0 h-8 w-8 bg-indigo-100 rounded flex items-center justify-center text-indigo-600">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="ml-4">
                  <div className="text-sm font-medium text-slate-900">{doc.title}</div>
                </div>
              </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{doc.type}</td>
            <td className="px-6 py-4 whitespace-nowrap">
              <Badge variant={
                doc.status === 'Signed' ? 'success' : 
                doc.status === 'Rejected' ? 'danger' : 
                doc.status === 'Pending Approval' ? 'warning' : 'neutral'
              }>
                {doc.status}
              </Badge>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{doc.author}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{doc.updatedAt}</td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
              <button className="text-slate-400 hover:text-slate-600"><MoreVertical className="h-5 w-5" /></button>
            </td>
          </tr>
        ))}
      </Table>
    </Card>
  </div>
);

export const DocumentCreate = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Create New Document</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:border-indigo-500 cursor-pointer transition-colors group">
                <div className="p-4 flex flex-col items-center text-center">
                    <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <Sparkles className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900">Use AI Wizard</h3>
                    <p className="text-sm text-slate-500 mt-2">Generate a compliant contract by answering simple questions.</p>
                </div>
            </Card>
            <Card className="hover:border-indigo-500 cursor-pointer transition-colors group">
                <div className="p-4 flex flex-col items-center text-center">
                    <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <FileText className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900">Select Template</h3>
                    <p className="text-sm text-slate-500 mt-2">Browse the template library and manually fill in details.</p>
                </div>
            </Card>
            <Card className="hover:border-indigo-500 cursor-pointer transition-colors group">
                <div className="p-4 flex flex-col items-center text-center">
                    <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <UploadCloud className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900">Upload External</h3>
                    <p className="text-sm text-slate-500 mt-2">Upload a 3rd party contract for compliance review.</p>
                </div>
            </Card>
        </div>
    </div>
);

export const ClauseLibrary = () => (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
             <h1 className="text-2xl font-bold text-slate-900">Clause Library</h1>
             <Button icon={Plus}>Add Clause</Button>
        </div>
        <Card>
            <Table headers={['Clause Title', 'Category', 'Last Modified', 'Usage Count', 'Actions']}>
                <tr className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">Standard Beetle Clause</td>
                    <td className="px-6 py-4"><Badge>Compliance</Badge></td>
                    <td className="px-6 py-4 text-slate-500">2 days ago</td>
                    <td className="px-6 py-4 text-slate-500">145</td>
                    <td className="px-6 py-4 flex gap-2">
                        <Button size="sm" variant="ghost">Edit</Button>
                    </td>
                </tr>
                 <tr className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">Voetstoots (Updated 2024)</td>
                    <td className="px-6 py-4"><Badge>Legal</Badge></td>
                    <td className="px-6 py-4 text-slate-500">1 week ago</td>
                    <td className="px-6 py-4 text-slate-500">892</td>
                    <td className="px-6 py-4 flex gap-2">
                        <Button size="sm" variant="ghost">Edit</Button>
                    </td>
                </tr>
            </Table>
        </Card>
    </div>
);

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

export const ApprovalQueue = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Approval Queue</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="md:col-span-3">
                <Table headers={['Document', 'Agent', 'Submitted', 'Risk Score', 'Actions']}>
                    {[1,2,3].map(i => (
                        <tr key={i} className="hover:bg-slate-50">
                            <td className="px-6 py-4">
                                <p className="font-medium text-slate-900">Offer to Purchase {i}</p>
                                <p className="text-xs text-slate-500">Unit 20{i}, Sea Point</p>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500">Mike Ross</td>
                            <td className="px-6 py-4 text-sm text-slate-500">2 hours ago</td>
                            <td className="px-6 py-4"><Badge variant="warning">Medium</Badge></td>
                            <td className="px-6 py-4 space-x-2">
                                <Button size="sm" variant="success" className="bg-emerald-600 hover:bg-emerald-700 text-white">Approve</Button>
                                <Button size="sm" variant="danger">Reject</Button>
                            </td>
                        </tr>
                    ))}
                </Table>
            </Card>
            <Card title="Quick Filters">
                <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-indigo-50 text-indigo-700 rounded cursor-pointer">
                        <span className="text-sm font-medium">Pending My Review</span>
                        <span className="font-bold">3</span>
                    </div>
                    <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded cursor-pointer text-slate-600">
                        <span className="text-sm">High Risk</span>
                        <span className="font-bold">1</span>
                    </div>
                     <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded cursor-pointer text-slate-600">
                        <span className="text-sm">All Pending</span>
                        <span className="font-bold">12</span>
                    </div>
                </div>
            </Card>
        </div>
    </div>
);

export const VersionComparison = () => (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
             <h1 className="text-2xl font-bold text-slate-900">Version Comparison</h1>
             <Button variant="outline" icon={GitBranch}>Change Versions</Button>
        </div>
        <div className="grid grid-cols-2 gap-4 h-[600px]">
            <Card title="Version 1.0 (Original)" className="h-full overflow-hidden flex flex-col">
                <div className="bg-red-50 p-4 flex-1 font-serif text-sm leading-relaxed overflow-y-auto">
                    <p className="bg-red-200 line-through decoration-red-600">The deposit shall be paid within 7 days.</p>
                    <p>The purchaser acknowledges receipt of the property rules.</p>
                </div>
            </Card>
             <Card title="Version 1.1 (Current)" className="h-full overflow-hidden flex flex-col">
                 <div className="bg-emerald-50 p-4 flex-1 font-serif text-sm leading-relaxed overflow-y-auto">
                    <p className="bg-emerald-200">The deposit shall be paid within 48 hours of signature.</p>
                     <p>The purchaser acknowledges receipt of the property rules.</p>
                </div>
            </Card>
        </div>
    </div>
);

export const UploadSigned = () => (
    <div className="space-y-6">
         <h1 className="text-2xl font-bold text-slate-900">Upload Signed Document</h1>
        <div className="max-w-3xl mx-auto">
            <Card title="Upload Final Pack">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 text-center hover:bg-slate-50 transition-colors cursor-pointer group">
                    <UploadCloud className="h-12 w-12 text-slate-400 mx-auto mb-4 group-hover:text-indigo-500 transition-colors" />
                    <h3 className="text-lg font-medium text-slate-900">Drop your signed PDF here</h3>
                    <p className="text-slate-500 mt-2 text-sm">or click to browse files</p>
                </div>
                <div className="mt-8">
                    <h4 className="font-medium text-slate-900 mb-4">AI Audit Results (Demo)</h4>
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
                        <div className="flex items-center text-sm text-emerald-600">
                            <FileCheck className="h-4 w-4 mr-2" />
                            Seller Signature Detected (Page 8)
                        </div>
                        <div className="flex items-center text-sm text-emerald-600">
                            <FileCheck className="h-4 w-4 mr-2" />
                            Purchaser Signature Detected (Page 8)
                        </div>
                        <div className="flex items-center text-sm text-amber-600">
                            <AlertTriangle className="h-4 w-4 mr-2" />
                            Missing Initial on Page 3
                        </div>
                    </div>
                </div>
                <div className="mt-6 flex justify-end">
                    <Button>Submit to Compliance</Button>
                </div>
            </Card>
        </div>
    </div>
);

export const AuditResults = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Audit Results</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title="Audit Summary" className="md:col-span-2">
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-100 mb-4">
                    <div className="flex items-center">
                        <AlertTriangle className="h-6 w-6 text-red-500 mr-3" />
                        <div>
                            <h3 className="font-bold text-red-800">Critical Issues Found</h3>
                            <p className="text-sm text-red-600">3 documents require immediate attention.</p>
                        </div>
                    </div>
                    <Button size="sm" variant="danger">Resolve</Button>
                </div>
                 <Table headers={['Document', 'Issue', 'Detected', 'Severity']}>
                     <tr className="border-b border-slate-100">
                         <td className="p-4 font-medium text-sm">Unit 404 Lease</td>
                         <td className="p-4 text-sm">Missing Witness Sig</td>
                         <td className="p-4 text-sm">Auto-Scan</td>
                         <td className="p-4"><Badge variant="danger">Critical</Badge></td>
                     </tr>
                      <tr className="border-b border-slate-100">
                         <td className="p-4 font-medium text-sm">Mandate #223</td>
                         <td className="p-4 text-sm">FICA Expired</td>
                         <td className="p-4 text-sm">System Check</td>
                         <td className="p-4"><Badge variant="warning">Warning</Badge></td>
                     </tr>
                 </Table>
            </Card>
            <Card title="Compliance Health">
                 <div className="flex flex-col items-center justify-center h-48">
                    <div className="text-4xl font-bold text-emerald-600 mb-2">92%</div>
                    <p className="text-slate-500 text-sm">Document Pass Rate</p>
                 </div>
                 <div className="space-y-2">
                     <div className="flex justify-between text-sm"><span>Auto-Approved</span><span className="font-medium">65%</span></div>
                     <div className="flex justify-between text-sm"><span>Manual Review</span><span className="font-medium">35%</span></div>
                 </div>
            </Card>
        </div>
    </div>
);