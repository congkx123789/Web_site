import React, { useState, useEffect } from 'react';
import { analyticsService } from '../../services/api';
import PivotTableUI from 'react-pivottable/PivotTableUI';
import TableRenderers from 'react-pivottable/TableRenderers';
import 'react-pivottable/pivottable.css';
import { Table, Database, Sparkles } from 'lucide-react';

const Analytics = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pivotState, setPivotState] = useState({
    rows: ['Category'],
    cols: ['Year'],
    vals: ['Sales'],
    aggregatorName: 'Sum',
    rendererName: 'Table Heatmap'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await analyticsService.getPivotData();
        setData(res.data);
      } catch (err) {
        console.error("Error fetching pivot data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent dark:from-white dark:to-slate-400">
            Deep Analytics
          </h1>
          <p className="text-slate-500 mt-1">Interactive data exploration and cross-dimensional reporting.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="glass-card px-4 py-2 flex items-center gap-2">
            <Database size={16} className="text-indigo-400" />
            <span className="text-xs font-semibold">Live Connection: <span className="text-emerald-400">online</span></span>
          </div>
          <div className="glass-card px-4 py-2 flex items-center gap-2">
            <Table size={16} className="text-indigo-400" />
            <span className="text-xs font-semibold">Rows: {data.length.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 min-h-[600px] overflow-x-auto relative">
        <div className="absolute top-4 right-6 flex items-center gap-2 text-[10px] uppercase font-bold text-slate-500 tracking-widest z-10">
          <Sparkles size={12} className="text-indigo-400" />
          Powered by AI Core
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-[500px]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
          </div>
        ) : data.length > 0 ? (
          <div className="modern-pivot-wrapper">
             <PivotTableUI
                data={data}
                onChange={s => setPivotState(s)}
                renderers={TableRenderers}
                {...pivotState}
              />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[500px] text-slate-500 gap-4">
             <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center">
                <Database size={32} className="opacity-20" />
             </div>
             <p className="font-medium">No analytics data available</p>
          </div>
        )}
      </div>

      <style>{`
        /* Modern UI Overrides for react-pivottable */
        .modern-pivot-wrapper { width: 100%; overflow: visible; }
        
        .pvtUi { 
          color: var(--text-main) !important; 
          font-family: inherit !important; 
          width: 100% !important; 
          border-spacing: 10px !important;
          border-collapse: separate !important;
        }

        /* Attribute Drop Zones (Rows, Cols, Values) */
        .pvtAxisContainer, .pvtVals, .pvtUnused { 
          background: var(--bg-card) !important; 
          border: 1px dashed var(--border-color) !important; 
          border-radius: 16px !important;
          padding: 12px !important;
          margin-bottom: 12px !important;
          min-height: 50px !important;
          transition: all 0.2s !important;
          position: relative !important;
        }

        .pvtAxisContainer::before { 
          content: attr(class); 
          position: absolute; top: -10px; left: 15px; 
          background: var(--bg-main); padding: 0 8px; 
          font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted);
        }
        .pvtRows::before { content: 'ROWS'; }
        .pvtCols::before { content: 'COLUMNS'; }
        .pvtVals::before { content: 'AGGREGATORS / VALUES'; }
        .pvtUnused::before { content: 'AVAILABLE ATTRIBUTES'; }

        /* Draggable Attribute Pills as Cards */
        .pvtAttr { 
          background: linear-gradient(135deg, #6366f1, #818cf8) !important; 
          color: white !important; 
          border-radius: 10px !important; 
          padding: 8px 16px !important; 
          margin: 4px !important; 
          font-size: 12px !important;
          font-weight: 600 !important;
          border: none !important;
          box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3) !important;
          cursor: grab !important;
          display: inline-flex !important;
          align-items: center !important;
        }
        .pvtAttr:active { cursor: grabbing !important; transform: scale(0.95); }
        .pvtAttr .pvtTriangle { margin-left: 8px; font-size: 10px; opacity: 0.7; }

        /* Output Table Styling */
        .pvtTable { 
          width: 100% !important;
          background: var(--bg-main) !important; 
          color: var(--text-main) !important; 
          border: 1px solid var(--border-color) !important; 
          border-radius: 12px !important; 
          border-collapse: collapse !important;
          margin-top: 20px !important;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1) !important;
          overflow: hidden !important;
        }

        .pvtTable thead th, .pvtTable tbody th { 
          background: var(--bg-card) !important; 
          color: var(--text-main) !important; 
          border: 1px solid var(--border-color) !important; 
          padding: 12px 16px !important;
          font-weight: 700 !important;
          text-align: left !important;
          font-size: 11px !important;
          text-transform: uppercase !important;
          letter-spacing: 0.5px !important;
        }

        .pvtTable td { 
          border: 1px solid var(--border-color) !important; 
          padding: 12px 16px !important;
          font-size: 13px !important;
          background: transparent !important;
          font-variant-numeric: tabular-nums;
        }

        /* Alternating row colors for readability */
        .pvtTable tbody tr:nth-child(even) td {
          background: rgba(0,0,0,0.02) !important;
        }
        .dark .pvtTable tbody tr:nth-child(even) td {
          background: rgba(255,255,255,0.02) !important;
        }

        /* Heatmap Styles */
        .pvtVal { text-align: right !important; }
        .pvtGrandTotal, .pvtTotal { font-weight: 800 !important; color: #6366f1 !important; background: var(--bg-card) !important; }

        /* Dropdowns */
        .pvtAggregator, .pvtAttrDropdown, .pvtRenderer {
          background: var(--bg-card) !important;
          color: var(--text-main) !important;
          border: 1px solid var(--border-color) !important;
          border-radius: 8px !important;
          padding: 6px 12px !important;
          font-size: 12px !important;
          margin: 4px !important;
          outline: none !important;
          cursor: pointer !important;
        }
        
        .pvtFilterBox { 
          background: var(--bg-sidebar) !important; 
          border: 1px solid var(--border-color) !important; 
          color: var(--text-main) !important; 
          border-radius: 16px !important; 
          box-shadow: 0 30px 60px -12px rgba(0,0,0,0.4) !important; 
          padding: 15px !important;
          z-index: 100 !important;
        }
        
        .pvtSearch, .pvtFilterBox input {
          background: var(--bg-main) !important;
          border: 1px solid var(--border-color) !important;
          color: var(--text-main) !important;
          padding: 8px !important;
          border-radius: 8px !important;
          width: 100% !important;
          margin-bottom: 10px !important;
        }

        .pvtCheckContainer { max-height: 200px !important; overflow-y: auto !important; }
      `}</style>
    </div>
  );
};

export default Analytics;
