import { motion } from 'motion/react';
import { GlassCard } from '@/components/GlassCard';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, DollarSign } from 'lucide-react';

const categoryData = [
  { name: 'Flights', value: 1500, color: '#3b82f6' },
  { name: 'Hotels', value: 2400, color: '#8b5cf6' },
  { name: 'Food', value: 800, color: '#10b981' },
  { name: 'Activities', value: 1200, color: '#06b6d4' },
];

const dailySpendingData = [
  { day: 'Day 1', spent: 450, budget: 500 },
  { day: 'Day 2', spent: 620, budget: 500 },
  { day: 'Day 3', spent: 300, budget: 500 },
  { day: 'Day 4', spent: 850, budget: 500 },
  { day: 'Day 5', spent: 200, budget: 500 },
  { day: 'Day 6', spent: 400, budget: 500 },
  { day: 'Day 7', spent: 550, budget: 500 },
];

export function BudgetAnalytics() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Budget Intel</h1>
          <p className="text-muted-foreground">Keep your adventure sustainable with real-time analytics.</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 px-3 py-1">
            Under Budget (12%)
          </Badge>
        </div>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Budget', value: '$8,500', sub: '+15% from last trip', icon: Wallet, color: 'text-blue-400' },
          { label: 'Current Spent', value: '$5,900', sub: 'Calculated daily avg: $421', icon: TrendingUp, color: 'text-purple-400' },
          { label: 'Projected Total', value: '$7,850', sub: '-$650 under goal', icon: DollarSign, color: 'text-cyan-400' }
        ].map((stat, i) => (
          <GlassCard key={stat.label} className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
                <div className="flex items-center gap-1 mt-2 text-xs font-medium text-emerald-400">
                  <ArrowDownRight className="h-3 w-3" />
                  {stat.sub}
                </div>
              </div>
              <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Breakdown */}
        <GlassCard className="p-8 space-y-6">
          <h3 className="text-xl font-bold">Spending by Category</h3>
          <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 25, 47, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} 
                  itemStyle={{ color: '#fff' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Daily Spending Trend */}
        <GlassCard className="p-8 space-y-6">
          <h3 className="text-xl font-bold">Daily Spending Trend</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailySpendingData}>
                <defs>
                  <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" hide />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 25, 47, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="spent" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorSpent)" strokeWidth={3} />
                <Line type="step" dataKey="budget" stroke="#ffffff20" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Transactions List */}
      <GlassCard className="overflow-hidden">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h3 className="text-xl font-bold">Recent Expenses</h3>
          <Button variant="ghost" className="text-cyan-400">Export CSV</Button>
        </div>
        <div className="p-0">
          {[
            { item: 'Shinkansen Ticket (Tokyo to Kyoto)', cat: 'Transport', date: 'Jul 15', cost: '$180', color: 'bg-blue-400' },
            { item: 'Omotesando Koffee', cat: 'Food', date: 'Jul 14', cost: '$12', color: 'bg-emerald-400' },
            { item: 'Harajuku Souvenirs', cat: 'Shopping', date: 'Jul 14', cost: '$85', color: 'bg-pink-400' },
            { item: 'Ghibli Museum Tour', cat: 'Activities', date: 'Jul 13', cost: '$65', color: 'bg-cyan-400' },
          ].map((exp, i) => (
            <div key={i} className="px-6 py-4 flex items-center justify-between border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${exp.color}`}></div>
                <div>
                  <p className="font-medium group-hover:text-cyan-400 transition-colors">{exp.item}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{exp.cat} • {exp.date}</p>
                </div>
              </div>
              <p className="font-bold">{exp.cost}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
