/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Star, 
  Users, 
  Settings, 
  Search, 
  Bell, 
  ChevronRight, 
  Download, 
  Upload,
  UserCircle,
  Menu,
  ChevronLeft,
  Filter,
  BarChart3,
  TrendingUp,
  CircleCheck,
  CheckCircle2,
  Scale,
  Clock,
  AlertCircle,
  Save,
  Printer,
  PlusSquare,
  Calendar,
  ClipboardList,
  Trash2,
  Edit2,
  ArrowUpCircle,
  FileSpreadsheet,
  XCircle,
  FileUp,
  History,
  FilePlus,
  ListChecks,
  Languages,
  Database
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Legend
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { MOCK_DEALERS, MOCK_EVALUATIONS } from './constants';
import { Evaluation, EvaluationStatus, StarScore } from './types';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Language = 'th' | 'en';

const TRANSLATIONS = {
  en: {
    dashboard: 'Dashboard Overview',
    sales: 'Sales & Activity',
    service: 'Service & Technical',
    spareParts: 'Spare Parts',
    identity: 'Brand Identity',
    satisfaction: 'CS Satisfaction',
    bulk: 'Bulk Processor',
    dealers: 'Dealer Network',
    history: 'System Audit History',
    formBuilder: 'Form Architect',
    scoring: 'Scoring Criteria',
    settings: 'Settings',
    searchPlaceholder: 'Search dealers, areas, or scores...',
    liveEnv: 'Live Environment',
    admin: 'Global Administrator',
    evaluationHeader: 'Evaluation Metadata',
    fiscalYear: 'Fiscal Year Target',
    auditPhase: 'Audit Phase',
    startDate: 'Start Date',
    endDate: 'End Date',
    regionalSelector: 'Regional Network Selector',
    selected: 'Selected',
    region: 'Region',
    zone: 'Zone / Area',
    addDealer: 'Add Dealer to Audit',
    pipeline: 'Current Audit Pipeline',
    avgStats: 'Cumulative System Averages',
    totalStats: 'Total Statistics',
    submit: 'Authorize Audit',
    saveDraft: 'Save System Draft',
    policyReminder: 'System Protocol',
    adjustment: 'Compromise Adjustment',
    remarks: 'Remarks & Reasoning',
    evaluationSubject: 'Evaluation Topic',
    fullScore: 'Full Score',
    obtainedScore: 'Obtained Score',
    compromiseScore: 'Compromise Score',
    totalScore: 'Total Score',
    notes: 'Notes',
    totalAll: 'Grand Total Score',
    coreModules: 'Core Modules',
    sysAdmin: 'System Admin',
    configHistory: 'Configuration & History',
    totalDealers: 'Total Network Dealers',
    validatedAudits: 'Validated Audits',
    pendingReview: 'Pending System Review',
    reportSummary: 'Yamaha Five Stars Score Summary',
    scoreReport: 'Score Report',
    province: 'Province',
    compliance: 'Project Compliance',
    areaRegistration: 'Area Registration',
    financial: 'Financial',
    fieldActivity: 'Field Activity',
    brandIdentity: 'Brand Identity Metrics',
    grandTotal: 'Grand Total',
    no: 'No.',
    searchCriteria: 'Search Criteria',
    searchKeyword: 'Search by Keyword...',
    allRegions: 'All Regions',
    allAreas: 'All Areas',
    allDealers: 'All Network Dealers',
    applySearch: 'Apply Search',
    printReport: 'Print Report',
    regionalScope: 'Regional Scope',
    specificArea: 'Specific Area',
    dealerIdentity: 'Dealer Identity',
    startThreshold: 'Start Threshold :',
    endThreshold: 'End Threshold :',
    auditSummary: 'Audit Summary',
    manageBulkImport: 'Manage Bulk Import Data',
    removeDealer: 'Remove Dealer',
    dealerSubtotal: 'Dealer Subtotal',
    cancelEdit: 'Cancel Edit',
    draftStatus: 'Draft Items: You can only Cancel, Save Draft, or Submit for Approval.',
    cancel: 'Cancel',
    back: 'Back',
    inspectImport: 'Inspect Imported Data (Bulk Import)',
    createNewRecord: 'Create New Evaluation',
    importedCount: 'Imported Count',
    confirmSaveAll: 'Confirm and Save All',
    submitForApproval: 'Submit for Approval',
    menuDrafts: 'Evaluation Drafts',
    menuPending: 'Pending Approvals',
    menuApproveScore: 'Approve Scores',
    menuCompromiseConsider: 'Compromise Consideration',
    menuCompromiseApprove: 'Approve Compromise Scores',
    evalManagement: 'Evaluation Management',
    evaluation: 'Evaluation Status',
    considerCompromise: 'Consider Compromise',
    noCompromise: 'No Compromise (Normal Approval)',
    approveScores: 'Approve Scores',
    scoreComparison: 'Yamaha Five Stars Score Comparison 2022-2024',
    category: 'Category',
    lastThreshold: 'Last Audit Reference',
  },
  th: {
    dashboard: 'ภาพรวม Dashboard',
    sales: 'การขายและกิจกรรม',
    service: 'บริการและเทคนิค',
    spareParts: 'อะไหล่และชิ้นส่วน',
    identity: 'ภาพลักษณ์แบรนด์',
    satisfaction: 'ความพึงพอใจลูกค้า',
    bulk: 'ประมวลผลข้อมูลชุดใหญ่',
    dealers: 'เครือข่ายผู้จำหน่าย',
    history: 'ประวัติการเข้าใช้งาน',
    formBuilder: 'สร้างแบบประเมิน',
    scoring: 'เกณฑ์การให้คะแนน',
    settings: 'ตั้งค่าระบบ',
    searchPlaceholder: 'ค้นหาผู้จำหน่าย, พื้นที่...',
    liveEnv: 'ระบบใช้งานจริง',
    admin: 'ผู้ดูแลระบบส่วนกลาง',
    evaluationHeader: 'ข้อมูลพื้นฐานการประเมิน',
    fiscalYear: 'ปีงบประมาณ',
    auditPhase: 'ช่วงการประเมิน',
    startDate: 'วันที่เริ่มต้น',
    endDate: 'วันที่สิ้นสุด',
    regionalSelector: 'เลือกตามภูมิภาค',
    selected: 'เลือกแล้ว',
    region: 'ภูมิภาค',
    zone: 'โซน / พื้นที่',
    addDealer: 'เพิ่มผู้จำหน่ายเข้าระบบ',
    pipeline: 'คิวการประเมินปัจจุบัน',
    avgStats: 'สถิติค่าเฉลี่ยระบบ',
    totalStats: 'ภาพรวมสถิติ',
    submit: 'อนุมัติการประเมิน',
    saveDraft: 'บันทึกร่างระบบ',
    policyReminder: 'ระเบียบปฏิบัติระบบ',
    adjustment: 'ส่วนต่างคะแนนอนุโลม',
    remarks: 'หมายเหตุประกอบ',
    evaluationSubject: 'หัวข้อประเมิน',
    fullScore: 'คะแนนเต็ม',
    obtainedScore: 'คะแนนที่ได้',
    compromiseScore: 'คะแนนอนุโลม',
    totalScore: 'คะแนนรวม',
    notes: 'หมายเหตุ',
    totalAll: 'คะแนนรวมสุทธิ',
    coreModules: 'โมดูลหลักระบบ',
    sysAdmin: 'ผู้ดูแลระบบ',
    configHistory: 'การตั้งค่าและประวัติ',
    totalDealers: 'จำนวนผู้จำหน่ายรวม',
    validatedAudits: 'การประเมินที่ตรวจสอบแล้ว',
    pendingReview: 'รอดำเนินการตรวจสอบ',
    reportSummary: 'สรุปผลคะแนน Yamaha Five Stars',
    scoreReport: 'รายงานผลคะแนน',
    province: 'จังหวัด',
    compliance: 'การปฏิบัติตามโครงการ',
    areaRegistration: 'ยอดการจดทะเบียนในพื้นที่',
    financial: 'การเงิน',
    fieldActivity: 'ด้านกิจกรรมในพื้นที่',
    brandIdentity: 'ภาพลักษณ์แบรนด์',
    grandTotal: 'รวมคะแนนสุทธิ',
    no: 'ลำดับ',
    searchCriteria: 'เงื่อนไขการค้นหา',
    searchKeyword: 'ระบุคำค้นหา...',
    allRegions: 'ทุกภูมิภาค',
    allAreas: 'ทุกพื้นที่',
    allDealers: 'ผู้จำหน่ายทั้งหมด',
    applySearch: 'ค้นหาข้อมูล',
    printReport: 'พิมพ์รายงาน',
    regionalScope: 'ขอบเขตภูมิภาค',
    specificArea: 'พื้นที่เฉพาะ',
    dealerIdentity: 'ชื่อผู้จำหน่าย',
    startThreshold: 'วันที่เริ่มต้น :',
    endThreshold: 'วันที่สิ้นสุด :',
    auditSummary: 'สรุปการตรวจสอบ',
    manageBulkImport: 'จัดการข้อมูล Bulk Import',
    removeDealer: 'ลบ Dealer',
    dealerSubtotal: 'คะแนนรวม Dealer',
    cancel: 'ยกเลิก',
    back: 'ย้อนกลับ',
    inspectImport: 'ตรวจสอบข้อมูลที่นำเข้า (Bulk Import)',
    createNewRecord: 'สร้างบันทึกคะแนนใหม่',
    importedCount: 'จำนวนที่นำเข้า',
    confirmSaveAll: 'ยืนยันและบันทึกทั้งหมด',
    submitForApproval: 'ส่งขออนุมัติ',
    menuDrafts: 'รายการบันทึกร่าง',
    menuPending: 'รายการที่รออนุมัติ',
    menuApproveScore: 'อนุมัติคะแนน',
    menuCompromiseConsider: 'พิจารณาอนุโลม',
    menuCompromiseApprove: 'อนุมัติคะแนนอนุโลม',
    evalManagement: 'จัดการผลการประเมิน',
    evaluation: 'สถานะการประเมิน',
    considerCompromise: 'พิจารณาอนุโลม',
    noCompromise: 'ไม่มีการอนุโลม (อนุมัติผลคะแนน)',
    approveScores: 'อนุมัติผลคะแนน',
    cancelEdit: 'ยกเลิกแก้ไข',
    draftStatus: 'รายการร่าง: สามารถยกเลิกแก้ไข บันทึกร่าง หรือส่งขออนุมัติเท่านั้น',
    scoreComparison: 'ผลคะแนน Yamaha Five Stars 2022-2024',
    category: 'ด้าน',
    lastThreshold: 'การประเมินล่าสุดอ้างอิง',
  },
};

type ViewType = 
  | 'dashboard' 
  | 'sales' 
  | 'service' 
  | 'identity' 
  | 'spare-parts' 
  | 'satisfaction' 
  | 'total-score' 
  | 'eval-list'
  | 'manager-report' 
  | 'history' 
  | 'form-builder'
  | 'scoring-criteria'
  | 'dealers' 
  | 'settings'
  | 'evaluation'
  | 'bulk-import'
  | 'admin-import';

type SalesSubView = 'project' | 'registration' | 'finance' | 'activity' | 'report' | 'drafts' | 'approvals' | 'admin';
type ProjectType = 'general' | 'promotion';

interface ScoringTopic {
  id: string;
  label: string;
  maxScore: number;
}

interface ScoringCategory {
  id: string;
  label: string;
  topics: ScoringTopic[];
}

export default function App() {
  const [lang, setLang] = useState<Language>('th');
  const t = (key: keyof typeof TRANSLATIONS['en']) => TRANSLATIONS[lang][key] || key;

  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [activeSalesSubView, setActiveSalesSubView] = useState<SalesSubView>('project');
  const [isSalesExpanded, setIsSalesExpanded] = useState(false);
  const [selectedYear, setSelectedYear] = useState('2567');
  const [selectedPeriod, setSelectedPeriod] = useState('1');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');
  const [selectedDealer, setSelectedDealer] = useState('All');
  const [startDate, setStartDate] = useState('2024-01-01');
  const [endDate, setEndDate] = useState('2024-06-30');
  const [projectType, setProjectType] = useState<'general' | 'promotion'>('general');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isFormView, setIsFormView] = useState(false);

  const [scoringCriteria, setScoringCriteria] = useState<ScoringCategory[]>([
    {
      id: 'cat-sales',
      label: lang === 'th' ? '1. การขายและกิจกรรม' : '1. Sales and Activity',
      topics: [
        { id: 'topic-sales-1', label: lang === 'th' ? '1. การปฎิบัติตามโครงการ' : 'Project Compliance', maxScore: 15 },
        { id: 'topic-sales-2', label: lang === 'th' ? '2. ยอดการจดทะเบียนในพื้นที่' : 'Area Registration', maxScore: 35 },
        { id: 'topic-sales-3', label: lang === 'th' ? '3. การเงิน' : 'Finance', maxScore: 10 },
        { id: 'topic-sales-4', label: lang === 'th' ? '4. ด้านกิจกรรม' : 'Activity', maxScore: 40 },
      ]
    },
    {
      id: 'cat-service',
      label: lang === 'th' ? '2. บริการและเทคนิค' : '2. Service and Technique',
      topics: []
    },
    {
      id: 'cat-parts',
      label: lang === 'th' ? '3. อะไหล่และชิ้นส่วน' : '3. Spare Parts',
      topics: []
    },
    {
      id: 'cat-identity',
      label: lang === 'th' ? '4. ภาพลักษณ์แบรนด์' : '4. Brand Identity',
      topics: []
    },
    {
      id: 'cat-satisfaction',
      label: lang === 'th' ? '5. ความพึงพอใจ' : '5. Satisfaction',
      topics: []
    },
  ]);
  const [isBulkImportView, setIsBulkImportView] = useState(false);
  const [bulkImportData, setBulkImportData] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvaluation, setSelectedEvaluation] = useState<Evaluation | null>(null);
  const [formDealers, setFormDealers] = useState<any[]>([]); // Current dealers in the multi-entry form
  const [formEntries, setFormEntries] = useState<any[]>([]); // Data for the new record creation table
  const [currentDealerIndex, setCurrentDealerIndex] = useState(0); 
  const [adminSelectedDealers, setAdminSelectedDealers] = useState<string[]>([]);
  const [adminFiscalYear, setAdminFiscalYear] = useState('2024');
  const [adminImportScores, setAdminImportScores] = useState<Record<string, Record<string, string>>>({});

  const stats = useMemo(() => {
    const filteredDealers = MOCK_DEALERS.filter(d => 
      (selectedRegion === 'All' || d.region === selectedRegion) &&
      (selectedArea === 'All' || d.area === selectedArea)
    );
    const dealerIds = new Set(filteredDealers.map(d => d.id));
    const filteredEvals = MOCK_EVALUATIONS.filter(e => dealerIds.has(e.dealerId));
    
    return {
      total: filteredDealers.length,
      completed: filteredEvals.filter(e => e.status === 'Approved').length,
      pending: filteredEvals.filter(e => e.status === 'Draft' || e.status === 'Submitted').length
    };
  }, [selectedRegion, selectedArea]);

  const chartData = useMemo(() => {
    // Average scores for radar chart across all dimensions
    const approved = MOCK_EVALUATIONS.filter(e => e.status === 'Approved');
    if (approved.length === 0) return [];
    
    const categories = ['sales', 'service', 'spareParts', 'brandIdentity', 'satisfaction'];
    return categories.map(cat => ({
      subject: cat.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
      A: approved.reduce((acc, curr) => acc + (curr.scores as any)[cat].obtainedScore, 0) / approved.length,
      fullMark: 100
    }));
  }, []);

  const multiYearHistoryData = [
    { category: t('sales'), 2022: 70, 2023: 80, 2024: 60 },
    { category: t('service'), 2022: 75, 2023: 90, 2024: 100 },
    { category: t('spareParts'), 2022: 80, 2023: 70, 2024: 100 },
    { category: t('identity'), 2022: 85, 2023: 95, 2024: 97 },
    { category: t('satisfaction'), 2022: 90, 2023: 100, 2024: 100 },
  ];

  return (
    <div className="flex h-screen bg-[#F8F8F8] overflow-hidden relative min-w-[1280px]">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ 
          width: isSidebarOpen ? 300 : 80,
          opacity: 1
        }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className={cn(
          "bg-yamaha-dark text-white flex flex-col z-40 relative shadow-2xl border-r border-white/5"
        )}
      >
        <div className="p-8 flex items-center gap-3">
          <div className="w-12 h-12 bg-yamaha-red rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-red-600/20 animate-float">
            <Star className="text-white fill-current" size={24} />
          </div>
          {isSidebarOpen && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-display font-black text-xl tracking-tighter leading-none"
            >
              YAMAHA<br/>
              <span className="text-[10px] font-bold opacity-40 uppercase tracking-[0.2em]">Five Stars System</span>
            </motion.div>
          )}
        </div>

        <nav className="flex-1 mt-4 overflow-y-auto custom-scrollbar px-3 space-y-1">
          <SidebarItem 
            icon={<LayoutDashboard size={20} />} 
            label={t('dashboard')} 
            active={activeView === 'dashboard'} 
            collapsed={!isSidebarOpen}
            onClick={() => { 
              setActiveView('dashboard'); 
              setSelectedEvaluation(null); 
            }}
          />
          <div className="px-6 py-6 pb-2">
            <p className={cn("text-[9px] font-black text-white/20 uppercase tracking-[0.3em]", !isSidebarOpen && "hidden")}>
              {t('coreModules')}
            </p>
          </div>
          <SidebarItem 
            icon={<TrendingUp size={20} />} 
            label={t('sales')}
            active={activeView === 'sales'} 
            collapsed={!isSidebarOpen}
            onClick={() => {
              setActiveView('sales');
              setIsSalesExpanded(!isSalesExpanded);
            }}
          />
          <AnimatePresence>
            {(activeView === 'sales' || isSalesExpanded) && isSidebarOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="ml-8 mr-4 flex flex-col gap-1 mt-1 border-l-2 border-white/5 overflow-hidden pl-2"
              >
                <SidebarSubItem 
                  icon={<ClipboardList size={18} />} 
                  label={t('compliance')}
                  active={activeView === 'sales' && activeSalesSubView === 'project'} 
                  onClick={() => { setActiveView('sales'); setActiveSalesSubView('project'); }}
                />
                <SidebarSubItem 
                  icon={<Star size={18} />} 
                  label={t('areaRegistration')} 
                  active={activeView === 'sales' && activeSalesSubView === 'registration'} 
                  onClick={() => { setActiveView('sales'); setActiveSalesSubView('registration'); }}
                />
                <SidebarSubItem 
                  icon={<BarChart3 size={18} />} 
                  label={t('financial')}
                  active={activeView === 'sales' && activeSalesSubView === 'finance'} 
                  onClick={() => { setActiveView('sales'); setActiveSalesSubView('finance'); }}
                />
                <SidebarSubItem 
                  icon={<Calendar size={18} />} 
                  label={t('fieldActivity')} 
                  active={activeView === 'sales' && activeSalesSubView === 'activity'} 
                  onClick={() => { setActiveView('sales'); setActiveSalesSubView('activity'); }}
                />
              </motion.div>
            )}
          </AnimatePresence>
          <SidebarItem 
            icon={<Settings size={20} />} 
            label={t('service')} 
            active={activeView === 'service'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveView('service')}
          />
          <SidebarItem 
            icon={<Download size={20} />} 
            label={t('spareParts')}
            active={activeView === 'spare-parts'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveView('spare-parts')}
          />
          <SidebarItem 
            icon={<Star size={20} />} 
            label={t('identity')}
            active={activeView === 'identity'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveView('identity')}
          />
          <SidebarItem 
            icon={<Users size={20} />} 
            label={t('satisfaction')}
            active={activeView === 'satisfaction'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveView('satisfaction')}
          />
          <SidebarItem 
            icon={<FileSpreadsheet size={20} />} 
            label={t('scoreReport')} 
            active={activeView === 'total-score'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveView('total-score')}
          />

          <div className="px-6 py-6 pb-2">
            <p className={cn("text-[9px] font-black text-white/20 uppercase tracking-[0.3em]", !isSidebarOpen && "hidden")}>
              {t('evalManagement')}
            </p>
          </div>
          <SidebarItem 
            icon={<ClipboardList size={20} />} 
            label={t('evaluation')}
            active={activeView === 'eval-list'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveView('eval-list')}
          />

          <div className="px-6 py-6 pb-2">
            <p className={cn("text-[9px] font-black text-white/20 uppercase tracking-[0.3em]", !isSidebarOpen && "hidden")}>
              {t('sysAdmin')}
            </p>
          </div>

          <SidebarItem 
            icon={<Users size={20} />} 
            label={t('dealers')} 
            active={activeView === 'dealers'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveView('dealers')}
          />

          <div className="px-6 py-6 pb-2">
            <p className={cn("text-[9px] font-black text-white/20 uppercase tracking-[0.3em]", !isSidebarOpen && "hidden")}>
              {t('configHistory')}
            </p>
          </div>
          <SidebarItem 
            icon={<History size={20} />} 
            label={t('history')} 
            active={activeView === 'history'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveView('history')}
          />
          <SidebarItem 
            icon={<FilePlus size={20} />} 
            label={t('formBuilder')} 
            active={activeView === 'form-builder'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveView('form-builder')}
          />
          <SidebarItem 
            icon={<Database size={20} />} 
            label={lang === 'th' ? 'นำเข้าข้อมูลย้อนหลัง (Admin)' : 'Admin Historical Import'} 
            active={activeView === 'admin-import'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveView('admin-import')}
          />

          <SidebarItem 
            icon={<ListChecks size={20} />} 
            label={t('scoring')} 
            active={activeView === 'scoring-criteria'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveView('scoring-criteria')}
          />
        </nav>

        <div className="p-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
          >
            {isSidebarOpen ? <ChevronLeft size={20} className="text-white/40 group-hover:text-white" /> : <Menu size={20} className="text-white/40 group-hover:text-white" />}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 glass-panel sticky top-0 z-30 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex flex-col">
              <span className="micro-label bg-yamaha-red/10 text-yamaha-red px-2 py-0.5 rounded-md self-start mb-1">{t('liveEnv')}</span>
              <h1 className="text-2xl font-black font-display tracking-tight capitalize truncate max-w-none">{t(activeView as any)}</h1>
            </div>
            <div className="h-8 w-[1px] bg-black/10 mx-2 block" />
            <div className="relative max-w-md w-full block group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/20 group-focus-within:text-yamaha-red transition-colors" size={18} />
              <input 
                type="text" 
                placeholder={t('searchPlaceholder')}
                className="input-premium w-full pl-12 pr-4"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setLang(lang === 'th' ? 'en' : 'th')}
              className="px-3 py-1.5 rounded-xl bg-yamaha-gray/50 text-[10px] font-black uppercase tracking-widest hover:bg-yamaha-black hover:text-white transition-all flex items-center gap-2 border border-black/5"
            >
              <Languages size={14} />
              {lang === 'th' ? 'TH | EN' : 'EN | TH'}
            </button>

            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-yamaha-gray/50 text-black/50 hover:bg-yamaha-red hover:text-white transition-all duration-300 relative">
              <Bell size={20} />
              <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-yamaha-red border-2 border-white rounded-full"></div>
            </button>
            <div className="flex items-center gap-4 pl-6 border-l border-black/10">
              <div className="text-right block">
                <p className="text-sm font-bold font-display">Maneerat R.</p>
                <p className="text-[9px] font-black text-black/30 uppercase tracking-widest">{t('admin')}</p>
              </div>
              <div className="w-12 h-12 bg-yamaha-gray rounded-2xl ring-4 ring-yamaha-gray/50 flex items-center justify-center overflow-hidden hover:ring-yamaha-red/20 transition-all cursor-pointer">
                <UserCircle size={40} className="text-black/10" />
              </div>
            </div>
          </div>
        </header>

        {/* Content View */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {activeView === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8 pb-12"
              >
                {/* TOP Row: Insight Box and Stats */}
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between gap-4 bg-white p-4 rounded-2xl shadow-sm border border-black/5">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col">
                        <label className="text-[10px] font-black text-black/30 uppercase tracking-[0.2em] mb-1">{t('region')}</label>
                        <select 
                          value={selectedRegion}
                          onChange={(e) => setSelectedRegion(e.target.value)}
                          className="bg-yamaha-gray/50 border-none rounded-xl text-xs font-bold py-2 pl-3 pr-8 focus:ring-0 cursor-pointer"
                        >
                          <option value="All">{t('allRegions')}</option>
                          {Array.from(new Set(MOCK_DEALERS.map(d => d.region))).map(r => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex flex-col">
                        <label className="text-[10px] font-black text-black/30 uppercase tracking-[0.2em] mb-1">{t('zone')}</label>
                        <select 
                          value={selectedArea}
                          onChange={(e) => setSelectedArea(e.target.value)}
                          className="bg-yamaha-gray/50 border-none rounded-xl text-xs font-bold py-2 pl-3 pr-8 focus:ring-0 cursor-pointer"
                        >
                          <option value="All">{t('allAreas')}</option>
                          {Array.from(new Set(MOCK_DEALERS.filter(d => selectedRegion === 'All' || d.region === selectedRegion).map(d => d.area))).map(a => (
                            <option key={a} value={a}>{a}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-black/40 italic">Filtering for specific sales area focus</span>
                      <div className="w-10 h-10 bg-yamaha-red text-white rounded-xl flex items-center justify-center">
                        <Filter size={18} />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-8 items-stretch">
                  <div className="flex-1 grid grid-cols-3 gap-6">
                    <StatCard 
                      label={t('totalDealers')} 
                      value={stats.total} 
                      icon={<Users className="text-yamaha-red" />} 
                      trend="+2 registered this month"
                    />
                    <StatCard 
                      label={t('validatedAudits')} 
                      value={stats.completed} 
                      icon={<CircleCheck className="text-yamaha-red" />} 
                      trend={`${Math.round((stats.completed/stats.total)*100)}% network coverage`}
                    />
                    <StatCard 
                      label={t('pendingReview')} 
                      value={stats.pending} 
                      icon={<Clock className="text-yamaha-red" />} 
                      trend="Priority action required"
                    />
                  </div>
                </div>
              </div>

                {/* Main Comparison Section */}
                <div className="flex gap-8 items-stretch">
                  <div className="flex-1 card-premium p-10 bg-white shadow-2xl rounded-[2.5rem] border border-black/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                       <BarChart3 size={120} />
                    </div>
                    <div className="mb-10 text-center">
                       <h3 className="font-black text-2xl font-display text-yamaha-black uppercase tracking-tight">
                         {t('scoreComparison')}
                       </h3>
                       <div className="h-1.5 w-24 bg-yamaha-red mx-auto mt-4 rounded-full" />
                    </div>
                    
                    <div className="h-[450px] w-full mt-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={multiYearHistoryData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFEFEF" />
                          <XAxis 
                            dataKey="category" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 11, fontWeight: 800, fill: '#666' }}
                            interval={0}
                            angle={-15}
                            textAnchor="end"
                          />
                          <YAxis domain={[0, 120]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700 }} />
                          <Tooltip 
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '20px' }}
                          />
                          <Legend 
                            verticalAlign="bottom" 
                            height={36} 
                            wrapperStyle={{ paddingTop: '40px', fontWeight: 900, fontSize: '12px' }}
                          />
                          <Bar 
                            dataKey="2022" 
                            fill="#0C4A6E" 
                            radius={[4, 4, 0, 0]}
                            barSize={32}
                            label={{ position: 'top', fontSize: 10, fontWeight: 700 }}
                          />
                          <Bar 
                            dataKey="2023" 
                            fill="#F97316" 
                            radius={[4, 4, 0, 0]}
                            barSize={32}
                            label={{ position: 'top', fontSize: 10, fontWeight: 700 }}
                          />
                          <Bar 
                            dataKey="2024" 
                            fill="#166534" 
                            radius={[4, 4, 0, 0]}
                            barSize={32}
                            label={{ position: 'top', fontSize: 10, fontWeight: 700 }}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="w-[380px] card-premium overflow-hidden border border-black/5 bg-white shadow-2xl rounded-[2.5rem] flex flex-col">
                    <div className="p-8 border-b border-black/5 bg-yamaha-black text-white">
                       <h3 className="font-black text-center text-sm uppercase tracking-[0.2em]">{t('reportSummary')}</h3>
                    </div>
                    <div className="flex-1">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-[#0070C0] text-white text-[11px] font-black italic uppercase">
                            <th className="px-5 py-4 border-r border-white/20">{t('category')}</th>
                            <th className="px-4 py-4 border-r border-white/20 text-center">2022</th>
                            <th className="px-4 py-4 border-r border-white/20 text-center">2023</th>
                            <th className="px-4 py-4 text-center">2024</th>
                          </tr>
                        </thead>
                        <tbody className="text-sm">
                          {multiYearHistoryData.map((row, idx) => (
                            <tr key={idx} className={cn("border-b border-black/5 hover:bg-yamaha-red/5 transition-colors group", idx % 2 === 1 ? "bg-black/[0.02]" : "bg-white")}>
                              <td className="px-5 py-5 font-black text-yamaha-black/70 border-r border-black/5 group-hover:text-yamaha-red transition-colors text-[12px]">{row.category}</td>
                              <td className="px-4 py-5 text-center font-mono font-bold text-black/40 border-r border-black/5">{row[2022]}</td>
                              <td className="px-4 py-5 text-center font-mono font-bold text-black/40 border-r border-black/5">{row[2023]}</td>
                              <td className="px-4 py-5 text-center font-mono font-black text-yamaha-red bg-yamaha-red/[0.03]">{row[2024]}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="p-8 bg-yamaha-gray/30 flex items-center justify-between mt-auto">
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black opacity-30 uppercase tracking-widest">{t('lastThreshold')}</span>
                          <span className="font-black font-display">June 2024 Audit</span>
                       </div>
                       <button className="w-10 h-10 bg-yamaha-black text-white rounded-xl flex items-center justify-center hover:bg-yamaha-red transition-all shadow-lg shadow-black/10">
                          <Printer size={18} />
                       </button>
                    </div>
                  </div>
                </div>

                {/* Recent Activities Section */}
                <div className="card-premium shadow-xl rounded-3xl overflow-hidden border border-black/5">
                  <div className="p-8 border-b border-black/5 flex items-center justify-between bg-white">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-yamaha-red/10 rounded-xl flex items-center justify-center text-yamaha-red">
                          <History size={20} />
                       </div>
                       <h3 className="font-black text-xl tracking-tight">{t('evaluation')}</h3>
                    </div>
                    <button 
                      onClick={() => setActiveView('eval-list')}
                      className="text-yamaha-red text-sm font-black flex items-center gap-2 hover:bg-yamaha-red/5 px-4 py-2 rounded-xl transition-all uppercase tracking-widest"
                    >
                      {t('back')} <ChevronRight size={18} />
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <div className="min-w-[1000px]">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-yamaha-black text-white text-[10px] uppercase tracking-[0.2em] font-black">
                            <th className="px-8 py-6 border-r border-white/5">{t('dealerIdentity')}</th>
                            <th className="px-8 py-6 border-r border-white/5">{t('regionalScope')}</th>
                            <th className="px-8 py-6 border-r border-white/5 text-center">{t('totalScore')}</th>
                            <th className="px-8 py-6 border-r border-white/5 text-center">{t('evaluation')}</th>
                            <th className="px-8 py-6 text-right">{t('applySearch')}</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white">
                          {MOCK_EVALUATIONS.slice(0, 5).map((evalu) => {
                            const dealer = MOCK_DEALERS.find(d => d.id === evalu.dealerId);
                            const totalS = Object.values(evalu.scores).reduce((acc, curr: any) => acc + curr.obtainedScore, 0);
                            return (
                              <tr key={evalu.id} className="border-b border-black/5 hover:bg-black/[0.02] transition-all group">
                                <td className="px-8 py-6">
                                  <div className="flex flex-col">
                                    <span className="font-black text-yamaha-black">{dealer?.name}</span>
                                    <span className="text-[10px] font-black text-black/30 uppercase tracking-widest mt-0.5">{dealer?.code}</span>
                                  </div>
                                </td>
                                <td className="px-8 py-6">
                                   <div className="flex items-center gap-2">
                                      <div className="w-2 h-2 rounded-full bg-yamaha-red" />
                                      <span className="text-black/60 font-bold">{dealer?.region} - {dealer?.area}</span>
                                   </div>
                                </td>
                                <td className="px-8 py-6 text-center">
                                  <div className="flex flex-col items-center">
                                    <span className={cn("font-black font-mono text-lg", totalS > 450 ? "text-green-600" : "text-amber-600")}>
                                      {totalS.toFixed(2)}
                                    </span>
                                    <span className="text-[9px] font-black text-black/20 uppercase tracking-tighter">points / 500</span>
                                  </div>
                                </td>
                                <td className="px-8 py-6">
                                  <div className="flex justify-center">
                                    <StatusBadge status={evalu.status} />
                                  </div>
                                </td>
                                <td className="px-8 py-6 text-right">
                                  <button 
                                    onClick={() => { setSelectedEvaluation(evalu); setActiveView('evaluation'); }}
                                    className="bg-black text-white px-6 py-2.5 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest hover:bg-yamaha-red hover:shadow-lg hover:shadow-red-600/20 active:scale-95"
                                  >
                                    {t('inspectImport')}
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeView === 'evaluation' && selectedEvaluation && (
              <motion.div
                key="evaluation-detail"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-6"
              >
                <EvaluationDetail 
                  evaluation={selectedEvaluation} 
                  onBack={() => { setActiveView('eval-list'); setSelectedEvaluation(null); }} 
                  t={t}
                  lang={lang}
                  scoringCriteria={scoringCriteria}
                />
              </motion.div>
            )}

            {activeView === 'sales' && (
              <motion.div 
                key="sales"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Search and Filters Header - Only show in Sales view and not in Form mode */}
                {!isFormView && (
                  <FilterSection 
                    t={t}
                    selectedYear={selectedYear}
                    setSelectedYear={setSelectedYear}
                    selectedPeriod={selectedPeriod}
                    setSelectedPeriod={setSelectedPeriod}
                    selectedRegion={selectedRegion}
                    setSelectedRegion={setSelectedRegion}
                    selectedArea={selectedArea}
                    setSelectedArea={setSelectedArea}
                    selectedDealer={selectedDealer}
                    setSelectedDealer={setSelectedDealer}
                    startDate={startDate}
                    setStartDate={setStartDate}
                    endDate={endDate}
                    setEndDate={setEndDate}
                    onPrint={() => window.print()}
                    onSearch={() => {
                      // Placeholder for search logic
                      console.log("Searching...");
                    }}
                  />
                )}

                <div className="flex flex-row items-center justify-between gap-4">
                  {!isFormView ? (
                    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-left-4 duration-500">
                      {activeSalesSubView === 'project' && (
                        <div className="flex flex-wrap gap-2 animate-in slide-in-from-top-2 duration-300">
                          <button 
                            onClick={() => setProjectType('general')}
                            className={cn("px-4 py-1.5 text-[10px] font-black rounded-full transition-all uppercase tracking-widest", projectType === 'general' ? "bg-yamaha-red text-white shadow-lg shadow-yamaha-red/20" : "bg-white text-black/40 hover:text-yamaha-red hover:bg-yamaha-red/5 ring-1 ring-black/5")}
                          >สรุปการประเมินผลการเข้าร่วมการปฏิบัติตามโครงการ</button>
                          <button 
                            onClick={() => setProjectType('promotion')}
                            className={cn("px-4 py-1.5 text-[10px] font-black rounded-full transition-all uppercase tracking-widest", projectType === 'promotion' ? "bg-yamaha-red text-white shadow-lg shadow-yamaha-red/20" : "bg-white text-black/40 hover:text-yamaha-red hover:bg-yamaha-red/5 ring-1 ring-black/5")}
                          >สรุปการประเมินผลการเข้าร่วมโปรโมชั่นส่งเสริมการขาย</button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 animate-in fade-in slide-in-from-left-4">
                      <button 
                        className="w-10 h-10 shrink-0 flex items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-black/5 text-black/40 hover:text-yamaha-red hover:ring-yamaha-red/20 transition-all transform hover:scale-110 active:scale-95"
                        onClick={() => setIsFormView(false)}
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <h2 className="text-2xl font-bold tracking-tight text-yamaha-black leading-tight">แบบฟอร์ม: <span className="text-yamaha-red">บันทึกคะแนนด้านการขายและกิจกรรม (Sales & Activity) คะแนนเต็ม 100 คะแนน</span></h2>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 w-auto justify-end">
                    {isFormView || isBulkImportView ? (
                      null
                    ) : (
                      <>
                        {activeSalesSubView !== 'admin' && (
                          <button 
                            onClick={() => setIsFormView(true)}
                            className="btn-primary h-10 px-6 flex items-center gap-2 text-xs font-bold shadow-lg shadow-yamaha-red/20 w-auto justify-center"
                          >
                            <PlusSquare size={16} /> แบบฟอร์มบันทึกคะแนนใหม่
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {!isFormView ? (
                  <div className="space-y-4">
                    {/* Sub-view Content Switcher */}
                    <AnimatePresence mode="wait">
                      {activeSalesSubView === 'report' && (
                        <motion.div 
                          key="report"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-4"
                        >
                          <div className="flex items-center justify-between">
                            <h2 className="text-xl font-black border-l-4 border-yamaha-red pl-3 tracking-tight text-yamaha-black uppercase">
                              รายงานผลคะแนนด้านการขายและกิจกรรม (Sales & Activity) คะแนนเต็ม 100 คะแนน
                            </h2>
                            <div className="flex gap-2">
                              <button className="flex items-center gap-2 text-[10px] font-black text-black/40 hover:text-yamaha-red uppercase tracking-widest transition-colors">
                                <Download size={14} /> Export Report
                              </button>
                            </div>
                          </div>
                          <div className="card-premium overflow-x-auto border border-black/10 shadow-xl bg-white rounded-2xl">
                            <div className="min-w-[1200px]">
                              <table className="w-full text-left text-[10px] whitespace-nowrap border-collapse">
                                <thead>
                                  <tr className="bg-[#B6D7EA] text-yamaha-black font-bold border-b border-black/10">
                                    <th className="px-2 py-3 border-r border-black/10 text-center" rowSpan={2}>No</th>
                                    <th className="px-4 py-3 border-r border-black/10 text-center" rowSpan={2}>MC_CODE</th>
                                    <th className="px-4 py-3 border-r border-black/10 text-center" rowSpan={2}>OW_CODE</th>
                                    <th className="px-4 py-3 border-r border-black/10 text-center" rowSpan={2}>Area</th>
                                    <th className="px-4 py-3 border-r border-black/10 text-center" rowSpan={2}>Group</th>
                                    <th className="px-4 py-3 border-r border-black/10 text-center" rowSpan={2}>Class</th>
                                    <th className="px-6 py-3 border-r border-black/10 text-center" rowSpan={2}>COMPANY</th>
                                    <th className="px-6 py-3 border-r border-black/10 text-center" rowSpan={2}>PROVINCE</th>
                                    <th className="px-4 py-3 border-r border-black/10 text-center" colSpan={4}>ปฏิบัติตามโครงการ</th>
                                    <th className="px-4 py-3 text-center border-black/10" rowSpan={2}>STD คะแนนรวม</th>
                                  </tr>
                                  <tr className="bg-[#B6D7EA] text-yamaha-black font-bold border-b border-black/10">
                                    <th className="px-4 py-2 border-r border-black/10 text-center text-[9px] w-24">การปฏิบัติตามโครงการ<br/>(15)</th>
                                    <th className="px-4 py-2 border-r border-black/10 text-center text-[9px] w-24">สัดส่วนการจดทะเบียน<br/>(35)</th>
                                    <th className="px-4 py-2 border-r border-black/10 text-center text-[9px] w-24">การเงิน<br/>(10)</th>
                                    <th className="px-4 py-2 border-r border-black/10 text-center text-[9px] w-24">การตลาดในพื้นที่<br/>(40)</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {MOCK_DEALERS.map((dealer, index) => {
                                    const evalData = MOCK_EVALUATIONS.find(e => e.dealerId === dealer.id);
                                    return (
                                      <tr key={dealer.id} className="border-b border-black/5 hover:bg-black/[0.02] cursor-pointer group transition-colors text-[10px]">
                                        <td className="px-4 py-4 border-r border-black/5 text-center font-mono opacity-50">{index + 1}</td>
                                        <td className="px-4 py-4 border-r border-black/5 font-mono text-center">{dealer.code}</td>
                                        <td className="px-4 py-4 border-r border-black/5 font-mono text-center">{dealer.ownerCode}</td>
                                        <td className="px-4 py-4 border-r border-black/5 text-center font-bold text-black/40">{dealer.area}</td>
                                        <td className="px-4 py-4 border-r border-black/5 text-center font-bold text-black/40">{dealer.group}</td>
                                        <td className="px-4 py-4 border-r border-black/5 text-center">
                                          <span className="px-1.5 py-0.5 bg-black text-white text-[8px] rounded">{dealer.class}</span>
                                        </td>
                                        <td className="px-4 py-4 border-r border-black/5 font-bold text-yamaha-black">{dealer.name}</td>
                                        <td className="px-4 py-4 border-r border-black/5 text-black/60">{dealer.province}</td>
                                        <td className="px-4 py-4 border-r border-black/5 text-center font-mono font-bold bg-white text-[11px]">{evalData ? '14.50' : '0.00'}</td>
                                        <td className="px-4 py-4 border-r border-black/5 text-center font-mono font-bold bg-white text-[11px]">{evalData ? '32.00' : '0.00'}</td>
                                        <td className="px-4 py-4 border-r border-black/5 text-center font-mono font-bold bg-white text-[11px]">{evalData ? '10.00' : '0.00'}</td>
                                        <td className="px-4 py-4 border-r border-black/5 text-center font-mono font-bold bg-white text-[11px]">{evalData ? '38.50' : '0.00'}</td>
                                        <td className="px-4 py-4 text-center font-black font-mono text-yamaha-red bg-[#E0F2FE] text-[12px]">
                                          {evalData ? '95.00' : '0.00'}
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeSalesSubView === 'project' && (
                        <motion.div 
                          key="project"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-4"
                        >
                          <div className="flex items-center justify-between">
                            <h2 className="text-xl font-black border-l-4 border-yamaha-red pl-3 tracking-tight text-yamaha-black uppercase">
                              สรุปการประเมิน{projectType === 'general' ? 'การปฎิบัติตามโครงการ' : 'การโปรโมชั่นส่งเสริมการขาย'} {selectedYear} ช่วงที่ {selectedPeriod}
                            </h2>
                          </div>
                          <div className="card-premium overflow-x-auto border border-black/10 shadow-xl bg-white rounded-2xl">
                            <div className="min-w-[1400px]">
                              <table className="w-full text-left text-[10px] whitespace-nowrap border-collapse">
                                <thead>
                                  <tr className="bg-[#B6D7EA] text-yamaha-black font-bold border-b border-black/10">
                                    <th className="px-4 py-5 border-r border-black/10 text-center w-12">No.</th>
                                    <th className="px-4 py-5 border-r border-black/10">owner code</th>
                                    <th className="px-4 py-5 border-r border-black/10">New Code</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">Dist</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">New Area 2024</th>
                                    <th className="px-4 py-5 border-r border-black/10">Dealer Name</th>
                                    <th className="px-4 py-5 border-r border-black/10">จังหวัด (แยกเขตใหม่)</th>
                                    <th className="px-4 py-5 border-r border-black/10">New Sales 2024</th>
                                    {projectType === 'general' ? (
                                      <>
                                        <th className="px-4 py-5 border-r border-black/10 text-center">การเข้าร่วมงานแถลงนโยบายประจำปี 2024<br/>5 คะแนน</th>
                                        <th className="px-4 py-5 border-r border-black/10 text-center">การเข้าร่วมอบรมรถรุ่นใหม่ 2024<br/>3 คะแนน</th>
                                        <th className="px-4 py-5 border-r border-black/10 text-center">การส่งรายงานผ่านระบบ DMS<br/>2 คะแนน</th>
                                      </>
                                    ) : (
                                      <>
                                        <th className="px-4 py-5 border-r border-black/10 text-center">คะแนนเต็ม <br/><span className="text-[9px] text-red-600">5 คะแนน</span></th>
                                        <th className="px-4 py-5 border-r border-black/10 text-center">การเข้าร่วมโปรโมชั่นกับทางบริษัท<br/>5 คะแนน</th>
                                        <th className="px-4 py-5 border-r border-black/10 text-center">กรณีผู้จำหน่ายถูกร้องเรียน<br/><span className="text-[9px] text-red-600">หักคะแนน</span></th>
                                      </>
                                    )}
                                    <th className="px-4 py-5 text-center">Grand Total {projectType === 'general' && <span className="block text-[8px] text-red-600">(คะแนนเต็ม 10)</span>}</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {MOCK_DEALERS.map((dealer, index) => (
                                    <tr key={dealer.id} className="border-b border-black/5 hover:bg-black/[0.01] transition-colors">
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-mono opacity-50">{index + 1}</td>
                                      <td className="px-4 py-4 border-r border-black/5 font-mono text-black/60">{dealer.ownerCode}</td>
                                      <td className="px-4 py-4 border-r border-black/5 font-mono text-black/60 font-bold">{dealer.code}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-mono opacity-60">{dealer.dist}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-bold text-black/40">{dealer.area}</td>
                                      <td className="px-4 py-4 border-r border-black/5 font-bold text-yamaha-black">{dealer.name}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-black/60">{dealer.province}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-black/60 text-[9px]">{dealer.representative}</td>
                                      
                                      {projectType === 'general' ? (
                                        <>
                                          <td className="px-4 py-4 border-r border-black/5 text-center font-bold">5</td>
                                          <td className="px-4 py-4 border-r border-black/5 text-center font-bold">3</td>
                                          <td className="px-4 py-4 border-r border-black/5 text-center font-bold">2</td>
                                          <td className="px-4 py-4 text-center font-black text-yamaha-red bg-yamaha-red/[0.02] text-xs">10</td>
                                        </>
                                      ) : (
                                        <>
                                          <td className="px-4 py-4 border-r border-black/5 text-center font-bold">5</td>
                                          <td className="px-4 py-4 border-r border-black/5 text-center font-bold">5</td>
                                          <td className="px-4 py-4 border-r border-black/5 text-center font-bold">0</td>
                                          <td className="px-4 py-4 text-center font-black text-yamaha-red bg-yamaha-red/[0.02] text-xs">5</td>
                                        </>
                                      )}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeSalesSubView === 'registration' && (
                        <motion.div 
                          key="registration"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-4"
                        >
                          <div className="flex items-center justify-between">
                            <h2 className="text-xl font-black border-l-4 border-yamaha-red pl-3 tracking-tight text-yamaha-black uppercase">
                              สรุปการประเมินยอดการจดทะเบียนในพื้นที่
                            </h2>
                          </div>
                          <div className="card-premium overflow-x-auto border border-black/10 shadow-xl bg-white rounded-2xl">
                            <div className="min-w-[1600px]">
                              <table className="w-full text-left text-[10px] whitespace-nowrap border-collapse">
                                <thead>
                                  <tr className="bg-[#B6D7EA] text-yamaha-black font-bold border-b border-black/10">
                                    <th className="px-4 py-5 border-r border-black/10 text-center w-12">No</th>
                                    <th className="px-4 py-5 border-r border-black/10">MC_CODE</th>
                                    <th className="px-4 py-5 border-r border-black/10">OW_CODE</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">Area</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">Group</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">Class</th>
                                    <th className="px-4 py-5 border-r border-black/10">COMPANY</th>
                                    <th className="px-4 py-5 border-r border-black/10">PROVINCE</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">STD คะแนนรวม</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">CS คะแนนรวม</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">MER คะแนนรวม</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">SP คะแนนรวม</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">SER คะแนนรวม</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">คะแนนรวมทั้งหมด</th>
                                    <th className="px-4 py-5 text-center">Grade YFS 2024</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {MOCK_DEALERS.map((dealer, index) => (
                                    <tr key={dealer.id} className="border-b border-black/5 hover:bg-black/[0.01]">
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-mono opacity-50">{index + 1}</td>
                                      <td className="px-4 py-4 border-r border-black/5 font-mono text-black/60 font-bold">{dealer.code}</td>
                                      <td className="px-4 py-4 border-r border-black/5 font-mono text-black/60">{dealer.ownerCode}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-bold text-black/40">{dealer.area}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-bold text-black/40">{dealer.group}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center">
                                        <span className="px-1.5 py-0.5 bg-black text-white text-[9px] rounded">{dealer.class}</span>
                                      </td>
                                      <td className="px-4 py-4 border-r border-black/5 font-bold text-yamaha-black">{dealer.name}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-black/60">{dealer.province}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-right font-mono">100.00</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-right font-mono">95.00</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-right font-mono">100.00</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-right font-mono">93.00</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-right font-mono">91.00</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-black text-yamaha-red">479.00</td>
                                      <td className="px-4 py-4 text-center font-bold text-black/60">Five Stars</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeSalesSubView === 'finance' && (
                        <motion.div 
                          key="finance"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-4"
                        >
                          <div className="flex items-center justify-between">
                            <h2 className="text-xl font-black border-l-4 border-yamaha-red pl-3 tracking-tight text-yamaha-black uppercase">
                              สรุปการประเมินการเงิน
                            </h2>
                          </div>
                          <div className="card-premium overflow-x-auto border border-black/10 shadow-xl bg-white rounded-2xl">
                            <div className="min-w-[1000px]">
                              <table className="w-full text-left text-[10px] whitespace-nowrap border-collapse">
                                <thead>
                                  <tr className="bg-[#B6D7EA] text-yamaha-black font-bold border-b border-black/10">
                                    <th className="px-4 py-5 border-r border-black/10 text-center w-12" rowSpan={2}>No</th>
                                    <th className="px-4 py-5 border-r border-black/10" rowSpan={2}>owner code</th>
                                    <th className="px-4 py-5 border-r border-black/10" rowSpan={2}>New Code</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center" rowSpan={2}>New Area 2024</th>
                                    <th className="px-4 py-5 border-r border-black/10" rowSpan={2}>Dealer Name</th>
                                    <th className="px-4 py-5 border-r border-black/10" rowSpan={2}>จังหวัด (แยกเขตใหม่)</th>
                                    <th className="px-4 py-5 text-center border-black/10" colSpan={3}>Dealer Score Card Result 2024 #1 (คะแนนเต็ม 10 คะแนน)</th>
                                  </tr>
                                  <tr className="bg-[#B6D7EA] text-yamaha-black font-bold border-b border-black/10">
                                    <th className="px-4 py-3 border-r border-black/10 text-center bg-[#B6D7EA]">Credit Level</th>
                                    <th className="px-4 py-3 border-r border-black/10 text-center bg-[#B6D7EA]">Score</th>
                                    <th className="px-4 py-3 text-center bg-[#B6D7EA]">Note (%)</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {MOCK_DEALERS.map((dealer, index) => (
                                    <tr key={dealer.id} className="border-b border-black/5 hover:bg-black/[0.01]">
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-mono opacity-50">{index + 1}</td>
                                      <td className="px-4 py-4 border-r border-black/5 font-mono text-black/60">{dealer.ownerCode}</td>
                                      <td className="px-4 py-4 border-r border-black/5 font-mono text-black/60 font-bold">{dealer.code}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-bold text-black/40">{dealer.area}</td>
                                      <td className="px-4 py-4 border-r border-black/5 font-bold text-yamaha-black">{dealer.name}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-black/60">{dealer.province}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-bold">L1</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-black">10</td>
                                      <td className="px-4 py-4 text-center font-mono text-black/60">92.00</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeSalesSubView === 'activity' && (
                        <motion.div 
                          key="activity"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-4"
                        >
                          <div className="flex items-center justify-between">
                            <h2 className="text-xl font-black border-l-4 border-yamaha-red pl-3 tracking-tight text-yamaha-black uppercase">
                              สรุปการประเมินด้านกิจกรรมในพื้นที่
                            </h2>
                          </div>
                          <div className="card-premium overflow-x-auto border border-black/10 shadow-xl bg-white rounded-2xl">
                            <div className="min-w-[1200px]">
                              <table className="w-full text-left text-[10px] whitespace-nowrap border-collapse">
                                <thead>
                                  <tr className="bg-[#B6D7EA] text-yamaha-black font-bold border-b border-black/10">
                                    <th className="px-4 py-5 border-r border-black/10 text-center w-12">No.</th>
                                    <th className="px-4 py-5 border-r border-black/10">New Code</th>
                                    <th className="px-4 py-5 border-r border-black/10">Vendor Code</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">New Area 2024</th>
                                    <th className="px-4 py-5 border-r border-black/10">Dealer Name</th>
                                    <th className="px-4 py-5 border-r border-black/10">จังหวัด (แยกเขตใหม่)</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center min-w-[100px] whitespace-normal">จำนวนจัดกิจกรรม (Arms system)</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center min-w-[120px] whitespace-normal">จำนวนการจัดกิจกรรม</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center min-w-[120px] whitespace-normal">ด้านกิจกรรมในพื้นที่ (คะแนนเต็ม 40 คะแนน)</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center">พิจารณาผลคะแนนพิเศษ</th>
                                    <th className="px-4 py-5 border-r border-black/10 text-center min-w-[80px] whitespace-normal">ผลคะแนนรวม</th>
                                    <th className="px-4 py-5">Remark</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {MOCK_DEALERS.map((dealer, index) => (
                                    <tr key={dealer.id} className="border-b border-black/5 hover:bg-black/[0.01]">
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-mono opacity-50">{index + 1}</td>
                                      <td className="px-4 py-4 border-r border-black/5 font-mono text-black/60 font-bold">{dealer.code}</td>
                                      <td className="px-4 py-4 border-r border-black/5 font-mono text-black/60">{dealer.vendorCode}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-bold text-black/40">{dealer.area}</td>
                                      <td className="px-4 py-4 border-r border-black/5 font-bold text-yamaha-black">{dealer.name}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-black/60">{dealer.province}</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-bold">37</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center text-[9px]">มากกว่าหรือเท่ากับ 6 ครั้ง</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-black">40</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-mono">-</td>
                                      <td className="px-4 py-4 border-r border-black/5 text-center font-black text-yamaha-red">40</td>
                                      <td className="px-4 py-4 italic text-black/40">-</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeSalesSubView === 'drafts' && (
                        <motion.div 
                          key="drafts"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-4"
                        >
                           <h3 className="text-xl font-black text-yamaha-black flex items-center gap-2">
                             <Edit2 size={24} className="text-yamaha-red" />
                             รายการบันทึกร่าง <span className="px-2 py-0.5 bg-yamaha-red/10 text-yamaha-red text-xs rounded-full">2 รายการ</span>
                           </h3>
                           <div className="card-premium overflow-x-auto border border-black/10 bg-white shadow-xl rounded-2xl">
                               <div className="min-w-[800px]">
                                 <table className="w-full text-left text-xs">
                                  <thead className="bg-[#B6D7EA] font-bold text-yamaha-black">
                                     <tr>
                                       <th className="px-6 py-5 border-r border-black/10">Dealer Name</th>
                                       <th className="px-6 py-5 border-r border-black/10 uppercase font-black text-black/40 text-[10px] tracking-widest text-center">Year / Period</th>
                                       <th className="px-6 py-5 border-r border-black/10 text-black/40 text-[10px] uppercase tracking-widest text-center">Last Saved</th>
                                       <th className="px-6 py-5 border-r border-black/10 text-center font-black text-yamaha-red text-[10px] uppercase tracking-widest">Score (Draft)</th>
                                       <th className="px-6 py-5 text-center text-[10px] uppercase tracking-widest">Actions</th>
                                     </tr>
                                  </thead>
                                  <tbody>
                                     <tr className="border-b border-black/5 hover:bg-black/[0.02] transition-colors group">
                                       <td className="px-6 py-5 border-r border-black/5 font-bold text-yamaha-black">หจก. เชียงรายยามาฮ่า</td>
                                       <td className="px-6 py-5 border-r border-black/5 text-center uppercase font-bold text-black/40 tracking-wider">2567 / ช่วงที่ 1</td>
                                       <td className="px-6 py-5 border-r border-black/5 text-center text-black/40 text-[10px]">11 พ.ค. 2567, 10:30</td>
                                       <td className="px-6 py-5 border-r border-black/5 text-center font-mono font-black text-yamaha-red text-sm">85.50</td>
                                       <td className="px-6 py-5 text-center">
                                          <div className="flex justify-center gap-3">
                                             <button 
                                               onClick={() => setIsFormView(true)}
                                               className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-all hover:scale-110 active:scale-95"
                                             ><Edit2 size={18} /></button>
                                             <button className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-all hover:scale-110 active:scale-95"><Trash2 size={18} /></button>
                                          </div>
                                       </td>
                                     </tr>
                                    <tr className="border-b border-black/5 hover:bg-black/[0.02] transition-colors group">
                                      <td className="px-6 py-5 border-r border-black/5 font-bold text-yamaha-black">บริษัท สหรัฐชัยยง จำกัด</td>
                                      <td className="px-6 py-5 border-r border-black/5 text-center uppercase font-bold text-black/40 tracking-wider">2567 / ช่วงที่ 1</td>
                                      <td className="px-6 py-5 border-r border-black/5 text-center text-black/40 text-[10px]">10 พ.ค. 2567, 15:45</td>
                                      <td className="px-6 py-5 border-r border-black/5 text-center font-mono font-black text-yamaha-red text-sm">92.00</td>
                                      <td className="px-6 py-5 text-center">
                                         <div className="flex justify-center gap-3">
                                            <button 
                                              onClick={() => setIsFormView(true)}
                                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-all hover:scale-110 active:scale-95"
                                            ><Edit2 size={18} /></button>
                                            <button className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-all hover:scale-110 active:scale-95"><Trash2 size={18} /></button>
                                         </div>
                                      </td>
                                    </tr>
                                 </tbody>
                              </table>
                            </div>
                         </div>
                      </motion.div>
                      )}

                      {activeSalesSubView === 'approvals' && (
                        <motion.div 
                          key="approvals"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-4"
                        >
                           <h3 className="text-xl font-black text-yamaha-black flex items-center gap-2">
                             <Clock size={24} className="text-amber-500" />
                             รายการรออนุมัติ <span className="px-2 py-0.5 bg-amber-500/10 text-amber-600 text-[10px] font-black rounded-full uppercase tracking-tighter">1 รายการ</span>
                           </h3>
                           <div className="card-premium overflow-x-auto border border-black/10 bg-white shadow-xl rounded-2xl">
                              <div className="min-w-[800px]">
                                <table className="w-full text-left text-xs">
                                 <thead className="bg-[#B6D7EA] font-bold text-yamaha-black">
                                    <tr>
                                      <th className="px-6 py-5 border-r border-black/10">Dealer Name</th>
                                      <th className="px-6 py-5 border-r border-black/10 text-center uppercase tracking-widest text-[10px] text-black/40">Year / Period</th>
                                      <th className="px-6 py-5 border-r border-black/10 text-center uppercase tracking-widest text-[10px] text-black/40">Submitted At</th>
                                      <th className="px-6 py-5 border-r border-black/10 text-center uppercase tracking-widest text-[10px] text-yamaha-red font-black">Score</th>
                                      <th className="px-6 py-5 text-center uppercase tracking-widest text-[10px]">Status</th>
                                    </tr>
                                 </thead>
                                 <tbody>
                                    <tr className="border-b border-black/5 hover:bg-black/[0.02] transition-colors group">
                                      <td className="px-6 py-5 border-r border-black/5 font-bold text-yamaha-black">บจก. ยามาฮ่าพิจิตร</td>
                                      <td className="px-6 py-5 border-r border-black/5 text-center uppercase font-bold text-black/40 tracking-wider">2567 / ช่วงที่ 1</td>
                                      <td className="px-6 py-5 border-r border-black/5 text-center text-black/40 text-[10px]">11 พ.ค. 2567, 09:12</td>
                                      <td className="px-6 py-5 border-r border-black/5 text-center font-mono font-black text-yamaha-red text-sm">88.25</td>
                                      <td className="px-6 py-5 text-center">
                                         <span className="px-4 py-2 bg-amber-100 text-amber-700 rounded-xl font-black text-[9px] uppercase tracking-widest shadow-sm ring-1 ring-amber-200">Pending Review</span>
                                      </td>
                                    </tr>
                                 </tbody>
                              </table>
                            </div>
                         </div>
                      </motion.div>
                      )}

                      {activeSalesSubView === 'admin' && (
                        <motion.div 
                          key="admin"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="card-premium p-16 text-center border-dashed border-2 border-black/10 bg-white rounded-3xl"
                        >
                          <div className="w-24 h-24 bg-yamaha-gray rounded-3xl flex items-center justify-center mx-auto text-yamaha-black/20 shadow-inner rotate-3 hover:rotate-0 transition-transform">
                             <Settings size={48} />
                          </div>
                          <h2 className="text-3xl font-black mt-8 text-yamaha-black uppercase tracking-tight">ตั้งค่าเกณฑ์การให้คะแนน</h2>
                          <div className="h-1 w-12 bg-yamaha-red mx-auto my-4 rounded-full" />
                          <p className="text-black/40 max-w-sm mx-auto mt-2 italic font-bold">จัดการสิทธิ์การเข้าถึง แก้ไขค่าถ่วงน้ำหนักคะแนน และการตั้งค่าพื้นฐานของระบบประเมินฝ่ายขายรายปี</p>
                          <button className="mt-8 btn-primary px-8 h-12 text-sm font-black shadow-lg shadow-yamaha-red/10">Configure Evaluation Weights</button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-md border border-black/5">
                        <div className="flex items-center gap-4">
                          <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg", isBulkImportView ? "bg-blue-600 shadow-blue-600/20" : "bg-yamaha-red shadow-yamaha-red/20")}>
                            {isBulkImportView ? <FileSpreadsheet size={24} /> : <PlusSquare size={24} />}
                          </div>
                          <div>
                            <h3 className="font-black text-xl text-yamaha-black leading-tight">
                              {isBulkImportView ? t('inspectImport') : t('createNewRecord')}
                            </h3>
                            <p className="text-[10px] text-black/40 font-bold uppercase tracking-widest leading-none mt-1">
                              {isBulkImportView ? `${t('importedCount')}: ${bulkImportData.length} ${lang === 'th' ? 'รายการ' : 'Items'}` : "Unified Evaluation System"}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-3">

                           <button 
                             onClick={() => {
                               setIsFormView(false);
                               setIsBulkImportView(false);
                               setBulkImportData([]);
                             }}
                             className="btn-secondary h-12 px-6 flex items-center gap-2 text-xs font-black shadow-sm transform hover:scale-105 active:scale-95 transition-all group"
                           >
                             <XCircle size={18} className="group-hover:rotate-90 transition-transform opacity-70" /> {t('cancel')}
                           </button>
                           <button className="btn-secondary h-12 px-6 flex items-center gap-2 text-xs font-black shadow-sm transform hover:scale-105 active:scale-95 transition-all group">
                             <Save size={18} className="group-hover:rotate-12 transition-transform opacity-70" /> {t('saveDraft')}
                           </button>
                           <button className="btn-primary h-12 px-8 flex items-center gap-2 text-xs font-black shadow-lg shadow-yamaha-red/20 transform hover:scale-105 active:scale-95 transition-all group">
                             <ArrowUpCircle size={18} className="group-hover:-translate-y-1 transition-transform" /> {isBulkImportView ? t('confirmSaveAll') : t('submitForApproval')}
                           </button>
                        </div>
                      </div>

                      {isBulkImportView ? (
                        <div className="card-premium overflow-hidden border border-black/5 bg-white shadow-2xl rounded-3xl animate-in zoom-in-95 duration-500">
                          <div className="overflow-x-auto">
                            <div className="min-w-[1200px]">
                              <table className="w-full text-left text-[11px] whitespace-nowrap border-collapse">
                                <thead>
                                  <tr className="bg-yamaha-black text-white font-bold font-display border-b border-white/5 uppercase tracking-widest text-[10px]">
                                    <th className="px-4 py-8 border-r border-white/5 text-center w-12">{t('no')}</th>
                                    <th className="px-6 py-8 border-r border-white/5">{t('dealerIdentity')}</th>
                                    <th className="px-6 py-8 border-r border-white/5 min-w-[200px]">{t('evaluationSubject')}</th>
                                    <th className="px-4 py-8 border-r border-white/5 text-center w-24">{t('fullScore')}</th>
                                    <th className="px-4 py-8 border-r border-white/5 text-center w-28">{t('obtainedScore')}</th>
                                    <th className="px-4 py-8 border-r border-white/5 text-center w-28">{t('compromiseScore')}</th>
                                    <th className="px-4 py-8 border-r border-white/5 text-center w-28 bg-yamaha-red/20">{t('totalScore')}</th>
                                    <th className="px-6 py-8 text-center">{t('notes')}</th>
                                    <th className="px-4 py-8 text-center bg-white/5">System</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {Array.from(new Set(bulkImportData.map(i => i.dealer.id))).map((dealerId, dIdx) => {
                                    const dealerRows = bulkImportData.filter(i => i.dealer.id === dealerId);
                                    const firstItem = dealerRows[0];
                                    const dealerSubtotal = dealerRows.reduce((acc, i) => acc + (i.obtainedScore || 0) + (i.compromiseScore || 0), 0);

                                    return (
                                      <React.Fragment key={dealerId}>
                                        {dealerRows.map((item, index) => {
                                          const totalRow = (item.obtainedScore || 0) + (item.compromiseScore || 0);
                                          return (
                                            <tr key={item.id} className={cn(
                                              "border-b border-black/5 hover:bg-yamaha-gray/30 transition-all duration-300 group",
                                              index === 0 && "border-t-4 border-t-yamaha-black/10"
                                            )}>
                                              <td className="px-4 py-5 border-r border-black/5 text-center font-black text-yamaha-red bg-yamaha-gray/10 text-base">
                                                {index === 0 ? dIdx + 1 : ""}
                                              </td>
                                              <td className="px-6 py-5 border-r border-black/5">
                                                {index === 0 ? (
                                                  <div className="flex flex-col">
                                                    <span className="font-black text-yamaha-black text-[14px] leading-tight">{item.dealer.name}</span>
                                                    <span className="text-[10px] text-black/40 font-bold uppercase tracking-widest mt-1">
                                                      [{item.dealer.code}] - [{item.dealer.area}]
                                                    </span>
                                                  </div>
                                                ) : (
                                                  <div className="w-1 h-3 bg-black/5 rounded-full ml-4" />
                                                )}
                                              </td>
                                              <td className="px-6 py-5 border-r border-black/5 font-bold text-yamaha-black">
                                                {item.category}
                                              </td>
                                              <td className="px-4 py-5 border-r border-black/5 text-center font-bold font-mono text-black/40 bg-yamaha-gray/5">
                                                {item.fullScore}
                                              </td>
                                              <td className="px-3 py-5 border-r border-black/5 bg-white group-hover:bg-transparent">
                                                <input 
                                                  type="number" 
                                                  defaultValue={item.obtainedScore}
                                                  className="w-full h-10 bg-yamaha-gray/30 border-none rounded-xl text-center font-black text-yamaha-black focus:bg-white focus:ring-4 focus:ring-yamaha-red/10 outline-none transition-all text-[13px]" 
                                                />
                                              </td>
                                              <td className="px-3 py-5 border-r border-black/5 bg-white group-hover:bg-transparent">
                                                <input 
                                                  type="number" 
                                                  defaultValue={item.compromiseScore}
                                                  className="w-full h-10 bg-yamaha-gray/30 border-none rounded-xl text-center font-bold text-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-200 outline-none transition-all text-sm" 
                                                />
                                              </td>
                                              <td className="px-4 py-5 border-r border-black/5 text-center font-black font-mono text-yamaha-red bg-yamaha-red/[0.02] text-sm">
                                                {totalRow.toFixed(2)}
                                              </td>
                                              <td className="px-4 py-5 border-r border-black/5 bg-white group-hover:bg-transparent">
                                                 <input 
                                                    type="text" 
                                                    placeholder="..."
                                                    defaultValue={item.remark}
                                                    className="w-full h-10 px-4 bg-yamaha-gray/30 border-none rounded-xl text-xs outline-none focus:bg-white focus:ring-4 focus:ring-black/5 transition-all"
                                                 />
                                              </td>
                                              <td className="px-4 py-5 text-center">
                                                {index === 0 ? (
                                                  <button 
                                                    onClick={() => setBulkImportData(prev => prev.filter(p => p.dealer.id !== dealerId))}
                                                    className="w-10 h-10 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all hover:scale-110 active:scale-95 mx-auto"
                                                    title={t('removeDealer')}
                                                  >
                                                    <Trash2 size={18} />
                                                  </button>
                                                ) : null}
                                              </td>
                                            </tr>
                                          );
                                        })}
                                        {/* Row for Dealer Subtotal */}
                                        <tr className="bg-yamaha-red/5 border-b-2 border-b-yamaha-black/5">
                                          <td colSpan={6} className="px-8 py-3 text-right">
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-yamaha-black/60">
                                              {lang === 'th' ? `คะแนนรวม ${firstItem.dealer.name} :` : `Total Score ${firstItem.dealer.name} :`}
                                            </span>
                                          </td>
                                          <td className="px-4 py-3 text-center bg-yamaha-red text-white font-black font-mono text-base shadow-sm">
                                            {dealerSubtotal.toFixed(2)}
                                          </td>
                                          <td colSpan={2}></td>
                                        </tr>
                                      </React.Fragment>
                                    );
                                  })}
                                </tbody>
                              </table>
                          </div>
                        </div>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          {/* Metadata & Dealer Selection */}
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                             <div className="lg:col-span-1 card-premium p-8 bg-white border border-black/5 shadow-xl rounded-3xl space-y-6">
                                <h4 className="font-display font-black text-lg text-yamaha-black flex items-center gap-2">
                                   <div className="w-2 h-6 bg-yamaha-red rounded-full" />
                                   {t('evaluationHeader')}
                                </h4>
                                
                                <div className="space-y-4">
                                   <div className="space-y-2">
                                      <label className="micro-label">{t('fiscalYear')}</label>
                                      <select 
                                         value={selectedYear}
                                         onChange={(e) => setSelectedYear(e.target.value)}
                                         className="input-premium w-full cursor-pointer"
                                      >
                                         <option>B.E. 2567</option>
                                         <option>B.E. 2568</option>
                                      </select>
                                   </div>
                                   <div className="space-y-2">
                                      <label className="micro-label">{t('auditPhase')}</label>
                                      <select 
                                         value={selectedPeriod}
                                         onChange={(e) => setSelectedPeriod(e.target.value)}
                                         className="input-premium w-full cursor-pointer"
                                      >
                                         <option>Phase 01</option>
                                         <option>Phase 02</option>
                                      </select>
                                   </div>
                                   <div className="grid grid-cols-2 gap-4">
                                      <div className="space-y-2">
                                         <label className="micro-label">{t('startDate')}</label>
                                         <input 
                                            type="date" 
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                            className="input-premium w-full cursor-pointer text-xs" 
                                         />
                                      </div>
                                      <div className="space-y-2">
                                         <label className="micro-label">{t('endDate')}</label>
                                         <input 
                                            type="date" 
                                            value={endDate}
                                            onChange={(e) => setEndDate(e.target.value)}
                                            className="input-premium w-full cursor-pointer text-xs" 
                                         />
                                      </div>
                                   </div>
                                </div>
                             </div>

                             <div className="lg:col-span-2 card-premium p-8 bg-white border border-black/5 shadow-xl rounded-3xl space-y-6">
                                <div className="flex items-center justify-between">
                                   <h4 className="font-display font-black text-lg text-yamaha-black flex items-center gap-2">
                                      <div className="w-2 h-6 bg-yamaha-red rounded-full" />
                                      {t('regionalSelector')}
                                   </h4>
                                   <span className="micro-label bg-yamaha-red/10 text-yamaha-red px-3 py-1 rounded-full">{formDealers.length} {t('selected')}</span>
                                </div>

                                <div className="grid grid-cols-3 gap-6">
                                   <div className="space-y-2">
                                      <label className="micro-label">{t('region')}</label>
                                      <select 
                                         value={selectedRegion}
                                         onChange={(e) => {
                                            setSelectedRegion(e.target.value);
                                            setSelectedArea('All');
                                         }}
                                         className="input-premium w-full cursor-pointer"
                                      >
                                         <option>All Systems</option>
                                         {Array.from(new Set(MOCK_DEALERS.map(d => d.region))).map(r => <option key={r} value={r}>{r}</option>)}
                                      </select>
                                   </div>
                                   <div className="space-y-2">
                                      <label className="micro-label">{t('zone')}</label>
                                      <select 
                                         value={selectedArea}
                                         onChange={(e) => setSelectedArea(e.target.value)}
                                         className="input-premium w-full cursor-pointer"
                                      >
                                         <option>All Sections</option>
                                         {Array.from(new Set(MOCK_DEALERS.filter(d => selectedRegion === 'All' || d.region === selectedRegion).map(d => d.area))).map(a => <option key={a} value={a}>{a}</option>)}
                                      </select>
                                   </div>
                                   <div className="space-y-2">
                                      <label className="micro-label">{t('addDealer')}</label>
                                      <div className="relative group">
                                         <select 
                                            onChange={(e) => {
                                               const dealer = MOCK_DEALERS.find(d => d.id === e.target.value);
                                               if (dealer && !formDealers.find(fd => fd.id === dealer.id)) {
                                                  setFormDealers([...formDealers, dealer]);
                                                   const newEntries: any[] = [];
                                                   scoringCriteria.forEach(cat => {
                                                      cat.topics.forEach(topic => {
                                                         newEntries.push({
                                                            id: `${dealer.id}-${topic.id}`,
                                                            dealer: dealer,
                                                            category: ` ${topic.label}`,
                                                            fullScore: topic.maxScore,
                                                            obtainedScore: 0,
                                                            compromiseScore: 0,
                                                            remark: ''
                                                         });
                                                      });
                                                   });
                                                   setFormEntries([...formEntries, ...newEntries]);
                                               }
                                               e.target.value = "";
                                            }}
                                            value=""
                                            className="input-premium w-full pr-12 cursor-pointer appearance-none"
                                         >
                                            <option value="" disabled>+ System Catalog...</option>
                                            {MOCK_DEALERS
                                               .filter(d => !formDealers.find(fd => fd.id === d.id))
                                               .filter(d => (selectedRegion === 'All' || d.region === selectedRegion))
                                               .filter(d => (selectedArea === 'All' || d.area === selectedArea))
                                               .map(d => (
                                                  <option key={d.id} value={d.id}>{d.code} | {d.name}</option>
                                               ))}
                                         </select>
                                         <PlusSquare className="absolute right-4 top-1/2 -translate-y-1/2 text-yamaha-red opacity-40 group-hover:opacity-100 transition-opacity pointer-events-none" size={20} />
                                      </div>
                                   </div>
                                </div>

                                {formDealers.length > 0 && (
                                   <div className="pt-6 border-t border-black/5 space-y-4">
                                      <p className="micro-label">{t('pipeline')}</p>
                                      <div className="flex flex-wrap gap-2">
                                         {formDealers.map((d, idx) => (
                                            <button 
                                               key={d.id}
                                               onClick={() => setCurrentDealerIndex(idx)}
                                               className={cn(
                                                  "px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-3 active:scale-95 shadow-sm hover:shadow-md",
                                                  currentDealerIndex === idx 
                                                     ? "bg-yamaha-black text-white ring-4 ring-yamaha-black/10" 
                                                     : "bg-yamaha-gray/50 text-black/40 hover:bg-yamaha-gray"
                                               )}
                                            >
                                               <span className="opacity-40 font-mono font-normal">[{d.region}]</span>
                                               {d.name}
                                               <div 
                                                  onClick={(e) => {
                                                     e.stopPropagation();
                                                     const newDealers = formDealers.filter(fd => fd.id !== d.id);
                                                     setFormDealers(newDealers);
                                                     if (currentDealerIndex >= newDealers.length) {
                                                        setCurrentDealerIndex(Math.max(0, newDealers.length - 1));
                                                     }
                                                  }}
                                                  className="hover:text-yamaha-red transition-colors ml-1 p-1 hover:bg-white/10 rounded-full"
                                               >
                                                  <Trash2 size={14} />
                                               </div>
                                            </button>
                                         ))}
                                      </div>
                                   </div>
                                )}
                             </div>
                          </div>

                          {formEntries.length > 0 ? (
                            <div className="card-premium overflow-hidden border border-black/5 bg-white shadow-2xl rounded-3xl animate-in zoom-in-95 duration-500">
                              <div className="overflow-x-auto">
                                <div className="min-w-[1200px]">
                                  <table className="w-full text-left text-[11px] whitespace-nowrap border-collapse">
                                    <thead>
                                      <tr className="bg-yamaha-black text-white font-bold font-display border-b border-white/5 uppercase tracking-widest text-[10px]">
                                        <th className="px-4 py-8 border-r border-white/5 text-center w-12">{t('no')}</th>
                                        <th className="px-6 py-8 border-r border-white/5">{t('dealerIdentity')}</th>
                                        <th className="px-6 py-8 border-r border-white/5 min-w-[200px]">{t('evaluationSubject')}</th>
                                        <th className="px-4 py-8 border-r border-white/5 text-center w-24">{t('fullScore')}</th>
                                        <th className="px-4 py-8 border-r border-white/5 text-center w-28">{t('obtainedScore')}</th>
                                        <th className="px-4 py-8 border-r border-white/5 text-center w-28">{t('compromiseScore')}</th>
                                        <th className="px-4 py-8 border-r border-white/5 text-center w-28 bg-yamaha-red/20">{t('totalScore')}</th>
                                        <th className="px-6 py-8 text-center">{t('notes')}</th>
                                        <th className="px-4 py-8 text-center bg-white/5">System</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {formDealers.map((dealer, dIdx) => {
                                        const dealerRows = formEntries.filter(i => i.dealer.id === dealer.id);
                                        const dealerSubtotal = dealerRows.reduce((acc, i) => acc + (Number(i.obtainedScore) || 0) + (Number(i.compromiseScore) || 0), 0);

                                        return (
                                          <React.Fragment key={dealer.id}>
                                            {dealerRows.map((item, index) => {
                                              const totalRow = (Number(item.obtainedScore) || 0) + (Number(item.compromiseScore) || 0);
                                              return (
                                                <tr key={item.id} className={cn(
                                                  "border-b border-black/5 hover:bg-yamaha-gray/30 transition-all duration-300 group",
                                                  index === 0 && "border-t-4 border-t-yamaha-black/10"
                                                )}>
                                                  <td className="px-4 py-5 border-r border-black/5 text-center font-black text-yamaha-red bg-yamaha-gray/10 text-base">
                                                    {index === 0 ? dIdx + 1 : ""}
                                                  </td>
                                                  <td className="px-6 py-5 border-r border-black/5">
                                                    {index === 0 ? (
                                                      <div className="flex flex-col">
                                                        <span className="font-black text-yamaha-black text-[14px] leading-tight">{item.dealer.name}</span>
                                                        <span className="text-[10px] text-black/40 font-bold uppercase tracking-widest mt-1">
                                                          [{item.dealer.code}] - [{item.dealer.area}]
                                                        </span>
                                                      </div>
                                                    ) : (
                                                      <div className="w-1 h-3 bg-black/5 rounded-full ml-4" />
                                                    )}
                                                  </td>
                                                  <td className="px-6 py-5 border-r border-black/5 font-bold text-yamaha-black">
                                                    {item.category}
                                                  </td>
                                                  <td className="px-4 py-5 border-r border-black/5 text-center font-bold font-mono text-black/40 bg-yamaha-gray/5">
                                                    {item.fullScore}
                                                  </td>
                                                  <td className="px-3 py-5 border-r border-black/5 bg-white group-hover:bg-transparent">
                                                    <input 
                                                      type="number" 
                                                      value={item.obtainedScore}
                                                      onChange={(e) => {
                                                        const val = e.target.value;
                                                        setFormEntries(prev => prev.map(entry => entry.id === item.id ? { ...entry, obtainedScore: val } : entry));
                                                      }}
                                                      className="w-full h-10 bg-yamaha-gray/30 border-none rounded-xl text-center font-black text-yamaha-black focus:bg-white focus:ring-4 focus:ring-yamaha-red/10 outline-none transition-all text-[13px]" 
                                                    />
                                                  </td>
                                                  <td className="px-3 py-5 border-r border-black/5 bg-white group-hover:bg-transparent">
                                                    <input 
                                                      type="number" 
                                                      value={item.compromiseScore}
                                                      onChange={(e) => {
                                                         const val = e.target.value;
                                                         setFormEntries(prev => prev.map(entry => entry.id === item.id ? { ...entry, compromiseScore: val } : entry));
                                                      }}
                                                      className="w-full h-10 bg-yamaha-gray/30 border-none rounded-xl text-center font-bold text-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-200 outline-none transition-all text-sm" 
                                                    />
                                                  </td>
                                                  <td className="px-4 py-5 border-r border-black/5 text-center font-black font-mono text-yamaha-red bg-yamaha-red/[0.02] text-sm">
                                                    {totalRow.toFixed(2)}
                                                  </td>
                                                  <td className="px-4 py-5 border-r border-black/5 bg-white group-hover:bg-transparent">
                                                     <input 
                                                        type="text" 
                                                        placeholder="..."
                                                        value={item.remark}
                                                        onChange={(e) => {
                                                          const val = e.target.value;
                                                          setFormEntries(prev => prev.map(entry => entry.id === item.id ? { ...entry, remark: val } : entry));
                                                        }}
                                                        className="w-full h-10 px-4 bg-yamaha-gray/30 border-none rounded-xl text-xs outline-none focus:bg-white focus:ring-4 focus:ring-black/5 transition-all"
                                                     />
                                                  </td>
                                                  <td className="px-4 py-5 text-center">
                                                    {index === 0 ? (
                                                      <button 
                                                        onClick={() => {
                                                          setFormDealers(formDealers.filter(fd => fd.id !== dealer.id));
                                                          setFormEntries(formEntries.filter(fe => fe.dealer.id !== dealer.id));
                                                        }}
                                                        className="w-10 h-10 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all hover:scale-110 active:scale-95 mx-auto"
                                                        title={t('removeDealer')}
                                                      >
                                                        <Trash2 size={18} />
                                                      </button>
                                                    ) : null}
                                                  </td>
                                                </tr>
                                              );
                                            })}
                                            <tr className="bg-yamaha-red/5 border-b-2 border-b-yamaha-black/5">
                                              <td colSpan={6} className="px-8 py-3 text-right">
                                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-yamaha-black/60">
                                                  {lang === 'th' ? `คะแนนรวม ${dealer.name} :` : `Total Score ${dealer.name} :`}
                                                </span>
                                              </td>
                                              <td className="px-4 py-3 text-center bg-yamaha-red text-white font-black font-mono text-base shadow-sm">
                                                {dealerSubtotal.toFixed(2)}
                                              </td>
                                              <td colSpan={2}></td>
                                            </tr>
                                          </React.Fragment>
                                        );
                                      })}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="card-premium p-20 text-center border-dashed border-2 border-black/5 bg-white/50">
                              <Users size={48} className="mx-auto text-black/10 mb-4" />
                              <h3 className="text-lg font-bold text-black/30">กรุณาเลือก Dealer เพื่อเริ่มการบันทึกคะแนน</h3>
                              <p className="text-xs text-black/20 mt-1 uppercase tracking-widest font-black">คุณสามารถเลือกได้มากกว่า 1 Dealer ในครั้งเดียว</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              )}

            {activeView === 'eval-list' && (
              <motion.div 
                key={activeView}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-black border-l-4 border-yamaha-red pl-4 tracking-tight text-yamaha-black uppercase">
                    {t('evaluation')}
                  </h2>
                </div>

                <FilterSection 
                  t={t}
                  selectedYear={selectedYear}
                  setSelectedYear={setSelectedYear}
                  selectedPeriod={selectedPeriod}
                  setSelectedPeriod={setSelectedPeriod}
                  selectedRegion={selectedRegion}
                  setSelectedRegion={setSelectedRegion}
                  selectedArea={selectedArea}
                  setSelectedArea={setSelectedArea}
                  selectedDealer={selectedDealer}
                  setSelectedDealer={setSelectedDealer}
                  startDate={startDate}
                  setStartDate={setStartDate}
                  endDate={endDate}
                  setEndDate={setEndDate}
                  onPrint={() => window.print()}
                  onSearch={() => console.log(`Searching ${activeView}...`)}
                />

                <div className="card-premium">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-yamaha-black text-white text-[10px] uppercase tracking-[0.2em] font-black">
                          <th className="px-6 py-6 border-r border-white/5">Dealer Identity</th>
                          <th className="px-6 py-6 border-r border-white/5">Network Code</th>
                          <th className="px-6 py-6 border-r border-white/5">Operational Region</th>
                          <th className="px-6 py-6 border-r border-white/5">Cumulative Score</th>
                          <th className="px-6 py-6 border-r border-white/5">Life-cycle Status</th>
                          <th className="px-6 py-6 text-right">System Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {MOCK_EVALUATIONS
                          .map(evalu => {
                          const dealer = MOCK_DEALERS.find(d => d.id === evalu.dealerId);
                          const totalS = Object.values(evalu.scores).reduce((acc, curr: any) => acc + curr.obtainedScore, 0);
                          return (
                            <tr key={evalu.id} className="data-row text-sm">
                              <td className="px-6 py-4 font-bold">{dealer?.name}</td>
                              <td className="px-6 py-4 text-black/50 font-mono">{dealer?.code}</td>
                              <td className="px-6 py-4 text-black/50">{dealer?.region}</td>
                              <td className="px-6 py-4 font-mono font-bold">
                                <span className={cn(totalS > 450 ? "text-green-600" : "text-amber-600")}>
                                  {totalS.toFixed(2)}
                                </span>
                                <span className="text-[10px] text-black/30 font-normal ml-1">/ 500</span>
                              </td>
                              <td className="px-6 py-4">
                                <StatusBadge status={evalu.status} />
                              </td>
                              <td className="px-6 py-4 text-right">
                                <button 
                                  onClick={() => { setSelectedEvaluation(evalu); setActiveView('evaluation'); }}
                                  className="text-yamaha-red hover:bg-yamaha-red/5 px-4 py-2 rounded-xl transition-all font-black text-xs uppercase tracking-widest"
                                >
                                  {lang === 'th' ? (evalu.status === 'Draft' ? 'แก้ไขร่าง' : 'พิจารณา') : (evalu.status === 'Draft' ? 'Edit Draft' : 'Review')}
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeView === 'total-score' && (
              <motion.div 
                key="total-score"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <FilterSection 
                  t={t}
                  selectedYear={selectedYear}
                  setSelectedYear={setSelectedYear}
                  selectedPeriod={selectedPeriod}
                  setSelectedPeriod={setSelectedPeriod}
                  selectedRegion={selectedRegion}
                  setSelectedRegion={setSelectedRegion}
                  selectedArea={selectedArea}
                  setSelectedArea={setSelectedArea}
                  selectedDealer={selectedDealer}
                  setSelectedDealer={setSelectedDealer}
                  startDate={startDate}
                  setStartDate={setStartDate}
                  endDate={endDate}
                  setEndDate={setEndDate}
                  onPrint={() => window.print()} 
                  onSearch={() => console.log("Searching total scores...")}
                />

                {/* Report Header Content */}
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-yamaha-black">
                    {t('reportSummary')} {selectedYear} ช่วงที่ {selectedPeriod} ({lang === 'th' ? '1 มกราคม - 30 มิถุนายน' : '1 Jan - 30 Jun'} {Number(selectedYear)})
                  </h2>
                  <p className="text-red-600 font-bold text-xs uppercase">4 / Regis &gt;&gt; 1 Jan - 15 May 2024</p>
                </div>

                {/* Report Table */}
                <div className="card-premium overflow-hidden border border-black/10 shadow-xl bg-white rounded-2xl">
                  <div className="overflow-x-auto max-h-[700px]">
                    <div className="min-w-[2200px]">
                      <table className="w-full text-left text-[9px] whitespace-nowrap border-collapse">
                      <thead className="sticky top-0 z-10">
                        <tr className="bg-[#B6D7EA] text-yamaha-black font-bold border-b border-black/20 text-center">
                          <th className="px-2 py-3 border-r border-black/10" rowSpan={2}>No</th>
                          <th className="px-3 py-3 border-r border-black/10" rowSpan={2}>MC_CODE</th>
                          <th className="px-3 py-3 border-r border-black/10" rowSpan={2}>OW_CODE</th>
                          <th className="px-3 py-3 border-r border-black/10" rowSpan={2}>Area</th>
                          <th className="px-3 py-3 border-r border-black/10" rowSpan={2}>Group</th>
                          <th className="px-3 py-3 border-r border-black/10" rowSpan={2}>Class</th>
                          <th className="px-6 py-3 border-r border-black/10" rowSpan={2}>COMPANY</th>
                          <th className="px-6 py-3 border-r border-black/10" rowSpan={2}>{t('province')}</th>
                          <th className="px-4 py-2 border-r border-black/10" colSpan={5}>{t('compliance')}</th>
                          <th className="px-4 py-2 border-r border-black/10" colSpan={5}>{t('satisfaction')}</th>
                          <th className="px-4 py-2 border-r border-black/10" colSpan={5}>{t('brandIdentity')}</th>
                          <th className="px-4 py-2 border-r border-black/10" colSpan={4}>{t('spareParts')}</th>
                          <th className="px-4 py-2 border-r border-black/10" colSpan={9}>{t('service')}</th>
                          <th className="px-3 py-3 border-r border-black/10" rowSpan={2}>{lang === 'th' ? 'คะแนนรวมทั้งหมด' : 'Grand Total'}</th>
                          <th className="px-4 py-3" rowSpan={2}>Grade YFS 2024</th>
                        </tr>
                        <tr className="bg-[#B6D7EA] text-yamaha-black font-bold border-b border-black/20 text-[8px] text-center">
                          {/* ปฏิบัติตามโครงการ */}
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">การปฏิบัติ<br/>ตามโครงการ</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">สัดส่วนยอด<br/>จดทะเบียน</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">การเงิน (10)</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">การตลาด<br/>ในพื้นที่ (40)</th>
                          <th className="px-1.5 py-2 border-r border-black/10 font-bold bg-[#E0F2FE]">STD<br/>คะแนนรวม</th>
                          
                          {/* ความพึงพอใจลูกค้า */}
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">Telephone<br/>Survey</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">รายงาน<br/>ตามจริง</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">การใช้ระบบ<br/>CS E-Survey</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">Dealer Staff<br/>Profile</th>
                          <th className="px-1.5 py-2 border-r border-black/10 font-bold bg-[#E0F2FE]">CS<br/>คะแนนรวม</th>
                          
                          {/* เอกลักษณ์ของแบรนด์ */}
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">การโชว์รถ<br/>สำเร็จรูป</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">มาตรฐาน<br/>โชว์รูมยามาฮ่า</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">มาตรฐาน<br/>การตรวจ</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">สร้าง<br/>ภาพลักษณ์ฯ</th>
                          <th className="px-1.5 py-2 border-r border-black/10 font-bold bg-[#E0F2FE]">MER<br/>คะแนนรวม</th>
                          
                          {/* ด้านอะไหล่ */}
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">การจำหน่าย<br/>อะไหล่</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">อัตรา<br/>การเข้า</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">ประสิทธิภาพ<br/>เจ้าหน้าที่</th>
                          <th className="px-1.5 py-2 border-r border-black/10 font-bold bg-[#E0F2FE]">SP<br/>คะแนนรวม</th>
                          
                          {/* ด้านบริการ */}
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">การอบรม<br/>YTA</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">เครื่องมือ<br/>ประจำศูนย์ฯ</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">การใช้<br/>Yamaha Diag</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">การลงทะเบียน<br/>บริการ</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">การลงทะเบียน<br/>Line</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">การลงทะเบียน<br/>U</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">อัตรา<br/>การกลับซ้ำ</th>
                          <th className="px-1.5 py-2 border-r border-black/10 whitespace-normal w-12">ยามาฮ่า<br/>ศูนย์รักคุณ</th>
                          <th className="px-1.5 py-2 border-r border-black/10 font-bold bg-[#E0F2FE]">SER<br/>คะแนนรวม</th>
                        </tr>
                      </thead>
                      <tbody>
                        {MOCK_DEALERS.map((dealer, index) => {
                          const evalData = MOCK_EVALUATIONS.find(e => e.dealerId === dealer.id);
                          return (
                            <tr key={dealer.id} className="border-b border-black/5 hover:bg-black/[0.02] transition-colors text-[9px]">
                              <td className="px-2 py-4 border-r border-black/5 text-center font-mono opacity-50">{index + 1}</td>
                              <td className="px-3 py-4 border-r border-black/5 font-mono text-center">{dealer.code}</td>
                              <td className="px-3 py-4 border-r border-black/5 font-mono text-center">{dealer.ownerCode}</td>
                              <td className="px-3 py-4 border-r border-black/5 text-center font-bold text-black/40">{dealer.area}</td>
                              <td className="px-3 py-4 border-r border-black/5 text-center font-bold text-black/40">{dealer.group}</td>
                              <td className="px-3 py-4 border-r border-black/5 text-center">
                                <span className="px-1.5 py-0.5 bg-black text-white text-[7px] rounded">{dealer.class}</span>
                              </td>
                              <td className="px-3 py-4 border-r border-black/5 font-bold text-yamaha-black overflow-hidden truncate max-w-[150px]">{dealer.name}</td>
                              <td className="px-3 py-4 border-r border-black/5 text-black/60">{dealer.province}</td>
                              
                              {/* ปฏิบัติตามโครงการ */}
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">15.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">35.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">10.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">40.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono font-bold bg-[#E0F2FE]/30">100.00</td>
                              
                              {/* ความพึงพอใจลูกค้า */}
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">25.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">30.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">20.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">20.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono font-bold bg-[#E0F2FE]/30">95.00</td>

                              {/* เอกลักษณ์ของแบรนด์ */}
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">30.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">20.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">30.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">20.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono font-bold bg-[#E0F2FE]/30">100.00</td>

                              {/* ด้านอะไหล่ */}
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">45.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">25.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">23.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono font-bold bg-[#E0F2FE]/30">93.00</td>

                              {/* ด้านบริการ */}
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">29.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">5.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">10.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">5.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">3.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">5.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">27.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono">5.00</td>
                              <td className="px-1.5 py-4 border-r border-black/5 text-right font-mono font-bold bg-[#E0F2FE]/30">91.00</td>

                              <td className="px-1.5 py-4 border-r border-black/5 text-center font-black font-mono text-yamaha-red bg-red-50 text-xs text-[11px]">
                                {evalData?.status === 'Approved' ? '479.00' : '0.00'}
                              </td>
                              <td className="px-4 py-4 font-bold text-center">{evalData?.status === 'Approved' ? 'Five Stars' : '-'}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

            {['service', 'identity', 'spare-parts', 'satisfaction'].includes(activeView) && (
              <motion.div 
                key={activeView}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h2 className="text-3xl font-black text-yamaha-black tracking-tighter capitalize">{activeView.replace('-', ' ')}</h2>
                    <p className="text-black/40 font-medium">Evaluation and analytics for {activeView.replace('-', ' ')} standards.</p>
                  </div>
                </div>

                <FilterSection 
                  t={t}
                  selectedYear={selectedYear}
                  setSelectedYear={setSelectedYear}
                  selectedPeriod={selectedPeriod}
                  setSelectedPeriod={setSelectedPeriod}
                  selectedRegion={selectedRegion}
                  setSelectedRegion={setSelectedRegion}
                  selectedArea={selectedArea}
                  setSelectedArea={setSelectedArea}
                  selectedDealer={selectedDealer}
                  setSelectedDealer={setSelectedDealer}
                  startDate={startDate}
                  setStartDate={setStartDate}
                  endDate={endDate}
                  setEndDate={setEndDate}
                  onPrint={() => window.print()} 
                  onSearch={() => console.log(`Searching ${activeView}...`)}
                />

                <div className="card-premium p-12 flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 bg-yamaha-gray/50 rounded-full flex items-center justify-center text-black/20">
                    <LayoutDashboard size={40} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight capitalize">
                      Coming Soon
                    </h2>
                    <p className="text-black/40 max-w-sm mx-auto mt-2">
                      This module is currently being calibrated. The data structure for this section will follow the same premium standards as the Sales & Activity module.
                    </p>
                  </div>
                  <button className="btn-primary" onClick={() => setActiveView('dashboard')}>Return to Dashboard</button>
                </div>
              </motion.div>
            )}

            {activeView === 'history' && (
              <motion.div 
                key="history"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h2 className="text-3xl font-black text-yamaha-black tracking-tighter uppercase">System Audit History</h2>
                    <p className="text-black/40 font-medium font-sans">Blockchain-verified historical logs for all network evaluations.</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="btn-secondary flex items-center gap-2"><Download size={16} /> Export Logs</button>
                  </div>
                </div>

                <div className="card-premium p-0 border border-black/5 bg-white shadow-2xl rounded-3xl overflow-hidden">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-yamaha-black text-white text-[10px] uppercase font-black tracking-widest">
                        <th className="px-8 py-6 border-r border-white/5">Timestamp</th>
                        <th className="px-8 py-6 border-r border-white/5">Administrator</th>
                        <th className="px-8 py-6 border-r border-white/5">Dealer Context</th>
                        <th className="px-8 py-6 border-r border-white/5">Action Performance</th>
                        <th className="px-8 py-6 text-right">System Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { time: '2024-05-12 09:45:12', user: 'Maneerat R.', dealer: 'Siam Motor (TH-0012)', action: 'Score Authorization', score: '+457.00', status: 'Success' },
                        { time: '2024-05-12 08:30:45', user: 'System Bot', dealer: 'Northen Star (TH-0089)', action: 'Bulk Sync (S3)', score: 'N/A', status: 'Processed' },
                        { time: '2024-05-11 17:12:00', user: 'Admin User', dealer: 'Rayong Rider (TH-0044)', action: 'Draft Preservation', score: 'Draft', status: 'Saved' },
                        { time: '2024-05-11 14:20:10', user: 'Maneerat R.', dealer: 'BKK Speed (TH-0102)', action: 'Policy Override', score: '+5.00 Adj', status: 'Pending' },
                      ].map((log, i) => (
                        <tr key={i} className="border-b border-black/5 hover:bg-yamaha-gray/30 transition-all group">
                          <td className="px-8 py-5 font-mono text-[11px] text-black/40">{log.time}</td>
                          <td className="px-8 py-5 font-bold text-yamaha-black">{log.user}</td>
                          <td className="px-8 py-5">
                            <div className="flex flex-col">
                              <span className="font-bold text-xs">{log.dealer}</span>
                              <span className="micro-label opacity-40">Operational Trace: {Math.random().toString(16).substring(7).toUpperCase()}</span>
                            </div>
                          </td>
                          <td className="px-8 py-5">
                            <span className="px-3 py-1 bg-yamaha-red/5 text-yamaha-red rounded-lg text-[10px] font-black uppercase tracking-tight">{log.action}</span>
                            <span className="ml-3 font-mono font-black text-black/60">{log.score}</span>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <span className={cn(
                              "text-[10px] font-black uppercase tracking-widest",
                              log.status === 'Success' ? "text-green-500" : log.status === 'Pending' ? "text-amber-500" : "text-blue-500"
                            )}>{log.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeView === 'form-builder' && (
              <motion.div 
                key="form-builder"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h2 className="text-3xl font-black text-yamaha-black tracking-tighter uppercase">{t('formBuilder')}</h2>
                    <p className="text-black/40 font-medium">Design and structure evaluation frameworks across the network.</p>
                  </div>
                  <div className="flex gap-4">
                    <button className="btn-secondary flex items-center gap-2"><Save size={18} /> {lang === 'th' ? 'บันทึกแม่แบบ' : 'Save Template'}</button>
                    <button 
                      className="btn-primary flex items-center gap-2 shadow-xl shadow-yamaha-red/20"
                      onClick={() => {
                        const newId = `cat-${Date.now()}`;
                        setScoringCriteria([...scoringCriteria, { id: newId, label: 'หมวดหมู่ใหม่', topics: [] }]);
                      }}
                    >
                      <PlusSquare size={18} /> {lang === 'th' ? 'เพิ่มหัวข้อหลัก' : 'Add New Category'}
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  {scoringCriteria.map((category) => (
                    <div key={category.id} className="card-premium p-8 bg-white border border-black/5 shadow-2xl rounded-3xl relative group">
                      <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="w-8 h-8 rounded-full bg-yamaha-gray flex items-center justify-center text-black/30 hover:text-red-500 transition-colors"
                          onClick={() => setScoringCriteria(scoringCriteria.filter(c => c.id !== category.id))}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                          <input 
                            type="text" 
                            value={category.label}
                            onChange={(e) => {
                              setScoringCriteria(scoringCriteria.map(c => c.id === category.id ? { ...c, label: e.target.value } : c));
                            }}
                            className="text-xl font-black font-display text-yamaha-black bg-transparent border-b-2 border-transparent focus:border-yamaha-red outline-none px-1 py-1 w-full max-w-md"
                          />
                          <div className="bg-yamaha-red/10 px-3 py-1 rounded-full">
                            <span className="text-xs font-black text-yamaha-red">
                              Total: {category.topics.reduce((acc, t) => acc + t.maxScore, 0)} pts
                            </span>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {category.topics.map((topic) => (
                            <div key={topic.id} className="flex items-center gap-4 p-4 bg-yamaha-gray/30 rounded-2xl border border-black/5 group/topic">
                              <div className="flex-1">
                                <input 
                                  type="text" 
                                  value={topic.label}
                                  onChange={(e) => {
                                    const newTopics = category.topics.map(t => t.id === topic.id ? { ...t, label: e.target.value } : t);
                                    setScoringCriteria(scoringCriteria.map(c => c.id === category.id ? { ...c, topics: newTopics } : c));
                                  }}
                                  className="w-full bg-transparent border-none font-bold text-sm outline-none"
                                />
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-[10px] font-black uppercase text-black/30">Max Score:</span>
                                <input 
                                  type="number" 
                                  value={topic.maxScore}
                                  onChange={(e) => {
                                    const newTopics = category.topics.map(t => t.id === topic.id ? { ...t, maxScore: Number(e.target.value) } : t);
                                    setScoringCriteria(scoringCriteria.map(c => c.id === category.id ? { ...c, topics: newTopics } : c));
                                  }}
                                  className="w-16 h-8 bg-white rounded-lg text-center font-black text-xs outline-none border border-black/5"
                                />
                                <button className="p-2 text-black/10 hover:text-red-500 transition-colors"
                                  onClick={() => {
                                    const newTopics = category.topics.filter(t => t.id !== topic.id);
                                    setScoringCriteria(scoringCriteria.map(c => c.id === category.id ? { ...c, topics: newTopics } : c));
                                  }}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          ))}

                          <button 
                            className="w-full py-4 border-2 border-dashed border-black/5 rounded-2xl text-black/20 hover:text-yamaha-red hover:border-yamaha-red/20 transition-all font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2"
                            onClick={() => {
                              const newTopic = { id: `topic-${Date.now()}`, label: 'หัวข้อย่อยใหม่', maxScore: 0 };
                              const newTopics = [...category.topics, newTopic];
                              setScoringCriteria(scoringCriteria.map(c => c.id === category.id ? { ...c, topics: newTopics } : c));
                            }}
                          >
                            <PlusSquare size={14} />
                             {lang === 'th' ? 'เพิ่มหัวข้อย่อย' : 'Add Sub-topic'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="py-10 border-4 border-dashed border-yamaha-gray rounded-[40px] flex flex-col items-center justify-center text-black/20 space-y-4">
                    <LayoutDashboard size={48} />
                    <div className="text-center">
                      <p className="font-black uppercase tracking-[0.2em] text-xs">Grand Total Weightage</p>
                      <h4 className="text-5xl font-black text-yamaha-black mt-2">
                        {scoringCriteria.reduce((acc, c) => acc + c.topics.reduce((tAcc, t) => tAcc + t.maxScore, 0), 0)} / 100
                      </h4>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeView === 'scoring-criteria' && (
              <motion.div 
                key="scoring-criteria"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h2 className="text-3xl font-black text-yamaha-black tracking-tighter uppercase">{t('scoring')}</h2>
                    <p className="text-black/40 font-medium">Standardized weightage and logic for the Yamaha Five Star rating.</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="btn-primary flex items-center gap-2" onClick={() => setActiveView('form-builder')}>
                      <Edit2 size={18} /> {lang === 'th' ? 'แก้ไขเกณฑ์' : 'Edit Criteria'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {scoringCriteria.map((cat, i) => (
                    <div key={cat.id} className="card-premium p-8 bg-white border border-black/5 shadow-xl rounded-3xl relative overflow-hidden group">
                      <div className={cn("absolute top-0 right-0 w-24 h-24 rounded-full -translate-y-12 translate-x-12 blur-3xl opacity-10 transition-opacity group-hover:opacity-30 bg-yamaha-red")} />
                      <div className="relative z-10 space-y-4">
                        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg bg-yamaha-black")}>
                          {i === 0 ? <TrendingUp /> : i === 1 ? <Settings /> : i === 2 ? <Download /> : <Star />}
                        </div>
                        <h4 className="font-display font-black text-xs uppercase tracking-widest truncate">{cat.label}</h4>
                        <div className="flex items-baseline gap-1">
                          <span className="text-4xl font-black">{cat.topics.reduce((a, b) => a + b.maxScore, 0)}</span>
                          <span className="text-[10px] font-bold text-black/30">MAX</span>
                        </div>
                        <div className="pt-4 border-t border-black/5">
                          <div className="w-full bg-yamaha-gray h-1.5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${(cat.topics.reduce((a, b) => a + b.maxScore, 0) / 100) * 100}%` }}
                              className="h-full bg-yamaha-red" 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="card-premium p-10 bg-white border border-black/5 shadow-2xl rounded-[40px] space-y-10">
                   <div className="flex items-center justify-between border-b border-black/5 pb-8">
                     <h3 className="text-xl font-display font-black text-yamaha-black uppercase tracking-tight flex items-center gap-3">
                       <div className="w-2 h-8 bg-yamaha-red rounded-full" /> 
                       {lang === 'th' ? 'รายละเอียดเกณฑ์การให้คะแนน' : 'Detailed weightage logic'}
                     </h3>
                   </div>
                   
                   <div className="space-y-12">
                      {scoringCriteria.map((category) => (
                        <div key={category.id} className="space-y-6">
                           <div className="flex items-center gap-4">
                              <h4 className="font-black text-lg text-yamaha-black uppercase tracking-tight">{category.label}</h4>
                              <div className="h-px flex-1 bg-black/5" />
                              <span className="text-sm font-black text-yamaha-red bg-yamaha-red/10 px-3 py-1 rounded-full">
                                {category.topics.reduce((a, b) => a + b.maxScore, 0)} Pts
                              </span>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {category.topics.map((topic) => (
                                <div key={topic.id} className="flex items-center justify-between p-4 bg-yamaha-gray rounded-2xl border border-black/5">
                                   <span className="text-xs font-bold text-black/60">{topic.label}</span>
                                   <div className="flex items-center gap-3">
                                      <span className="font-mono font-black text-yamaha-black">{topic.maxScore}</span>
                                      <div className="w-1 h-4 bg-yamaha-red/20 rounded-full" />
                                   </div>
                                </div>
                              ))}
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              </motion.div>
            )}
            {activeView === 'dealers' && (
              <motion.div 
                key="dealers"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-premium"
              >
                <div className="p-8 border-b border-black/5 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Dealer Directory</h2>
                    <p className="text-black/40">Manage and view all registered Yamaha dealers.</p>
                  </div>
                  <button className="btn-primary flex items-center gap-2">
                    <Users size={18} /> Add New Dealer
                  </button>
                </div>
                <div className="overflow-x-auto">
                   <div className="min-w-[900px]">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-yamaha-gray/30 text-[10px] uppercase tracking-widest font-bold">
                          <th className="px-6 py-4">Dealer Name</th>
                          <th className="px-6 py-4">Code</th>
                          <th className="px-6 py-4">Area / Region</th>
                          <th className="px-6 py-4">Class</th>
                          <th className="px-6 py-4">Group</th>
                          <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {MOCK_DEALERS.map(dealer => (
                          <tr key={dealer.id} className="data-row text-sm">
                            <td className="px-6 py-4 font-bold">{dealer.name}</td>
                            <td className="px-6 py-4 text-black/50 font-mono">{dealer.code}</td>
                            <td className="px-6 py-4 text-black/50">
                              <span className="font-bold text-black">{dealer.area}</span>
                              <span className="mx-2 opacity-30 text-[10px]">|</span>
                              {dealer.region}
                            </td>
                            <td className="px-6 py-4">
                               <span className="px-2 py-0.5 bg-black text-white text-[10px] font-bold rounded">{dealer.class}</span>
                            </td>
                            <td className="px-6 py-4 font-bold">{dealer.group}</td>
                            <td className="px-6 py-4 text-right">
                              <button className="text-black hover:text-yamaha-red transition-colors p-2">
                                <Settings size={18} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
            </motion.div>
          )}

            {activeView === 'admin-import' && (
              <motion.div 
                key="admin-import"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h2 className="text-3xl font-black text-yamaha-black tracking-tighter uppercase">Admin: Historical Data Import</h2>
                    <p className="text-black/40 font-medium">Input and migrate historical performance data for multiple dealers simultaneously.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-yamaha-red/10 px-4 py-2 rounded-xl flex items-center gap-2 text-yamaha-red font-black text-[10px] uppercase tracking-widest border border-yamaha-red/20">
                      <Users size={14} /> {adminSelectedDealers.length} Dealers Selected
                    </div>
                    <button className="btn-primary flex items-center gap-2 shadow-xl shadow-yamaha-red/20 group">
                      <FileUp size={18} className="group-hover:bounce-y" /> {lang === 'th' ? 'นำเข้าจาก Excel (หลาย Dealer)' : 'Import Bulk Excel (Multi-Dealer)'}
                    </button>
                  </div>
                </div>

                <div className="card-premium p-8 bg-white border border-black/5 shadow-2xl rounded-[2.5rem]">
                   <div className="grid grid-cols-12 gap-8 mb-8">
                      <div className="col-span-3 space-y-2">
                         <label className="text-[10px] font-black text-black/30 uppercase tracking-widest pl-1">{t('fiscalYear')}</label>
                         <select 
                           value={adminFiscalYear}
                           onChange={(e) => setAdminFiscalYear(e.target.value)}
                           className="w-full bg-yamaha-gray/30 border-none rounded-2xl py-4 px-4 font-black text-sm shadow-sm focus:ring-2 focus:ring-yamaha-red/20 appearance-none"
                         >
                            <option value="2022">2565 (2022)</option>
                            <option value="2023">2566 (2023)</option>
                            <option value="2024">2567 (2024)</option>
                         </select>
                      </div>

                      <div className="col-span-9 space-y-2">
                         <div className="flex items-center justify-between pl-1">
                            <label className="text-[10px] font-black text-black/30 uppercase tracking-widest">{t('dealerIdentity')} Selection</label>
                            <button 
                              onClick={() => {
                                if (adminSelectedDealers.length === MOCK_DEALERS.length) {
                                  setAdminSelectedDealers([]);
                                } else {
                                  setAdminSelectedDealers(MOCK_DEALERS.map(d => d.id));
                                }
                              }}
                              className="text-[9px] font-black uppercase text-yamaha-red hover:underline"
                            >
                               {adminSelectedDealers.length === MOCK_DEALERS.length ? 'Deselect All' : 'Select All Dealers'}
                            </button>
                         </div>
                         <div className="bg-yamaha-gray/20 rounded-3xl p-4 border border-black/5 max-h-[160px] overflow-y-auto custom-scrollbar">
                            <div className="grid grid-cols-3 gap-3">
                               {MOCK_DEALERS.map(d => (
                                 <label 
                                   key={d.id} 
                                   className={cn(
                                     "flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all border border-transparent",
                                     adminSelectedDealers.includes(d.id) ? "bg-white border-yamaha-red/20 shadow-md" : "hover:bg-white/50"
                                   )}
                                 >
                                    <input 
                                       type="checkbox"
                                       checked={adminSelectedDealers.includes(d.id)}
                                       onChange={(e) => {
                                          if (e.target.checked) {
                                             setAdminSelectedDealers(prev => [...prev, d.id]);
                                          } else {
                                             setAdminSelectedDealers(prev => prev.filter(id => id !== d.id));
                                          }
                                       }}
                                       className="w-4 h-4 rounded border-black/10 text-yamaha-red focus:ring-yamaha-red selection-none"
                                    />
                                    <div className="flex flex-col overflow-hidden">
                                       <span className="text-xs font-black truncate">{d.name}</span>
                                       <span className="text-[10px] font-bold text-black/30">{d.code}</span>
                                    </div>
                                 </label>
                               ))}
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="relative mb-12">
                      <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-black/5"></div>
                      </div>
                      <div className="relative flex justify-center">
                        <span className="bg-white px-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/20 italic">Manual Entry: Individual Score Mapping</span>
                      </div>
                   </div>

                   <div className="space-y-6">
                      {adminSelectedDealers.length > 0 ? (
                        <div className="card-premium overflow-hidden border border-black/5 bg-white shadow-2xl rounded-3xl animate-in zoom-in-95 duration-500">
                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-[11px] border-collapse">
                              <thead>
                                <tr className="bg-yamaha-black text-white font-bold uppercase tracking-widest text-[9px]">
                                  <th className="px-6 py-6 border-r border-white/5">Dealer Identity</th>
                                  {scoringCriteria.map(cat => (
                                    cat.topics.map(topic => (
                                    <th key={topic.id} className="px-4 py-6 border-r border-white/5 text-center min-w-[120px]">{topic.label}</th>
                                 )) ))}
                                  <th className="px-6 py-6 text-center bg-white/5">Grand Total</th>
                                </tr>
                              </thead>
                              <tbody>
                                {adminSelectedDealers.map((dealerId) => {
                                  const dealer = MOCK_DEALERS.find(d => d.id === dealerId);
                                  if (!dealer) return null;
                                  
                                  const scores = adminImportScores[dealerId] || {};
                                  const dealerTotal = scoringCriteria.reduce((acc, cat) => acc + cat.topics.reduce((tacc, topic) => tacc + (Number(scores[topic.id]) || 0), 0), 0);

                                  return (
                                    <tr key={dealerId} className="border-b border-black/5 hover:bg-yamaha-gray/20 transition-all group">
                                      <td className="px-6 py-4 border-r border-black/5">
                                        <div className="flex flex-col">
                                          <span className="font-black text-yamaha-black uppercase tracking-tight">{dealer.name}</span>
                                          <span className="text-[10px] font-bold text-black/30">Network ID: {dealer.code}</span>
                                        </div>
                                      </td>
                                      {scoringCriteria.map(cat => (
                                         cat.topics.map(topic => (
                                        <td key={topic.id} className="px-3 py-4 border-r border-black/5 bg-white group-hover:bg-transparent">
                                          <div className="relative">
                                            <input 
                                              type="number" 
                                              value={scores[topic.id] || ''}
                                              onChange={(e) => {
                                                const val = e.target.value;
                                                setAdminImportScores(prev => ({
                                                  ...prev,
                                                  [dealerId]: {
                                                    ...(prev[dealerId] || {}),
                                                    [topic.id]: val
                                                  }
                                                }));
                                              }}
                                              placeholder="0"
                                              className="w-full h-10 bg-yamaha-gray/30 border-none rounded-xl text-center font-black text-yamaha-black focus:bg-white focus:ring-4 focus:ring-yamaha-red/10 outline-none transition-all text-sm" 
                                            />
                                            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[8px] font-black text-black/20 uppercase">pts</span>
                                          </div>
                                        </td>
                                   )) ))}
                                      <td className="px-6 py-4 text-center font-black text-yamaha-red bg-yamaha-red/[0.02] text-sm italic">
                                        {dealerTotal.toFixed(2)}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ) : (
                        <div className="py-20 text-center bg-yamaha-gray/10 rounded-[2.5rem] border-2 border-dashed border-black/5">
                          <Users className="mx-auto text-black/10 mb-4" size={48} />
                          <p className="text-black/40 font-black uppercase tracking-[0.2em] text-[10px]">Select Network Dealers at the top to begin individual score mapping</p>
                        </div>
                      )}

                      <div className="pt-8 flex flex-col items-center gap-6">
                         <div className="flex items-start gap-4 p-4 bg-yamaha-red/5 border border-yamaha-red/20 rounded-2xl max-w-2xl">
                            <AlertCircle className="text-yamaha-red shrink-0" size={20} />
                            <div className="text-left">
                               <p className="text-[11px] font-black uppercase text-yamaha-red tracking-wider mb-1">Bulk Excel Import Protocol</p>
                               <p className="text-[10px] font-bold text-yamaha-black/60 leading-relaxed">
                                  Your Excel file must contain a <span className="text-yamaha-red">"DealerCode"</span> column to automatically map scores to respective network partners. Multiple dealers can be updated in a single file upload.
                               </p>
                            </div>
                         </div>
                         <button className="px-12 py-5 bg-yamaha-black text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-yamaha-red transition-all shadow-2xl hover:shadow-yamaha-red/40 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed" disabled={adminSelectedDealers.length === 0}>
                            {lang === 'th' ? `บันทึกข้อมูลย้อนหลังสำหรับ ${adminSelectedDealers.length} ผู้จำหน่าย` : `Save Historical Data for ${adminSelectedDealers.length} Dealers`}
                         </button>
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-8 pb-12">
                   <div className="card-premium p-8 bg-white border border-black/5 shadow-xl rounded-3xl">
                      <h3 className="font-black text-lg mb-6 flex items-center gap-2">
                         <History className="text-yamaha-red" />
                         Recent Import History
                      </h3>
                      <div className="space-y-4">
                         {[1, 2, 3].map(i => (
                           <div key={i} className="flex items-center justify-between p-4 bg-yamaha-gray/30 rounded-2xl border border-black/5 hover:bg-white transition-colors cursor-pointer group">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-green-500 shadow-sm group-hover:scale-110 transition-transform">
                                    <CircleCheck size={20} />
                                 </div>
                                 <div className="text-left">
                                    <p className="text-xs font-black text-yamaha-black">Dealer Group {i === 1 ? 'Alpha' : i === 2 ? 'Beta' : 'Gamma'} - 2566</p>
                                    <p className="text-[9px] font-bold text-black/30 italic">Imported on June 12, 2024</p>
                                 </div>
                              </div>
                              <span className="font-mono font-black text-xs text-black/40">482.00 pts</span>
                           </div>
                         ))}
                      </div>
                   </div>
                   
                   <div className="card-premium p-8 bg-yamaha-black text-white shadow-xl rounded-3xl relative overflow-hidden flex flex-col justify-center">
                      <div className="absolute -right-12 -bottom-12 opacity-10">
                         <AlertCircle size={200} />
                      </div>
                      <h3 className="font-black text-xl mb-4 text-yamaha-red font-display tracking-tight uppercase">Data Integrity Protocol</h3>
                      <p className="text-sm text-white/50 leading-relaxed font-bold italic">
                         "Historical data entry is critical for trend analysis. Please ensure all values uploaded match the physical audit records from respective years. System will flag outliers automatically."
                      </p>
                      <button className="mt-8 self-start text-[10px] font-black uppercase tracking-[0.2em] underline underline-offset-8 hover:text-yamaha-red transition-colors">
                         Download Migration Framework
                      </button>
                   </div>
                </div>
              </motion.div>
            )}



            {activeView === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-2xl mx-auto space-y-6"
              >
                <div className="card-premium p-8">
                  <h2 className="text-xl font-bold mb-6">User Profile Settings</h2>
                  <div className="space-y-4">
        <div className="flex flex-row items-center justify-between gap-6 pb-6 border-b border-black/5">
                      <div className="w-20 h-20 bg-yamaha-gray rounded-full flex items-center justify-center overflow-hidden shrink-0">
                        <UserCircle size={64} className="text-black/20" />
                      </div>
                      <div className="space-y-1 text-left">
                        <p className="font-bold text-lg">Admin User</p>
                        <p className="text-sm text-black/40">maneerat.rbt@gmail.com</p>
                        <button className="text-yamaha-red text-xs font-bold hover:underline">Change Photo</button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-1 text-left">
                          <label className="text-[10px] font-bold text-black/30 uppercase">Role</label>
                          <p className="font-bold">Global Admin</p>
                       </div>
                       <div className="space-y-1 text-left">
                          <label className="text-[10px] font-bold text-black/30 uppercase">Region Access</label>
                          <p className="font-bold italic">All Regions (Master)</p>
                       </div>
                    </div>
                  </div>
                </div>

                <div className="card-premium p-8">
                  <h2 className="text-xl font-bold mb-6">System Preferences</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <p className="font-medium">Email Notifications</p>
                       <div className="w-10 h-5 bg-yamaha-red rounded-full relative">
                          <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                       </div>
                    </div>
                    <div className="flex items-center justify-between">
                       <p className="font-medium">Automatic Score Calculation</p>
                       <div className="w-10 h-5 bg-yamaha-red rounded-full relative">
                          <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                       </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function FilterSection({ 
  showDates = true,
  onSearch,
  onPrint,
  t,
  selectedYear,
  setSelectedYear,
  selectedPeriod,
  setSelectedPeriod,
  selectedRegion,
  setSelectedRegion,
  selectedArea,
  setSelectedArea,
  selectedDealer,
  setSelectedDealer,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
}: { 
  showDates?: boolean,
  onSearch?: () => void,
  onPrint?: () => void,
  t: (key: keyof typeof TRANSLATIONS['en']) => string,
  selectedYear: string,
  setSelectedYear: (v: string) => void,
  selectedPeriod: string,
  setSelectedPeriod: (v: string) => void,
  selectedRegion: string,
  setSelectedRegion: (v: string) => void,
  selectedArea: string,
  setSelectedArea: (v: string) => void,
  selectedDealer: string,
  setSelectedDealer: (v: string) => void,
  startDate: string,
  setStartDate: (v: string) => void,
  endDate: string,
  setEndDate: (v: string) => void,
}) {
  return (
    <div className="card-premium p-8 bg-white border border-black/5 rounded-3xl shadow-xl animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="space-y-6 max-w-full">
        {/* Row 1: Region, Area, Dealer */}
        <div className="grid grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="micro-label px-1">{t('regionalScope')}</label>
            <select 
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="input-premium w-full cursor-pointer appearance-none"
            >
              <option value="All">{t('allRegions')}</option>
              {['Northern', 'Central', 'Southern', 'BKK'].map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="micro-label px-1">{t('specificArea')}</label>
            <select 
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="input-premium w-full cursor-pointer appearance-none"
            >
              <option value="All">{t('allAreas')}</option>
              {['N-1', 'N-2', 'C-1', 'BKK-A1'].map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="micro-label px-1">{t('dealerIdentity')}</label>
            <select 
              value={selectedDealer}
              onChange={(e) => setSelectedDealer(e.target.value)}
              className="input-premium w-full cursor-pointer appearance-none"
            >
              <option value="All">{t('allDealers')}</option>
              {MOCK_DEALERS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
        </div>

        {/* Row 2: Year, Period, Dates (Optional) */}
        <div className={cn("grid gap-6", showDates ? "grid-cols-4" : "grid-cols-2")}>
          <div className="space-y-2">
            <label className="micro-label px-1">{t('fiscalYear')}</label>
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="input-premium w-full cursor-pointer"
            >
              <option value="2567">B.E. 2567</option>
              <option value="2568">B.E. 2568</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="micro-label px-1">{t('auditPhase')}</label>
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="input-premium w-full cursor-pointer"
            >
              <option value="1">Period 01</option>
              <option value="2">Period 02</option>
            </select>
          </div>
          {showDates && (
            <>
              <div className="space-y-2">
                <label className="micro-label px-1">{t('startThreshold')}</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-yamaha-red" size={14} />
                  <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="input-premium w-full pl-11 cursor-pointer" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="micro-label px-1">{t('endThreshold')}</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-yamaha-red" size={14} />
                  <input 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="input-premium w-full pl-11 cursor-pointer" 
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {(onSearch || onPrint) && (
          <div className="flex flex-row justify-end gap-4 pt-6 border-t border-black/5">
            {onPrint && (
              <button 
                onClick={onPrint}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <Printer size={18} /> 
                <span className="uppercase tracking-widest text-[10px]">{t('printReport')}</span>
              </button>
            )}
            {onSearch && (
              <button 
                onClick={onSearch}
                className="btn-primary flex items-center justify-center gap-2"
              >
                <Search size={18} /> 
                <span className="uppercase tracking-widest text-[10px]">{t('applySearch')}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function SidebarItem({ 
  icon, 
  label, 
  active, 
  collapsed, 
  onClick 
}: { 
  icon: React.ReactNode, 
  label: React.ReactNode, 
  active?: boolean, 
  collapsed?: boolean,
  onClick: () => void
}) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "sidebar-item w-full group",
        active && "sidebar-item-active"
      )}
    >
      <span className={cn("transition-colors", active ? "text-yamaha-red" : "text-white/40 group-hover:text-white")}>
        {icon}
      </span>
      {!collapsed && (
        <span className={cn("text-left transition-all", active ? "font-bold text-yamaha-red" : "text-white/60 group-hover:text-white")}>
          {label}
        </span>
      )}
    </button>
  );
}

function SidebarSubItem({ 
  icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: React.ReactNode, 
  label: string, 
  active?: boolean, 
  onClick: () => void
}) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-2 text-[10px] font-bold transition-all w-full rounded-lg uppercase tracking-tight",
        active ? "text-white bg-white/10 shadow-inner" : "text-white/30 hover:text-white hover:bg-white/5"
      )}
    >
      <span className={cn("transition-colors", active ? "text-yamaha-red" : "text-inherit")}>
        {icon}
      </span>
      <span className="truncate">{label}</span>
      {active && <motion.div layoutId="sub-active" className="ml-auto w-1 h-3 bg-yamaha-red rounded-full" />}
    </button>
  );
}

function StatCard({ label, value, icon, trend }: { label: string, value: string | number, icon: React.ReactNode, trend: string }) {
  return (
    <div className="card-premium card-hover p-8 relative overflow-hidden group">
      <div className="absolute -top-4 -right-4 w-24 h-24 bg-yamaha-red/5 rounded-full blur-2xl group-hover:bg-yamaha-red/10 transition-colors" />
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-yamaha-gray flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <p className="micro-label mb-2 truncate">{label}</p>
        <h4 className="text-4xl font-black font-display tracking-tighter">{value}</h4>
        <p className="text-[10px] font-bold text-black/30 mt-4 flex items-center gap-1.5 pt-4 border-t border-black/5">
          {trend.includes('+') ? (
            <span className="flex items-center gap-1 text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">
              <TrendingUp size={12} /> {trend}
            </span>
          ) : (
            <span className="flex items-center gap-1 text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">
              <Clock size={12} /> {trend}
            </span>
          )}
        </p>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: EvaluationStatus }) {
  const styles = {
    'Draft': 'bg-yamaha-gray text-black/60',
    'Submitted': 'bg-blue-100 text-blue-700',
    'Approved': 'bg-green-100 text-green-700',
    'Rejected': 'bg-red-100 text-red-700',
  };
  return (
    <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest", styles[status])}>
      {status}
    </span>
  );
}

function EvaluationDetail({ evaluation, onBack, t, lang, scoringCriteria }: { 
  evaluation: Evaluation, 
  onBack: () => void, 
  t: (key: keyof typeof TRANSLATIONS['en']) => string, 
  lang: Language,
  scoringCriteria: ScoringCategory[]
}) {
  const dealer = MOCK_DEALERS.find(d => d.id === evaluation.dealerId);
  const [isCompromise, setIsCompromise] = useState(false);
  const [editingScores, setEditingScores] = useState(evaluation.scores);

  const totalObtained = scoringCriteria.reduce((acc, cat) => {
    const catScores = cat.topics.reduce((tAcc, topic) => {
      const scoreItem = (editingScores as any)[topic.id] || { obtainedScore: 0 };
      return tAcc + (Number(scoreItem.obtainedScore) || 0);
    }, 0);
    return acc + catScores;
  }, 0);

  const totalCompromise = scoringCriteria.reduce((acc, cat) => {
    const catComp = cat.topics.reduce((tAcc, topic) => {
      const scoreItem = (editingScores as any)[topic.id] || { compromiseScore: 0 };
      return tAcc + (isCompromise ? (Number(scoreItem.compromiseScore) || 0) : 0);
    }, 0);
    return acc + catComp;
  }, 0);

  const grandTotal = totalObtained + totalCompromise;

  const isDraft = evaluation.status === 'Draft';

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-xl border border-black/5 animate-in slide-in-from-top-4 duration-500">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="w-12 h-12 flex items-center justify-center rounded-2xl bg-yamaha-gray hover:bg-yamaha-black hover:text-white transition-all transform hover:scale-110 active:scale-95 shadow-sm">
            <ChevronLeft size={24} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-black text-yamaha-black tracking-tight">{dealer?.name}</h2>
              {isDraft && <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-200">DRAFT MODE</span>}
            </div>
            <div className="flex items-center gap-3 text-xs mt-1">
              <span className="font-mono bg-yamaha-gray px-2 py-1 rounded text-black/40 font-bold">{dealer?.code}</span>
              <span className="text-black/20">•</span>
              <span className="font-bold text-black/40">{dealer?.region}</span>
              <span className="text-black/20">•</span>
              <StatusBadge status={evaluation.status} />
            </div>
          </div>
        </div>

        {!isDraft && (
          <div className="flex items-center gap-4 bg-yamaha-gray/30 p-2 rounded-2xl border border-black/5">
            <button 
              onClick={() => setIsCompromise(false)}
              className={cn(
                "px-6 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-2",
                !isCompromise ? "bg-yamaha-black text-white shadow-lg" : "text-black/40 hover:bg-white/50"
              )}
            >
              <CheckCircle2 size={16} /> {t('noCompromise')}
            </button>
            <button 
              onClick={() => setIsCompromise(true)}
              className={cn(
                "px-6 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-2",
                isCompromise ? "bg-amber-500 text-white shadow-lg" : "text-black/40 hover:bg-white/50"
              )}
            >
              <Scale size={16} /> {t('considerCompromise')}
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-6">
          {isDraft && (
            <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 flex items-center gap-3 text-amber-800">
              <AlertCircle size={20} />
              <p className="text-sm font-bold">{t('draftStatus')}</p>
            </div>
          )}
          <div className="card-premium overflow-hidden border border-black/5 bg-white shadow-2xl rounded-3xl animate-in zoom-in-95 duration-500">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-yamaha-black text-white font-bold font-display uppercase tracking-widest text-[10px]">
                  <th className="px-6 py-6 border-r border-white/5">{t('evaluationSubject')}</th>
                  <th className="px-4 py-6 border-r border-white/5 text-center w-24">{t('fullScore')}</th>
                  <th className="px-4 py-6 border-r border-white/5 text-center w-28">{t('obtainedScore')}</th>
                  {isCompromise && <th className="px-4 py-6 border-r border-white/5 text-center w-28 bg-amber-500/10 text-amber-500">{t('compromiseScore')}</th>}
                  <th className="px-4 py-6 border-r border-white/5 text-center w-28 bg-yamaha-red/10 text-yamaha-red">{t('totalScore')}</th>
                  {isCompromise && <th className="px-6 py-6 bg-amber-500/10 text-amber-500 font-black tracking-widest text-[10px] text-center uppercase">{t('notes')}</th>}
                </tr>
              </thead>
              <tbody>
                {scoringCriteria.filter(cat => cat.id === 'cat-sales')
                .map((cat) => (
                  <React.Fragment key={cat.id}>
                    <tr className="bg-yamaha-gray/50">
                      <td colSpan={isCompromise ? 6 : 4} className="px-6 py-2">
                        <span className="text-[13px] font-black uppercase text-yamaha-black tracking-widest">{cat.label}</span>
                      </td>
                    </tr>
                    {cat.topics.map((topic, tIdx) => {
                      const scoreItem = ((editingScores as any)[topic.id] || { obtainedScore: 0, compromiseScore: 0, reason: '' }) as StarScore;
                      const rowTotal = Number(scoreItem.obtainedScore) + (isCompromise ? Number(scoreItem.compromiseScore) : 0);
                      return (
                        <tr key={topic.id} className="border-b border-black/5 hover:bg-yamaha-gray/30 transition-all duration-300 group">
                          <td className="px-6 py-5 border-r border-black/5 font-bold text-yamaha-black font-display text-[13px]">
                            <div className="flex items-center gap-3 pl-4"> 
                              {topic.label}
                            </div>
                          </td>
                          <td className="px-4 py-5 border-r border-black/5 text-center font-bold font-mono text-black/30 bg-yamaha-gray/5">{topic.maxScore}</td>
                          <td className="px-3 py-5 border-r border-black/5 bg-white group-hover:bg-transparent">
                            <input 
                              type="number" 
                              className="w-full h-10 bg-yamaha-gray/30 border-none rounded-xl text-center font-black text-yamaha-black focus:bg-white focus:ring-4 focus:ring-yamaha-red/10 outline-none transition-all text-[13px]"
                              value={scoreItem.obtainedScore}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                setEditingScores(prev => ({
                                  ...prev,
                                  [topic.id]: { ...scoreItem, obtainedScore: val }
                                }));
                              }}
                            />
                          </td>
                          {isCompromise && (
                            <td className="px-4 py-5 border-r border-black/5 bg-amber-500/5 text-center">
                              <input 
                                type="number" 
                                className="w-full bg-transparent text-center font-mono font-black text-amber-600 outline-none focus:ring-2 focus:ring-amber-500 rounded-lg p-1"
                                value={scoreItem.compromiseScore}
                                onChange={(e) => {
                                  const val = Number(e.target.value);
                                  setEditingScores(prev => ({
                                    ...prev,
                                    [topic.id]: { ...scoreItem, compromiseScore: val }
                                  }));
                                }}
                              />
                            </td>
                          )}
                          <td className="px-4 py-5 border-r border-black/5 text-center font-black font-mono text-yamaha-red text-xl bg-yamaha-red/[0.02]">
                            {rowTotal.toFixed(2)}
                          </td>
                          {isCompromise && (
                            <td className="px-6 py-5 bg-amber-500/5">
                              <input 
                                type="text" 
                                className="w-full bg-transparent outline-none italic text-amber-900/60 font-medium text-xs border-b border-amber-900/10 focus:border-amber-500"
                                placeholder="Reason for adjustment..."
                                value={scoreItem.reason}
                                onChange={(e) => {
                                  setEditingScores(prev => ({
                                    ...prev,
                                    [topic.id]: { ...scoreItem, reason: e.target.value }
                                  }));
                                }}
                              />
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </React.Fragment>
                ))}
                <tr className="bg-yamaha-black text-white">
                  <td className="px-6 py-6 font-black uppercase tracking-widest font-display">{t('totalAll')}</td>
                  <td className="px-4 py-6 text-center font-black font-mono text-lg border-r border-white/5">
                    {scoringCriteria.reduce((acc, cat) => acc + cat.topics.reduce((tAcc, topic) => tAcc + topic.maxScore, 0), 0)}
                  </td>
                  <td className="px-4 py-6 text-center font-black font-mono text-xl border-r border-white/5">{totalObtained.toFixed(2)}</td>
                  {isCompromise ? (
                    <>
                      <td className="px-4 py-6 text-center font-black font-mono text-xl border-r border-white/5 text-amber-400">{totalCompromise.toFixed(2)}</td>
                      <td className={cn("px-4 py-6 text-center font-black font-mono text-3xl border-r border-white/5", isCompromise ? "text-amber-400" : "text-yamaha-red")}>
                        {grandTotal.toFixed(2)}
                      </td>
                      <td className="px-6 py-6 font-bold italic text-white/40 text-[10px]">User Authorization Required</td>
                    </>
                  ) : (
                    <td className="px-4 py-6 text-center font-black font-mono text-3xl text-yamaha-red" colSpan={2}>
                      {grandTotal.toFixed(2)}
                    </td>
                  )}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-premium p-8 sticky top-28 bg-white border border-black/5 shadow-2xl rounded-3xl animate-in slide-in-from-right-4 duration-700">
            <h3 className="font-display font-black text-xl mb-8 flex items-center gap-2">
               <div className="w-2 h-6 bg-yamaha-black rounded-full" />
               Summary & Authorization
            </h3>
            
            <div className="space-y-6">
               <div className="flex justify-between items-center pb-4 border-b border-black/5">
                  <span className="text-black/40 text-xs font-bold uppercase tracking-widest leading-none">Base Evidence Score</span>
                  <span className="font-mono font-black text-lg">{totalObtained.toFixed(2)}</span>
               </div>
               <div className="flex justify-between items-center pb-4 border-b border-black/5">
                  <span className="text-black/40 text-xs font-bold uppercase tracking-widest leading-none">Adjustment Factor</span>
                  <span className={cn("font-mono font-black text-lg", isCompromise ? "text-amber-500" : "text-black/20")}>
                    {isCompromise ? `+${totalCompromise.toFixed(2)}` : '0.00'}
                  </span>
               </div>
               
               <div className="py-8 flex flex-col items-center justify-center bg-yamaha-black rounded-2xl shadow-inner relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-yamaha-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mb-3 relative z-10">{t('totalAll')}</span>
                  <span className={cn("text-5xl font-black font-display relative z-10 drop-shadow-lg", isCompromise ? "text-amber-400" : "text-yamaha-red")}>
                    {grandTotal.toFixed(2)}
                  </span>
               </div>
               
               <div className="pt-4 space-y-4">
                  {isDraft ? (
                    <>
                      <button 
                        onClick={() => {
                            alert(lang === 'th' ? 'บันทึกร่างเรียบร้อย' : 'Draft saved successfully');
                        }}
                        className="w-full py-5 px-6 rounded-2xl flex items-center justify-center gap-3 bg-yamaha-black text-white active:scale-95 shadow-xl transition-all font-black text-sm uppercase tracking-widest group"
                      >
                         <Save size={24} /> 
                         {t('saveDraft')}
                      </button>
                      <button 
                        onClick={() => {
                            alert(lang === 'th' ? 'ส่งขออนุมัติเรียบร้อย' : 'Submitted for approval successfully');
                            onBack();
                        }}
                        className="w-full py-5 px-6 rounded-2xl flex items-center justify-center gap-3 bg-yamaha-red text-white active:scale-95 shadow-xl transition-all font-black text-sm uppercase tracking-widest group"
                      >
                         <ArrowUpCircle size={24} /> 
                         {t('submitForApproval')}
                      </button>
                      <button 
                        onClick={onBack}
                        className="w-full btn-secondary py-5 px-6 flex items-center justify-center gap-3 active:scale-95 group border-none"
                      >
                         <XCircle size={24} className="group-hover:rotate-90 transition-transform opacity-50" />
                         <span className="font-black text-sm uppercase tracking-widest opacity-50">{t('cancelEdit')}</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button 
                        onClick={() => {
                            alert(lang === 'th' ? 'ดำเนินการอนุมัติเรียบร้อย' : 'Approval processed successfully');
                            onBack();
                        }}
                        className={cn(
                          "w-full py-5 px-6 rounded-2xl flex items-center justify-center gap-3 active:scale-95 shadow-xl transition-all font-black text-sm uppercase tracking-widest group",
                          isCompromise ? "bg-amber-500 text-white shadow-amber-500/20" : "bg-yamaha-red text-white shadow-yamaha-red/20"
                        )}
                      >
                         <CircleCheck size={24} className="group-hover:rotate-12 transition-transform" /> 
                         {isCompromise ? t('menuCompromiseApprove') : t('menuApproveScore')}
                      </button>
                      <button 
                        onClick={onBack}
                        className="w-full btn-secondary py-5 px-6 flex items-center justify-center gap-3 active:scale-95 group border-none"
                      >
                         <XCircle size={24} className="group-hover:rotate-90 transition-transform opacity-50" />
                         <span className="font-black text-sm uppercase tracking-widest opacity-50">{t('cancelEdit')}</span>
                      </button>
                    </>
                  )}
               </div>
            </div>

            {isCompromise && (
              <div className="mt-8 p-6 bg-amber-50 rounded-2xl border border-amber-200/50 space-y-3 relative overflow-hidden group animate-in slide-in-from-bottom-2">
                 <div className="flex items-center gap-2 text-amber-800 relative z-10">
                    <AlertCircle size={18} className="animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Adjustment Warning</span>
                 </div>
                 <p className="text-[10px] text-amber-900/60 leading-relaxed font-bold relative z-10 italic">
                    Reasoning provided for each category will be attached to the final audit certification and visible to the Regional Manager.
                 </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

