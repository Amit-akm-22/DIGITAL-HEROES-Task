import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useState } from 'react';

const Progress = () => {
    const [weight, setWeight] = useState(70);
    const [height, setHeight] = useState(175);
    const [bmi, setBmi] = useState(null);

    const calculateBMI = () => {
        if (weight > 0 && height > 0) {
            const heightInMeters = height / 100;
            const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
            setBmi(bmiValue);
        }
    };

    const data = [
        { name: 'Week 1', weight: 82 },
        { name: 'Week 2', weight: 81 },
        { name: 'Week 3', weight: 80.5 },
        { name: 'Week 4', weight: 79 },
        { name: 'Week 5', weight: 78.5 },
        { name: 'Week 6', weight: 78 },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Weight Chart */}
                <Card className="col-span-1 md:col-span-2">
                    <CardHeader>
                        <CardTitle>Weight Progress</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" />
                                    <YAxis domain={['dataMin - 5', 'dataMax + 5']} />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="weight" stroke="#8884d8" strokeWidth={3} activeDot={{ r: 8 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* BMI Calculator */}
                <Card>
                    <CardHeader>
                        <CardTitle>BMI Calculator</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Weight (kg)"
                                type="number"
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}
                            />
                            <Input
                                label="Height (cm)"
                                type="number"
                                value={height}
                                onChange={(e) => setHeight(e.target.value)}
                            />
                        </div>

                        <Button onClick={calculateBMI} className="w-full">
                            Calculate BMI
                        </Button>

                        {bmi && (
                            <div className="mt-4 p-4 bg-accent/50 rounded-lg text-center">
                                <p className="text-sm text-muted-foreground uppercase tracking-wide font-medium mb-1">Your BMI</p>
                                <p className="text-4xl font-bold text-primary">{bmi}</p>
                                <p className="text-sm mt-2 font-medium">
                                    {bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal weight' : 'Overweight'}
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Goals */}
                <Card>
                    <CardHeader>
                        <CardTitle>Goals & Achievements</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Weekly Workout Goal</span>
                                    <span className="font-medium">4/5 Days</span>
                                </div>
                                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[80%] rounded-full" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Run 50km this month</span>
                                    <span className="font-medium">32/50 km</span>
                                </div>
                                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500 w-[64%] rounded-full" />
                                </div>
                            </div>

                            <div className="pt-4 flex gap-2">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500">
                                    🔥 7 Day Streak
                                </span>
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-500">
                                    🏆 Early Bird
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Progress;
