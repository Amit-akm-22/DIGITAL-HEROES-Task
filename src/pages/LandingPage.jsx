import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { ArrowRight, CheckCircle, Activity, Heart, Zap, PieChart } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';

const LandingPage = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    const features = [
        {
            title: "Track Everything",
            description: "Log your workouts, sets, reps, and weights with ease. Detailed history at your fingertips.",
            icon: Activity,
            color: "text-blue-500"
        },
        {
            title: "Visual Progress",
            description: "See your progress with beautiful charts and graphs. Watch your strength grow over time.",
            icon: PieChart,
            color: "text-purple-500"
        },
        {
            title: "Smart Goals",
            description: "Set achievable goals and let us help you reach them. Personalized recommendations.",
            icon: Zap,
            color: "text-yellow-500"
        },
        {
            title: "Health Metrics",
            description: "Monitor your BMI, weight, and other vital stats alongside your workout data.",
            icon: Heart,
            color: "text-red-500"
        }
    ];

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/5 to-transparent -z-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="text-center max-w-3xl mx-auto"
                    >
                        <motion.h1
                            variants={item}
                            className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6"
                        >
                            Master Your Fitness Journey
                        </motion.h1>
                        <motion.p
                            variants={item}
                            className="text-xl text-muted-foreground mb-10 leading-relaxed"
                        >
                            The advanced workout planner that adapts to your lifestyle. Track, analyze, and improve your performance with professional-grade tools.
                        </motion.p>
                        <motion.div
                            variants={item}
                            className="flex justify-center gap-4"
                        >
                            <NavLink to="/register">
                                <Button size="lg" className="text-lg px-8 py-6 shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-shadow">
                                    Get Started Free
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </NavLink>
                            <NavLink to="/login">
                                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                                    Log In
                                </Button>
                            </NavLink>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Abstract Background Elements */}
                <div className="absolute top-1/4 left-0 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl -z-10 animate-pulse" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10" />
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 bg-accent/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Everything You Need</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            We've packed FitTrack with powerful features to help you succeed in your fitness goals.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow bg-card/50 backdrop-blur-sm">
                                    <CardHeader>
                                        <div className={`p-3 rounded-lg w-fit mb-4 bg-muted ${feature.color}`}>
                                            <feature.icon size={28} />
                                        </div>
                                        <CardTitle className="mb-2">{feature.title}</CardTitle>
                                        <p className="text-muted-foreground">{feature.description}</p>
                                    </CardHeader>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section id="testimonials" className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-16">Success Stories</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="h-full glass-card">
                                    <CardContent className="pt-6">
                                        <div className="flex gap-1 mb-4">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <span key={star} className="text-yellow-500">★</span>
                                            ))}
                                        </div>
                                        <p className="text-muted-foreground mb-6 italic">
                                            "FitTrack completely changed how I approach my training. The analytics are mind-blowing!"
                                        </p>
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500" />
                                            <div>
                                                <p className="font-semibold">Alex Johnson</p>
                                                <p className="text-xs text-muted-foreground">Pro Athlete</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/10 -z-10" />
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to Transform?</h2>
                    <p className="text-xl text-muted-foreground mb-8">
                        Join thousands of users who have already achieved their dream physique with FitTrack.
                    </p>
                    <NavLink to="/register">
                        <Button size="lg" className="text-lg px-12 py-6 rounded-full">
                            Start Your Free Trial
                        </Button>
                    </NavLink>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
