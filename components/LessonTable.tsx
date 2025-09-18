import React, { useState, useEffect } from 'react';
import { LessonProgressionPlanRow, LessonFormData } from '../types';
import { Icon } from './Icon';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface LessonPlanProps {
  data: LessonProgressionPlanRow[];
  formData: LessonFormData;
  isLoading: boolean;
  error: string | null;
  onRegenerate: () => void;
  onSavePlan: () => void;
}

const Spinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full space-y-4">
        <div className="relative flex justify-center items-center">
            <div className="absolute w-20 h-20 rounded-full bg-green-200 animate-pulse"></div>
            <Icon name="spinner" className="w-12 h-12 text-green-600 animate-spin" />
        </div>
        <p className="text-slate-600 text-lg font-medium">AI is crafting your lesson progression plan...</p>
        <p className="text-slate-500 text-sm">This might take a moment.</p>
    </div>
);

const InitialState: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-slate-50 rounded-lg">
        <Icon name="plan" className="w-20 h-20 text-slate-300 mb-4"/>
        <h3 className="text-xl font-bold text-slate-700">Your Lesson Progression Plan Will Appear Here</h3>
        <p className="mt-2 text-slate-500 max-w-sm">Fill out the form on the left and click "Generate" to see the AI construct a detailed, curriculum-aligned lesson plan.</p>
    </div>
);


export const LessonPlan: React.FC<LessonPlanProps> = ({ data, formData, isLoading, error, onRegenerate, onSavePlan }) => {
  const [isCopied, setIsCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);

  useEffect(() => {
    // Reset feedback state when a new plan is generated
    if (data.length > 0) {
        setFeedbackSubmitted(false);
    }
  }, [data]);

  const handleCopyToClipboard = () => {
    const generateTableHTML = (): string => {
        const styles = {
            table: 'border-collapse: collapse; width: 100%; font-family: sans-serif; font-size: 14px; border: 1px solid #e2e8f0;',
            th: 'border: 1px solid #e2e8f0; padding: 10px 12px; text-align: left; background-color: #f8fafc; color: #334155; font-weight: 600; text-transform: uppercase; font-size: 12px;',
            td: 'border: 1px solid #e2e8f0; padding: 12px; vertical-align: top; color: #334155;',
            stageDiv: 'font-weight: bold; color: #047857;',
            durationDiv: 'font-size: 0.875rem; color: #64748b; font-weight: normal; margin-top: 4px;',
            cellContent: 'white-space: pre-wrap;', // preserves newlines
        };

        const escapeHtml = (text: string = ''): string => {
            const map: {[key: string]: string} = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
            return text.replace(/[&<>"']/g, (m) => map[m]);
        };

        const formatCellContent = (text: string) => escapeHtml(text).replace(/\n/g, '<br />');

        const header = `
            <thead>
                <tr>
                    <th style="${styles.th}">Stage</th>
                    <th style="${styles.th}">Teacher's Role</th>
                    <th style="${styles.th}">Learners' Activities</th>
                    <th style="${styles.th}">Assessment Criteria</th>
                </tr>
            </thead>
        `;

        const bodyRows = data.map(row => `
            <tr>
                <td style="${styles.td}">
                    <div style="${styles.stageDiv}">${escapeHtml(row.stage)}</div>
                    <div style="${styles.durationDiv}">${escapeHtml(row.duration)}</div>
                </td>
                <td style="${styles.td}"><div style="${styles.cellContent}">${formatCellContent(row.teacherRole)}</div></td>
                <td style="${styles.td}"><div style="${styles.cellContent}">${formatCellContent(row.learnerActivity)}</div></td>
                <td style="${styles.td}"><div style="${styles.cellContent}">${formatCellContent(row.assessmentCriteria)}</div></td>
            </tr>
        `).join('');

        const body = `<tbody>${bodyRows}</tbody>`;

        return `<table style="${styles.table}">${header}${body}</table>`;
    };

    const generateTSV = (): string => {
        const headers = ["Stage", "Teacher's Role", "Learners' Activities", "Assessment Criteria"];
        let tsvContent = headers.join('\t') + '\n';

        data.forEach(row => {
          // Clean cell data for TSV: wrap in quotes, double up internal quotes, remove newlines.
          const clean = (text: string) => `"${(text || '').replace(/"/g, '""').replace(/\n/g, ' ')}"`;
          const rowData = [
              clean(`${row.stage} (${row.duration})`),
              clean(row.teacherRole),
              clean(row.learnerActivity),
              clean(row.assessmentCriteria)
          ];
          tsvContent += rowData.join('\t') + '\n';
        });
        return tsvContent;
    };

    const copyToClipboard = async () => {
        if (!navigator.clipboard) {
            alert('Clipboard API not available. Please use a modern browser.');
            return;
        }

        const htmlString = generateTableHTML();
        const tsvString = generateTSV();

        try {
            // Use ClipboardItem API to write both HTML and plain text formats
            if (typeof ClipboardItem !== "undefined") {
                const htmlBlob = new Blob([htmlString], { type: "text/html" });
                const textBlob = new Blob([tsvString], { type: "text/plain" });
                const item = new ClipboardItem({
                    "text/html": htmlBlob,
                    "text/plain": textBlob,
                });
                await navigator.clipboard.write([item]);
            } else {
                // Fallback for browsers that don't support ClipboardItem (e.g., older versions)
                await navigator.clipboard.writeText(tsvString);
                alert("Copied as plain text. For rich text, please use a browser that supports modern clipboard features.");
            }
            
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2500);
        } catch (err) {
            console.error('Failed to copy table: ', err);
            // If the advanced method fails, try a simple text copy as a last resort.
            try {
                await navigator.clipboard.writeText(tsvString);
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 2500);
                alert("Copied as plain text as rich text copy failed.");
            } catch (textErr) {
                console.error('Failed to copy plain text fallback: ', textErr);
                alert('Could not copy table to clipboard.');
            }
        }
    };
    
    copyToClipboard();
  };

  const handleExport = () => {
    const doc = new jsPDF();
    const pageMargin = 15;
    const contentWidth = doc.internal.pageSize.getWidth() - pageMargin * 2;
    const halfPageWidth = doc.internal.pageSize.getWidth() / 2;
    let yPos = 20;

    // Title and Header
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text(`Lesson Plan: ${formData.topic}`, pageMargin, yPos);
    yPos += 15;
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Teacher: ${formData.teacherName}`, pageMargin, yPos);
    doc.text(`Subject: ${formData.subject}`, halfPageWidth, yPos);
    yPos += 7;
    doc.text(`Grade: ${formData.grade}`, pageMargin, yPos);
    doc.text(`Duration: ${formData.duration} minutes`, halfPageWidth, yPos);
    yPos += 12;

    // Competencies and Standards with improved text wrapping
    doc.setFont('helvetica', 'bold');
    doc.text('Specific Competencies:', pageMargin, yPos);
    yPos += 6;
    doc.setFont('helvetica', 'normal');
    const competenciesLines = doc.splitTextToSize(formData.competencies, contentWidth);
    doc.text(competenciesLines, pageMargin, yPos);
    yPos += competenciesLines.length * 6 + 5; // Increased line spacing for readability
    
    doc.setFont('helvetica', 'bold');
    doc.text('Expected Learning Standards:', pageMargin, yPos);
    yPos += 6;
    doc.setFont('helvetica', 'normal');
    const standardsLines = doc.splitTextToSize(formData.standards, contentWidth);
    doc.text(standardsLines, pageMargin, yPos);
    yPos += standardsLines.length * 6 + 5; // Increased line spacing for readability

    // Prepare table data
    const tableHead = [["Stage", "Teacher's Role", "Learners' Activities", "Assessment Criteria"]];
    const tableBody = data.map(row => [
      `${row.stage} (${row.duration})`,
      row.teacherRole,
      row.learnerActivity,
      row.assessmentCriteria
    ]);

    // Draw the table
    autoTable(doc, {
      head: tableHead,
      body: tableBody,
      startY: yPos,
      theme: 'grid',
      headStyles: { fillColor: [41, 128, 185], textColor: 255, fontStyle: 'bold' },
      styles: { cellPadding: 2, fontSize: 9, valign: 'top' },
      columnStyles: { 0: { cellWidth: 35 } }
    });
    
    const finalY = (doc as any).lastAutoTable.finalY || 250;
    
    // Generated by Footer
    doc.setFontSize(9);
    doc.setTextColor(40);
    doc.setFont('helvetica', 'normal');
    doc.text(
      "Generated by SchoolPagesZM CBC Lesson Pro V2.5",
      pageMargin,
      finalY + 15
    );

    // Save the PDF
    const safeFilename = formData.topic.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    doc.save(`${safeFilename}_lesson_plan.pdf`);
  };

  const handleSave = () => {
    onSavePlan();
    setIsSaved(true);
    setTimeout(() => {
        setIsSaved(false);
    }, 2500);
  };
  
  const handleFeedbackSubmit = () => {
    // In a real application, you would send this feedback to a server.
    setFeedbackSubmitted(true);
  };


  const renderContent = () => {
    if (isLoading) {
      return <Spinner />;
    }
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-red-50 rounded-lg border border-red-200">
           <Icon name="error" className="w-16 h-16 text-red-400 mb-4"/>
           <h3 className="text-xl font-bold text-red-800">An Error Occurred</h3>
           <p className="mt-2 text-red-600">{error}</p>
        </div>
      );
    }
    if (data.length === 0) {
        return <InitialState />;
    }
    return (
        <>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
                <h2 className="text-xl font-bold text-slate-800">Generated Lesson Plan</h2>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={handleSave}
                        disabled={isSaved}
                        className={`flex items-center text-sm px-4 py-2 rounded-md transition-all duration-300 transform hover:scale-105 shadow-sm ${
                            isSaved
                            ? 'bg-green-600 text-white cursor-default'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700'
                        }`}
                    >
                        <Icon name={isSaved ? "check" : "save"} className="w-4 h-4 mr-2"/>
                        {isSaved ? 'Saved!' : 'Save Plan'}
                    </button>
                    <button onClick={handleExport} className="flex items-center text-sm px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-sm transform hover:scale-105">
                        <Icon name="download" className="w-4 h-4 mr-2"/> Export as PDF
                    </button>
                    <button 
                        onClick={handleCopyToClipboard} 
                        className={`flex items-center text-sm px-4 py-2 rounded-md transition-all duration-300 transform hover:scale-105 shadow-sm ${
                            isCopied
                              ? 'bg-green-600 text-white'
                              : 'bg-orange-500 text-white hover:bg-orange-600'
                          }`}
                        disabled={isCopied}>
                        <Icon name={isCopied ? "copy" : "copy"} className="w-4 h-4 mr-2"/>
                        {isCopied ? 'Copied!' : 'Copy Table'}
                    </button>
                    <button onClick={onRegenerate} className="flex items-center text-sm px-4 py-2 bg-slate-600 text-white rounded-md hover:bg-slate-700 transition-colors shadow-sm transform hover:scale-105">
                        <Icon name="regenerate" className="w-4 h-4 mr-2"/> Regenerate
                    </button>
                </div>
            </div>
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="min-w-full bg-white">
                    <thead className="bg-slate-100 border-b border-slate-200">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Stage</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Teacher's Role</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Learners' Activities</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Assessment Criteria</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        {data.map((row, index) => (
                            <tr key={index} className="even:bg-slate-50 hover:bg-green-50/50 transition-colors">
                                <td className="px-4 py-4 align-top w-48">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-green-800 bg-green-100 px-2.5 py-1 rounded-full self-start">{row.stage}</span>
                                        <span className="text-xs text-slate-500 mt-2">{row.duration}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-4 align-top text-sm text-slate-700 leading-relaxed whitespace-pre-line">{row.teacherRole}</td>
                                <td className="px-4 py-4 align-top text-sm text-slate-700 leading-relaxed whitespace-pre-line">{row.learnerActivity}</td>
                                <td className="px-4 py-4 align-top text-sm text-slate-700 leading-relaxed whitespace-pre-line">{row.assessmentCriteria}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-6 text-center border-t border-slate-200 pt-4">
                {feedbackSubmitted ? (
                    <div className="p-3 bg-green-50 text-green-800 rounded-lg font-semibold animate-fade-in">
                        Thank you for your feedback!
                    </div>
                ) : (
                    <div className="animate-fade-in">
                        <p className="text-sm font-medium text-slate-700 mb-2">Was this lesson plan helpful?</p>
                        <div className="flex justify-center items-center space-x-3">
                            <button
                                onClick={handleFeedbackSubmit}
                                className="flex items-center px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-full hover:bg-green-50 hover:border-green-400 text-slate-600 hover:text-green-700 transition-colors"
                                aria-label="Mark as helpful"
                            >
                                <Icon name="thumb-up" className="w-4 h-4 mr-1.5"/>
                                Yes
                            </button>
                            <button
                                onClick={handleFeedbackSubmit}
                                className="flex items-center px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-full hover:bg-red-50 hover:border-red-400 text-slate-600 hover:text-red-700 transition-colors"
                                aria-label="Mark as not helpful"
                            >
                                <Icon name="thumb-down" className="w-4 h-4 mr-1.5"/>
                                No
                            </button>
                        </div>
                    </div>
                )}
            </div>
             <div className="mt-4 text-xs text-slate-500 bg-slate-100 p-3 rounded-md italic">
                <strong>Disclaimer:</strong> This content is AI-generated and should be reviewed, edited, and adapted by a qualified teacher before classroom use.
             </div>
        </>
    );
  };

  return <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 min-h-[600px] flex flex-col">{renderContent()}</div>;
};