"use client";

import { motion } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/button";
import { FileText, Download, Share2, FileSpreadsheet, FileBarChart, CheckCircle, Clock, AlertCircle, FileQuestion } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { ImageMaskedText } from "@/components/ui/image-masked-text";

export default function ReportsPage() {
  const reports = [
    { id: 1, title: "Annual Sustainability Report 2024", date: "Dec 15, 2024", size: "2.4 MB", type: "PDF", category: "Environmental", status: "Final" },
    { id: 2, title: "Q3 Emissions Analysis", date: "Oct 01, 2024", size: "1.1 MB", type: "PDF", category: "Financial", status: "Final" },
    { id: 3, title: "Supply Chain Audit", date: "Sep 12, 2024", size: "4.5 MB", type: "XLSX", category: "Audit", status: "Draft" },
    { id: 4, title: "Carbon Offset Certificate", date: "Aug 28, 2024", size: "850 KB", type: "PDF", category: "Environmental", status: "Final" },
    { id: 5, title: "Energy Consumption Log", date: "Aug 15, 2024", size: "3.2 MB", type: "CSV", category: "Audit", status: "Final" },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "PDF": return <FileText className="w-5 h-5" />;
      case "XLSX":
      case "CSV": return <FileSpreadsheet className="w-5 h-5" />;
      default: return <FileBarChart className="w-5 h-5" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case "PDF": return "text-rose-400 bg-rose-500/10";
      case "XLSX":
      case "CSV": return "text-emerald-400 bg-emerald-500/10";
      default: return "text-blue-400 bg-blue-500/10";
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <ImageMaskedText
            text="Reports & Documents"
            imageSrc="/hero-bg.png"
            className="text-3xl font-bold mb-2 tracking-tighter"
          />
          <p className="text-metallic-200/60">Access, generate, and manage your sustainability documentation.</p>
        </div>
        <Button className="bg-metallic-600 hover:bg-metallic-500 text-white border-none">
          <FileText className="w-4 h-4 mr-2" />
          Generate New Report
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <TiltCard className="p-6 glass-card flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
              <FileBarChart className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">Total Reports</p>
              <h3 className="text-2xl font-bold text-white">24</h3>
            </div>
          </TiltCard>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <TiltCard className="p-6 glass-card flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">Compliance Status</p>
              <h3 className="text-2xl font-bold text-white">Compliant</h3>
            </div>
          </TiltCard>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <TiltCard className="p-6 glass-card flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">Last Generated</p>
              <h3 className="text-2xl font-bold text-white">2 days ago</h3>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Reports List with Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-white/5 border border-white/10 mb-6">
          <TabsTrigger value="all">All Documents</TabsTrigger>
          <TabsTrigger value="environmental">Environmental</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="audit">Audit</TabsTrigger>
        </TabsList>

        {["all", "environmental", "financial", "audit"].map((tab) => (
          <TabsContent key={tab} value={tab} className="space-y-4">
            {(() => {
              const filtered = tab === "all"
                ? reports
                : reports.filter(r => r.category.toLowerCase() === tab.toLowerCase());

              if (filtered.length === 0) {
                return (
                  <EmptyState
                    icon={FileQuestion}
                    title="No reports found"
                    description={`No ${tab === 'all' ? '' : tab} reports are available at the moment.`}
                    action={{ label: "Generate Report", onClick: () => { } }}
                  />
                );
              }

              return filtered.map((report, index) => (
                <ReportItem key={report.id} report={report} index={index} getIcon={getIcon} getColor={getColor} />
              ));
            })()}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function ReportItem({ report, index, getIcon, getColor }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <TiltCard className="p-4 glass-card hover:bg-white/10 transition-colors group">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0 ${getColor(report.type)}`}>
              {getIcon(report.type)}
            </div>
            <div className="min-w-0">
              <h3 className="font-medium text-white group-hover:text-metallic-300 transition-colors truncate pr-4">{report.title}</h3>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-metallic-200/40 mt-1">
                <span>{report.date}</span>
                <span className="hidden sm:inline">•</span>
                <span>{report.size}</span>
                <span className="hidden sm:inline">•</span>
                <span className="uppercase">{report.type}</span>
                {report.status === "Draft" && (
                  <span className="bg-amber-500/20 text-amber-400 text-xs px-2 py-0.5 rounded-full">Draft</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-2 self-end sm:self-auto opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
            <Button size="icon" variant="ghost" className="text-metallic-200 hover:text-white hover:bg-white/10">
              <Share2 className="w-4 h-4" />
            </Button>
            <Button size="icon" variant="ghost" className="text-metallic-200 hover:text-white hover:bg-white/10">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}