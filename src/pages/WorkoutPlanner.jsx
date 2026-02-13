import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Plus, Trash2, Calendar as CalendarIcon, Clock, Dumbbell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WorkoutPlanner = () => {
    const [workouts, setWorkouts] = useState([]);
    const [newWorkout, setNewWorkout] = useState({
        title: '',
        type: 'Strength',
        duration: '',
        date: new Date().toISOString().split('T')[0],
        sets: '',
        reps: '',
    });

    useEffect(() => {
        const saved = localStorage.getItem('workouts');
        if (saved) {
            setWorkouts(JSON.parse(saved));
        }
    }, []);

    const saveWorkouts = (updatedWorkouts) => {
        setWorkouts(updatedWorkouts);
        localStorage.setItem('workouts', JSON.stringify(updatedWorkouts));
    };

    const handleAddWorkout = (e) => {
        e.preventDefault();
        if (!newWorkout.title || !newWorkout.duration) return;

        const workout = {
            id: Date.now(),
            ...newWorkout,
        };

        saveWorkouts([workout, ...workouts]);
        setNewWorkout({
            title: '',
            type: 'Strength',
            duration: '',
            date: new Date().toISOString().split('T')[0],
            sets: '',
            reps: '',
        });
    };

    const handleDelete = (id) => {
        saveWorkouts(workouts.filter((w) => w.id !== id));
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Create Workout Form */}
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Plan New Workout</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleAddWorkout} className="space-y-4">
                            <Input
                                label="Workout Title"
                                placeholder="e.g., Upper Body Power"
                                value={newWorkout.title}
                                onChange={(e) => setNewWorkout({ ...newWorkout, title: e.target.value })}
                                required
                            />

                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-medium">Type</label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    value={newWorkout.type}
                                    onChange={(e) => setNewWorkout({ ...newWorkout, type: e.target.value })}
                                >
                                    <option value="Strength">Strength</option>
                                    <option value="Cardio">Cardio</option>
                                    <option value="Yoga">Yoga</option>
                                    <option value="HIIT">HIIT</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Duration (min)"
                                    type="number"
                                    placeholder="45"
                                    value={newWorkout.duration}
                                    onChange={(e) => setNewWorkout({ ...newWorkout, duration: e.target.value })}
                                    required
                                />
                                <Input
                                    label="Date"
                                    type="date"
                                    value={newWorkout.date}
                                    onChange={(e) => setNewWorkout({ ...newWorkout, date: e.target.value })}
                                    required
                                />
                            </div>

                            {newWorkout.type === 'Strength' && (
                                <div className="grid grid-cols-2 gap-4">
                                    <Input
                                        label="Sets"
                                        type="number"
                                        placeholder="3"
                                        value={newWorkout.sets}
                                        onChange={(e) => setNewWorkout({ ...newWorkout, sets: e.target.value })}
                                    />
                                    <Input
                                        label="Reps"
                                        type="number"
                                        placeholder="12"
                                        value={newWorkout.reps}
                                        onChange={(e) => setNewWorkout({ ...newWorkout, reps: e.target.value })}
                                    />
                                </div>
                            )}

                            <Button type="submit" className="w-full">
                                <Plus className="mr-2 h-4 w-4" />
                                Add Workout
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>

            {/* Workout List */}
            <div className="lg:col-span-2 space-y-4">
                <h2 className="text-2xl font-bold">Planned Workouts</h2>
                <div className="space-y-4">
                    <AnimatePresence>
                        {workouts.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-12 text-muted-foreground bg-accent/20 rounded-lg border border-dashed border-border"
                            >
                                No workouts planned yet. Start by adding one!
                            </motion.div>
                        ) : (
                            workouts.map((workout) => (
                                <motion.div
                                    key={workout.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    layout
                                >
                                    <Card className="hover:shadow-md transition-shadow">
                                        <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                            <div className="flex items-start gap-4">
                                                <div className={`
                          p-3 rounded-lg flex-shrink-0
                          ${workout.type === 'Cardio' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' :
                                                        workout.type === 'Yoga' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' :
                                                            'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400'}
                        `}>
                                                    <Dumbbell size={20} />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-lg">{workout.title}</h3>
                                                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mt-1">
                                                        <span className="flex items-center gap-1">
                                                            <CalendarIcon size={14} /> {workout.date}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Clock size={14} /> {workout.duration} min
                                                        </span>
                                                        <span className="px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                                                            {workout.type}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleDelete(workout.id)}
                                                className="text-muted-foreground hover:text-destructive self-end sm:self-center"
                                            >
                                                <Trash2 size={18} />
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default WorkoutPlanner;
