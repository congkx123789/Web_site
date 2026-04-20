import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Users, Search, Filter, Download, 
  ChevronLeft, ChevronRight, Eye, Edit, Trash2,
  ShoppingCart, Package, AlertCircle, Loader2
} from 'lucide-react';
import { customerService, orderService, productService } from '../../services/api';
import { useDebounce } from '../../hooks/useDebounce';

const DataManagement = () => {
  const location = useLocation();
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const debouncedSearch = useDebounce(searchTerm, 500);

  // Determine context based on URL
  const context = location.pathname.split('/')[1] || 'customers';
  
  const getConfig = () => {
    switch (context) {
      case 'orders':
        return {
          title: 'Order Management',
          description: 'Track and manage customer orders and fulfillment.',
          icon: <ShoppingCart size={20} className="text-amber-500" />,
          service: orderService,
          columns: ['Order #', 'Order Date', 'Shipped Date', 'Status', 'Actions'],
          renderRow: (row) => (
            <tr key={row.orderNumber} className="group border-b border-slate-100 dark:border-slate-800 transition-all hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
              <td className="px-6 py-4 font-bold text-slate-900 dark:text-slate-100">#{row.orderNumber}</td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{row.orderDate}</td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{row.shippedDate || 'Pending'}</td>
              <td className="px-6 py-4">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  row.status === 'Shipped' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 
                  row.status === 'In Process' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'bg-slate-500/10 text-slate-600 dark:text-slate-400'
                }`}>
                  {row.status}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <ActionButtons />
              </td>
            </tr>
          )
        };
      case 'products':
        return {
          title: 'Inventory Systems',
          description: 'Monitor stock levels, pricing, and product lines.',
          icon: <Package size={20} className="text-emerald-500" />,
          service: productService,
          columns: ['Product Name', 'Line', 'Scale', 'Stock', 'MSRP', 'Actions'],
          renderRow: (row) => (
            <tr key={row.productCode} className="group border-b border-slate-100 dark:border-slate-800 transition-all hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
              <td className="px-6 py-4">
                <p className="font-bold text-slate-900 dark:text-slate-100 truncate max-w-[200px]">{row.productName}</p>
                <p className="text-[10px] text-slate-500">{row.productCode}</p>
              </td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{row.productLine}</td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{row.productScale}</td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-mono text-xs">{row.quantityInStock}</td>
              <td className="px-6 py-4 text-slate-900 dark:text-slate-100 font-bold">${row.MSRP}</td>
              <td className="px-6 py-4 text-right">
                <ActionButtons />
              </td>
            </tr>
          )
        };
      default: // customers
        return {
          title: 'Customer Directory',
          description: 'Manage client relationships and financial standings.',
          icon: <Users size={20} className="text-indigo-500" />,
          service: customerService,
          columns: ['Customer Name', 'Contact Info', 'Location', 'Credit Limit', 'Status', 'Actions'],
          renderRow: (row) => (
            <tr key={row.customerNumber} className="group border-b border-slate-100 dark:border-slate-800 transition-all hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-sm shadow-sm">
                    {row.customerName?.[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">{row.customerName}</p>
                    <p className="text-[10px] text-slate-500 font-medium lowercase tracking-wide">id: #{row.customerNumber}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <p className="text-slate-900 dark:text-slate-200 font-semibold text-sm">{row.contactFirstName} {row.contactLastName}</p>
                <p className="text-xs text-slate-500">{row.phone}</p>
              </td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400 text-sm">
                <p className="font-medium text-slate-700 dark:text-slate-300">{row.city}</p>
                <p className="text-xs">{row.country}</p>
              </td>
              <td className="px-6 py-4 font-mono font-bold text-slate-900 dark:text-slate-100">
                ${row.creditLimit?.toLocaleString()}
              </td>
              <td className="px-6 py-4">
                <StatusBadge credit={row.creditLimit} />
              </td>
              <td className="px-6 py-4 text-right">
                <ActionButtons />
              </td>
            </tr>
          )
        };
    }
  };

  const config = getConfig();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await config.service.search(debouncedSearch);
        setData(res.data || []);
      } catch (err) {
        console.error(`Error fetching ${context}`, err);
        setError(`Failed to load ${context}. Please verify the API is online.`);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [debouncedSearch, context]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
            {config.icon}
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {config.title}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">{config.description}</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-500/20 text-white">
          <Download size={18} />
          Export Data
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden">
        {/* Table Header Controls */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-wrap gap-4 items-center justify-between bg-slate-50/30 dark:bg-slate-900/50">
           <div className="relative w-full max-w-sm">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
             <input 
               type="text" 
               placeholder={`Search database for ${context}...`}
               className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 pl-11 pr-4 text-sm text-slate-900 dark:text-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-sm"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <div className="flex items-center gap-2">
             <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 rounded-xl text-xs font-bold transition-all text-slate-700 dark:text-slate-300 shadow-sm">
               <Filter size={14} className="text-slate-400" /> Advanced Filter
             </button>
             {loading && <Loader2 className="w-5 h-5 animate-spin text-indigo-500 ml-2" />}
           </div>
        </div>

        {/* Error State */}
        {error ? (
          <div className="p-24 flex flex-col items-center justify-center text-rose-500 gap-4">
             <div className="w-20 h-20 rounded-full bg-rose-500/10 flex items-center justify-center">
                <AlertCircle size={32} />
             </div>
             <div className="text-center">
                <p className="font-bold text-lg mb-1">System connectivity issue</p>
                <p className="text-sm text-slate-500 max-w-xs mx-auto">{error}</p>
             </div>
             <button onClick={() => window.location.reload()} className="mt-2 px-6 py-2 bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-900 font-bold rounded-xl text-xs hover:opacity-80 transition-all">Reconnect to API</button>
          </div>
        ) : (
          /* Table */
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50/50 dark:bg-slate-950/30 border-b border-slate-100 dark:border-slate-800">
                <tr>
                  {config.columns.map((col, idx) => (
                    <th key={idx} className={`px-6 py-5 font-bold text-slate-500 dark:text-slate-500 text-[10px] uppercase tracking-[0.1em] ${col === 'Actions' ? 'text-right' : ''}`}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="">
                {loading && data.length === 0 ? (
                  <tr>
                    <td colSpan={config.columns.length} className="px-6 py-32 text-center">
                       <div className="flex flex-col items-center gap-4">
                          <div className="w-10 h-10 border-4 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin"></div>
                          <p className="text-slate-400 text-xs font-semibold tracking-wide">Querying backend nodes...</p>
                       </div>
                    </td>
                  </tr>
                ) : data.length > 0 ? (
                  data.map(config.renderRow)
                ) : (
                  <tr>
                    <td colSpan={config.columns.length} className="px-6 py-32 text-center text-slate-400 italic">
                       <div className="flex flex-col items-center gap-2">
                          <Search size={32} className="opacity-20 mb-2" />
                          <p className="text-sm">No results matched your precise query.</p>
                       </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer Pagination */}
        <div className="p-5 bg-slate-50/30 dark:bg-slate-950/20 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
           <p className="text-xs font-medium text-slate-500">
              Showing <span className="text-slate-900 dark:text-slate-100 font-bold">1 - {data.length}</span> of {data.length} available records
           </p>
           <div className="flex gap-2.5">
              <button className="p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl disabled:opacity-30 shadow-sm transition-all hover:border-indigo-300 dark:hover:border-indigo-700" disabled>
                <ChevronLeft size={18} className="text-slate-500" />
              </button>
              <button className="px-5 py-2.5 bg-indigo-600 border border-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 text-white font-bold text-xs ring-4 ring-indigo-500/10">1</button>
              <button className="p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm transition-all hover:border-indigo-300 dark:hover:border-indigo-700">
                <ChevronRight size={18} className="text-slate-500" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ credit }) => {
  const isHigh = credit > 100000;
  const isMed = credit > 50000;
  
  const styles = isHigh 
    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" 
    : isMed 
      ? "bg-blue-500/10 text-blue-600 dark:text-blue-400" 
      : "bg-rose-500/10 text-rose-600 dark:text-rose-400";
  
  const label = isHigh ? "HIGH TIER" : isMed ? "STANDARD" : "RESTRICTED";
  
  return (
    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wider ${styles}`}>
      {label}
    </span>
  );
};

const ActionButtons = () => (
  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-1 group-hover:translate-x-0">
    <button className="p-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl transition-all shadow-sm border border-slate-100 dark:border-slate-700"><Eye size={16} /></button>
    <button className="p-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl transition-all shadow-sm border border-slate-100 dark:border-slate-700"><Edit size={16} /></button>
    <button className="p-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-900/30 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-xl transition-all shadow-sm border border-slate-100 dark:border-slate-700"><Trash2 size={16} /></button>
  </div>
);

export default DataManagement;
