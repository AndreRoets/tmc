import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';

// Documents
import { DocumentLibrary } from './modules/documents/ui/DocumentLibrary';
import { CreateDocument } from './modules/documents/ui/CreateDocument';
import { DocumentBuilder } from './modules/documents/ui/DocumentBuilder';
import { ApprovalQueue } from './modules/documents/ui/ApprovalQueue';
import { ClauseLibrary } from './modules/documents/ui/ClauseLibrary';
import { VersionComparison } from './modules/documents/ui/VersionCompare';
import { UploadSigned } from './modules/documents/ui/UploadSigned';
import { AuditResults } from './modules/documents/ui/AuditResults';

// Compliance
import { FicaChecklist } from './modules/compliance/ui/FicaChecklist';
import { RiskRating } from './modules/compliance/ui/RiskRating';
import { PepSanctions } from './modules/compliance/ui/PepSanctions';
import { ComplianceScore } from './modules/compliance/ui/ComplianceScore';
import { BranchCompliance } from './modules/compliance/ui/BranchCompliance';
// toets vir Andre
// Supervision
import { CandidateLogs } from './modules/supervision/ui/CandidateLogs';
import { SupervisorReview } from './modules/supervision/ui/SupervisorReview';
import { SupervisoryReports } from './modules/supervision/ui/SupervisoryReports';

// Training
import { TrainingLibrary } from './modules/training/ui/TrainingLibrary';
import { VideoLessons } from './modules/training/ui/VideoLessons';
import { Quizzes } from './modules/training/ui/Quizzes';
import { Certificates } from './modules/training/ui/Certificates';
import { AgentProgress } from './modules/training/ui/AgentProgress';

// Communication
import { InternalChat } from './modules/chat/ui/InternalChat';
import { GroupsChannels } from './modules/chat/ui/GroupsChannels';
import { EmailInbox } from './modules/email/ui/EmailInbox';
import { EmailSent } from './modules/email/ui/EmailSent';
import { EmailCompose } from './modules/email/ui/EmailCompose';
import { EmailThread } from './modules/email/ui/EmailThread';

// Client
import { ClientViewDocument } from './modules/client/ui/ClientViewDocument';
import { ClientUpload } from './modules/client/ui/ClientUpload';
import { ClientOutstanding } from './modules/client/ui/ClientOutstanding';

// Franchise
import { FranchiseDashboard } from './modules/franchise/ui/FranchiseDashboard';
import { FranchiseBranchDashboard } from './modules/franchise/ui/BranchDashboard';
import { RedFlags } from './modules/franchise/ui/RedFlags';
import { TrainingStats } from './modules/franchise/ui/TrainingStats';
import { DocStats } from './modules/franchise/ui/DocStats';
import { AuditLogs } from './modules/franchise/ui/AuditLogs';

// Settings
import { UserManagement } from './modules/settings/ui/UserManagement';
import { BranchSettings } from './modules/settings/ui/BranchSettings';
import { FranchiseSettings } from './modules/settings/ui/FranchiseSettings';
import { TemplateSettings } from './modules/settings/ui/TemplateSettings';
import { ClauseSettings } from './modules/settings/ui/ClauseSettings';
import { BrandingSettings } from './modules/settings/ui/BrandingSettings';
import { SystemSettings } from './modules/settings/ui/SystemSettings';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard/home" replace />} />
          
          {/* Dashboard */}
          <Route path="dashboard">
             <Route index element={<Navigate to="home" replace />} />
             <Route path="home" element={<Dashboard />} />
          </Route>

          {/* Documents Module */}
          <Route path="documents">
             <Route index element={<Navigate to="library" replace />} />
             <Route path="create" element={<CreateDocument />} />
             <Route path="library" element={<DocumentLibrary />} />
             <Route path="clauses" element={<ClauseLibrary />} />
             <Route path="builder" element={<DocumentBuilder />} />
             <Route path="approvals" element={<ApprovalQueue />} />
             <Route path="version-compare" element={<VersionComparison />} />
             <Route path="upload-signed" element={<UploadSigned />} />
             <Route path="audit-results" element={<AuditResults />} />
          </Route>

          {/* Compliance Module */}
          <Route path="compliance">
              <Route index element={<Navigate to="score" replace />} />
              <Route path="fica" element={<FicaChecklist />} />
              <Route path="risk-rating" element={<RiskRating />} />
              <Route path="pep" element={<PepSanctions />} />
              <Route path="score" element={<ComplianceScore />} />
              <Route path="branch-dashboard" element={<BranchCompliance />} />
          </Route>

          {/* Supervision Module */}
          <Route path="supervision">
              <Route index element={<Navigate to="logs" replace />} />
              <Route path="logs" element={<CandidateLogs />} />
              <Route path="review" element={<SupervisorReview />} />
              <Route path="reports" element={<SupervisoryReports />} />
          </Route>

          {/* Training Module */}
          <Route path="training">
              <Route index element={<Navigate to="library" replace />} />
              <Route path="library" element={<TrainingLibrary />} />
              <Route path="lessons" element={<VideoLessons />} />
              <Route path="quiz" element={<Quizzes />} />
              <Route path="certificates" element={<Certificates />} />
              <Route path="progress" element={<AgentProgress />} />
          </Route>

          {/* Communication Module */}
          <Route path="communication">
              <Route index element={<Navigate to="chat" replace />} />
              <Route path="chat" element={<InternalChat />} />
              <Route path="groups" element={<GroupsChannels />} />
          </Route>

          {/* Email Module */}
           <Route path="email">
              <Route index element={<Navigate to="inbox" replace />} />
              <Route path="inbox" element={<EmailInbox />} />
              <Route path="sent" element={<EmailSent />} />
              <Route path="compose" element={<EmailCompose />} />
              <Route path="thread" element={<EmailThread />} />
           </Route>

          {/* Client Portal */}
          <Route path="client">
              <Route index element={<Navigate to="document" replace />} />
              <Route path="document" element={<ClientViewDocument />} />
              <Route path="upload" element={<ClientUpload />} />
              <Route path="outstanding" element={<ClientOutstanding />} />
          </Route>

          {/* Franchise Admin */}
          <Route path="franchise">
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<FranchiseDashboard />} />
              <Route path="branch" element={<FranchiseBranchDashboard />} />
              <Route path="red-flags" element={<RedFlags />} />
              <Route path="training" element={<TrainingStats />} />
              <Route path="document-stats" element={<DocStats />} />
              <Route path="audit-logs" element={<AuditLogs />} />
          </Route>

          {/* Settings */}
          <Route path="settings">
              <Route index element={<Navigate to="system" replace />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="branches" element={<BranchSettings />} />
              <Route path="franchises" element={<FranchiseSettings />} />
              <Route path="templates" element={<TemplateSettings />} />
              <Route path="clauses" element={<ClauseSettings />} />
              <Route path="branding" element={<BrandingSettings />} />
              <Route path="system" element={<SystemSettings />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;