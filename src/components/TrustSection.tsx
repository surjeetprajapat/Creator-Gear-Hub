import { DollarSign, ShieldCheck, Sparkles, ThumbsUp, Wallet } from "lucide-react";

export default function TrustSection() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          <div className="flex flex-col items-center text-center p-4 group">
            <div className="w-14 h-14 bg-slate-50 text-slate-700 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all duration-300">
              <ThumbsUp className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Creator Approved</h3>
            <p className="text-slate-500 text-sm hidden sm:block font-medium">Used and recommended by pros.</p>
          </div>
          
          <div className="flex flex-col items-center text-center p-4 group">
            <div className="w-14 h-14 bg-slate-50 text-slate-700 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-green-50 group-hover:text-green-600 transition-all duration-300">
              <DollarSign className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Budget Tested</h3>
            <p className="text-slate-500 text-sm hidden sm:block font-medium">Maximum value without breaking the bank.</p>
          </div>
          
          <div className="flex flex-col items-center text-center p-4 group">
            <div className="w-14 h-14 bg-slate-50 text-slate-700 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-orange-50 group-hover:text-orange-600 transition-all duration-300">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Beginner Friendly</h3>
            <p className="text-slate-500 text-sm hidden sm:block font-medium">Easy setups without tech expertise.</p>
          </div>

          <div className="flex flex-col items-center text-center p-4 group">
            <div className="w-14 h-14 bg-slate-50 text-slate-700 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-purple-50 group-hover:text-purple-600 transition-all duration-300">
              <Wallet className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 mb-2">No Expensive Gear</h3>
            <p className="text-slate-500 text-sm hidden sm:block font-medium">Start creating with just what you need.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
