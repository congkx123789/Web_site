import React, { useState, useEffect } from 'react';
import { customerService } from '../../services/api';
import { Search as SearchIcon, User, MapPin, Phone, CreditCard } from 'lucide-react';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (query) {
        setIsLoading(true);
        customerService.search(query)
          .then(res => setResults(res.data))
          .finally(() => setIsLoading(false));
      } else {
        setResults([]);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <div className="animate-fade space-y-8">
      <div>
        <h2 className="text-3xl font-bold">Search Center</h2>
        <p className="text-zinc-500">Quick access to customer and product records</p>
      </div>

      <div className="relative max-w-2xl">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <SearchIcon className="text-zinc-400 w-5 h-5" />
        </div>
        <input
          type="text"
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-xl"
          placeholder="Search by name, city, or contact..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {isLoading && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
             <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map(customer => (
          <div key={customer.customerNumber} className="glass p-6 animate-fade hover:border-indigo-500/50 transition-colors cursor-pointer group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-indigo-500/10 rounded-xl">
                <User className="text-indigo-400" />
              </div>
              <div className="text-right">
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">ID: {customer.customerNumber}</p>
              </div>
            </div>
            <h3 className="font-bold text-lg mb-1 group-hover:text-indigo-400 transition-colors">{customer.customerName}</h3>
            <p className="text-sm text-zinc-400 mb-4">{customer.contactFirstName} {customer.contactLastName}</p>
            
            <div className="space-y-2 pt-4 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <MapPin size={14} /> {customer.city}, {customer.country}
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Phone size={14} /> {customer.phone}
              </div>
              <div className="flex items-center gap-2 text-xs text-indigo-400/80 font-semibold">
                <CreditCard size={14} /> Limit: ${parseFloat(customer.creditLimit).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>

      {query && results.length === 0 && !isLoading && (
        <div className="text-center py-20 grayscale opacity-50">
          <SearchIcon size={48} className="mx-auto mb-4" />
          <p>No customers found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default Search;
