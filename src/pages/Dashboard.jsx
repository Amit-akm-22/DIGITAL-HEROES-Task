import { activityData, upcomingWorkouts, recentWorkouts } from '../data/mockData';
import StatsCard from '../components/ui/StatsCard';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Activity, Flame, Clock, Play } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area } from 'recharts';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { theme } = useTheme();

    const chartColors = {
        bar: theme === 'dark' ? '#60a5fa' : '#3b82f6',
        area: theme === 'dark' ? '#a78bfa' : '#8b5cf6',
    };

    return (
        <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <StatsCard
                        title="Total Workouts"
                        value="12"
                        trend={12}
                        icon={Activity}
                        description="from last week"
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <StatsCard
                        title="Calories Burned"
                        value="3,200"
                        trend={-5}
                        icon={Flame}
                        description="from last week"
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <StatsCard
                        title="Active Minutes"
                        value="340"
                        trend={8}
                        icon={Clock}
                        description="from last week"
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <StatsCard
                        title="Average Heart Rate"
                        value="142 bpm"
                        trend={2}
                        icon={Activity}
                        description="during workout"
                    />
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">

                {/* Activity Chart */}
                <motion.div
                    className="lg:col-span-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Weekly Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] w-full mt-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={activityData}>
                                        <defs>
                                            <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor={chartColors.area} stopOpacity={0.8} />
                                                <stop offset="95%" stopColor={chartColors.area} stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: theme === 'dark' ? '#9ca3af' : '#6b7280' }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: theme === 'dark' ? '#9ca3af' : '#6b7280' }} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: theme === 'dark' ? '#1f2937' : '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                            itemStyle={{ color: theme === 'dark' ? '#fff' : '#000' }}
                                        />
                                        <Area type="monotone" dataKey="calories" stroke={chartColors.area} fillOpacity={1} fill="url(#colorCalories)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Upcoming Workouts */}
                <motion.div
                    className="lg:col-span-3"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Upcoming Workouts</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {upcomingWorkouts.map((workout) => (
                                    <div key={workout.id} className="flex items-center justify-between p-3 rounded-lg bg-accent/50 hover:bg-accent transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                <Play size={18} fill="currentColor" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-sm">{workout.title}</h4>
                                                <p className="text-xs text-muted-foreground">{workout.type} • {workout.duration}</p>
                                            </div>
                                        </div>
                                        <div className="text-sm font-medium">
                                            {workout.time}
                                        </div>
                                    </div>
                                ))}

                                <h4 className="font-medium text-sm text-muted-foreground pt-4 pb-2">Recent History</h4>
                                {recentWorkouts.map((workout) => (
                                    <div key={workout.id} className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/50 transition-colors">
                                        <div>
                                            <h4 className="font-semibold text-sm">{workout.title}</h4>
                                            <p className="text-xs text-muted-foreground">{workout.date}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium">{workout.calories} cal</p>
                                            <p className="text-xs text-muted-foreground">{workout.duration}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
