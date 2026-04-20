import React, { useState, useEffect } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Package, 
  ArrowUpRight, ArrowDownRight, MoreHorizontal 
} from 'lucide-react';
import { salesService } from '../../services/api';

const Dashboard = () => {
  const [salesData, setSalesData] = useState([]);
  const [topCustomers, setTopCustomers] = useState([]);

  useEffect(() => {
    salesService.getOverview().then(res => setSalesData(res.data));
    salesService.getTopCustomers().then(res => setTopCustomers(res.data));
  }, []);

  const kpis = [
    { label: 'Total Revenue', value: '$428,240', trend: '+12.5%', isUp: true, icon: <DollarSign />, color: 'text-emerald-400' },
    { label: 'Total Orders', value: '1,429', trend: '+8.4%', isUp: true, icon: <ShoppingCart />, color: 'text-indigo-400' },
    { label: 'Active Customers', value: '122', trend: '+4.1%', isUp: true, icon: <Users />, color: 'text-amber-400' },
    { label: 'Pending Shipments', value: '42', trend: '-2.1%', isUp: false, icon: <Package />, color: 'text-rose-400' },
  ];

  const statusData = [
    { name: 'Shipped', value: 240, color: '#6366f1' },
    { name: 'In Process', value: 42, color: '#f59e0b' },
    { name: 'Cancelled', value: 12, color: '#f43f5e' },
    { name: 'Disputed', value: 5, color: '#8b5cf6' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Business Intelligence</h1>
          <p className="text-slate-500 mt-1">Operational performance and revenue distribution.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 glass hover:bg-black/5 dark:hover:bg-white/10 rounded-xl text-xs font-semibold transition-all">Today</button>
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-xs font-semibold shadow-lg shadow-indigo-500/20 transition-all text-white">Month to Date</button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <KPICard key={i} {...kpi} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
        {/* Main Revenue Chart */}
        <div className="lg:col-span-5 glass-card p-6">
          <div className="flex justify-between items-center mb-8">
             <div>
               <h3 className="text-lg font-bold">Revenue Growth</h3>
               <p className="text-xs text-slate-500">Monthly revenue trends across all regions.</p>
             </div>
              <button className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors">
                <MoreHorizontal size={20} className="text-slate-400" />
              </button>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="period" stroke="rgba(255,255,255,0.2)" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Donut */}
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="text-lg font-bold mb-8">Order Status</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {statusData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-slate-400 font-medium">{item.name}</span>
                </div>
                <span className="font-bold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Pivot Placeholder */}
      <div className="glass-card p-6">
         <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold">Advanced Sales Pivot Table</h3>
            <div className="flex gap-2">
               <select className="bg-slate-100 dark:bg-slate-900 border border-black/5 dark:border-white/10 rounded-lg px-2 py-1 text-[10px] focus:outline-none">
                  <option>Rows: Product</option>
               </select>
               <select className="bg-slate-100 dark:bg-slate-900 border border-black/5 dark:border-white/10 rounded-lg px-2 py-1 text-[10px] focus:outline-none">
                  <option>Columns: Year</option>
               </select>
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
               <thead>
                  <tr className="border-b border-white/5 pb-2">
                     <th className="py-3 font-semibold text-slate-500 uppercase tracking-wider">Product Line</th>
                     <th className="py-3 font-semibold text-slate-500 uppercase tracking-wider text-right">2003</th>
                     <th className="py-3 font-semibold text-slate-500 uppercase tracking-wider text-right">2004</th>
                     <th className="py-3 font-semibold text-slate-500 uppercase tracking-wider text-right">2005</th>
                     <th className="py-3 font-semibold text-slate-500 uppercase tracking-wider text-right">Total</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-white/5">
                  <PivotRow label="Classic Cars" v1="$124k" v2="$428k" v3="$215k" total="$767k" />
                  <PivotRow label="Vintage Cars" v1="$89k" v2="$312k" v3="$112k" total="$513k" />
                  <PivotRow label="Motorcycles" v1="$45k" v2="$167k" v3="$98k" total="$310k" />
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

const KPICard = ({ label, value, trend, isUp, icon, color }) => (
  <div className="glass-card p-6 group">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 bg-black/5 dark:bg-white/5 rounded-2xl group-hover:bg-black/10 dark:group-hover:bg-white/10 transition-colors ${color}`}>
        {React.cloneElement(icon, { size: 22 })}
      </div>
      <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${isUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
        {isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {trend}
      </div>
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold">{label}</p>
      <h4 className="text-2xl font-bold mt-1 group-hover:text-indigo-400 transition-colors">{value}</h4>
    </div>
  </div>
);

const PivotRow = ({ label, v1, v2, v3, total }) => (
  <tr className="group hover:bg-white/5 transition-colors">
    <td className="py-4 font-semibold text-slate-300">{label}</td>
    <td className="py-4 text-right text-slate-400">{v1}</td>
    <td className="py-4 text-right text-slate-400">{v2}</td>
    <td className="py-4 text-right text-slate-400">{v3}</td>
    <td className="py-4 text-right font-bold text-indigo-400">{total}</td>
  </tr>
);

export default Dashboard;
